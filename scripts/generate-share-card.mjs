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
    <text x="54" y="135" fill="#fff" font-size="56" letter-spacing="-1">Muhammad Bin Naveed</text>
    <rect x="56" y="177" width="84" height="7" rx="3.5" fill="#b38aff"/>
    <g font-size="65" letter-spacing="-1.8">
      <text x="52" y="289" fill="#fff">AI-Augmented SEO,</text>
      <text x="52" y="371" fill="#d0b5ff">GEO &amp; AEO Specialist</text>
    </g>
    <path d="M56 431H709" stroke="#ad8bea" stroke-opacity=".5" stroke-width="2"/>
    <text x="54" y="513" font-size="45" fill="#f4efff">FULL STACK WEB DEVELOPER</text>
  </g>
</svg>`);
await sharp(card).composite([
  { input: frame, left: 767, top: 127 },
  { input: portrait, left: 771, top: 131 },
]).jpeg({quality: 91, chromaSubsampling: "4:4:4"}).toFile("public/og-image.jpg");
