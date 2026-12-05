# ZABRIA — Digital Solutions

Site vitrine React + TypeScript + Vite, prêt pour Cloudflare Pages.

## Installation et test

```bash
npm install
npm run dev
```

Vérifier la version de production :

```bash
npm run build
npm run preview
```

## Cloudflare Pages

- Framework : Vite
- Build command : `npm run build`
- Build output : `dist`
- Root directory : `/`
- Compatibilité : Node.js 20.19+ ou 22.12+ pour le build

Les fonctions serveur sont dans `functions/` et sont déployées automatiquement par Cloudflare Pages.

## Activer l’envoi des formulaires

Les formulaires Contact et Devis appellent `POST /api/contact`. L’envoi réel passe par Resend depuis une Cloudflare Pages Function. Aucun secret n’est exposé au navigateur.

1. Créer un compte Resend et vérifier un domaine d’envoi dans Resend.
2. Dans Cloudflare : Workers & Pages → projet ZABRIA → Settings → Variables and Secrets → ajouter les secrets/variables suivants pour Production (et Preview si souhaité) :
   - `RESEND_API_KEY` : clé API Resend (type Secret).
   - `CONTACT_TO` : adresse e-mail qui reçoit les demandes.
   - `CONTACT_FROM` : expéditeur vérifié chez Resend, par exemple `ZABRIA <contact@votre-domaine.fr>`.
3. Redéployer le projet après ajout des variables.
4. Tester les deux formulaires en production.

Sans ces trois paramètres, l’API répond volontairement avec un message clair et ne prétend pas avoir envoyé le message.

## Dépôt Git prévu

```bash
git add .
git commit -m "Complete ZABRIA website and functional forms"
git push origin main
```

Dépôt : https://github.com/MakiDevWeb3/zabria-site

## Avant lancement commercial

- Compléter les mentions légales et la politique de confidentialité avec l’identité juridique réelle, l’adresse professionnelle, les coordonnées et les durées de conservation. Les pages actuelles sont des modèles transparents, pas un avis juridique final.
- Configurer les variables Resend ci-dessus.
- Tester les formulaires après déploiement.
- Publier uniquement des références clients autorisées et vérifiables. La page Réalisations reste volontairement honnête et sans faux portfolio.
- Acheter/configurer le nom de domaine uniquement après vérification de sa disponibilité.

## Structure

- `src/pages/` : pages du site.
- `src/styles.css` : thème anthracite doux et responsive.
- `functions/api/contact.js` : réception sécurisée des formulaires et envoi e-mail côté serveur.
- `public/` : logo, favicon et redirections SPA.
