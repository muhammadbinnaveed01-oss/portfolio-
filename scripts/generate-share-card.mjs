// Generate locally with Arial installed. Commit the rendered JPEG to keep hosting fonts out of the build.
import sharp from "sharp";

// Render the sharing card from the same transparent portrait as the site.
const frame = Buffer.from(`<svg width="376" height="376" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky" x2="0" y2="1">
    <stop stop-color="#497db5"/><stop offset="1" stop-color="#30225e"/>
  </linearGradient></defs>
  <circle cx="188" cy="188" r="187" fill="url(#sky)" stroke="#beadff" stroke-width="2"/>
</svg>`);
const portrait = await sharp("public/muhammad.webp").resize(368)
  .composite([{ input: Buffer.from('<svg width="368" height="368" xmlns="http://www.w3.org/2000/svg"><circle cx="184" cy="184" r="184"/></svg>'), blend: "dest-in" }])
  .png().toBuffer();
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="glow" cx="82%" cy="45%" r="80%">
      <stop stop-color="#6939b9"/><stop offset=".54" stop-color="#211342"/><stop offset="1" stop-color="#0a0716"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g fill="none" stroke="#d3adff" stroke-opacity=".2" stroke-width="2">
    <circle cx="955" cy="315" r="217"/><circle cx="955" cy="315" r="245"/>
  </g>
  <g font-family="Arial, sans-serif" font-weight="bold">
    <text x="55" y="110" fill="#e2d5ff" font-size="52">Muhammad Bin Naveed</text>
    <g font-size="80" fill="#fff" letter-spacing="-2">
      <text x="52" y="244">I build websites</text>
      <text x="52" y="334">that turn visits</text>
      <text x="52" y="424" fill="#c8a7ff">into enquiries.</text>
    </g>
    <rect x="56" y="515" width="52" height="8" rx="4" fill="#aa77ff"/>
    <text x="129" y="535" font-size="46" fill="#f4efff">Full-stack developer</text>
  </g>
</svg>`);
await sharp(card).composite([
  { input: frame, left: 767, top: 127 },
  { input: portrait, left: 771, top: 131 },
]).jpeg({quality: 91, chromaSubsampling: "4:4:4"}).toFile("public/og-image.jpg");
