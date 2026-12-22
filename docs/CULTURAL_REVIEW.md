# Charte culturelle et validation éditoriale

## Principes
- **Merveilleux haïtien, pas décor exotique** : les tap-taps, la Citadelle, les maisons Gingerbread, les sculptures de Noailles, les manguiers, les cerfs-volants, le lakou sont au cœur des intrigues.
- **Aucun misérabilisme, aucun cliché** : une Haïti créative, chaleureuse, diverse, tournée vers l'avenir (collection *Demen*).
- **Respect des traditions spirituelles** : aucune représentation de pratiques religieuses (vodou, cultes) dans les histoires ; les consignes données à l'IA l'interdisent aussi (`src/lib/ai/story.ts`).
- **Vrai / inventé** : chaque livre a une `fictionNote` (« ce qui est inventé ») et la section « Derrière la magie » (« ce qui est vrai », avec sources). L'IA n'écrit jamais ces fiches.

## Base documentaire
`src/lib/content/culture.ts` : 21 fiches (tap-tap, Citadelle Laferrière, Indépendance de 1804, manguier, lakou, krik-krak, proverbes, fer découpé de Noailles, Gingerbread, cerfs-volants, konpa, « Dodo titit », kreyòl, Centre d'Art, Bassin Bleu, Marché en Fer, massif de la Selle, masques de Jacmel, Île-à-Vache, Étang Saumâtre, tortues de mer), en 3 langues, avec sources.

Toutes sont importées au statut **« à vérifier »**, affiché aux lecteurs (« Fiche en cours de vérification éditoriale »). Processus :
1. Un·e spécialiste (historien·ne, enseignant·e, institution culturelle) relit le texte et les sources.
2. Corrections dans `culture.ts` puis `npm run db:seed` (une fiche modifiée repasse automatiquement « à vérifier »).
3. Validation dans Administration → Base culturelle → « Valider » (date et validateur enregistrés).

## Kreyòl ayisyen
Orthographe standard (IPN / Akademi Kreyòl Ayisyen) : graphie phonétique, `è`/`ò`, `an/en/on`, pas de francisation. Les textes kreyòl ont été rédigés avec soin mais **doivent être relus par des locuteurs natifs** avant lancement. Les signalements « Erreur culturelle » des familles arrivent dans l'administration.
