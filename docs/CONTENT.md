# Écrire et importer une aventure

Le catalogue est stocké en base (`stories.content`, JSON) ; les 6 aventures initiales sont dans `src/lib/content/stories/*.ts` et importées par `npm run db:seed`. Une nouvelle aventure peut être ajoutée **sans redéployer** : Administration → Catalogue → « Importer une aventure (JSON) ». Elle est importée **non publiée**, pour relecture, puis publiée d'un clic.

## Structure (`StoryDefinition`, voir `src/lib/content/types.ts`)

```jsonc
{
  "slug": "la-riviere-qui-chantait",        // identifiant unique, a-z 0-9 -
  "collection": "te",                      // lakay | lari | atelye | te | lanme | rasin | lalin | demen
  "sortOrder": 7,
  "title":    { "fr": "…", "en": "…", "ht": "…" },
  "tagline":  { "fr": "…", "en": "…", "ht": "…" },
  "synopsis": { "fr": "…", "en": "…", "ht": "…" },
  "fictionNote": { "fr": "Ce qui est inventé / ce qui est vrai…", … },
  "ageBands": ["3-5", "6-8", "9-12"],
  "theme": { "from": "#17152D", "via": "#3B2A6B", "to": "#4A9B98", "accent": "#E2BC7B", "ink": "#F5E7CF" },
  "coverScene": "waterfall",               // une des 29 scènes de src/lib/content/types.ts (SCENE_KEYS)
  "culture": ["bassin-bleu", "kreyol"],    // fiches existantes de la base culturelle (vérifié à l'import)
  "missions": [{ "id": "…", "label": {…}, "goal": {…} }],   // 3 missions conseillées
  "start": "open",
  "nodes": [ … ]
}
```

### Les nœuds
Chaque nœud est une page : `id`, `scene`, `text` (3 langues), puis **un** des éléments suivants :
- `next` : page suivante ;
- `choice` : `{ "key": "c1", "prompt": {…}, "options": [{ "id": "river", "label": {…}, "next": "c1-river" }, …] }` ;
- `ending: true` : une fin. Une fin peut porter `echoes` : `{ "c1:river": {…} }`, phrase ajoutée si l'enfant a fait ce choix plus tôt (la fin « répond » aux décisions).

Options : `lengths: ["medium","long"]` (page sautée dans les livres courts), `isPlacePage: true` (remplacée par la page du **lieu réel** choisi dans l'atelier).

### Variables disponibles dans les textes
`{hero}` `{companion}` `{companionKind}` `{power}` `{object}` `{mission}` `{talent}` `{trait}` `{place}`.
Écrire sans pronoms genrés pour le héros (répéter le prénom, tourner la phrase).

### Règles vérifiées automatiquement
Schéma zod (`src/lib/content/schema.ts`) : identifiants uniques, liens valides, au moins une fin atteignable ; tests (`tests/engine.test.ts`) : chaque combinaison de choix × longueur × langue atteint une fin avec le nombre de pages attendu (7/8/9) et sans variable non remplacée. Pour une aventure ajoutée au code, ajouter son fichier dans `src/lib/content/stories/index.ts` : les tests la couvrent automatiquement.

## Vers 100 livres et plus
- Le contenu est des données (JSON en base, versionné par `stories.version`) : pas de code par livre.
- Les collections affichent automatiquement les aventures publiées ; le filtre par âge et par collection du catalogue est générique.
- Les illustrations reposent sur une bibliothèque de scènes réutilisables (`src/components/art/Scene.tsx`) : ajouter une scène = un composant SVG + une clé dans `SCENE_KEYS`.
- Les fiches culturelles sont mutualisées entre livres et relues une seule fois.
- Pour de très gros volumes, prévoir un outil d'édition (CMS) qui produit le même JSON.
