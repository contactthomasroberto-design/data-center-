# Mille Collines Tycoon

Jeu idle tycoon en français, pensé d'abord pour iPhone. On part d'un terrain à Kigali et on construit un empire mondial : data centers, immobilier, rachats de sociétés, marchés publics, clubs de foot, luxe et vie privée.

Aucune installation : ouvrir `index.html` dans un navigateur, ou servir le dossier avec n'importe quel hébergeur statique.

| Fichier | Rôle |
|---|---|
| `js/data.js` | Tout le contenu : pays, bâtiments, contacts, rencontres, boutiques, clubs, événements, objectifs |
| `js/engine.js` | Règles et économie, sans affichage (1 seconde = 1 jour) |
| `js/draw.js` | Dessins SVG : visages, objets, sites isométriques |
| `js/ui.js` | Carte, panneaux, téléphone, sauvegarde |
| `js/geo.js` | Fond de carte généré par `tools/build-geo.js` puis `tools/fix-names.js` |

Pour régénérer la carte, placer `ne_10m_admin_1_states_provinces.geojson` (Natural Earth, domaine public) dans le dossier courant sous le nom `a1.geojson` et installer `world-atlas`, `topojson-client`, `topojson-server` et `topojson-simplify`.

Les personnes, sociétés et clubs sont fictifs. Les pays, régions et marques de luxe sont réels ; les marques appartiennent à leurs propriétaires et les prix sont indicatifs.

Version en un seul fichier, à déposer telle quelle chez un hébergeur : `node tools/build-single.js` crée `dist/mille-collines-tycoon.html`.
