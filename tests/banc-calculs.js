/* Banc d'essai des métrés de Plan Chantier — « node tests/banc-calculs.js ».
   Le noyau de calcul est pris tel quel dans index.html (utilitaires, bibliothèque d'objets, métrés),
   sans charger l'interface. A : valeurs calculées à la main ; B : double calcul ; C : cohérence.
   Un seul cas faux = code de sortie 1. PLAN_FAUX=1 fausse un cas exprès. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a = html.indexOf("const APP_VERSION = '"), b = html.indexOf('\n', html.indexOf('function metreOf(o)'));
if (a < 0 || b < 0) { console.error('Noyau de calcul introuvable dans index.html'); process.exit(1); }
const ctx = {console}; vm.createContext(ctx);
vm.runInContext(html.slice(a, b) + '\n;this.T = {K, P, meas, metreOf, CAT, APP_VERSION, polyArea, polyLen};', ctx);
const T = ctx.T, FAUX = process.env.PLAN_FAUX === '1';
let ok = 0, ko = 0; const echecs = [];
function cas(g, nom, obtenu, attendu, tol) {
  const bon = typeof attendu === 'number' ? Math.abs(obtenu - attendu) <= (tol ?? 1e-6) : JSON.stringify(obtenu) === JSON.stringify(attendu);
  if (bon) ok++; else { ko++; echecs.push(`${g} ${nom}`); }
  console.log(`  ${bon ? '✔' : '✘'} ${g} ${nom}${bon ? '' : ` — obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`}`);
}
const ligne = (o, debut) => { const r = T.metreOf(o).find((x) => x[0].startsWith(debut)); return r ? r[1] : null; };

console.log('A. Métrés calculés à la main');
/* Filtre planté vertical 5 × 3 m, talus 1/1, revanche 0,30 m, couches 0,40 + 0,20 + 0,20 m.
   Section à la profondeur z : (5 − 2z) × (3 − 2z). Volume = formule des trois niveaux (exacte ici).
   Gravillon (0 → 0,40) : 0,4/6 × (15 + 4 × 4,6 × 2,6 + 4,2 × 2,2) = 4,805 m³
   Terrassement (−0,30 → 0,80) : 1,1/6 × (5,6 × 3,6 + 4 × 4,5 × 2,5 + 3,4 × 1,4) = 12,819 m³
   Bâche : fond 3,4 × 1,4 + talus 1,1 × √2 = 1,556 m + ancrage 0,5 → (3,4 + 3,111 + 1) × (1,4 + 3,111 + 1) = 41,40 m² */
const fv = {kind: 'filtre_v', x: 0, y: 0, w: 5, h: 3, props: {}};
cas('A1', 'Filtre vertical : surface 15 m²', ligne(fv, 'Surface filtre'), 15);
cas('A2', 'Filtre vertical : terrassement 12,82 m³', ligne(fv, 'Terrassement filtre'), FAUX ? 13 : 12.819, 0.001);
cas('A3', 'Gravillon 2/6 : 4,805 m³', ligne(fv, 'Gravillon 2/6'), 4.805, 0.001);
cas('A4', 'Gravier 6/10 : 0,2/6 × (9,24 + 4 × 8 + 6,84) = 1,603 m³', ligne(fv, 'Gravier 6/10'), 1.603, 0.001);
cas('A5', 'Gravier 20/40 : 0,2/6 × (6,84 + 4 × 5,76 + 4,76) = 1,155 m³', ligne(fv, 'Gravier 20/40'), 1.155, 0.001);
cas('A6', 'Bâche EPDM : 41,40 m²', ligne(fv, 'Bâche EPDM'), 41.397, 0.001);
cas('A7', 'Roseaux : 4 plants/m² × 15 m² = 60', ligne(fv, 'Plants de roseaux'), 60);
cas('A8', 'Drains de collecte : 2 × 5 m = 10 ml', ligne(fv, 'Drain de collecte'), 10);
/* Canalisation PVC DN110 : 10 m + 5 m ; tranchée 0,40 × 0,80 m ; sable = L × (0,40 × (0,20 + 0,11) − π × 0,11²/4) */
const cn = {kind: 'canal', pts: [[0, 0], [10, 0], [10, 5]], props: {}};
cas('A9', 'Canalisation : longueur 15 ml', ligne(cn, 'Tube PVC'), 15);
cas('A10', 'Tranchée : 15 × 0,40 × 0,80 = 4,80 m³', ligne(cn, 'Terrassement tranchée'), 4.8);
cas('A11', 'Sable d’enrobage : 15 × (0,124 − 0,0095) = 1,717 m³', ligne(cn, 'Sable'), 1.7175, 0.0005);
/* Bassin rectangulaire 6 × 4 m, profondeur 1,2 m, coefficient de forme 0,55, ancrage 0,5 m */
const br = {kind: 'bassin_rect', x: 0, y: 0, w: 6, h: 4, props: {}};
cas('A12', 'Bassin : volume d’eau 24 × 1,2 × 0,55 = 15,84 m³', ligne(br, 'Volume d’eau'), 15.84);
cas('A13', 'Bassin : bâche (6 + 2,4 + 1) × (4 + 2,4 + 1) = 69,56 m²', ligne(br, 'Bâche EPDM'), 69.56);
cas('A14', 'Bassin : plantes du palier 20 ml × 0,4 m × 4/m² = 32', ligne(br, 'Plantes aquatiques'), 32);
/* Terrasse bois 5 × 4 m, lames 145 + joint 5 mm selon la longueur, lambourdes tous les 50 cm, plots tous les 60 cm */
const te = {kind: 'terrasse', x: 0, y: 0, w: 5, h: 4, props: {}};
cas('A15', 'Terrasse : 27 rangs de lames × 5 m × 1,05 = 141,75 ml', ligne(te, 'Lames'), 141.75);
cas('A16', 'Terrasse : 11 lambourdes × 4 m × 1,05 = 46,2 ml', ligne(te, 'Lambourdes'), 46.2);
cas('A17', 'Terrasse : 11 lambourdes × 8 plots = 88 plots', ligne(te, 'Plots'), 88);
cas('A18', 'Terrasse : 27 × 11 × 2 = 594 vis', ligne(te, 'Vis inox'), 594);
/* Mur de gabions 10 m × 1 m × 0,5 m, cages 1 × 0,5 × 0,5 m, densité 1,6 t/m³ */
const gb = {kind: 'gabion', pts: [[0, 0], [10, 0]], props: {}};
cas('A19', 'Gabions : 10 colonnes × 2 rangs = 20 cages', ligne(gb, 'Cages gabion'), 20);
cas('A20', 'Gabions : 10 × 1 × 0,5 = 5 m³ de pierre, soit 8 t', [ligne(gb, 'Pierre calcaire 80/150'), ligne(gb, 'Pierre calcaire 80/150 (tonnage)')], [5, 8]);
/* Épandage DTU 64.1 : 3 tranchées de 10 m × 0,50 m × 0,70 m, gravier 0,30 m */
const ep = {kind: 'epandage', x: 0, y: 0, w: 10, h: 5, props: {}};
cas('A21', 'Épandage : 3 × 10 × 0,5 × 0,7 = 10,5 m³ de terrassement', ligne(ep, 'Terrassement tranchées'), 10.5);
cas('A22', 'Épandage : 3 × 10 × 0,5 × 0,3 = 4,5 m³ de gravier 10/40', ligne(ep, 'Gravier 10/40'), 4.5);
cas('A23', 'Épandage : 30 ml de drain', ligne(ep, 'Drain d’épandage'), 30);
/* Surface en L : 10 × 4 + 4 × 6 = 64 m², périmètre 40 m ; terre végétale 0,10 m → 6,4 m³ */
const gz = {kind: 'gazon', pts: [[0, 0], [10, 0], [10, 4], [4, 4], [4, 10], [0, 10]], props: {}};
cas('A24', 'Surface en L : 64 m²', T.meas(gz).S, 64);
cas('A25', 'Surface en L : périmètre 40 m', T.meas(gz).P, 40);
cas('A26', 'Terre végétale : 64 × 0,10 = 6,4 m³', ligne(gz, 'Terre végétale'), 6.4);
cas('A27', 'Haie 20 m, 2 rangs à 2 plants/ml = 80 plants', ligne({kind: 'haie', pts: [[0, 0], [20, 0]], props: {}}, 'Plants de haie'), 80);

console.log('\nB. Double calcul');
/* volumes du filtre par découpage en 2 000 tranches (méthode indépendante de la formule du logiciel) */
function tranches(w, h, t, z1, z2) { const n = 2000, dz = (z2 - z1) / n; let v = 0; for (let i = 0; i < n; i++) { const z = z1 + (i + 0.5) * dz; v += Math.max(0, w - 2 * t * z) * Math.max(0, h - 2 * t * z) * dz; } return v; }
[[5, 3, 1], [8, 6, 1.5], [12, 4, 0.5]].forEach(([w, h, t]) => {
  const o = {kind: 'filtre_v', x: 0, y: 0, w, h, props: {talus: t}};
  cas('B1', `Filtre ${w} × ${h} m talus ${t}/1 : terrassement par tranches`, ligne(o, 'Terrassement filtre'), tranches(w, h, t, -0.3, 0.8), 1e-4);
  cas('B2', `Filtre ${w} × ${h} m talus ${t}/1 : gravillon par tranches`, ligne(o, 'Gravillon 2/6'), tranches(w, h, t, 0, 0.4), 1e-4);
});
/* aire par la formule du lacet comparée à un découpage en rectangles (1 cm) */
const poly = [[0, 0], [7, 0], [7, 2], [3, 5], [0, 5]];
let surf = 0; for (let x = 0.005; x < 7; x += 0.01) { const yTop = x <= 3 ? 5 : 5 - (x - 3) * 0.75; surf += yTop * 0.01; }
cas('B3', 'Aire d’un trapèze irrégulier : lacet = découpage', T.polyArea(poly), surf, 0.01);
cas('B4', 'Longueur d’une polyligne : 3-4-5', T.polyLen([[0, 0], [3, 4]], false), 5);
cas('B5', 'Cercle r 2 m : π r² = 12,566 m²', T.meas({kind: 'arbre', x: 0, y: 0, r: 2, props: {}}).S, Math.PI * 4);

console.log('\nC. Cohérence');
const fv2 = {kind: 'filtre_v', x: 0, y: 0, w: 10, h: 6, props: {}};
cas('C1', 'Filtre deux fois plus grand : roseaux × 4', ligne(fv2, 'Plants de roseaux'), 4 * ligne(fv, 'Plants de roseaux'));
const fvs = {kind: 'filtre_v', x: 0, y: 0, w: 5, h: 3, props: {talus: 0}};
cas('C2', 'Talus vertical : terrassement = 15 × 1,10 m', ligne(fvs, 'Terrassement filtre'), 16.5, 1e-9);
const fa = {kind: 'filtre_v', x: 0, y: 0, w: 5, h: 3, props: {etanch: 'Argile compactée'}};
cas('C3', 'Étanchéité argile : plus de bâche, argile 0,30 m', [ligne(fa, 'Bâche'), +ligne(fa, 'Argile').toFixed(3)], [null, +(41.397 * 0.3).toFixed(3)]);
const tr = {kind: 'terrasse', x: 0, y: 0, w: 5, h: 4, rot: 30, props: {}};
cas('C4', 'Une rotation ne change pas le métré de la terrasse', T.metreOf(tr), T.metreOf(te));
cas('C5', 'Aucune ligne de métré négative ou infinie sur toute la bibliothèque', Object.keys(T.CAT).every((k) => {
  const d = T.CAT[k], o = d.geom === 'line' ? {kind: k, pts: [[0, 0], [6, 0], [6, 3]]} : d.geom === 'area' || d.geom === 'smooth' ? {kind: k, pts: [[0, 0], [5, 0], [5, 4], [0, 4]]} : d.geom === 'circle' ? {kind: k, x: 0, y: 0, r: 1.5} : {kind: k, x: 0, y: 0, w: 3, h: 2, size: 0.5};
  o.props = {}; return T.metreOf(o).every((r) => isFinite(r[1]) && r[1] >= 0);
}), true);

const res = {logiciel: 'Plan Chantier', version: T.APP_VERSION, date: new Date().toISOString(), ok: ko === 0, justes: ok, faux: ko, echecs};
fs.writeFileSync(path.join(__dirname, '..', 'controle-calculs.json'), JSON.stringify(res, null, 1));
console.log(`\n${ko ? '❌' : '✅'} Banc des métrés de Plan Chantier ${T.APP_VERSION} : ${ok} cas justes, ${ko} faux`);
process.exit(ko ? 1 : 0);
