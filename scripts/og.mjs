// Writes assets/og.svg, the social image: the site's hero in 1200 x 630,
// with the same invented demo drive drawn as a sunburst (src/data/demo.ts).
// Run by `npm run images` (scripts/images.mjs), which turns it into public/og.png.
import { writeFileSync } from "node:fs";
import { DEMO_DRIVE } from "../src/data/demo.ts";

const COLORS = ["#5b8def", "#3fb8a3", "#d9a05b", "#e0667a", "#9b7be0", "#f5a524", "#7cc061"];
const MIX = [1, 0.7, 0.48];
const mix = (hex, t) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * t + 255 * (1 - t)));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

const CX = 890;
const CY = 315;
const RINGS = [
  [92, 146],
  [150, 198],
  [202, 242],
];
const pt = (r, a) => `${(CX + r * Math.sin(a)).toFixed(1)} ${(CY - r * Math.cos(a)).toFixed(1)}`;
const arcs = [];
function walk(n, a0, a1, depth, top) {
  if (depth > 0 && (a1 - a0) * RINGS[depth - 1][1] < 3) return;
  if (depth > 0) {
    const pad = Math.min(0.006, (a1 - a0) / 4);
    const [r0, r1] = RINGS[depth - 1];
    const b0 = a0 + pad;
    const b1 = a1 - pad;
    const large = b1 - b0 > Math.PI ? 1 : 0;
    const d = `M${pt(r1, b0)}A${r1} ${r1} 0 ${large} 1 ${pt(r1, b1)}L${pt(r0, b1)}A${r0} ${r0} 0 ${large} 0 ${pt(r0, b0)}Z`;
    arcs.push(`<path d="${d}" fill="${mix(COLORS[top % COLORS.length], MIX[depth - 1])}"/>`);
  }
  if (!n.children || depth >= RINGS.length) return;
  let a = a0;
  n.children.forEach((c, i) => {
    const span = ((a1 - a0) * c.gb) / n.gb;
    walk(c, a, a + span, depth + 1, depth === 0 ? i : top);
    a += span;
  });
}
walk(DEMO_DRIVE, 0, Math.PI * 2, 0, 0);

const grid = [];
for (let x = 0; x <= 1200; x += 32) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="630"/>`);
for (let y = 0; y <= 630; y += 32) grid.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`);

const cap = [
  [34, "#5b8def"],
  [21, "#3fb8a3"],
  [13, "#d9a05b"],
  [8, "#e0667a"],
  [6, "#9b7be0"],
  [5, "#f5a524"],
  [13, "#d9dde4"],
];
const capTotal = cap.reduce((s, [w]) => s + w, 0);
let cx = 80;
const capW = 1040;
const capBars = cap.map(([w, c]) => {
  const width = (capW * w) / capTotal - 3;
  const r = `<rect x="${cx.toFixed(1)}" y="566" width="${width.toFixed(1)}" height="8" rx="2" fill="${c}"/>`;
  cx += (capW * w) / capTotal;
  return r;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <!-- Made by scripts/og.mjs from src/data/demo.ts; do not edit by hand. -->
  <rect width="1200" height="630" fill="#f2f3f5"/>
  <g stroke="#0d1015" stroke-opacity="0.05" stroke-width="1">${grid.join("")}</g>
  <circle cx="${CX}" cy="${CY}" r="256" fill="none" stroke="#c3c8d2" stroke-dasharray="2 6"/>
  <circle cx="${CX}" cy="${CY}" r="268" fill="none" stroke="#c3c8d2" stroke-dasharray="2 6"/>
  <circle cx="${CX}" cy="${CY}" r="88" fill="#ffffff" stroke="#d9dde4"/>
  <g stroke="#f2f3f5" stroke-width="1.5">${arcs.join("")}</g>
  <text x="${CX}" y="${CY - 18}" text-anchor="middle" font-family="Cascadia Mono, Consolas, monospace" font-size="15" fill="#7a8190">C:\\</text>
  <text x="${CX}" y="${CY + 20}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-weight="800" font-size="38" fill="#0d1015">433 GB</text>
  <text x="${CX}" y="${CY + 46}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="15" fill="#4a515e">used of 512 GB</text>

  <g transform="translate(80 86)">
    <rect width="14" height="14" rx="3" fill="#2b5cf0"/>
    <text x="26" y="12" font-family="Cascadia Mono, Consolas, monospace" font-size="17" letter-spacing="2" fill="#4a515e">DISK SPACE ANALYZER · WINDOWS 10 AND 11</text>
  </g>
  <g font-family="Segoe UI, sans-serif" font-weight="900" fill="#0d1015" letter-spacing="-2">
    <text x="76" y="232" font-size="96">Your disk,</text>
    <text x="76" y="340" font-size="96">sliced open.</text>
  </g>
  <path d="M80 356 L330 346 L330 362 L80 362 Z" fill="#f5a524"/>
  <text x="80" y="428" font-family="Segoe UI, sans-serif" font-size="27" fill="#4a515e">See what each folder is and whether it is safe</text>
  <text x="80" y="464" font-family="Segoe UI, sans-serif" font-size="27" fill="#4a515e">to remove. Free, offline, with a way back.</text>
  <g transform="translate(80 500)">
    <text font-family="Segoe UI, sans-serif" font-weight="800" font-size="26" fill="#0d1015" y="22">diskslice.com</text>
  </g>
  ${capBars.join("")}
</svg>
`;
writeFileSync("assets/og.svg", svg);
console.log("assets/og.svg written");
