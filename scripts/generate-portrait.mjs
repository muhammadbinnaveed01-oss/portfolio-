import { writeFileSync } from "node:fs";
import { mountPortrait } from "../src/Component/particlePortrait.js";

writeFileSync("public/portrait-studio.html", `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Particle Portrait • 1080 × 1920</title>
<style>
body { margin:0; background:black; color:white; font:15px system-ui; }
canvas { display:block; width:min(100vw,56.25dvh); height:auto; margin:auto; cursor:pointer; }
label { position:fixed; left:18px; top:18px; padding:12px 18px; border:1px solid #ffffff55; border-radius:32px; background:#191621; overflow:hidden; }
label:focus-within { outline:2px solid white; }
input { position:absolute; inset:0; width:100%; cursor:pointer; opacity:0; }
p,output { position:fixed; left:20px; top:70px; color:#ddd; }
output { top:150px; }
[data-phase] label,[data-phase] p,button { display:none; }
</style>
</head>
<body>
<canvas width="1080" height="1920" aria-label="Particle portrait"></canvas>
<label>Upload photo<input type="file" accept="image/*"></label>
<p>Choose a photo. Press Space or tap to assemble it.<br>Press Space again to replay.</p>
<button type="button">Play</button><output></output>
<script>
${mountPortrait.toString()}
mountPortrait(document.body);
</script>
</body>
</html>`);

