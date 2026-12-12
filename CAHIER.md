# Plan Chantier — fiche projet

Suite **Chantier**. Dépôt : `didail84/plan-chantier`.

## État au 4 décembre 2026

- Version : **3.4.0** (3.3.0 = version livrée par Didier, premier envoi).
- Ce que fait le logiciel : Logiciel de dessin pour tous les chantiers du secteur (phyto, bassins, aménagements, bois), vue 3D, PDF.
- Technique : Page HTML seule (index.html + lib/) ouverte en fenêtre Chrome/Edge par les lanceurs de kit/windows et kit/mac ; socle 2.0 dans `lib/socle/` ; kits fabriqués par `tools/fabriquer-kits.sh`.

## Reste à faire

- En faire une application Electron comme les autres (installateurs automatiques) ou garder les lanceurs.
- Banc d’essai des calculs (métrés, coupes) : aujourd’hui GitHub vérifie le socle.

## Historique

- 2026-12-12 — **3.6.0** : socle 3.3.0 « Partager » (envoyer par WhatsApp ou mail avec PDF de l’écran, contacts communs, impression avec en-tête et mention ©, numérisation scanner / caméra / photo en PDF, documents et photos par dossier, plans IndexedDB dans les sauvegardes communes).

- 2026-12-05 — **3.5.0** : socle 3.0.0 « Le Carrefour » (réglages communs, registre et lancement des logiciels, Ctrl+Maj+K, rangement de la fenêtre, panneaux redimensionnables, dispositions, mode chantier, presse-papiers chantier, envois entre logiciels, Quoi de neuf, Prochainement, Mon idée, astuces, santé).

- 2026-12-04 — banc d'essai des métrés `tests/banc-calculs.js` (41 cas, noyau pris tel quel dans index.html) : filtre planté vertical, canalisation, bassin, terrasse bois, gabions, épandage DTU 64.1, surface en L, haie calculés à la main ; volumes refaits par découpage en tranches ; cohérence (rotation, talus vertical, étanchéité argile, toute la bibliothèque). Lancé avant la fabrication des kits.

- 2026-12-04 — **3.4.0** : socle 1.0 remplacé par le socle 2.0 (barre d’état, Ctrl+K, base commune, assistant, profils, verrouillage, sauvegardes du navigateur, Réglages communs, plantages) ; kits Mac et Windows fabriqués et joints automatiquement à chaque release.

- 2026-12-04 : première mise en ligne du code sur GitHub.

## Propriété (2026-12-11)
- Mention « © DIDIER BELTRAN — Toute reproduction et modification du logiciel est interdite. » en bas de la fenêtre (barre d'état) et dans « À propos » — socle 3.2.0 pour les logiciels JavaScript, étiquette permanente de la barre d'état pour les logiciels Python. Licence : tous droits réservés (fichier `LICENSE`, `"license": "UNLICENSED"`), validé par Didier le 11/12/2026.
