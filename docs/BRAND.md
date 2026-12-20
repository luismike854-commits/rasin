# Identité visuelle RÈVORA

## Logo

- `public/brand/revora-logo.png` : le logo original (1254 × 1254, fond transparent), fourni par l'équipe RÈVORA.
- `public/brand/revora-logo-clair.svg` : version vectorielle pour fond sombre (ailes et nom en crème, or étoilé).
- `public/brand/revora-logo-sombre.svg` : version vectorielle pour fond clair (ailes et nom en bleu nuit).
- `public/favicon.svg` et `public/apple-touch-icon.png` : l'emblème seul sur bleu nuit.

Dans l'application, le composant `Logo` (`src/components/layout/Logo.tsx`) affiche l'emblème et le nom vectorisés ;
`LogoMark` affiche l'emblème seul. Les tracés sont dans `src/components/layout/logo-paths.ts`.

### Régénérer les tracés

Si le logo change, remplacez `public/brand/revora-logo.png`, puis :

```bash
pip install numpy pillow potracer
python3 scripts/art/vectorize_logo.py   # écrit logo-paths.json
```

Reportez ensuite les tracés dans `logo-paths.ts` (les zones `EM` et `WM` du script délimitent l'emblème et le nom ;
ajustez-les si la mise en page du logo change).

## Couleurs

| Nom | Code |
|---|---|
| Bleu nuit | `#17152D` |
| Violet imaginaire | `#6950B5` |
| Or étoilé | `#E2BC7B` |
| Crème | `#F5E7CF` |
| Turquoise | `#4A9B98` |
