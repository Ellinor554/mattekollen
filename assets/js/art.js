/* =====================================================================
   Bilder i linjestil för startsidan och kapitlen (SVG).
   Alla är dekoration: de har aria-hidden och ingen text som behövs.
   ===================================================================== */
const ART={
hero:`<svg viewBox="0 0 520 420" width="520" height="420" aria-hidden="true" class="art-hero">
  <rect x="20" y="20" width="300" height="300" rx="6" fill="#fffdf8" stroke="#d9d0c1"/>
  <g stroke="#ece5d8" stroke-width="1"><path d="M50 50V290M80 50V290M110 50V290M140 50V290M170 50V290M200 50V290M230 50V290M260 50V290M290 50V290"/><path d="M50 50H290M50 80H290M50 110H290M50 140H290M50 170H290M50 200H290M50 230H290M50 260H290M50 290H290"/></g>
  <path d="M50 290H300M50 290V40" stroke="#4a443d" stroke-width="2"/>
  <path d="M50 290L280 60" stroke="#45765c" stroke-width="4" stroke-linecap="round"/>
  <circle cx="170" cy="170" r="7" fill="#9a4f3d"/><path d="M170 290V170H50" stroke="#9a4f3d" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
  <circle cx="420" cy="110" r="78" fill="#fffdf8" stroke="#6b4f41" stroke-width="2"/><path d="M420 110V32A78 78 0 1 1 342 110Z" fill="#d9c4a6" stroke="#6b4f41" stroke-width="2"/><path d="M420 32V188M342 110H498" stroke="#6b4f41" stroke-width="2"/>
  <text x="420" y="226" text-anchor="middle" style="font-family:'STIX Two Text',serif;font-size:20px;fill:#26221e" >¾ = 0,75 = 75 %</text>
  <path d="M250 400L380 400L380 300Z" fill="#dfe8d6" stroke="#45765c" stroke-width="2" stroke-linejoin="round"/><path d="M366 400V386H380" fill="none" stroke="#45765c" stroke-width="2"/><path d="M285 400A35 35 0 0 0 278 379" fill="none" stroke="#45765c" stroke-width="2"/>
  <text x="300" y="392" style="font-family:'STIX Two Text',serif;font-size:18px;font-style:italic;fill:#26221e" >v</text>
  <g transform="translate(410 300)"><path d="M0 64H96M48 64V18" stroke="#6b4f41" stroke-width="3" stroke-linecap="round"/><path d="M6 18H90" stroke="#6b4f41" stroke-width="4" stroke-linecap="round"/><rect x="4" y="2" width="22" height="16" rx="3" fill="#d9c4a6" stroke="#9a7c58"/><rect x="66" y="2" width="22" height="16" rx="3" fill="#45765c"/><path d="M30 64L48 40L66 64Z" fill="#e6dfd3" stroke="#9a8f80"/></g>
</svg>`,
algebra:`<svg viewBox="0 0 240 160" width="240" height="160" aria-hidden="true"><path d="M20 140H220M40 150V20" stroke="#cfd8cd" stroke-width="2"/><path d="M40 140L200 30" stroke="#f3eee3" stroke-width="4" stroke-linecap="round"/><text x="150" y="110" style="font-family:'STIX Two Text',serif;font-size:30px;font-style:italic;fill:#d9c4a6" >y = kx</text></svg>`,
tallinje:`<svg viewBox="0 0 200 70" width="200" height="70" aria-hidden="true"><path d="M10 40H190" stroke="#6b4f41" stroke-width="2"/><path d="M30 33V47M70 33V47M110 33V47M150 33V47" stroke="#6b4f41" stroke-width="2"/><path d="M70 30Q90 6 110 30M110 30Q130 6 150 30" fill="none" stroke="#9a4f3d" stroke-width="2"/><g style="font-family:'STIX Two Text',serif;font-size:14px;fill:#26221e" text-anchor="middle"><text x="30" y="66">−1</text><text x="70" y="66">0</text><text x="110" y="66">1</text><text x="150" y="66">2</text></g></svg>`,
brak:`<svg viewBox="0 0 110 110" width="110" height="110" aria-hidden="true"><circle cx="55" cy="55" r="46" fill="#fffdf8" stroke="#45765c" stroke-width="2"/><path d="M55 55V9A46 46 0 1 1 9 55Z" fill="#45765c" opacity=".35"/><path d="M55 9V101M9 55H101" stroke="#45765c" stroke-width="2"/></svg>`,
geometri:`<svg viewBox="0 0 170 100" width="170" height="100" aria-hidden="true"><path d="M10 90H110L110 20Z" fill="#fffdf8" stroke="#6b4f41" stroke-width="2" stroke-linejoin="round"/><path d="M98 90V78H110" fill="none" stroke="#6b4f41" stroke-width="2"/><rect x="122" y="40" width="40" height="50" fill="#d9c4a6" stroke="#6b4f41" stroke-width="2"/></svg>`,
prov:`<svg viewBox="0 0 90 110" width="90" height="110" aria-hidden="true"><rect x="8" y="6" width="74" height="98" rx="4" fill="#f3eee3"/><path d="M22 30H68M22 50H68M22 70H52" stroke="#9a8f80" stroke-width="3" stroke-linecap="round"/><path d="M56 82l7 7 13-15" fill="none" stroke="#45765c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
chart:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><path d="M10 80H112" stroke="#4a443d" stroke-width="2"/><rect x="20" y="50" width="18" height="30" rx="2" fill="#d9c4a6" stroke="#9a7c58"/><rect x="48" y="34" width="18" height="46" rx="2" fill="#c3d4b5" stroke="#5f8a6e"/><rect x="76" y="16" width="18" height="64" rx="2" fill="#45765c"/><path d="M22 44L56 26L86 10" fill="none" stroke="#9a4f3d" stroke-width="2" stroke-dasharray="5 4"/></svg>`
};
