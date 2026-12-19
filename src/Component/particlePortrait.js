// Self-contained so the recording page can inline the same renderer.
export function mountPortrait(container) {
  const canvas = container.querySelector("canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const input = container.querySelector("input");
  const action = container.querySelector("button");
  const status = container.querySelector("output");
  const original = container.querySelector("img");
  const width = canvas.width, height = canvas.height;
  const count = 15000;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame, photo, dust, atlas, version = 0, visible = false;
  const popup = container.closest("dialog");

  function clear() {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
  }

  // Follow a white studio backdrop from the top and sides. Never seed
  // the bottom edge, where a white shirt often meets the crop.
  function removeWhiteBackdrop(source, x, y, w, h) {
    if (w < 8 || h < 8) return;
    const bitmap = source.getImageData(x, y, w, h);
    const pixels = bitmap.data;
    function brightness(i) {
      const p = i * 4;
      return Math.min(pixels[p], pixels[p+1], pixels[p+2], pixels[p+3]);
    }
    let white = 0;
    for (let i = 0; i < w; i++) if (brightness(i) >= 245) white++;
    if (white < w * .8) return;

    const queue = new Uint32Array(w*h);
    const seen = new Uint8Array(w*h);
    let end = 0;
    function visit(i) {
      if (seen[i]) return;
      seen[i] = 1;
      const light = brightness(i);
      if (light < 205) return;
      pixels[i*4+3] = Math.max(0, (240-light)*7);
      if (light >= 230) queue[end++] = i;
    }
    for (let i = 0; i < w; i++) visit(i);
    for (let i = w; i < w*h; i += w) {
      if (brightness(i) >= 245) visit(i);
      if (brightness(i+w-1) >= 245) visit(i+w-1);
    }
    for (let j = 0; j < end; j++) {
      const i = queue[j];
      if (i % w) visit(i-1);
      if (i % w !== w-1) visit(i+1);
      if (i >= w) visit(i-w);
      if (i+w < w*h) visit(i+w);
    }
    if (end > w*h*.04 && end < w*h*.94) source.putImageData(bitmap, x, y);
  }

  function prepare(image, custom) {
    const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const w = Math.round(image.naturalWidth * scale);
    const h = Math.round(image.naturalHeight * scale);
    const nextPhoto = document.createElement("canvas");
    nextPhoto.width = width;
    nextPhoto.height = height;
    const source = nextPhoto.getContext("2d");
    const x = Math.floor((width-w)/2), y = Math.floor((height-h)/2);
    source.drawImage(image, x, y, w, h);
    if (custom) removeWhiteBackdrop(source, x, y, w, h);
    // Sample a smaller grid for the dust; keep the full canvas for the final reveal.
    const grid = document.createElement("canvas");
    grid.width = width / 3;
    grid.height = height / 3;
    const sampler = grid.getContext("2d");
    sampler.drawImage(nextPhoto, 0, 0, grid.width, grid.height);
    const pixels = sampler.getImageData(0, 0, grid.width, grid.height).data;
    const candidates = new Uint32Array(grid.width * grid.height);
    let n = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i+3] > 24) candidates[n++] = i / 4;
    }
    if (!n) throw new Error("Empty image");

    photo = nextPhoto;
    // Cache each colored glow once, avoiding thousands of gradients per frame.
    atlas = document.createElement("canvas");
    atlas.width = 125 * 16;
    atlas.height = 120 * 16;
    const brush = atlas.getContext("2d");
    dust = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const pixel = candidates[Math.floor((i + Math.random()) * n / count)];
      const k = i * 6;
      dust[k] = (pixel % grid.width + .5) * 3;
      dust[k+1] = (Math.floor(pixel / grid.width) + .5) * 3;
      dust[k+2] = Math.random() * width;
      dust[k+3] = height - 5 - Math.random() ** 3 * 65;
      dust[k+4] = Math.random() * .22;
      dust[k+5] = Math.random() * Math.PI * 2;
      const p = pixel * 4;
      brush.fillStyle = "rgb(" + pixels[p] + "," + pixels[p+1] + "," + pixels[p+2] + ")";
      const x = i % 125 * 16, y = Math.floor(i / 125) * 16;
      brush.globalAlpha = .12;
      brush.fillRect(x+2, y+2, 12, 12);
      brush.globalAlpha = .32;
      brush.fillRect(x+4, y+4, 8, 8);
      brush.globalAlpha = 1;
      brush.fillRect(x+6, y+6, 4, 4);
    }
  }

  function paint(t) {
    clear();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = Math.min(1, (1-t)*8);
    for (let i = 0; i < count; i++) {
      const k = i*6;
      const u = Math.max(0, Math.min(1, (t-dust[k+4]) / .68));
      const ease = u*u*(3-2*u);
      const swirl = 4 * ease * (1-ease);
      const phase = dust[k+5] + u*9;
      const x = dust[k+2] + (dust[k]-dust[k+2])*ease + swirl*(130*Math.sin(phase)+50*Math.sin(u*12));
      const y = dust[k+3] + (dust[k+1]-dust[k+3])*ease + swirl*86*Math.cos(phase);
      ctx.drawImage(atlas, i%125*16, Math.floor(i/125)*16, 16, 16, Math.round(x)-8, Math.round(y)-8, 16, 16);
    }
    ctx.globalCompositeOperation = "source-over";
    // Resolve sparse samples into the full-resolution, unfiltered photograph.
    ctx.globalAlpha = Math.max(0, Math.min(1, (t-.8)*5));
    ctx.drawImage(photo, 0, 0);
    ctx.globalAlpha = 1;
  }

  function finish() {
    clear();
    ctx.drawImage(photo, 0, 0);
    container.dataset.phase = "done";
    action.textContent = "Replay";
  }

  function play() {
    if (!photo || container.dataset.phase === "playing") return;
    status.textContent = "";
    container.dataset.phase = "playing";
    const start = performance.now();
    let lastPaint = -Infinity;
    function animate(now) {
      if (!visible && !popup?.open) { finish(); return; }
      const t = Math.max(0, (now-start)/5200);
      if (t >= 1) return finish();
      if (now - lastPaint >= 15) {
        paint(t);
        lastPaint = now;
      }
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  async function load(image, custom) {
    const token = ++version;
    if (custom) status.textContent = "Preparing photo…";
    try {
      await image.decode();
      if (token !== version) return;
      prepare(image, custom);
      cancelAnimationFrame(frame);
      status.textContent = "";
      container.dataset.custom = String(custom);
      container.dataset.phase = "ready";
      action.textContent = "Play · Space";
      paint(0);
      if (custom && popup?.open && !reduced.matches) play();
      else if (!custom && reduced.matches) finish();
      else if (!custom && visible) play();
    } catch {
      if (token === version) status.textContent = "Choose a different photo.";
    }
  }

  async function upload() {
    const file = input.files[0];
    if (!file) return;
    input.blur();
    const image = new Image();
    image.src = URL.createObjectURL(file);
    input.value = "";
    try { await load(image, true); }
    finally { URL.revokeObjectURL(image.src); }
  }

  function key(event) {
    if (!visible || !photo || event.code !== "Space" || event.repeat ||
      event.target.closest("input,button,a,summary,textarea,select,[contenteditable]")) return;
    event.preventDefault();
    event.stopPropagation();
    play();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && original && container.dataset.custom === "false" && container.dataset.phase === "ready") play();
  }, { threshold: .25 });
  observer.observe(canvas);
  input.addEventListener("change", upload);
  action.addEventListener("click", play);
  canvas.addEventListener("click", play);
  if (container.dataset.preview !== "true") window.addEventListener("keydown", key, true);
  if (original) load(original, false);
  return () => {
    version++;
    cancelAnimationFrame(frame);
    observer.disconnect();
    input.removeEventListener("change", upload);
    action.removeEventListener("click", play);
    canvas.removeEventListener("click", play);
    window.removeEventListener("keydown", key, true);
  };
}

