import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { relative, join } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";

// Keep archived media in the checkout, outside the production bundle.
const archived = new Set(["aitransportltd", "click2print", "faizalamfazi", "iqx",
  "parallex_home", "project_logo"]);
cpSync("public", "dist", {
  recursive: true,
  filter: file => !archived.has(relative("public", file)) && !relative("public", file).startsWith(join("studio", "service-hero-"))
});

// Serve the decoder from the same origin as the models.
const decoder = "node_modules/three/examples/jsm/libs/draco/gltf";
for (const file of ["draco_decoder.js", "draco_wasm_wrapper.js", "draco_decoder.wasm"]) {
  cpSync(join(decoder, file), join("dist", "draco", file));
}

// Repack the embedded textures without decoding or re-quantizing the Draco meshes.
function chunk(bytes, type, padding = 0) {
  const size = Math.ceil(bytes.length / 4) * 4;
  const result = Buffer.alloc(size + 8, padding);
  result.writeUInt32LE(size, 0);
  result.write(type, 4, "ascii");
  bytes.copy(result, 8);
  return result;
}

async function optimizeModel(file, maxSize) {
  const src = readFileSync("public/" + file);
  const end = 20 + src.readUInt32LE(12);
  const gltf = JSON.parse(src.subarray(20, end));
  assert.equal(gltf.buffers.length, 1);
  const payload = src.subarray(end + 8);
  const images = new Map(gltf.images.map(image => [image.bufferView, image]));
  const blocks = [];
  let offset = 0;
  for (const [index, view] of gltf.bufferViews.entries()) {
    const start = view.byteOffset || 0;
    let bytes = payload.subarray(start, start + view.byteLength);
    assert.equal(bytes.length, view.byteLength);
    const image = images.get(index);
    if (image) {
      const texture = sharp(bytes);
      const meta = await texture.metadata();
      texture.resize(maxSize, maxSize, { fit: "inside", withoutEnlargement: true });
      // Preserve alpha and linear data maps. Only color textures use JPEG.
      const color = gltf.materials.some(material =>
        [material.pbrMetallicRoughness?.baseColorTexture, material.emissiveTexture]
          .some(map => map && gltf.textures[map.index].source === gltf.images.indexOf(image)));
      if (color && !meta.hasAlpha && meta.width <= maxSize) {
        bytes = await texture.jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toBuffer();
        image.mimeType = "image/jpeg";
      } else {
        bytes = await texture.png({ compressionLevel: 9 }).toBuffer();
        image.mimeType = "image/png";
      }
    }
    view.byteOffset = offset;
    view.byteLength = bytes.length;
    const pad = (8 - bytes.length % 8) % 8;
    blocks.push(bytes, Buffer.alloc(pad));
    offset += bytes.length + pad;
  }
  gltf.buffers[0].byteLength = offset;
  const json = chunk(Buffer.from(JSON.stringify(gltf)), "JSON", 32);
  const bin = chunk(Buffer.concat(blocks), "BIN\0");
  const header = Buffer.from(src.subarray(0, 12));
  header.writeUInt32LE(12 + json.length + bin.length, 8);
  writeFileSync("dist/" + file, Buffer.concat([header, json, bin]));
}

await optimizeModel("earth_optimized.glb", 1024);
await optimizeModel("vintage_telephone.optimized.glb", 1024);

