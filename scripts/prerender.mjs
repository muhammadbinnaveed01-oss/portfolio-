import { createServer } from "vite";
import { JSDOM } from "jsdom";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createElement as h } from "react";
import { renderToReadableStream, renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { IconContext } from "react-icons";
import { PAGE_META, applySEO } from "../src/content/metadata.js";
import assert from "node:assert/strict";

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const template = readFileSync("dist/index.html", "utf8");
  // Catch accidental global third-party scripts and missing production media.
  assert(!template.includes("recaptcha/api.js"), "Load CAPTCHA only on form demand");
  const sitemap = readFileSync("dist/image-sitemap.xml", "utf8");
  for (const [, url] of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
    assert(existsSync("dist" + decodeURI(new URL(url).pathname)), url);
  }
  for (const file of ["draco/draco_decoder.wasm", "draco/draco_wasm_wrapper.js",
    "earth_optimized.glb", "vintage_telephone.optimized.glb", "hero_frames/frame_000.webp"]) {
    assert(existsSync("dist/" + file), file);
  }
  const chunks = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
  for (const [key, meta] of Object.entries(PAGE_META)) {
    const path = new URL(meta.canonical).pathname;
    const errors = [];
    const tree = h(
      StaticRouter,
      { location: path },
      h(
        IconContext.Provider,
        { value: { attr: { "aria-hidden": "true", focusable: "false" } } },
        h(App),
      ),
    );
    // Resolve lazy routes before a synchronous pass so content stays inside main.
    const stream = await renderToReadableStream(tree, {
      onError: (e) => errors.push(e),
    });
    await stream.allReady;
    if (errors.length) throw errors[0];
    await new Response(stream).text();
    const markup = renderToString(tree);
    const dom = new JSDOM(template, { url: meta.canonical });
    const doc = dom.window.document;
    const styles = [...doc.querySelectorAll('head link[rel="stylesheet"]')]
      .map(link => readFileSync("dist" + new URL(link.href).pathname, "utf8")).join("\n");
    for (const selector of [".studioWrap", ".botScene", ".projectBanner"]) {
      assert(styles.includes(selector), "Missing initial CSS for " + selector);
    }
    if (key === "home") {
      const poster = doc.createElement("link");
      poster.rel = "preload";
      poster.setAttribute("as", "image");
      poster.media = "(min-width: 768px)";
      poster.href = "/hero_frames/frame_000.webp";
      doc.head.append(poster);
      const portrait = poster.cloneNode();
      portrait.media = "(width < 768px)";
      portrait.href = "/portrait-320.webp";
      doc.head.append(portrait);
    }
    // Start the matching route in parallel with the runtime, never another route or 3D scene.
    if (key !== "missing") {
      const page = path === "/" ? "Home" : path.slice(1);
      const chunk = chunks["src/Pages/" + page + ".jsx"];
      assert(chunk, "Missing page chunk for " + page);
      const preload = doc.createElement("link");
      preload.rel = "modulepreload";
      preload.crossOrigin = "";
      preload.href = "/" + chunk.file;
      doc.head.append(preload);
    }
    applySEO(doc, key);
    doc.querySelector("#root").innerHTML = markup;
    for (const a of doc.querySelectorAll("a[href]")) {
      if (a.origin === new URL(meta.canonical).origin) {
        assert(
          Object.values(PAGE_META).some(
            (p) => new URL(p.canonical).pathname === a.pathname,
          ),
          a.href,
        );
        if (a.hash && a.pathname === path)
          assert(doc.getElementById(a.hash.slice(1)), a.href);
      }
    }
    assert.equal(doc.querySelectorAll("main h1").length, 1, path);
    assert.equal(doc.querySelector("link[rel=canonical]").href, meta.canonical);
    if (key !== "missing") {
      for (const selector of [
        "main h2",
        "main p",
        "details",
        "a[href]",
        'meta[property="og:title"]',
        "script[data-seo-page]",
      ])
        assert(doc.querySelector(selector), path + selector);
      doc
        .querySelectorAll("script[data-seo-page]")
        .forEach((el) => JSON.parse(el.textContent));
    }
    for (const img of doc.images) {
      assert(img.hasAttribute("alt"));
      if (img.src.startsWith(new URL(meta.canonical).origin))
        assert(
          existsSync("dist" + decodeURI(new URL(img.src).pathname)),
          img.src,
        );
    }
    writeFileSync(
      "dist" + (path === "/" ? "/index" : path) + ".html",
      dom.serialize(),
    );
    console.log(
      path,
      doc.querySelector("main").textContent.length,
      "characters",
      doc.images.length,
      "images",
    );
    dom.window.close();
  }
} finally {
  await vite.close();
}
