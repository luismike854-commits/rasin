# Protection des enfants et vie privée

| Exigence | Mise en œuvre |
|---|---|
| Comptes gérés par les parents | Seul un adulte crée un compte (attestation obligatoire à l'inscription). Les enfants n'ont pas d'identifiants. |
| Collecte minimale | Profil enfant = prénom/surnom + tranche d'âge. Héros = options illustrées (aucune photo, aucun nom de famille, aucune date de naissance). Le prénom est validé (lettres uniquement : pas d'e-mail ni de numéro). |
| Contrôle parental | Espace parental verrouillé par PIN (4–6 chiffres, haché) ou mot de passe, déverrouillé 15 minutes, re-verrouillable. |
| Validation avant tout achat | Checkout Stripe, portail, export PDF payant, illustrations IA, profils : uniquement après déverrouillage parental. Depuis l'interface enfant, seul « Demander à un parent » est possible (aucun paiement). |
| Contenus adaptés à l'âge | Tranches 3–5 / 6–8 / 9–12, longueurs adaptées, consignes d'âge pour l'IA, aventures écrites sans violence. |
| Modération | Filtre local systématique + API externe si configurée ; un texte IA signalé est remplacé par le texte rédigé. Journal `moderation_events`. |
| Signalement | Bouton ⚑ sur chaque page du lecteur ; « inadapté » ou « effrayant » masque le livre (statut `flagged`) en attente de revue admin. Tout signalement (sauf « bug ») d'une page illustrée par IA masque aussitôt son image ; l'admin peut la rétablir après revue. |
| Suppression | Espace parental : suppression d'un profil (et de ses livres), de tous les livres, ou du compte entier (abonnement Stripe annulé, fichiers S3 supprimés). Export JSON de toutes les données. |
| Pas de messagerie publique | Aucune fonctionnalité de communication entre utilisateurs. |
| Pas de publicité ciblée | Aucune publicité, aucun traceur tiers, aucun script d'analyse. |
| Données transmises aux services externes | IA de texte : uniquement les textes du livre (prénom du héros inclus), jamais l'e-mail ; illustrations IA : description visuelle du héros (âge, apparence, compagnon), décor et extrait de page dont le prénom est retiré — jamais le prénom ni l'e-mail ; narration : le texte lu ; Stripe : uniquement l'e-mail du parent. |

## Sécurité technique
Mots de passe bcrypt ; jetons de session aléatoires (32 octets) stockés hachés (SHA-256), cookie `httpOnly`, `SameSite=Lax`, `Secure` en production ; limitation de débit sur connexion, inscription, déverrouillage, génération ; contrôle de propriété sur chaque livre/héros/fichier ; en-têtes de sécurité (Content-Security-Policy sans aucun domaine tiers, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) ; webhooks Stripe signés et idempotents.

## À faire vérifier par un juriste avant lancement
RGPD (base légale, consentement parental, DPA avec les sous-traitants IA/paiement/hébergement), COPPA (États-Unis), lois haïtiennes et canadiennes, conditions d'âge des fournisseurs d'IA, durée de conservation, mentions légales.
