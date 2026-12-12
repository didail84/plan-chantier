/*
 * Plan Chantier — branchement du socle 2.0
 * ------------------------------------------------------------------
 * Ajoute sans toucher au fonctionnement du logiciel : barre d'état, recherche universelle (Ctrl+K)
 * sur les écrans, base commune des clients et chantiers, assistant commun (Ctrl+I), notifications,
 * profils, code de verrouillage, Réglages communs (Ctrl+,), aide (F1), raccourcis (Ctrl+/),
 * statistiques d'usage et rapports de plantage.
 * Le logiciel garde ses propres sauvegardes, son Ctrl+Z et son thème.
 */
(function () {
  'use strict';
  var S = window.Socle;
  if (!S) return;
  S.init({logiciel: "Plan Chantier", version: "3.6.0", suite: 'chantier', prefixe: 'planchantier.', depot: 'didail84/plan-chantier',
    recharger: function () { location.reload(); }});
  var RETIRER = ["Ctrl+Z", "Ctrl+Maj+Z", "Ctrl+Maj+D"];
  S.raccourcis = S.raccourcis.filter(function (r) { return RETIRER.indexOf(r.combo) < 0; });
  S.ui.installer({barre: true});
  /* La barre d'état du socle prend 30 px en bas : la page du logiciel s'arrête au-dessus */
  var st = document.createElement('style');
  st.textContent = 'html.sc-avec-barre,html.sc-avec-barre body{height:100%}html.sc-avec-barre body{box-sizing:border-box}';
  document.head.appendChild(st);
  /* Recherche Ctrl+K : les écrans du logiciel */
  var NAV = "header.top button[id], [data-mode]";
  S.recherche.source('Écrans', function () {
    return Array.prototype.slice.call(document.querySelectorAll(NAV)).filter(function (b) { return b.textContent.trim(); }).map(function (b) {
      var t = b.textContent.replace(/\s+/g, ' ').trim();
      return {titre: t, sous: 'Aller à l’écran', ouvrir: function () { b.click(); S.usage.noter('ecran:' + t); }};
    });
  });
  S.aide.page({titre: 'Nouveautés du socle commun', texte: 'Ctrl+K cherche dans les écrans et la base commune (clients, chantiers partagés avec les autres logiciels). Ctrl+, ouvre les Réglages communs : profils, code de verrouillage, taille du texte, contraste, lecture à voix haute, statistiques, mode démo. Ctrl+/ affiche tous les raccourcis. Le bouton 🔔 regroupe les notifications.'});

  /* ---------- Socle 3.0 : Le Carrefour — nouveautés, prochainement, liens avec les autres logiciels ---------- */
  var SC = window.Socle;
  SC.conf.nouveautes = [{version: '3.6.0', date: '2026-12-12', lignes: [
    "Envoyer (📤 en bas de la fenêtre, Ctrl+Maj+E) : par WhatsApp ou par mail, avec le PDF de l’écran affiché ; carnet de contacts commun à tous les logiciels.",
    "Imprimer (🖨, Ctrl+P) : avec l’en-tête de la société, la date, les numéros de page et la mention © DIDIER BELTRAN en pied de page.",
    "Documents et photos (📎, Ctrl+Maj+J) : pièces jointes rangées par dossier ; Numériser avec le scanner de l’ordinateur, la caméra ou une photo — recadrée, contrastée, plusieurs pages réunies en un seul PDF.",
    "Les plans gardés automatiquement font maintenant partie des sauvegardes communes (et de la copie sur clé USB ou NAS du Carrefour)."
  ]}, {version: '3.5.0', date: '2026-12-05', lignes: [
    'Mention de propriété en bas de la fenêtre : © DIDIER BELTRAN — Toute reproduction et modification du logiciel est interdite.',
    {texte: 'Le Carrefour (Ctrl+Maj+K) : tous vos logiciels en tuiles, « Reprendre » là où vous en étiez, chercher dans tous les logiciels, santé de l’ensemble, copie de toutes les sauvegardes sur clé USB ou NAS.', aller: function () { window.Socle.carrefour.ouvrir(); }},
    {texte: 'Réglages communs : thème, taille du texte, densité, langue, niveau d’affichage, clé de l’assistant IA, code de verrouillage, profils et en-tête société (PDF, devis) — changés une fois, appliqués dans tous les logiciels.', aller: function () { window.Socle.ui.reglages('communs'); }},
    {texte: 'Fenêtre : Ctrl+Alt+← → ↑ ↓ rangent la fenêtre sur une moitié de l’écran (Ctrl+Alt+Entrée : grande), bords des panneaux à tirer à la souris, dispositions mémorisées, mode chantier à gros boutons (Ctrl+Alt+M).', aller: function () { window.Socle.fenetre.ouvrirDispositions(); }},
    'Passer d’un logiciel à l’autre : Ctrl+Maj+1 à 9 pour vos favoris, « Côte à côte » pour en ouvrir un à droite de celui-ci, fiche chantier commune, presse-papiers chantier.',
    'Niveau d’affichage des calculs : Simple (la réponse en clair), Détail ou Expert (Réglages communs › Affichage).',
    {texte: 'Prochainement : votez pour les nouveautés qui vous serviraient et notez vos idées (Ctrl+K › « Mon idée »).', aller: function () { window.Socle.carrefour.ouvrirProchainement(); }},
    'Envoi du métré vers Roseau Gestion : Ctrl+Maj+K › « Envoyer vers Roseau Gestion » copie le métré, à coller dans Roseau › Importer des métrés.'
  ]}].concat(SC.conf.nouveautes || []);
  SC.conf.prochainement = [
    {id: "deblais", titre: "Bilan déblais / remblais 3D", texte: "Volumes calculés sur le terrain naturel et le projet."},
    {id: "cadastre", titre: "Cadastre et courbes de niveau", texte: "Import des parcelles et du relief (IGN)."},
    {id: "photos", titre: "Photos du chantier sur le plan", texte: "Photos de PhotoMaster placées à leur position GPS."}
  ];

  function LOT() {
    if (typeof proj === 'undefined' || !proj || typeof groupRows !== 'function') return null;
    var rows = groupRows(proj.objects || []), lots = {};
    if (!rows.length) { SC.notifications.toast('Le plan ne contient encore aucun objet métré', 'info'); return null; }
    rows.forEach(function (r) { (lots[r.cat] = lots[r.cat] || []).push({designation: r.des, unite: r.u, qte: Math.round(r.q * 100) / 100}); });
    var nom = (proj.meta && (proj.meta.nom || proj.meta.objet)) || 'Plan';
    return {format: 'didail-lot', source: 'Plan Chantier', titre: nom, chantier: nom, lots: Object.keys(lots).map(function (k) { return {titre: k, lignes: lots[k]}; })};
  }

  /* ---------- Envoi vers Roseau Gestion (didail-lot) ---------- */
  function envoyerLot(lot, copie) {
    if (!lot) return;
    if (copie) { var l = []; lot.lots.forEach(function (x) { x.lignes.forEach(function (y) { l.push(Object.assign({lot: x.titre}, y)); }); }); SC.carrefour.copier({type: 'lignes', titre: lot.titre, lignes: l, texte: l.map(function (y) { return [y.lot, y.designation, y.qte, y.unite].join('\t'); }).join('\n')}); return; }
    SC.carrefour.envoyer('Roseau Gestion', lot);
  }
  SC.recherche.commande('Envoyer vers Roseau Gestion (nouveau devis)', function () { envoyerLot(LOT()); });
  SC.recherche.commande('Copier les quantités (presse-papiers chantier)', function () { envoyerLot(LOT(), true); });
  SC.carrefour.action('➜ Envoyer vers Roseau Gestion', function () { envoyerLot(LOT()); });
  SC.carrefour.action('📋 Copier les quantités', function () { envoyerLot(LOT(), true); });

  /* Socle 3.3 : les plans gardés dans IndexedDB entrent dans les sauvegardes communes */
  window.Socle.conf.extras = {plans: window.Socle.sauvegarde.extraIndexedDB('planchantier', 'kv')};
})();
