// @ts-nocheck
/* eslint-disable */
// Moteur du terrier de Gribouille : port direct de docs/maquette-terrier.html.
// Le dessin est généré en SVG par le code, avec une graine fixe (identique partout).
// `mountTerrier` construit la scène dans `root` ; l'état (pièces ouvertes, étoiles,
// platine) vient de la progression de l'élève via `apply`, qui anime ce qui a changé.

import { TERRIER_MARKUP } from "./markup";

export type RoomState = { open: boolean; stars: number; platine: boolean };
export type TerrierHandle = { apply: (target: Record<string, RoomState>, animate: boolean) => void; destroy: () => void };

export function mountTerrier(root: HTMLElement): TerrierHandle {
root.innerHTML = TERRIER_MARKUP;
let dead = false;
const timers = [];
// Les minuteries et images d'animation s'arrêtent quand on quitte le terrier.
const setTimeout = (fn, ms) => { const id = window.setTimeout(() => { if (!dead) fn(); }, ms); timers.push(id); return id; };
const requestAnimationFrame = (fn) => window.requestAnimationFrame((t) => { if (!dead) fn(t); });
const NS = "http://www.w3.org/2000/svg";
const $ = (s) => root.querySelector(s);
const S = 'stroke="#2a170c" stroke-width="1.4" stroke-linejoin="round"';
const W = 1800, H = 1500;
// Portion visible du plan : 756 de haut, la largeur suit le format de l'écran.
let VW = 420, VH = 756;
const f = (p) => p[0].toFixed(1) + " " + p[1].toFixed(1);
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R = rng(42);
function blob(r, seed, n = 14, v = 0.1, ox = 0, oy = 0) {
  const Q = rng(seed), p = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (1 + (Q() - .5) * 2 * v); p.push([ox + Math.cos(a) * rr, oy + Math.sin(a) * rr]); }
  let d = "M" + f(p[0]);
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    d += "C" + f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + " " + f([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + " " + f(p2);
  }
  return d + "Z";
}
function el(tag, attrs, parent, html) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (html) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
}

/* ---------------- Plan ---------------- */
const HUB = { id: "hub", nom: "Pièce à vivre", cx: 900, cy: 1250, r: 140, tint: "#d98a4a", seed: 3 };
const SP = { H: [900, 1250], A: [885, 1040], B: [925, 790], C: [895, 540], D: [920, 300] };
const SPINE = ["H", "A", "B", "C", "D"];
// `id` : dessins de la maquette (emblème, trésors) ; `subject` : matière de l'appli (SUBJECTS).
// SVT et physique-chimie reprennent provisoirement les pièces « géographie » et « sciences ».
const ROOMS = [
  { id: "maths", subject: "math", nom: "Maths", cx: 660, cy: 1010, dir: -1, at: 1, bend: 30, tint: "#5b84c4", think: ["π ?", "2 + 2 = 4", "📐"] },
  { id: "francais", subject: "francais", nom: "Français", cx: 1140, cy: 975, dir: 1, at: 1, bend: -30, tint: "#c4657f", think: ["📖", "✒️", "Il était une fois…"] },
  { id: "histoire", subject: "histoire-geo", nom: "Histoire-géo", cx: 660, cy: 720, dir: -1, at: 2, bend: -25, tint: "#c49a52", think: ["🏺", "👑", "🧭"] },
  { id: "geo", subject: "svt", nom: "SVT", cx: 1140, cy: 690, dir: 1, at: 2, bend: 30, tint: "#4e9c78", think: ["🌱", "🌍", "🐞"] },
  { id: "sciences", subject: "physique-chimie", nom: "Physique-chimie", cx: 660, cy: 430, dir: -1, at: 3, bend: 25, tint: "#8a64c4", think: ["🔬", "⚗️", "⚡"] },
  { id: "anglais", subject: "anglais", nom: "Anglais", cx: 1140, cy: 290, dir: 1, at: 4, bend: -25, tint: "#d4784a", think: ["☕", "Hello !", "🇬🇧"] },
];
// Par défaut : 6 trésors, 2 par zone (soit 3 zones, plus une zone toujours dans le noir)
const DEFAULT_SEUILS = [1, 3, 5, 8, 11, 15];
// Réglages propres à une matière : paliers d'étoiles, trésors par zone, et chemin des zones quand la pièce tourne
const CAT = {
  maths: {
    seuils: [1, 3, 5, 8, 11, 14, 18, 22, 26, 30, 35, 40, 45, 50, 56, 62, 68, 75],
    per: 3,
    // la pièce part vers la gauche, tourne et redescend sous la pièce à vivre ; le dernier point reste dans le noir
    path: [[485, 1010], [315, 1030], [150, 1085], [150, 1260], [325, 1340], [505, 1390], [680, 1430]],
    lamps: [-90, 125, 180, 150, -90, -90],
  },
};
const st = ROOMS.map(() => ({ open: false, stars: 0, platine: false }));
const items = (i) => ROOMS[i].seuils.filter((s) => st[i].stars >= s).length;
const zonesOf = (i) => Math.ceil(items(i) / ROOMS[i].per);
const anyRoom = () => st.some((s) => s.open);
const spineOn = (k) => ROOMS.some((r, i) => st[i].open && r.at > k);

ROOMS.forEach((r, i) => {
  r.r = 112; r.seed = 11 + i * 17;
  const c = CAT[r.id] || {};
  r.seuils = c.seuils || DEFAULT_SEUILS; r.per = c.per || 2; r.nz = r.seuils.length / r.per; r.path = c.path; r.lampAngles = c.lamps;
  const Q = rng(500 + i);
  r.zones = [];
  for (let k = 1; k <= r.nz + 1; k++) {
    const [cx, cy] = r.path ? r.path[k - 1] : [r.cx + r.dir * (175 * k + 10), r.cy + (Q() - .5) * 40];
    r.zones.push({ k, cx, cy, r: 100 + Q() * 12, seed: r.seed * 10 + k });
  }
});

/* ---------------- Dessins ---------------- */
const EMBLEM = {
  maths: `<circle r="27" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M-27 0H27M0 -27V27M-19 -19L19 19M-19 19L19 -19" stroke="#fff" stroke-opacity=".28" fill="none"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" fill-opacity=".6" font-family="Georgia,serif">π</text>`,
  francais: `<circle r="28" fill="#e8d4a8" ${S}/><circle r="19" fill="none" stroke="#9c4d66" stroke-width="3"/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#9c4d66" font-family="Georgia,serif">A</text>`,
  histoire: `<rect x="-30" y="-19" width="60" height="38" fill="#c9a25f" stroke="#7a2f2f" stroke-width="3"/><path d="M-23 0H23" stroke="#7a2f2f" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M-23 -10H23M-23 10H23" stroke="#7a2f2f" stroke-width=".9" stroke-opacity=".6"/>`,
  geo: `<path d="M0 -29L5 -6L29 0L5 6L0 29L-5 6L-29 0L-5 -6Z" fill="#f2e9c8" fill-opacity=".8" ${S}/><text y="-31" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">N</text>`,
  sciences: `<path d="M0 -24L21 -12L21 12L0 24L-21 12L-21 -12Z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>${[[0,-24],[21,-12],[21,12],[0,24],[-21,12],[-21,-12]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#9fe0d0" fill-opacity=".8"/>`).join("")}`,
  anglais: `<rect x="-30" y="-20" width="60" height="40" fill="#274b8a" ${S}/><path d="M-30 -20L30 20M30 -20L-30 20" stroke="#fff" stroke-width="4"/><path d="M0 -20V20M-30 0H30" stroke="#fff" stroke-width="9"/><path d="M0 -20V20M-30 0H30" stroke="#c8362d" stroke-width="5"/>`,
};
const W2 = (x1, y1, x2, y2, c, w) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2a170c" stroke-width="${w + 2.8}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// Petites aides de dessin : polygone régulier, lemniscate (ruban de Möbius), spirale (coquillage)
const PG = (n, r, x, y, a = -90) => Array.from({ length: n }, (_, i) => { const t = (a + i * 360 / n) * Math.PI / 180; return (x + Math.cos(t) * r).toFixed(1) + "," + (y + Math.sin(t) * r).toFixed(1); }).join(" ");
const LEM = (t0, t1, a) => Array.from({ length: 25 }, (_, i) => { const t = t0 + (t1 - t0) * i / 24, d = 1 + Math.sin(t) ** 2; return (i ? "L" : "M") + (a * Math.cos(t) / d).toFixed(1) + " " + (a * Math.sin(t) * Math.cos(t) / d).toFixed(1); }).join("");
const SPIRAL = Array.from({ length: 70 }, (_, i) => { const t = i / 69 * 4.2 * Math.PI, rr = Math.exp(.18 * t); return (i ? "L" : "M") + (Math.cos(t) * rr).toFixed(1) + " " + (Math.sin(t) * rr).toFixed(1); }).join("");
const SPOKES = (x, y, r0, r1, n, col, w, off = 0) => Array.from({ length: n }, (_, i) => { const a = off + i * 2 * Math.PI / n; return `<path d="M${(x + Math.cos(a) * r0).toFixed(1)} ${(y + Math.sin(a) * r0).toFixed(1)}L${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; }).join("");
// Trésors dessinés autour de (0,0) dans un carré d'environ 44 de côté.
// Les maths suivent l'histoire : de l'entrée (préhistoire) vers le fond (temps modernes).
const ITEMS = {
  maths: [
    // Zone 1 : les premiers comptes
    { nom: "Os d'Ishango", quand: "Il y a environ 20 000 ans · Afrique",
      fiche: "Quelqu'un a gravé des encoches sur cet os, au bord d'un lac d'Afrique. C'est l'un des plus vieux objets à compter connus.",
      svg: `<g transform="rotate(-25)">${[[-16,-4],[-16,4],[16,-4],[16,4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#efe3c6" ${S}/>`).join("")}<rect x="-16" y="-4" width="32" height="8" fill="#efe3c6"/><path d="M-11.4 -4H11.4M-11.4 4H11.4" stroke="#2a170c" stroke-width="1.4"/>${[-9,-6,-3,0,3,6,9].map((x,i)=>`<path d="M${x} -4V${i%2?-1:.6}" stroke="#6b4423" stroke-width="1.1"/>`).join("")}${[-7.5,-4.5,1.5,4.5].map((x)=>`<path d="M${x} 4V1.6" stroke="#6b4423" stroke-width="1.1"/>`).join("")}</g>` },
    { nom: "Petits cailloux à compter", quand: "Depuis la préhistoire",
      fiche: "En latin, « calculus » veut dire « petit caillou ». On comptait avec des cailloux : c'est l'origine du mot « calcul » !",
      svg: `<circle cx="-5" cy="-4" r="12" fill="#a87a4a" ${S}/><ellipse cx="-5" cy="-4" rx="5" ry="4" fill="#5a3a1e"/><path d="M-13 -11Q-5 -5 3 -11" fill="none" stroke="#e8c25a" stroke-width="1.4"/>${[[9,6,"#cfc6b4"],[15,-2,"#9a9488"],[5,14,"#e4dcc8"],[15,11,"#b8b0a0"],[-6,15,"#9a9488"]].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.8" fill="${c}" ${S}/>`).join("")}` },
    { nom: "Tablette babylonienne", quand: "Vers 1800 av. J.-C. · Babylone",
      fiche: "Les Babyloniens écrivaient dans l'argile et comptaient par paquets de 60. C'est pour ça qu'une heure a 60 minutes.",
      svg: `<g transform="rotate(-8)"><rect x="-15" y="-18" width="30" height="36" rx="5" fill="#c9a06a" ${S}/><rect x="-12" y="-15" width="24" height="30" rx="3" fill="#d6b07a"/>${Array.from({length:20},(_,i)=>{const x=-9+(i%4)*5.5,y=-12.5+Math.floor(i/4)*5.6;return i%7===3?"":`<path d="M${x} ${y.toFixed(1)}l3.6 1.3l-3.6 1.3z" fill="#6b4423"/>`}).join("")}</g>` },
    // Zone 2 : Égypte et Grèce
    { nom: "Corde à 13 nœuds", quand: "Égypte antique",
      fiche: "12 espaces égaux, tendus en triangle 3-4-5, donnent un angle droit parfait. On raconte que les bâtisseurs égyptiens s'en servaient.",
      svg: `<path d="M-14 10H10L-14 -8Z" fill="#c9a25f" fill-opacity=".18" stroke="#2a170c" stroke-width="4.4" stroke-linejoin="round"/><path d="M-14 10H10L-14 -8Z" fill="none" stroke="#d9b56a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-14 6H-10V10" fill="none" stroke="#c0392b" stroke-width="1"/>${[...[0,1,2,3].map(i=>[-14+6*i,10]),...[0,1,2,3,4].map(i=>[10-4.8*i,10-3.6*i]),...[0,1,2].map(i=>[-14,-8+6*i])].map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="#8a5a2b" ${S}/>`).join("")}${[[-14,10],[10,10],[-14,-8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#6b4423" ${S}/>`).join("")}` },
    { nom: "Solides de Platon", quand: "Vers 360 av. J.-C. · Grèce",
      fiche: "Il n'existe que 5 solides dont toutes les faces sont des polygones réguliers identiques. Platon en parlait déjà.",
      svg: `<rect x="-21" y="-16" width="42" height="32" rx="4" fill="#6b4423" ${S}/><polygon points="${PG(3,6.5,-13,-7)}" fill="#e0524d" ${S}/><path d="${PG(3,6.5,-13,-7).split(" ").map((p)=>"M-13 -7L"+p.replace(","," ")).join("")}" stroke="#2a170c" stroke-width=".8"/><polygon points="${PG(6,6.5,0,-7)}" fill="#5fb3e6" ${S}/><path d="${PG(3,6.5,0,-7,90).split(" ").map((p)=>"M0 -7L"+p.replace(","," ")).join("")}" stroke="#2a170c" stroke-width=".8"/><polygon points="${PG(4,6.5,13,-7)}" fill="#ffd25e" ${S}/><path d="M6.5 -7H19.5M13 -13.5V-.5" stroke="#2a170c" stroke-width=".8"/><polygon points="${PG(5,6.5,-6.5,8)}" fill="#4aa85a" ${S}/><polygon points="${PG(5,3.2,-6.5,8,90)}" fill="none" stroke="#2a170c" stroke-width=".8"/><polygon points="${PG(6,6.5,6.5,8,0)}" fill="#b07ac4" ${S}/><polygon points="${PG(3,3.6,6.5,8)}" fill="none" stroke="#2a170c" stroke-width=".8"/>` },
    { nom: "Le livre d'Euclide", quand: "Vers 300 av. J.-C. · Alexandrie",
      fiche: "Avec une règle et un compas, Euclide démontre la géométrie dans « Les Éléments », un livre étudié pendant plus de 2 000 ans.",
      svg: `<rect x="-19" y="-14" width="18" height="24" rx="1" fill="#fff8e6" ${S}/><rect x="1" y="-14" width="18" height="24" rx="1" fill="#fff8e6" ${S}/><circle cx="-10" cy="-2" r="6" fill="none" stroke="#5b84c4" stroke-width="1.1"/><path d="M-16 -2H-4" stroke="#5b84c4" stroke-width=".8"/><path d="M4 5H16L10 -6Z" fill="none" stroke="#c0392b" stroke-width="1.1"/><rect x="-20" y="12" width="40" height="5" fill="#e8c25a" ${S}/>${Array.from({length:9},(_,i)=>`<path d="M${-16+i*4} 12v${i%2?1.6:2.6}" stroke="#2a170c" stroke-width=".7"/>`).join("")}${W2(14,-18,8,-5,"#aab2c0",1.6)}${W2(14,-18,19,-5,"#aab2c0",1.6)}<circle cx="14" cy="-18" r="2.2" fill="#d8dde4" ${S}/>` },
    // Zone 3 : de la Grèce à l'Inde
    { nom: "Presse-papiers π", quand: "Vers 250 av. J.-C. · Archimède",
      fiche: "Archimède a montré que π vaut un peu plus de 3,14. Ses chiffres après la virgule ne s'arrêtent jamais !",
      svg: `<circle r="15" fill="#cfe6f2" fill-opacity=".9" ${S}/><circle r="11" fill="#5b84c4" opacity=".22"/><text y="6.5" text-anchor="middle" font-size="19" font-weight="700" fill="#274b8a" font-family="Georgia,serif">π</text><ellipse cx="-5" cy="-8" rx="4.5" ry="2.2" fill="#fff" opacity=".85" transform="rotate(-30 -5 -8)"/>` },
    { nom: "Bâton d'Ératosthène", quand: "Vers 240 av. J.-C. · Égypte",
      fiche: "En comparant l'ombre d'un bâton dans deux villes d'Égypte, Ératosthène a calculé le tour de la Terre.",
      svg: `<circle cx="13" cy="-13" r="5" fill="#ffd25e" ${S}/>${SPOKES(13,-13,7,9.5,8,"#ffd25e",1.4)}<path d="M-6 -1L-19 15L-15 16L-2 -3Z" fill="#2a170c" opacity=".5"/><circle cx="-4" cy="-2" r="3" fill="#8a5a2b" ${S}/><circle cx="8" cy="11" r="7.5" fill="#8a8f96" ${S}/><circle cx="8" cy="11" r="4.6" fill="#3a7ec4"/><circle cx="6.5" cy="9.5" r="1.4" fill="#ffd25e"/>` },
    { nom: "Chiffres indiens et zéro", quand: "Vers 630 · Inde",
      fiche: "Nos chiffres viennent d'Inde. Le savant Brahmagupta explique comment calculer avec le zéro, le nombre qui veut dire « rien ».",
      svg: `<rect x="-19" y="-14" width="38" height="28" rx="5" fill="#9a9488" ${S}/><rect x="-15.5" y="-10.5" width="31" height="21" rx="3" fill="none" stroke="#6d675c" stroke-width="1.2"/><text x="-7" y="8" text-anchor="middle" font-size="20" font-weight="700" fill="#3a2a1a" font-family="Georgia,serif">0</text><text x="7" y="-1" text-anchor="middle" font-size="6.5" font-weight="700" fill="#3a2a1a" font-family="Georgia,serif">1 2 3</text><text x="7" y="7.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#3a2a1a" font-family="Georgia,serif">4 5 6</text>` },
    // Zone 4 : Bagdad et le Moyen Âge
    { nom: "Livre d'al-Khwarizmi", quand: "Vers 820 · Bagdad",
      fiche: "Son nom a donné le mot « algorithme », et le titre de son livre le mot « algèbre ».",
      svg: `<rect x="-15" y="-19" width="30" height="38" rx="2" fill="#2f6b5a" ${S}/><rect x="-15" y="-19" width="6" height="38" rx="1" fill="#1f4a3e" ${S}/><g transform="translate(3 0)"><rect x="-7" y="-7" width="14" height="14" fill="#e8c25a" ${S}/><rect x="-7" y="-7" width="14" height="14" fill="#e8c25a" ${S} transform="rotate(45)"/><rect x="-7" y="-7" width="14" height="14" fill="#e8c25a"/><rect x="-7" y="-7" width="14" height="14" fill="#e8c25a" transform="rotate(45)"/><circle r="3.4" fill="#2f6b5a"/></g><path d="M-4 -15H10M-4 15H10" stroke="#e8c25a" stroke-width="1"/>` },
    { nom: "Astrolabe", quand: "IXe siècle · monde arabe",
      fiche: "Les savants arabes l'ont perfectionné : en visant une étoile ou le Soleil, on trouve l'heure et on s'oriente.",
      svg: `<circle cy="-17" r="3.6" fill="none" stroke="#2a170c" stroke-width="3.4"/><circle cy="-17" r="3.6" fill="none" stroke="#d8a840" stroke-width="1.6"/><circle r="15" fill="#b8862a" ${S}/><circle r="11.5" fill="#e8c25a" ${S}/>${SPOKES(0,0,12,14.4,24,"#5a3a10",.8)}<circle cy="-3" r="6.5" fill="none" stroke="#7a5520" stroke-width="1.1"/><path d="M-11.5 0H11.5M0 -11.5V11.5" stroke="#7a5520" stroke-width=".7"/><path d="M-6 6Q0 2 6 6" fill="none" stroke="#7a5520" stroke-width=".8"/><rect x="-14" y="-1.7" width="28" height="3.4" rx="1.2" fill="#8a5a20" ${S} transform="rotate(-30)"/><circle r="2" fill="#2a170c"/>` },
    { nom: "Coquillage de Fibonacci", quand: "1202 · Italie",
      fiche: "1, 1, 2, 3, 5, 8, 13… chaque nombre est la somme des deux d'avant. On retrouve cette suite dans les spirales des pommes de pin et des coquillages.",
      svg: `<circle cy="-3" r="14.5" fill="#f3e2c2" ${S}/>${SPOKES(0,-3,11.5,13.6,10,"#d09060",2,.3)}<path d="${SPIRAL}" transform="translate(0 -3)" fill="none" stroke="#8a4a2a" stroke-width="1.6" stroke-linecap="round"/><text y="20" text-anchor="middle" font-size="6.5" font-weight="800" fill="#fff3dc" font-family="system-ui,sans-serif" paint-order="stroke" stroke="#2a170c" stroke-width="2">1 1 2 3 5 8</text>` },
    // Zone 5 : les machines à calculer
    { nom: "Boulier chinois", quand: "Chine · depuis le Moyen Âge",
      fiche: "On fait glisser des boules sur des tiges. Certains calculent encore plus vite avec un boulier qu'avec une calculatrice !",
      svg: `<rect x="-21" y="-15" width="42" height="30" rx="2" fill="#6b4423" ${S}/><rect x="-18" y="-12" width="36" height="24" fill="#3a2414"/>${[-15,-9,-3,3,9,15].map((x)=>`<path d="M${x} -12V12" stroke="#c9a25f" stroke-width=".9"/>`).join("")}<rect x="-18" y="-3.6" width="36" height="1.8" fill="#8a5a2b"/>${[-15,-9,-3,3,9,15].map((x,c)=>{const top=[1,0,0,1,0,1][c],low=[3,1,4,0,2,5][c],ys=top?[-10.2,-5.2]:[-10.2,-7.4];for(let k=0;k<5;k++)ys.push(k<low?-.2+k*2.6:10.2-(4-k)*2.6);return ys.map((y)=>`<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="2.7" ry="1.2" fill="#c0693f" stroke="#2a170c" stroke-width=".6"/>`).join("")}).join("")}` },
    { nom: "Règle à calcul", quand: "Vers 1620 · Angleterre",
      fiche: "En faisant glisser deux règles graduées, on multiplie sans poser l'opération. Les ingénieurs s'en servaient encore pour aller sur la Lune.",
      svg: `<g transform="rotate(-18)"><rect x="-22" y="-7" width="44" height="14" rx="1.5" fill="#f4efe0" ${S}/><rect x="-25" y="-2.6" width="42" height="5.2" fill="#e6dcc2" ${S}/>${Array.from({length:17},(_,i)=>`<path d="M${-20+i*2.5} -7v${i%4?1.4:2.6}M${-20+i*2.5} 7v${i%4?-1.4:-2.6}" stroke="#2a170c" stroke-width=".6"/>`).join("")}<rect x="3" y="-9" width="7" height="18" rx="1" fill="#bfe0f0" fill-opacity=".55" ${S}/><path d="M6.5 -9V9" stroke="#c0392b" stroke-width=".9"/></g>` },
    { nom: "Pascaline", quand: "1642 · France",
      fiche: "Blaise Pascal, 19 ans, invente cette machine à roues pour aider son père à faire ses comptes. Elle additionne et soustrait.",
      svg: `<rect x="-22" y="-13" width="44" height="26" rx="2" fill="#c9952e" ${S}/><rect x="-20" y="-11" width="40" height="7" rx="1" fill="#3a2414"/>${[-16,-8,0,8,16].map((x,i)=>`<rect x="${x-2.4}" y="-10" width="4.8" height="5" fill="#fff8e6"/><text x="${x}" y="-6" text-anchor="middle" font-size="4.6" font-weight="700" fill="#2a170c" font-family="monospace">${"01642"[i]}</text><circle cx="${x}" cy="4.5" r="3.6" fill="#e8c25a" ${S}/><path d="M${x} .9V8.1M${x-3.6} 4.5H${x+3.6}" stroke="#7a5520" stroke-width=".7"/><circle cx="${x}" cy="4.5" r="1" fill="#2a170c"/>`).join("")}` },
    // Zone 6 : les temps modernes
    { nom: "Cartes perforées d'Ada Lovelace", quand: "1843 · Angleterre",
      fiche: "Pour la machine de Charles Babbage, Ada Lovelace écrit ce qu'on considère comme le premier programme informatique.",
      svg: `${[[5,5,14],[1,1,6]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-17 -10H13L17 -6V10H-17Z" fill="#d9c58e" ${S}/></g>`).join("")}<g transform="translate(-3 -3) rotate(-4)"><path d="M-17 -10H13L17 -6V10H-17Z" fill="#efe0b4" ${S}/>${Array.from({length:40},(_,i)=>{const c=i%10,r=Math.floor(i/10);return (c*7+r*3)%5<2?`<rect x="${-14+c*3}" y="${-7+r*4}" width="1.6" height="2.6" fill="#2a170c"/>`:""}).join("")}</g>` },
    { nom: "Ruban de Möbius", quand: "1858 · Allemagne",
      fiche: "Un ruban tordu qui n'a qu'une seule face : une fourmi peut en faire tout le tour sans jamais passer par le bord.",
      svg: `<path d="${LEM(Math.PI/2,3*Math.PI/2,20)}" fill="none" stroke="#2a170c" stroke-width="9.5"/><path d="${LEM(Math.PI/2,3*Math.PI/2,20)}" fill="none" stroke="#3a8ac4" stroke-width="6.5"/><path d="${LEM(-Math.PI/2-.3,Math.PI/2+.3,20)}" fill="none" stroke="#2a170c" stroke-width="9.5"/><path d="${LEM(-Math.PI/2-.3,Math.PI/2+.3,20)}" fill="none" stroke="#7fc4ee" stroke-width="6.5"/><path d="${LEM(0,2*Math.PI,20)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".8" stroke-dasharray="2 2"/><circle cx="14.3" cy="6.8" r="1.4" fill="#2a170c"/><circle cx="12.2" cy="7.6" r="1.1" fill="#2a170c"/>` },
    { nom: "Calculatrice de poche", quand: "Années 1970",
      fiche: "Les premiers ordinateurs remplissaient une pièce entière. Au début des années 1970, une machine à calculer tient enfin dans la poche.",
      svg: `<rect x="-13" y="-19" width="26" height="38" rx="3" fill="#3a3f4a" ${S}/><rect x="-10" y="-16" width="20" height="8" rx="1" fill="#9fc79a" ${S}/><text x="8.5" y="-10" text-anchor="end" font-size="5" font-weight="700" fill="#1f3a1f" font-family="monospace">3.1415</text>${Array.from({length:16},(_,i)=>{const c=i%4,r=Math.floor(i/4);return `<rect x="${-10+c*5.4}" y="${-5+r*5.6}" width="4" height="4" rx="1" fill="${c===3?"#f08a2a":"#cfd4dc"}"/>`}).join("")}` },
  ],
  francais: [
    `<rect x="-24" y="-8" width="48" height="16" rx="2" fill="#6b4423" ${S}/>${Array.from({length:11},(_,i)=>`<rect x="${-22+i*4}" y="-6.5" width="3.2" height="13" fill="${["#c45a4a","#e8c25a","#5a8fc4","#6aa86a","#b07ac4","#e88a4a"][i%6]}"/>`).join("")}`,
    `<rect x="-13" y="-12" width="26" height="24" rx="8" fill="#b84a3d" ${S}/><rect x="-8" y="-6" width="16" height="14" rx="4" fill="#d9695a"/>`,
    `<rect x="-14" y="-10" width="28" height="20" rx="2" fill="#8a5a2b" ${S}/><rect x="-12" y="-7" width="11.5" height="14" fill="#fff8e6" ${S}/><rect x=".5" y="-7" width="11.5" height="14" fill="#fff8e6" ${S}/><path d="M-10 -3h7M-10 0h7M2.5 -3h7M2.5 0h7" stroke="#9a8a70" stroke-width=".9"/>`,
    `<circle cx="-6" cy="4" r="7" fill="#2a2f5a" ${S}/><circle cx="-6" cy="4" r="3" fill="#11142e"/><path d="M-4 2C4 -8 12 -12 18 -16C12 -8 8 -2 -2 4Z" fill="#fff8e6" ${S}/>`,
    `${[[-8,-4,-12],[2,2,6],[8,-8,18]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-11" y="-7" width="22" height="14" rx="1.5" fill="#f4ead2" ${S}/><path d="M-11 -7L0 1L11 -7" fill="none" stroke="#2a170c" stroke-width="1.2"/></g>`).join("")}<circle cx="10" cy="-4" r="2.6" fill="#c0392b"/>`,
    `${["#5a8fc4","#c45a4a","#6aa86a","#e8c25a"].map((c,i)=>`<rect x="${-16+(i%2)*3}" y="${8-i*7}" width="30" height="8" rx="1.5" fill="${c}" ${S}/>`).join("")}`,
  ],
  histoire: [
    `<circle cx="-12" cy="0" r="9" fill="#e4dcc8" ${S}/><circle cx="-12" cy="0" r="5" fill="none" stroke="#a89f88"/><circle cx="12" cy="-2" r="9" fill="#e4dcc8" ${S}/><circle cx="12" cy="-2" r="5" fill="none" stroke="#a89f88"/>`,
    `<g transform="rotate(25)"><ellipse rx="8" ry="14" fill="#b8582e" ${S}/><ellipse cx="-9" rx="3" ry="5" fill="none" stroke="#2a170c" stroke-width="1.6"/><ellipse cx="9" rx="3" ry="5" fill="none" stroke="#2a170c" stroke-width="1.6"/><path d="M-8 -3H8M-7 4H7" stroke="#f0c070" stroke-width="1.4"/><ellipse cy="-13" rx="4" ry="2" fill="#7a3a1e"/></g>`,
    `<g transform="rotate(-15)"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="#f1e2b8" ${S}/><circle cx="-14" r="6" fill="#e6d3a0" ${S}/><circle cx="14" r="6" fill="#e6d3a0" ${S}/><path d="M-6 -2h12M-6 2h9" stroke="#9a8a70" stroke-width="1"/></g>`,
    `<circle r="13" fill="#b9bfc9" ${S}/><rect x="-9" y="-3" width="18" height="4" rx="2" fill="#2a2f3a"/><path d="M0 -13C6 -20 12 -18 14 -12C8 -14 4 -12 0 -9Z" fill="#c0392b" ${S}/>`,
    `${W2(-14,14,14,-14,"#c9ccd4",3)}<rect x="-3" y="-3" width="6" height="6" fill="#8a5a2b" transform="rotate(45)"/><path d="M-12 -12H8V0C8 8 0 13 -2 14C-4 13 -12 8 -12 0Z" fill="#b8362d" ${S}/><path d="M-2 -10V12M-11 -1H7" stroke="#ffd25e" stroke-width="3"/>`,
    `<rect x="-17" y="-12" width="34" height="24" rx="3" fill="#8a5a2b" ${S}/><path d="M-17 -4H17" stroke="#2a170c" stroke-width="1.3"/><path d="M-9 -12V12M9 -12V12" stroke="#ffd25e" stroke-width="3"/><rect x="-3" y="-7" width="6" height="7" rx="1" fill="#ffd25e" ${S}/>`,
  ],
  geo: [
    `<circle r="14" fill="#8a5a2b" ${S}/><circle r="11" fill="#3a7ec4" ${S}/><path d="M-7 -5q4 -4 8 0t-2 6q-4 2 -6 -2zM2 1q5 -2 7 3t-4 5q-5 -2 -3 -8z" fill="#5aa65a"/><ellipse rx="4" ry="11" fill="none" stroke="#fff" stroke-opacity=".5"/>`,
    `<rect x="-20" y="-13" width="40" height="26" rx="2" fill="#e6d7a8" ${S}/><path d="M-14 7Q-6 -8 2 3T14 -6" fill="none" stroke="#c0392b" stroke-width="1.4" stroke-dasharray="3 2"/><circle cx="-14" cy="7" r="2.6" fill="#3a7ec4"/><circle cx="14" cy="-6" r="2.6" fill="#c0392b"/>`,
    `<circle r="13" fill="#c9a25f" ${S}/><circle r="10" fill="#f4ead2" ${S}/><path d="M0 -9L3 0L0 9L-3 0Z" fill="#fff" ${S}/><path d="M0 -9L3 0H-3Z" fill="#c0392b"/><circle r="1.6" fill="#2a170c"/>`,
    `<ellipse rx="20" ry="15" fill="#5aa65a" ${S}/><ellipse cx="2" cy="-1" rx="13" ry="10" fill="#9c7d46"/><ellipse cx="3" cy="-2" rx="7" ry="5" fill="#c9b49a"/><ellipse cx="4" cy="-3" rx="3" ry="2.2" fill="#fff"/>`,
    `<circle cx="-7" cy="0" r="7" fill="#3a3f4a" ${S}/><circle cx="7" cy="0" r="7" fill="#3a3f4a" ${S}/><circle cx="-7" cy="0" r="3.5" fill="#7fb8e6"/><circle cx="7" cy="0" r="3.5" fill="#7fb8e6"/><rect x="-2" y="-3" width="4" height="6" fill="#3a3f4a" ${S}/>`,
    `<rect x="-18" y="-12" width="36" height="24" rx="4" fill="#a0602e" ${S}/><path d="M-6 -12v-4h12v4" fill="none" stroke="#2a170c" stroke-width="2.4"/><circle cx="-9" cy="-3" r="4" fill="#5fb3e6"/><circle cx="6" cy="4" r="5" fill="#ffd25e"/><rect x="2" y="-8" width="9" height="6" rx="1" fill="#e0524d" transform="rotate(12 6 -5)"/>`,
  ],
  sciences: [
    `<rect x="-23" y="-9" width="46" height="18" rx="3" fill="#cfd4dc" ${S}/><circle cx="-13" r="5.5" fill="#5fd18a" ${S}/><circle cx="0" r="4.5" fill="#ff7fb0" ${S}/><circle cx="13" r="5.5" fill="#5fc7e6" ${S}/><circle cx="-14.5" cy="-1.5" r="1.4" fill="#fff"/><circle cx="11.5" cy="-1.5" r="1.4" fill="#fff"/>`,
    `<circle r="9" fill="#c0693f" ${S}/>${[0,1,2,3,4,5].map(i=>`<ellipse rx="3.4" ry="10" fill="#4aa85a" ${S} transform="rotate(${i*60}) translate(0 -4)"/>`).join("")}<circle r="3" fill="#c0693f"/>`,
    `<circle r="10" fill="#9aa3b2" ${S}/><circle r="5" fill="#2a2f3a"/><rect x="-5" y="-17" width="10" height="7" rx="2" fill="#6d7686" ${S}/>`,
    `${W2(-6,10,-14,18,"#6b4423",2)}${W2(6,10,14,18,"#6b4423",2)}<g transform="rotate(-35)"><rect x="-6" y="-20" width="12" height="32" rx="3" fill="#3a5a8a" ${S}/><rect x="-7" y="-20" width="14" height="5" rx="2" fill="#ffd25e" ${S}/></g>`,
    `<rect x="-20" y="-12" width="40" height="24" rx="3" fill="#5fb3e6" stroke="#2a170c" stroke-width="2.4"/><g transform="translate(-4 2)"><ellipse rx="6" ry="3.5" fill="#f08a2a"/><path d="M5 0l5 -4v8z" fill="#f08a2a"/><circle cx="-3" cy="-1" r=".9" fill="#2a170c"/></g><circle cx="10" cy="-6" r="2" fill="none" stroke="#fff"/><circle cx="13" cy="-1" r="1.4" fill="none" stroke="#fff"/><path d="M-16 10q3 -6 6 0" stroke="#4aa85a" stroke-width="2" fill="none"/>`,
    `${[0,60,120].map(a=>`<ellipse rx="18" ry="6" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="2" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#e0524d" ${S}/><circle cx="17" cy="2" r="2.4" fill="#5fc7e6"/><circle cx="-8" cy="-14" r="2.4" fill="#5fc7e6"/>`,
  ],
  anglais: [
    `<circle r="14" fill="#8a5a2b" ${S}/><circle r="6" fill="#fff" ${S}/><circle cx="7" r="2.2" fill="#fff" ${S}/><circle cx="-8" cy="7" r="3.2" fill="#fff" ${S}/><circle cx="-8" cy="7" r="1.6" fill="#7a4a22"/><circle cx="-7" cy="-7" r="3.2" fill="#fff" ${S}/><circle cx="-7" cy="-7" r="1.6" fill="#7a4a22"/>`,
    `<circle r="11" fill="#c8362d" ${S}/><circle r="7" fill="#9e2620" ${S}/><rect x="-5" y="-1.5" width="10" height="3" rx="1.5" fill="#2a170c"/>`,
    `<rect x="-13" y="-13" width="26" height="26" rx="2" fill="#c8362d" ${S}/><rect x="-9" y="-9" width="18" height="18" fill="#a82a22" ${S}/><circle r="3.5" fill="#ffd25e" ${S}/>`,
    `<rect x="-20" y="-9" width="40" height="18" rx="5" fill="#c8362d" ${S}/><path d="M-15 -4H15M-15 4H15" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 3"/><circle cx="19" cy="-6" r="1.6" fill="#ffd25e"/><circle cx="19" cy="6" r="1.6" fill="#ffd25e"/>`,
    `<path d="${Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return (i?"L":"M")+(Math.cos(a)*15).toFixed(1)+" "+(Math.sin(a)*15).toFixed(1)}).join("")}Z" fill="#274b8a" ${S}/>${Array.from({length:4},(_,i)=>{const a=i/8*Math.PI*2;return `<path d="M${(Math.cos(a)*15).toFixed(1)} ${(Math.sin(a)*15).toFixed(1)}L${(-Math.cos(a)*15).toFixed(1)} ${(-Math.sin(a)*15).toFixed(1)}" stroke="#2a170c" stroke-width=".9"/>`}).join("")}<circle r="2" fill="#ffd25e" ${S}/>`,
    `<circle r="14" fill="#c9a25f" ${S}/><circle r="11" fill="#fff8e6" ${S}/><path d="M0 0V-8M0 0L6 3" stroke="#2a170c" stroke-width="2" stroke-linecap="round"/>${[0,1,2,3].map(i=>`<circle cx="${(Math.cos(i*Math.PI/2)*8.5).toFixed(1)}" cy="${(Math.sin(i*Math.PI/2)*8.5).toFixed(1)}" r="1" fill="#2a170c"/>`).join("")}`,
  ],
};
// Les autres matières n'ont encore que des noms, sans fiche
const NOMS = {
  francais: ["Bibliothèque", "Fauteuil", "Pupitre et livre ouvert", "Plume et encrier", "Lettres", "Pile de livres"],
  histoire: ["Colonnes", "Amphore", "Parchemin", "Casque de chevalier", "Bouclier et épée", "Coffre"],
  geo: ["Globe", "Table de cartes", "Boussole", "Maquette de montagne", "Jumelles", "Valise"],
  sciences: ["Paillasse et fioles", "Plante", "Microscope", "Télescope", "Aquarium", "Atome"],
  anglais: ["Table à thé", "Boîte aux lettres", "Cabine téléphonique", "Bus à impériale", "Parapluie", "Horloge"],
};
for (const id in ITEMS) ITEMS[id] = ITEMS[id].map((x, k) => (typeof x === "string" ? { nom: NOMS[id][k], svg: x } : x));
const TROPHIES = {
  maths: `<circle r="14" fill="#8d8f99" ${S}/><circle r="10.5" fill="#e4ebf6"/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#5a6a8a" font-family="Georgia,serif">π</text>`,
};
const TROPHY = `<circle r="14" fill="#8d8f99" ${S}/><circle r="10" fill="#a9acb8"/><path d="${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?4.5:10;return (i?"L":"M")+(Math.cos(a)*rr).toFixed(1)+" "+(Math.sin(a)*rr).toFixed(1)}).join("")}Z" fill="#eef4ff" stroke="#7d93c0" stroke-width="1.4" stroke-linejoin="round"/>`;
const HUB_FURN = `
  <ellipse cx="2" cy="2" rx="30" ry="21" fill="#b8503f" ${S}/><ellipse cx="2" cy="2" rx="23" ry="15" fill="none" stroke="#f1d9a8" stroke-width="2" stroke-dasharray="5 3"/><ellipse cx="2" cy="2" rx="12" ry="7" fill="#d9734f"/>
  <g transform="translate(-30 -22)"><ellipse rx="17" ry="13" fill="#d9b25a" ${S}/><ellipse rx="11" ry="8" fill="#b88a3a"/>${Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2;return `<line x1="${(Math.cos(a)*12).toFixed(1)}" y1="${(Math.sin(a)*9).toFixed(1)}" x2="${(Math.cos(a)*17).toFixed(1)}" y2="${(Math.sin(a)*13).toFixed(1)}" stroke="#f0d27a" stroke-width="1.5" stroke-linecap="round"/>`}).join("")}<ellipse cx="-3" cy="-1" rx="6" ry="4" fill="#f4e6c8" ${S}/></g>
  <g transform="translate(30 -20)"><circle r="9" fill="#8a5a2b" ${S}/><circle r="6.5" fill="#6b4423"/>${[-4,0,4].map((x,i)=>`<path d="M${x-2} -1L${x+2} -1L${x} 6Z" fill="#f08a2a" ${S} transform="rotate(${(i-1)*18})"/><path d="M${x} -1l-1.6 -4M${x} -1l1.6 -4" stroke="#4aa85a" stroke-width="1.5"/>`).join("")}</g>
  <g transform="translate(32 18)"><circle r="6.5" fill="#d8dde4" ${S}/><circle r="4.2" fill="#5fb3e6"/><circle cx="-1.5" cy="-1.5" r="1.2" fill="#fff" opacity=".8"/></g>
  <g transform="translate(-34 20)"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#8a5a2b" ${S}/><circle cx="-2" cy="-1" r="2.6" fill="#fff8e6" ${S}/><circle cx="4" cy="2" r="1.6" fill="#e0524d"/></g>
  <g transform="translate(0 -42)"><circle r="7" fill="#c0693f" ${S}/>${[0,1,2,3,4].map(i=>`<ellipse rx="2.6" ry="7" fill="#5aa65a" ${S} transform="rotate(${i*72}) translate(0 -3)"/>`).join("")}<circle r="2" fill="#ffd25e"/></g>`;

/* ---------------- Terre ---------------- */
(function () {
  let h = "";
  for (let i = 0; i < 80; i++) h += `<path d="${blob(30 + R() * 70, 900 + i, 9, .25)}" transform="translate(${(R() * W).toFixed(0)} ${(R() * H).toFixed(0)})" fill="${R() > .5 ? "#331e11" : "#41281a"}" opacity=".7"/>`;
  for (let i = 0; i < 520; i++) h += `<circle cx="${(R() * W).toFixed(0)}" cy="${(R() * H).toFixed(0)}" r="${(1 + R() * 2.6).toFixed(1)}" fill="${R() > .5 ? "#2a180d" : "#4d3120"}"/>`;
  $("#earth").innerHTML = h;
})();

/* ---------------- Morceaux de décor ---------------- */
const L = { out: $("#Lout"), rim: $("#Lrim"), floor: $("#Lfloor"), hi: $("#Lhi"), peb: $("#Lpeb"), furn: $("#Lfurn"), lamp: $("#Llamp"), glow: $("#Lglow"), holes: $("#holes"), lab: $("#Llab"), fog: $("#Lfog") };
function piece(layer, x, y, html, cls = "") {
  const outer = el("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, class: "rm " + cls }, L[layer]);
  el("g", { class: "pop" }, outer, html);
  return outer;
}
function show(p, on, animate) {
  if (p.classList.contains("on") === on) return;
  const pop = p.querySelector(".pop");
  if (!animate && pop) pop.style.transition = "none";
  p.classList.toggle("on", on);
  if (!animate && pop) { p.getBoundingClientRect(); pop.style.transition = ""; }
}
function pebbles(r, seed, n) {
  const Q = rng(seed); let h = "";
  for (let i = 0; i < n; i++) {
    const a = Q() * Math.PI * 2, rr = r + (Q() - .3) * 8, s = 4 + Q() * 8, x = (Math.cos(a) * rr).toFixed(1), y = (Math.sin(a) * rr).toFixed(1);
    h += `<ellipse cx="${x}" cy="${y}" rx="${s.toFixed(1)}" ry="${(s * .7).toFixed(1)}" transform="rotate(${(Q() * 180).toFixed(0)} ${x} ${y})" fill="${["#8c6646", "#a07752", "#76563b"][i % 3]}" stroke="#24140a" stroke-width="2"/>`;
  }
  return h;
}
function lanternSvg(x, y, angDeg) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angDeg + 90).toFixed(0)}) scale(1.7)">
    <line x1="0" y1="-10" x2="0" y2="-5" stroke="#1a0d06" stroke-width="1.6"/>
    <rect x="-4.5" y="-5" width="9" height="11" rx="2" fill="#3a2414" stroke="#1a0d06" stroke-width="1.3"/>
    <rect x="-2.8" y="-3.2" width="5.6" height="7.4" rx="1" fill="#ffd25e"/>
    <path d="M-5 -5.5H5" stroke="#1a0d06" stroke-width="1.6"/></g>`;
}
// Une caverne (forme + cailloux) ; ses lanternes à part, car une zone dans le noir n'en a pas
function cave(c, cls) {
  return [
    piece("out", c.cx, c.cy, `<path d="${blob(c.r + 13, c.seed)}" fill="#1f1108"/>`),
    piece("rim", c.cx, c.cy, `<path d="${blob(c.r + 6, c.seed)}" fill="#7a4a2b"/>`),
    piece("floor", c.cx, c.cy, `<path d="${blob(c.r, c.seed)}" fill="#b07a4d"/>`, cls),
    piece("hi", c.cx, c.cy, `<circle r="${c.r * .8}" fill="url(#fhi)"/><path d="${blob(c.r, c.seed)}" fill="${c.tint}" opacity=".1"/>`, cls),
    piece("peb", c.cx, c.cy, pebbles(c.r + 4, c.seed + 5, Math.round(c.r / 9))),
  ];
}
function lamps(c, angles) {
  let lamp = "", glow = "", hole = "";
  angles.forEach((a) => {
    const rad = a * Math.PI / 180, x = Math.cos(rad) * (c.r - 2), y = Math.sin(rad) * (c.r - 2), gx = Math.cos(rad) * (c.r - 22), gy = Math.sin(rad) * (c.r - 22);
    lamp += lanternSvg(x, y, a);
    glow += `<circle class="glow" cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="70" fill="url(#lg)" opacity=".55"/>`;
    hole += `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="150" fill="url(#hole)"/>`;
  });
  return [piece("lamp", c.cx, c.cy, lamp), piece("glow", c.cx, c.cy, glow), piece("holes", c.cx, c.cy, hole)];
}

// Pièce à vivre
HUB.parts = [...cave(HUB), ...lamps(HUB, [-130, -50, 160, -20]),
  piece("furn", HUB.cx, HUB.cy, `<g transform="scale(2.3)">${HUB_FURN}</g>`),
  piece("lab", HUB.cx, HUB.cy, `<text class="lab" y="${-(HUB.r + 22)}">${HUB.nom}</text>`)];
HUB.parts.forEach((p) => show(p, true, false));

// Pièces des matières : l'entrée, puis des zones de plus en plus loin
// Emplacements des trésors dans une zone, selon leur nombre par zone
const SLOTS = { 2: [[-12, -50], [14, 48]], 3: [[-40, -40], [40, -34], [2, 46]] };
const FOG_STOPS = `<stop offset="0" stop-color="#050201" stop-opacity="0"/><stop offset=".3" stop-color="#050201" stop-opacity=".88"/><stop offset=".55" stop-color="#050201" stop-opacity="1"/>`;
ROOMS.forEach((r, i) => {
  r.entry = [...cave(r, "click"), ...lamps(r, r.dir < 0 ? [-60, 60] : [-120, 120]),
    piece("furn", r.cx, r.cy, `<g transform="scale(2.2)">${EMBLEM[r.id]}</g>`, "click"),
    piece("lab", r.cx, r.cy, `<text class="lab" y="${r.r + 34}"></text>`)];
  r.trophy = el("g", { transform: `translate(${r.cx + r.dir * 10} ${r.cy - 78})` }, L.furn, `<g class="item"><g transform="scale(1.9)">${TROPHIES[r.id] || TROPHY}</g></g>`).firstChild;
  r.trophyGlow = el("g", { class: "item" }, L.glow, `<circle class="plat" cx="${r.cx + r.dir * 10}" cy="${r.cy - 78}" r="60" fill="url(#pg)"/>`);
  const slots = SLOTS[r.per], sc = r.per > 2 ? 1.5 : 1.75;
  r.zones.forEach((z, k) => {
    const p = k ? r.zones[k - 1] : r, dx = z.cx - p.cx, dy = z.cy - p.cy, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    z.tint = r.tint;
    z.shape = cave(z, "click");
    if (k < r.nz) {
      z.lights = lamps(z, [r.lampAngles ? r.lampAngles[k] : k % 2 ? 90 + r.dir * 20 : -90 - r.dir * 20]);
      z.items = slots.map((s, j) => {
        const idx = k * r.per + j, x = z.cx + s[0] * r.dir, y = z.cy + s[1];
        const it = el("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, L.furn, `<g class="item tr"><g transform="scale(${sc})">${ITEMS[r.id][idx].svg}</g></g>`).firstChild;
        it.pos = [x, y];
        it.addEventListener("click", (e) => {
          if (justDragged) return;
          e.stopPropagation();
          showFiche(r, idx);
          goTo(r.id + "z" + k + j, null);
          setFollow(true);
        });
        return it;
      });
    }
    // Le noir : posé sur la première zone pas encore éclairée, il commence juste après le centre de la zone d'avant.
    // Il suit la direction de la pièce, ce qui marche aussi quand elle tourne.
    const gid = `fg-${r.id}-${k}`;
    el("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", x1: p.cx + ux * 30, y1: p.cy + uy * 30, x2: p.cx + ux * 930, y2: p.cy + uy * 930 }, $("defs"), FOG_STOPS);
    z.fog = el("path", { class: "zfog", d: blob(p.r + 13, p.seed, 14, .1, p.cx, p.cy) + blob(z.r + 13, z.seed, 14, .1, z.cx, z.cy), fill: `url(#${gid})` }, L.fog);
  });
});

/* ---------------- Galeries ---------------- */
function curve(a, b, bend) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  return `M${f(a)}Q${f([mx - dy / len * bend, my + dx / len * bend])} ${f(b)}`;
}
const segs = [];
function tunnel(d, w, on, from, to, opts = {}) {
  const s = { d, w, on, from, to, active: false, paths: [] };
  for (const [layer, ww, col, op] of [["out", w + 26, "#1f1108", 1], ["rim", w + 12, "#7a4a2b", 1], ["floor", w, "#b07a4d", 1], ["hi", w * .45, "#c99460", .45]])
    s.paths.push(el("path", { d, fill: "none", stroke: col, "stroke-width": ww, "stroke-linecap": "round", opacity: op, class: "tun" }, L[layer]));
  s.L = s.paths[0].getTotalLength() + 2;
  s.paths.forEach((p) => { p.style.strokeDasharray = s.L; p.style.strokeDashoffset = s.L; });
  const fp = s.paths[2], Q = rng(Math.round(s.L)); let peb = "";
  for (let l = 40; l < s.L - 40; l += 55) {
    if (Q() < .45) continue;
    const p = fp.getPointAtLength(l), q = fp.getPointAtLength(l + 1), nx = -(q.y - p.y), ny = q.x - p.x, side = Q() < .5 ? -1 : 1, sz = 4 + Q() * 6;
    peb += `<ellipse cx="${(p.x + nx * side * (w / 2 + 4)).toFixed(1)}" cy="${(p.y + ny * side * (w / 2 + 4)).toFixed(1)}" rx="${sz.toFixed(1)}" ry="${(sz * .7).toFixed(1)}" fill="${["#8c6646", "#a07752", "#76563b"][Math.floor(Q() * 3)]}" stroke="#24140a" stroke-width="2"/>`;
  }
  s.extra = [el("g", { class: "sg" }, L.peb, peb)];
  if (opts.lamp) {
    const p = fp.getPointAtLength(s.L - 60), q = fp.getPointAtLength(s.L - 59), nx = -(q.y - p.y), ny = q.x - p.x;
    const gx = p.x + nx * (w / 2 - 14), gy = p.y + ny * (w / 2 - 14);
    s.extra.push(el("g", { class: "sg" }, L.lamp, lanternSvg(p.x + nx * (w / 2 + 3), p.y + ny * (w / 2 + 3), Math.atan2(ny, nx) * 180 / Math.PI)));
    s.extra.push(el("g", { class: "sg" }, L.glow, `<circle class="glow" cx="${gx}" cy="${gy}" r="60" fill="url(#lg)" opacity=".5"/>`));
    s.extra.push(el("g", { class: "sg" }, L.holes, `<circle cx="${gx}" cy="${gy}" r="120" fill="url(#hole)"/>`));
  }
  segs.push(s);
  return s;
}
const entrance = tunnel(curve([900, 1580], SP.H, 18), 84, () => true, null, "H");
[30, -40, 35, -30].forEach((b, i) => tunnel(curve(SP[SPINE[i]], SP[SPINE[i + 1]], b), 72, () => spineOn(i), SPINE[i], SPINE[i + 1], { lamp: true }));
ROOMS.forEach((r, i) => tunnel(curve(SP[SPINE[r.at]], [r.cx, r.cy], r.bend), 62, () => st[i].open, SPINE[r.at], r.id));

/* Lumière du jour qui entre par le bas */
(function () {
  const g = L.glow;
  el("path", { d: entrance.d, fill: "none", stroke: "url(#dayline)", "stroke-width": 84 }, g);
  el("path", { class: "ray", d: "M872 1500L928 1500L1020 1150L780 1150Z", fill: "url(#dayline)", opacity: ".5" }, g);
  el("path", { class: "ray", d: "M888 1500L914 1500L970 1120L860 1150Z", fill: "url(#dayline)", opacity: ".6", style: "animation-delay:-3s" }, g);
  let motes = "";
  for (let i = 0; i < 16; i++) motes += `<circle class="mote" cx="${(870 + R() * 60).toFixed(0)}" cy="${(1440 + R() * 60).toFixed(0)}" r="${(1 + R() * 1.6).toFixed(1)}" fill="#fff6d2" style="animation-delay:${(-R() * 7).toFixed(2)}s;animation-duration:${(5 + R() * 4).toFixed(1)}s"/>`;
  el("g", {}, g, motes);
  el("ellipse", { cx: 900, cy: 1500, rx: 200, ry: 260, fill: "url(#hole)" }, L.holes);
})();

/* ---------------- Racines ---------------- */
(function () {
  const O = [], F = [], Hh = [];
  function grow(x, y, ang, len, w, Q, depth) {
    const steps = Math.max(2, Math.round(len / 16)), pts = [[x, y]];
    let a = ang, px = x, py = y;
    for (let i = 0; i < steps; i++) { a += (Q() - .5) * .55; px += Math.cos(a) * len / steps; py += Math.sin(a) * len / steps; pts.push([px, py]); }
    for (let i = 0; i < steps; i++) {
      const ww = Math.max(.8, w * (1 - i / steps * .6)), d = `M${f(pts[i])}L${f(pts[i + 1])}`;
      O.push(`<path d="${d}" stroke-width="${(ww + 4).toFixed(1)}"/>`);
      F.push(`<path d="${d}" stroke-width="${ww.toFixed(1)}"/>`);
      if (ww > 4) Hh.push(`<path d="${d}" stroke-width="${(ww * .28).toFixed(1)}"/>`);
    }
    if (w > 2.5 && depth < 4) {
      const nb = (Q() < .7 ? 1 : 0) + (w > 12 ? 1 : 0);
      for (let b = 0; b < nb; b++) {
        const j = 1 + Math.floor(Q() * (steps - 1)), side = Q() < .5 ? -1 : 1;
        grow(pts[j][0], pts[j][1], a + side * (.45 + Q() * .6), len * (.4 + Q() * .3), w * (.45 + Q() * .15), Q, depth + 1);
      }
    }
  }
  const Q = rng(77), deg = Math.PI / 180;
  [[240, -20, 80, 380, 22], [1060, -20, 100, 320, 18], [1500, -20, 85, 340, 18], [620, -20, 95, 200, 12], [-20, 880, 8, 170, 11], [1820, 1150, 192, 160, 11], [1820, 560, 182, 180, 12], [-20, 300, 4, 160, 11]]
    .forEach(([x, y, a, l, w]) => grow(x, y, a * deg, l, w, Q, 0));
  const anchors = [HUB, ...ROOMS, ...ROOMS.flatMap((r) => r.zones.slice(0, r.nz))];
  anchors.forEach((c) => {
    for (let i = 0; i < 2; i++) {
      const a = c === HUB ? (-150 + i * 100 + Q() * 20) * deg : (i ? 60 + Q() * 60 : -120 + Q() * 60) * deg;
      grow(c.cx + Math.cos(a) * (c.r + 50), c.cy + Math.sin(a) * (c.r + 50), a + Math.PI + (Q() - .5) * .7, 50 + c.r * (.3 + Q() * .2), 7 + Q() * 2, Q, 2);
    }
  });
  segs.slice(1).forEach((s) => {
    const fp = s.paths[2], p = fp.getPointAtLength(s.L * (.3 + Q() * .4)), q = fp.getPointAtLength(s.L * .5 + 1);
    const ang = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2 * (Q() < .5 ? 1 : -1);
    if (Q() < .5) grow(p.x - Math.cos(ang) * 60, p.y - Math.sin(ang) * 60, ang, 80, 5, Q, 3);
  });
  $("#LrootO").innerHTML = O.join(""); $("#LrootF").innerHTML = F.join(""); $("#LrootH").innerHTML = Hh.join("");
})();

/* ---------------- Graphe de déplacement ---------------- */
const N = {};
const node = (id, x, y, on) => (N[id] = { id, x, y, on: on || (() => true), adj: [] });
const edge = (a, b) => { N[a].adj.push(b); N[b].adj.push(a); };
node("H", ...SP.H);
const HUB_SPOTS = [[-62, -40], [62, -28], [58, 36], [-62, 36], [0, 8], [10, -80]];
HUB_SPOTS.forEach((p, i) => node("H" + i, SP.H[0] + p[0], SP.H[1] + p[1]));
HUB_SPOTS.forEach((_, i) => { edge("H", "H" + i); edge("H" + i, "H" + ((i + 1) % HUB_SPOTS.length)); });
for (let i = 1; i < 5; i++) node(SPINE[i], ...SP[SPINE[i]], () => spineOn(i - 1));
ROOMS.forEach((r, i) => {
  const on = () => st[i].open;
  node(r.id, r.cx, r.cy, on);
  [[-40, -38], [36, -40], [40, 40], [-40, 40]].forEach((p, k) => { node(r.id + "e" + k, r.cx + p[0], r.cy + p[1], on); edge(r.id, r.id + "e" + k); });
  node(r.id + "t", r.cx + r.dir * 10, r.cy - 40, () => st[i].platine); edge(r.id, r.id + "t");
  let prev = r.id;
  r.zones.slice(0, r.nz).forEach((z, k) => {
    const zon = () => st[i].open && zonesOf(i) > k, id = r.id + "z" + k;
    node(id, z.cx, z.cy, zon); edge(prev, id); prev = id;
    SLOTS[r.per].forEach((s, j) => { node(id + j, z.cx + s[0] * r.dir, z.cy + s[1] * .5, zon); edge(id, id + j); });
  });
});
segs.forEach((s, si) => {
  const fp = s.paths[2], n = Math.max(2, Math.round(s.L / 45));
  let prev = s.from;
  const start = s === entrance ? 3 : 1;
  for (let k = start; k < n; k++) {
    const p = fp.getPointAtLength(s.L * k / n);
    if (p.y > 1470) continue;
    const id = `t${si}_${k}`;
    node(id, p.x, p.y, s.on);
    if (prev) edge(prev, id);
    prev = id;
  }
  edge(prev, s.to);
  if (s === entrance) N[`t${si}_${start}`].isDoor = true;
});
const DOOR = Object.values(N).find((n) => n.isDoor).id;
function bfs(a, b) {
  if (a === b) return [];
  const prev = { [a]: null }, q = [a];
  while (q.length) {
    const c = q.shift();
    if (c === b) break;
    for (const n of N[c].adj) if (!(n in prev) && N[n].on()) { prev[n] = c; q.push(n); }
  }
  if (!(b in prev)) return [];
  const path = []; for (let c = b; c !== a; c = prev[c]) path.unshift(c);
  return path;
}

/* ---------------- Gribouille ---------------- */
$("#gbrot").innerHTML = `<g transform="scale(2)">
  <ellipse cx="1" cy="4" rx="13" ry="17" fill="#000" opacity=".3"/>
  <ellipse class="fa" cx="-8.5" cy="-5" rx="3.3" ry="4.6" fill="#e8a39a" ${S}/><ellipse class="fb" cx="8.5" cy="-5" rx="3.3" ry="4.6" fill="#e8a39a" ${S}/>
  <ellipse class="fb" cx="-8" cy="11" rx="3.3" ry="4.6" fill="#e8a39a" ${S}/><ellipse class="fa" cx="8" cy="11" rx="3.3" ry="4.6" fill="#e8a39a" ${S}/>
  <g class="bodyg">
    <ellipse cx="0" cy="3" rx="11.5" ry="15" fill="#b9783f" ${S}/>
    <ellipse cx="0" cy="-2" rx="6" ry="7" fill="#e9c9a0" opacity=".55"/>
    <rect x="-6.8" y="3" width="13.6" height="11" rx="3.2" fill="#3a9db0" ${S}/><rect x="-5" y="8" width="10" height="5" rx="2" fill="#2f8697" ${S}/>
    <g class="headg">
      <ellipse cx="-8.5" cy="-10" rx="3.8" ry="2.9" fill="#e8a39a" ${S} transform="rotate(-25 -8.5 -10)"/><ellipse cx="8.5" cy="-10" rx="3.8" ry="2.9" fill="#e8a39a" ${S} transform="rotate(25 8.5 -10)"/>
      <ellipse cx="0" cy="-12" rx="9" ry="8.6" fill="#b9783f" ${S}/>
      <ellipse cx="0" cy="-15.5" rx="3.6" ry="6.2" fill="#f3e3c4"/>
      <circle cx="-5.2" cy="-15" r="1.5" fill="#2b1a10"/><circle cx="5.2" cy="-15" r="1.5" fill="#2b1a10"/>
      <ellipse cx="0" cy="-20.2" rx="2.2" ry="1.6" fill="#ea8a8a"/>
    </g>
  </g></g>`;
const gb = $("#gb"), gbrot = $("#gbrot"), gbHole = $("#gbHole");
const START = [SP.H[0] - 62, SP.H[1] - 40];
const g = { x: START[0], y: START[1], ang: 30, at: "H0", path: [], wait: 1.5, mode: "sniff", goal: null, planned: true, say: null };

const bub = $("#bub"), bubRect = bub.querySelector("rect"), bubText = bub.querySelector("text");
let bubTimer = 0;
function say(text, ms = 2400) {
  const w = Math.max(42, [...text].length * 8.6 + 22);
  bubRect.setAttribute("x", -w / 2); bubRect.setAttribute("y", -28); bubRect.setAttribute("width", w); bubRect.setAttribute("height", 30);
  bubText.setAttribute("y", -8); bubText.textContent = text;
  bub.setAttribute("opacity", 1); bubTimer = ms / 1000;
}
function fx(x, y, n, colors, spread, text, size = 18) {
  const layer = $("#fx");
  for (let i = 0; i < n; i++) {
    const e = document.createElementNS(NS, text ? "text" : "circle");
    if (text) { e.textContent = text; e.setAttribute("font-size", size); e.setAttribute("text-anchor", "middle"); e.setAttribute("x", x); e.setAttribute("y", y); }
    else { e.setAttribute("r", 3 + Math.random() * 5); e.setAttribute("fill", colors[i % colors.length]); e.setAttribute("cx", x); e.setAttribute("cy", y); }
    layer.appendChild(e);
    const a = Math.random() * Math.PI * 2, d = spread * (.4 + Math.random() * .6);
    const dx = Math.cos(a) * d + (text && !spread ? (Math.random() - .5) * 36 : 0), dy = Math.sin(a) * d - (text && !spread ? 46 + Math.random() * 20 : 0);
    const an = e.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${dx}px,${dy}px)`, opacity: 0 }], { duration: 1000 + Math.random() * 600, easing: "ease-out" });
    an.onfinish = () => e.remove();
  }
}
const HUB_THINK = ["Miam, une carotte !", "Zzz…", "Wheek !", "On est bien chez soi"];
function pickTarget() {
  const c = [];
  HUB_SPOTS.forEach((_, i) => c.push(["H" + i, anyRoom() ? .8 : 2]));
  c.push([DOOR, .6]);
  ROOMS.forEach((r, i) => {
    if (!st[i].open) return;
    for (let k = 0; k < 4; k++) c.push([r.id + "e" + k, .7]);
    for (let k = 0; k < zonesOf(i); k++) for (let j = 0; j < r.per; j++) c.push([r.id + "z" + k + j, 1.2]);
    if (st[i].platine) c.push([r.id + "t", 1]);
  });
  const list = c.filter((x) => x[0] !== g.at && N[x[0]].on());
  let t = list.reduce((s, x) => s + x[1], 0) * Math.random();
  for (const x of list) { t -= x[1]; if (t <= 0) return x[0]; }
  return list[0][0];
}
function startNext() {
  g.mode = "";
  if (g.goal) { g.path = bfs(g.at, g.goal); g.planned = true; if (!g.path.length) g.goal = null; }
  else g.path = bfs(g.at, pickTarget());
  if (!g.path.length) g.wait = 1;
}
function arrive() {
  const roomIdx = ROOMS.findIndex((r) => g.at.startsWith(r.id));
  if (g.say) { say(g.say, 2800); g.say = null; g.mode = "sniff"; g.wait = 3.2; return; }
  g.mode = Math.random() < .55 ? "sniff" : "";
  g.wait = 1.4 + Math.random() * 2.6;
  if (g.at === DOOR) { say("Ça sent l'herbe…", 2600); g.mode = "sniff"; }
  else if (roomIdx >= 0 && /z\d$/.test(g.at) && zonesOf(roomIdx) === +g.at.slice(-1) + 1 && Math.random() < .5) say("Il y a quoi au fond ?");
  else if (roomIdx >= 0 && Math.random() < .35) { const th = ROOMS[roomIdx].think; say(th[Math.floor(Math.random() * th.length)]); }
  else if (g.at.startsWith("H") && Math.random() < .3) say(HUB_THINK[Math.floor(Math.random() * HUB_THINK.length)]);
}
function goTo(id, text) {
  g.goal = id; g.planned = false; g.say = text;
  if (!g.path.length) g.wait = Math.min(g.wait, .2);
}

/* ---------------- Caméra ---------------- */
const svg = $("#svg"), world = $("#world"), followBtn = $("#follow");
function resize() {
  const w = root.clientWidth || 420, h = root.clientHeight || 756;
  VW = Math.min(W, VH * w / h);
  svg.setAttribute("viewBox", `0 0 ${VW.toFixed(1)} ${VH}`);
}
resize();
const cam = { x: SP.H[0] - VW / 2, y: H - VH, follow: true, flight: null, idle: 0 };
let drag = null, justDragged = false;
function setFollow(v) { cam.follow = v; cam.idle = 0; followBtn.classList.toggle("hide", v); }
function flyTo(x, y, t) { cam.flight = { x, y, t }; cam.follow = false; followBtn.classList.add("hide"); }
svg.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false }; });
const onMove = (e) => {
  if (!drag) return;
  const k = VW / svg.clientWidth, dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; svg.classList.add("drag"); setFollow(false); cam.flight = null; }
  if (drag.moved) { cam.x = drag.cx - dx * k; cam.y = drag.cy - dy * k; cam.idle = 0; }
};
const onUp = () => {
  if (drag && drag.moved) { justDragged = true; setTimeout(() => (justDragged = false), 0); }
  drag = null; svg.classList.remove("drag");
};
window.addEventListener("pointermove", onMove);
window.addEventListener("pointerup", onUp);
window.addEventListener("pointercancel", onUp);
window.addEventListener("resize", resize);
followBtn.onclick = () => { setFollow(true); cam.flight = null; };
function clampCam() { cam.x = Math.max(0, Math.min(W - VW, cam.x)); cam.y = Math.max(0, Math.min(H - VH, cam.y)); }

/* ---------------- Boucle ---------------- */
let last = 0;
function tick(t) {
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (bubTimer > 0) { bubTimer -= dt; if (bubTimer <= 0) bub.setAttribute("opacity", 0); }
  if (g.wait > 0) {
    g.wait -= dt;
    if (g.wait <= 0) startNext();
  } else if (g.path.length) {
    const T = N[g.path[0]], dx = T.x - g.x, dy = T.y - g.y, dist = Math.hypot(dx, dy), step = 95 * dt;
    if (dist > 0.5) {
      const diff = ((Math.atan2(dx, -dy) * 180 / Math.PI - g.ang + 540) % 360) - 180;
      g.ang += diff * (1 - Math.exp(-dt * 10));
    }
    if (dist <= step) {
      g.x = T.x; g.y = T.y; g.at = T.id; g.path.shift();
      if (g.goal && !g.planned) { g.path = bfs(g.at, g.goal); g.planned = true; }
      if (!g.path.length) { if (g.goal && g.at === g.goal) g.goal = null; arrive(); }
    } else { g.x += dx / dist * step; g.y += dy / dist * step; }
  } else startNext();

  const walking = g.wait <= 0 && g.path.length > 0;
  gb.setAttribute("transform", `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)})`);
  gbrot.setAttribute("transform", `rotate(${g.ang.toFixed(1)})`);
  gbrot.setAttribute("class", walking ? "walking" : g.mode === "sniff" ? "sniff" : "");
  gbHole.setAttribute("cx", g.x.toFixed(1)); gbHole.setAttribute("cy", g.y.toFixed(1));
  bub.setAttribute("transform", `translate(${g.x.toFixed(1)} ${(g.y - 44).toFixed(1)})`);

  let target = null;
  if (cam.flight) { target = [cam.flight.x - VW / 2, cam.flight.y - VH / 2]; cam.flight.t -= dt; if (cam.flight.t <= 0) { cam.flight = null; setFollow(true); } }
  else if (cam.follow) target = [g.x - VW / 2, g.y - VH * .5];
  else if (!drag) { cam.idle += dt; if (cam.idle > 7) setFollow(true); }
  if (target && !drag) { const k = 1 - Math.exp(-dt * (cam.flight ? 2.5 : 2)); cam.x += (target[0] - cam.x) * k; cam.y += (target[1] - cam.y) * k; }
  clampCam();
  world.setAttribute("transform", `translate(${(-cam.x).toFixed(1)} ${(-cam.y).toFixed(1)})`);
  requestAnimationFrame(tick);
}

/* ---------------- État ---------------- */
function sync(animate, stagger) {
  let fresh = 0;
  segs.forEach((s) => {
    const on = s.on();
    if (on === s.active) return;
    s.active = on;
    if (on) fresh++;
    s.paths.forEach((p) => {
      p.classList.toggle("on", on);
      if (on && animate) requestAnimationFrame(() => requestAnimationFrame(() => (p.style.strokeDashoffset = 0)));
      else { p.style.transition = "none"; p.style.strokeDashoffset = on ? 0 : s.L; p.getBoundingClientRect(); p.style.transition = ""; }
    });
    s.extra.forEach((e) => e.classList.toggle("on", on));
  });
  const delay = animate && fresh ? 800 : 0;
  setTimeout(() => {
    ROOMS.forEach((r, i) => {
      const s = st[i], wasOpen = r.entry[0].classList.contains("on");
      r.entry.forEach((p) => show(p, s.open, animate));
      r.entry.at(-1).querySelector("text").textContent = `${r.nom} · ${s.stars} ★`;
      if (s.open && !wasOpen && animate) fx(r.cx, r.cy, 22, ["#8a6a45", "#5a4026", "#c9a86a"], 120);
      const z = zonesOf(i), n = items(i);
      r.zones.forEach((zone, k) => {
        zone.shape.forEach((p) => show(p, s.open && k <= z, animate));
        if (!animate) zone.fog.style.transition = "none";
        zone.fog.classList.toggle("on", s.open && k === z);
        if (!animate) { zone.fog.getBoundingClientRect(); zone.fog.style.transition = ""; }
        if (zone.lights) zone.lights.forEach((p) => show(p, s.open && k < z, animate));
        if (zone.items) zone.items.forEach((it, j) => {
          const idx = k * r.per + j, on = s.open && idx < n;
          if (on === it.classList.contains("on")) return;
          if (!on || !animate) { it.style.transition = "none"; it.classList.toggle("on", on); it.getBoundingClientRect(); it.style.transition = ""; return; }
          const wait = (stagger || 0) + (idx - (stagger ? r._prevN : 0)) * 450;
          setTimeout(() => {
            it.classList.add("on");
            fx(it.pos[0], it.pos[1], 7, [], 40, "✨", 16);
          }, Math.max(0, wait));
        });
      });
      [r.trophy, r.trophyGlow].forEach((e) => e.classList.toggle("on", s.open && s.platine));
    });
  }, delay);
  $("#hudRooms").textContent = `Pièces ${1 + st.filter((s) => s.open).length} / 7`;
  $("#hudStars").textContent = `★ ${st.reduce((a, s) => a + s.stars, 0)}`;
  $("#hint").classList.toggle("gone", anyRoom());
}

/* Actions */
function finishLesson(i) {
  if (st[i].open) return;
  st[i].open = true;
  flyTo(ROOMS[i].cx, ROOMS[i].cy, 2.6);
  sync(true);
  setTimeout(() => goTo(ROOMS[i].id + "e0", "Une nouvelle pièce !"), 1500);
}
function control(i, gain, platine) {
  const r = ROOMS[i], s = st[i];
  const n0 = items(i), z0 = zonesOf(i), p0 = s.platine;
  s.stars += gain; if (platine) s.platine = true;
  const n1 = items(i), z1 = zonesOf(i);
  r._prevN = n0;
  if (z1 > z0) {
    const zone = r.zones[z1 - 1];
    flyTo(zone.cx - r.dir * 40, zone.cy, 3.2);
    sync(true, 900);
    setTimeout(() => goTo(r.id + "z" + (z1 - 1), "Une nouvelle zone !"), 1700);
  } else if (n1 > n0) {
    const k = Math.ceil(n1 / r.per) - 1, zone = r.zones[k];
    flyTo(zone.cx, zone.cy, 2.4);
    sync(true, 500);
    setTimeout(() => goTo(r.id + "z" + k + ((n1 - 1) % r.per), "Un nouveau trésor !"), 1200);
  } else {
    sync(true);
  }
  if (platine && !p0) {
    setTimeout(() => { fx(r.cx + r.dir * 10, r.cy - 78, 10, [], 70, "✦", 20); if (n1 === n0) { flyTo(r.cx, r.cy, 2.4); goTo(r.id + "t", "Une étoile de platine !"); } }, 600);
  } else if (n1 === n0) {
    const next = r.seuils.find((t) => t > s.stars);
    say(next ? `Encore ${next - s.stars} ★ pour un trésor !` : "Bravo !", 2600);
  }
}

ROOMS.forEach((r, i) => {
  const parts = [...r.entry, ...r.zones.flatMap((z) => z.shape)].filter((p) => p.classList.contains("click"));
  parts.forEach((p) => p.addEventListener("click", () => {
    if (justDragged || !st[i].open) return;
    const z = zonesOf(i);
    goTo(z ? r.id + "z" + Math.floor(Math.random() * z) + Math.floor(Math.random() * r.per) : r.id + "e" + Math.floor(Math.random() * 4), null);
    setFollow(true);
  }));
});
/* Fiche d'un trésor */
const fiche = $("#fiche");
let ficheTimer = 0;
function showFiche(r, idx) {
  const t = ITEMS[r.id][idx];
  fiche.innerHTML = `<span class="seuil">${r.seuils[idx]} ★</span><b>${t.nom}</b>${t.quand ? `<i>${t.quand}</i>` : ""}${t.fiche ? `<p>${t.fiche}</p>` : ""}`;
  fiche.classList.add("on");
  clearTimeout(ficheTimer); ficheTimer = setTimeout(hideFiche, 9000);
}
function hideFiche() { fiche.classList.remove("on"); }
fiche.onclick = hideFiche;
svg.addEventListener("click", () => { if (!justDragged) hideFiche(); });
gb.addEventListener("click", (e) => {
  if (justDragged) return;
  e.stopPropagation();
  say("Wheek wheek !", 1800); fx(g.x, g.y - 30, 4, [], 0, "❤️");
  g.wait = 2.2; g.path = []; g.mode = "sniff"; g.goal = null;
});

/* ---------------- Progression de l'élève ---------------- */
// Les changements sont joués l'un après l'autre : pièce creusée, puis trésors, zone, platine.
let queue = [], busy = false;
function runQueue() {
  if (busy || !queue.length) return;
  busy = true;
  const ms = queue.shift()();
  setTimeout(() => { busy = false; runQueue(); }, ms);
}
function apply(target, animate) {
  const want = ROOMS.map((r) => target[r.subject] || { open: false, stars: 0, platine: false });
  queue = [];
  // Recul (outils de debug, autre compte) ou premier affichage : sans animation.
  const recul = want.some((w, i) => w.stars < st[i].stars || (!w.open && st[i].open) || (!w.platine && st[i].platine));
  if (!animate || recul) {
    want.forEach((w, i) => Object.assign(st[i], w));
    sync(false);
    return;
  }
  want.forEach((w, i) => {
    if (w.open && !st[i].open) queue.push(() => { finishLesson(i); return 3400; });
    if (w.stars > st[i].stars || (w.platine && !st[i].platine)) {
      queue.push(() => {
        const gain = w.stars - st[i].stars;
        if (!st[i].open) { st[i].open = true; sync(false); }
        control(i, gain, w.platine && !st[i].platine);
        return 4000;
      });
    }
  });
  runQueue();
}

sync(false);
requestAnimationFrame(tick);

return {
  apply,
  destroy() {
    dead = true;
    timers.forEach((id) => window.clearTimeout(id));
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("resize", resize);
    root.innerHTML = "";
  },
};
}
