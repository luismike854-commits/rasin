# Illustrations peintes

RÈVORA dispose de deux styles d'illustration :

- **Style dessiné** (vectoriel, `src/components/art/`) : tous les décors et le héros, dans toutes les couleurs choisies.
- **Style peint** (`public/art/`) : une première série d'images en gouache numérique, utilisée en priorité là où elle existe.

## Provenance et statut

- Les images peintes ont été **générées par IA** et fournies par le porteur du projet, qui en a autorisé l'usage. Il n'existe pas de fichiers sources en calques (PSD, KRA ou Procreate).
- **Droits** : dans de nombreux pays, une image produite uniquement par IA peut ne pas être protégée par le droit d'auteur. Faites vérifier ce point avant d'en faire un actif commercial (produits dérivés, impression).
- **Validation culturelle** : à faire. Les lieux, les objets et les tenues (notamment la tenue karabela, documentée dans le catalogue *Atis Ayisyen nan Chili*, p. 21, Museo del Mundo) doivent être relus par des spécialistes, comme les fiches « Derrière la magie » (voir `CULTURAL_REVIEW.md`).
- Le cahier des charges destiné aux illustrateurs reste la référence pour une future production humaine.

## Ce qui est peint

| Élément | Fichiers | Utilisation |
|---|---|---|
| 29 décors (8:5) | `public/art/decors/` | Pages des aventures dont la scène a une version peinte (`PAINTED_SCENES` dans `src/lib/content/art.ts`) |
| Couvertures des 6 aventures | `public/art/covers/` | Catalogue et fiche du livre |
| 6 compagnons (repos et action) | `public/art/companions/` | Décors peints et avatars |
| 6 objets magiques | `public/art/objects/` | Atelier de création |
| Héros (6 tenues × 6 carnations, 7 coiffures, 2 accessoires) | `public/art/heroes/` | Décors peints, créateur de héros, bibliothèque |

Les six premières aventures du catalogue ont leur couverture et tous leurs décors en peinture. Deux décors sont propres à une aventure (`STORY_PAINTED_SCENES` dans `src/lib/content/art.ts`) : « La ville qui chante » (`singing-city`, page `song-sky` du *Livre que personne n'a encore écrit*) et « L'arbre de vie en métal » (`iron-tree-mountain`, page `mountain-pines` des *Oiseaux de fer*, arbre imaginaire inspiré du fer découpé, sans reproduire d'œuvre existante). Ces deux images ont été livrées en 1586 × 992 : une version plus grande (2400 × 1500) serait plus nette sur grand écran.

Les zones de placement livrées avec les décors sont marquées « provisoires ». Elles ont été vérifiées avec un héros peint ; seule la veillée au lakou a été ajustée, pour que l'enfant ne chevauche pas la famille assise.

**La Citadelle** : les trois décors sont des interprétations artistiques, et non des reproductions exactes de l'architecture ni de son état actuel. Les repères documentaires fournis avec les images sont :
- UNESCO, Parc national historique – Citadelle, Sans-Souci, Ramiers : https://whc.unesco.org/en/list/180
- Visit Haiti, Citadelle Henri : https://visithaiti.com/destinations/citadelle-laferriere/
- Wikimedia Commons, mur et réserves de boulets : https://commons.wikimedia.org/wiki/File:Citadelle_Laferri%C3%A8re_back_wall.jpg

La validation architecturale et culturelle reste à faire.

**La Gingerbread** : la maison est une composition imaginaire, inspirée du vocabulaire architectural des vraies Gingerbread. Repères : World Monuments Fund, *Preserving Haiti's Gingerbread Houses* (2010), https://icorp.icomos.org/wp-content/uploads/2017/10/WMF-Haiti-Mission-Report.pdf ; Visit Haiti, *The Peabody House*, https://visithaiti.com/history-heritage/peabody-house/

**Noailles** : les ateliers et les sculptures sont fictifs, inspirés de la tradition du fer découpé, et ne reproduisent aucune œuvre identifiable. Repères : PNUD, *Fiches techniques de 30 produits typiques*, produit 3.8 « Fer découpé », https://haiti.un.org/sites/default/files/2018-11/UNDP-HT-Livelihoods-Produits_typiques-20141016.pdf ; UNESCO, *Caribbean Cultural Resources*, tableau 27, https://www.unesco.org/sites/default/files/medias/fichiers/2023/11/EN_Caribbean%20Cultural%20Resources.pdf ; Visit Haiti, *Meet the Metal-makers of the Artistic Village of Noailles*, https://visithaiti.com/art-culture/haitian-artists-village-noailles/

**Le Livre que personne n'a encore écrit** : la ville de 2126 et la librairie sont des visions de fiction, ni des prévisions ni des bâtiments existants.

## Le héros peint

La bibliothèque fournie contient des personnages complets : 6 carnations en salopette et 6 tenues dans une seule carnation, une base neutre à la tête rasée, ainsi que des coiffures et des accessoires isolés. Ces pièces n'étaient pas prévues pour être superposées. Le script `scripts/art/build_heroes.py` les assemble :

1. Il repère le visage de chaque tenue par corrélation avec celui de la base neutre (OpenCV), pour connaître l'échelle et la position.
2. Il efface tout ce qui dépasse le cou, puis greffe la tête rasée de la base. Sous le menton, seule la peau du cou est conservée, avec un fondu.
3. Il recolore la peau dans chacune des 6 carnations. La teinte cible est mesurée sur les variantes peintes fournies ; la salopette utilise directement ces variantes.
4. Il ramène tout dans le repère de la base. Les coiffures et les accessoires y sont réglés **une seule fois**, et ce réglage vaut pour toutes les tenues.
5. Les coiffures, dessinées pour une tête vue de face, sont tournées de 14 à 16° pour suivre la tête de la base, qui est de trois quarts et levée. Elles sont ensuite effacées sur le visage (`FACE_ZONE`, limitée à la tête), pour ne jamais couvrir le front, les sourcils ni les yeux. Le chapeau de paille est incliné de la même façon. Pour ne refaire que les coiffures, les oreilles et les accessoires : ajoutez `--coiffures` à la commande.
6. Avec les coiffures dégagées (pompons, tresses, boucles, locks, nœuds bantous), l'oreille de la base est redessinée par-dessus les cheveux, dans chaque carnation (`/art/heroes/ear/`, voir `EAR_OVER_HAIR`). Sinon, les cheveux la recouvraient à moitié.

Les images produites partagent toutes le même cadre (420 × 801, pieds en bas). L'application superpose trois calques, du fond vers l'avant : le corps, la coiffure, puis l'accessoire. Voir `paintedHeroLayers()`. Les 252 combinaisons carnation × coiffure × tenue ont donc une version peinte.

Limites actuelles :
- Une seule pose (debout). Le garçon peint, lui, a aussi la pose en mouvement (voir plus bas).
- La couleur des cheveux et celle de la tenue ne s'appliquent qu'au style dessiné : les livres peints gardent les couleurs de l'illustration. Le créateur l'indique.
- Seuls les lunettes et le chapeau de paille existent en peinture. Le bandeau tombe sur le visage quel que soit le placement, et l'écharpe et le sac ne sont pas encore réglés : ces accessoires n'apparaissent que dans le style dessiné.
- Un fin raccord peut rester visible au cou à très fort agrandissement.

Pour reconstruire les images :

```bash
pip install opencv-python-headless pillow numpy
python3 -I scripts/art/build_heroes.py <dossier revora-heros> public/art/heroes
```

`<dossier revora-heros>` est le dossier obtenu en extrayant ensemble les trois archives « REVORA_Heros_0x ». Il n'est pas versionné dans le dépôt.

## Le garçon peint

Une seconde bibliothèque, « revora-garcon », fournit un personnage masculin dédié. Il est disponible dans deux poses : **debout** et **en mouvement**. On y trouve 6 carnations en salopette et 6 tenues dans une seule carnation. Le garçon garde ses propres boucles : il n'y a pas de greffe de tête.

Dans le créateur, la tuile « Un garçon » choisit ce personnage. La donnée correspondante est `appearance.figure = "boy"`. Le script `scripts/art/build_boy.py` prépare les images :

1. Il ramène chaque figure dans un cadre commun de 600 × 801 : même hauteur, pieds en bas, tête centrée.
2. Il recolore la peau des 5 autres tenues vers chacune des 6 carnations. La teinte cible est la médiane du visage des variantes de carnation de la même pose. La peau est repérée par sa chroma (espace Lab), proche de celle du visage : ainsi, les pantalons bruns ou beiges ne sont pas recolorés. Les petits trous du masque sont bouchés, pour éviter une peau marbrée.
3. Il pose les lunettes et le chapeau de paille une fois par pose. Pour chaque figure, il mesure ensuite le petit décalage du visage par corrélation. Ces décalages sont dans `src/lib/content/boy-offsets.ts`.

Une page d'histoire peut demander la pose en mouvement avec `pose: "move"`. Les pages d'action des deux nouvelles aventures le font. Dans la bibliothèque du garçon, le short et le gilet remplacent la robe à volants : le créateur l'affiche sous ce nom.

Limites :
- La coiffure choisie et les couleurs de cheveux et de tenue ne s'appliquent qu'au style dessiné. Le créateur l'indique.
- Le bandeau, l'écharpe et le sac restent réservés au style dessiné.
- Les expressions fournies (joyeux, émerveillé, concentré) ne sont pas encore utilisées.

```bash
python3 -I scripts/art/build_boy.py <dossier revora-garcon> public/art/heroes/boy
# ajustement des seuls accessoires :
python3 -I scripts/art/build_boy.py <dossier revora-garcon> public/art/heroes/boy --accessoires
```

Le script écrit `offsets.json`, qu'il faut recopier dans `boy-offsets.ts`. `<dossier revora-garcon>` est obtenu en extrayant ensemble les quatre archives « REVORA_Garcon_0x ».

## Coiffures du garçon peint

Le garçon a neuf coiffures : ses boucles d'origine (`coils`) et huit coiffures tirées de la bibliothèque « REVORA_Coiffures_Garcon » (portraits détourés du même garçon) : coupe courte, afro court, dégradé, tresses collées, locks courtes, vanilles, boucles éponge, afro volume. La fille garde ses sept coiffures ; une coiffure de l'autre liste est remplacée par la plus proche (`fitHair`), et le héros dessiné prend la coiffure dessinée la plus proche (`drawnHair`).

`scripts/art/build_boy_hair.py <dossier portraits> public/art/heroes` produit :
- `boy/{stand|move}/head-{coiffure}-{carnation}.webp` : la tête complète du portrait, calée sur les yeux de la figure de référence, recolorée vers chaque carnation (transfert Lab mesuré sur les joues), coupée en fondu sous le menton ;
- une version `-bald` de chaque figure (corpulences comprises), dont les boucles d'origine sont effacées.

L'application pose la tête avec le décalage de la figure (`BOY_ACCESSORY_OFFSETS`), comme les accessoires. À relancer après `build_boy.py` et `build_builds.py`.

## Corpulences

Le créateur propose trois corpulences : fine, moyenne et ronde. Les bibliothèques n'ont qu'une silhouette : `scripts/art/build_builds.py` en tire les versions `-slim` et `-round` de chaque corps peint (fille, garçon debout et en mouvement), en élargissant ou en affinant le corps sous le cou. La tête n'est pas touchée, donc les coiffures, les oreilles, les accessoires et le maquillage restent alignés. Le facteur diminue vers les pieds, pour que les chaussures gardent leur taille, et il est limité pour que la figure reste dans son cadre.

À relancer après toute reconstruction des corps : `python3 -I scripts/art/build_builds.py public/art/heroes`.

## Maquillage de fête

Le maquillage n'est proposé qu'aux filles : il est masqué dans le créateur pour le garçon peint, retiré à l'enregistrement et ignoré à l'affichage (`canWearMakeup`).


Le créateur propose un maquillage de jeu, inspiré du Kanaval : joues roses, paillettes dorées, étoiles ou fleur d'hibiscus (`appearance.makeup`). Il est proposé à tous les enfants, filles et garçons. Volontairement, il ne propose aucun maquillage d'adulte : ni rouge à lèvres, ni fard à paupières.

Le maquillage est dessiné en SVG, par-dessus le corps et sous la coiffure et les accessoires, dans `src/components/art/Makeup.tsx`. Il n'y a donc aucune image supplémentaire. La position des joues de chaque figure peinte se trouve dans `PAINTED_FACES` (`src/lib/content/art.ts`). Pour le garçon, elle suit le décalage mesuré pour chaque tenue. Le maquillage est aussi décrit dans la fiche visuelle envoyée au service d'illustrations IA.

## Ajouter des illustrations

- **Décor** : exporter en WebP 8:5 (2400 × 1500 suffit), le déposer dans `public/art/decors/`, puis ajouter une entrée dans `PAINTED_SCENES`. Cette entrée précise l'ambiance (`night` ou `day`) et les zones normalisées (0 à 1) du héros et du compagnon. Utiliser `onlyStories` ou `exceptStories` si le décor ne convient qu'à certaines aventures.
- **Couverture** : WebP 4:5, sans titre (l'application l'ajoute), à référencer dans `PAINTED_COVERS`.
- **Héros** : de nouvelles tenues ou coiffures se règlent dans le script (`OUTFITS`, `HAIR_POS`). Le test `tests/art.test.ts` vérifie que chaque combinaison du créateur a bien ses images.

## Décors à peindre pour les aventures d'action

*La Grande Course des cerfs-volants* (Tè) et *Les Gardiens du récif* (Lanmè) réutilisent des décors peints existants
(`mountain-pines`, `waterfall`, `island`) et cinq scènes encore dessinées. Pour chacune : paysage 16:10, au moins
2400 × 1500, aucun personnage (le héros et le compagnon sont ajoutés par l'application), sol dégagé au centre, aucun texte.

| Scène | Aventure | À peindre |
|---|---|---|
| `kite-race` | Cerfs-volants | Grande crête verte du massif de la Selle un matin de Pâques, ciel bleu rempli de dizaines de cerfs-volants colorés (kap) faits de papier et de bambou, pins et vallées au loin. |
| `whirlwind` | Cerfs-volants | Montagnes de pins au crépuscule, un grand tourbillon de poussière dorée, joueur et pas effrayant, qui emporte des cerfs-volants colorés. |
| `sea-storm` | Récif | Mer des Caraïbes en pleine tempête, vagues hautes comme des maisons, éclair, une barque de pêcheur haïtienne en bois peinte en bleu et rouge, voile blanche. Spectaculaire mais pas terrifiant. |
| `reef` | Récif | Récif de corail sous la mer, lumière turquoise qui descend de la surface, coraux, poissons de toutes les couleurs, une tortue de mer (tortue imbriquée), sable clair au centre. |
| `shipwreck` | Récif | Vieux navire en bois englouti, couché sur le sable, couvert d'algues et de coquillages, lumière bleue sombre, poissons, sans squelettes ni trésor de pirate. |
