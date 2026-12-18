# Feuille de route (préparée, non développée)

La priorité reste la création et la lecture de livres personnalisés. L'architecture prépare :

| Extension | Points d'appui existants |
|---|---|
| **Personnages récurrents** | Héros persistants avec fiche de référence ; compagnons (Zanzi, Ti Bourik, Mabouya, Lanbi, Kap, Ti Zetwal) réutilisables d'une aventure à l'autre. |
| **Livres audio** | `src/lib/ai/tts.ts` (voix par langue) ; stockage S3 pour mettre en cache l'audio par page. |
| **Bandes dessinées** | Le livre est une suite de pages `scene + texte` : un rendu en cases peut réutiliser les mêmes scènes et la fiche du héros. |
| **Séries animées** | Scènes SVG paramétrables (animables) et fiches de personnages stables. |
| **Impression de livres** | Page d'impression A4 ; brancher un service d'impression à la demande via une nouvelle `purchase_request` de type `print`. |
| **Jeux éducatifs** | Base culturelle sourcée et multilingue (quiz « vrai / inventé »). |
| **Produits dérivés** | Identité graphique et personnages originaux RÈVORA. |
| **Catalogue 100+** | Import JSON validé, publication depuis l'admin (voir CONTENT.md). |
| **Nouvelles langues** | Dictionnaires typés + `LText` avec repli. |
