# ZABRIA — Digital Solutions (V1)

Site vitrine multipage en React + TypeScript + Vite, conçu pour un déploiement Cloudflare Pages.

## Pré-requis
- Node.js 20.19+ ou 22.12+
- npm

## Installation locale
```bash
npm install
npm run dev
```

## Build de production
```bash
npm run build
```
Le dossier de sortie est `dist/`.

## Déploiement Cloudflare Pages
1. Créer un projet Pages et connecter le dépôt GitHub, ou utiliser Direct Upload.
2. Framework preset : **Vite**.
3. Build command : `npm run build`.
4. Build output directory : `dist`.
5. Ajouter le domaine personnalisé après avoir vérifié son achat et sa disponibilité.

Le fichier `public/_redirects` active le fallback SPA pour les routes React.

## Git — pousser dans un dépôt vide
Remplacer le nom du dépôt si tu en choisis un autre :
```bash
git init
git add .
git commit -m "Initial ZABRIA website v1"
git branch -M main
git remote add origin https://github.com/MakiDevWeb3/zabria-site.git
git push -u origin main
```

URL du dépôt visée : https://github.com/MakiDevWeb3/zabria-site
URL Git à utiliser comme remote : https://github.com/MakiDevWeb3/zabria-site.git

Si le dépôt n'existe pas encore, crée-le sur GitHub sous le compte MakiDevWeb3, nom `zabria-site`, sans README ni .gitignore (le projet contient déjà les fichiers de départ).

## Connexion GitHub sans mot de passe
GitHub n'accepte plus le mot de passe du compte pour `git push` en HTTPS. Option recommandée :
```bash
gh auth login
```
Choisir GitHub.com, HTTPS, puis l'authentification via navigateur/code. Si `gh` n'est pas installé, l'installer depuis https://cli.github.com/.
Alternative : utiliser Git Credential Manager lors du `git push`, puis valider la connexion dans le navigateur. Ne colle jamais un token ou mot de passe dans le dépôt.

## État fonctionnel et éléments à finaliser avant publication
- Navigation et pages : intégrées.
- Formulaire de contact : validation d'interface uniquement ; aucun e-mail n'est envoyé.
- Questionnaire de devis : parcours conditionnel en 3 étapes côté navigateur ; aucune donnée n'est transmise ni stockée.
- Portfolio : volontairement privé / sans fausses réalisations.
- Mentions légales, politique de confidentialité et CGV : à compléter selon le pays, le statut et les coordonnées réels avant publication.
- E-mail professionnel : à configurer avant d'activer les formulaires.
- Ajouter un endpoint serveur sécurisé (Cloudflare Pages Functions/Workers) et une protection anti-spam Turnstile avant de recevoir des demandes.
- Les chiffres, témoignages et logos clients ne sont pas inventés ni affichés.

## Personnalisation
- Styles : `src/styles.css`
- Logo : `public/logo.svg` et `public/favicon.svg`
- Pages : `src/pages/`
- Services : `src/components/Sections.tsx`

## Sécurité
Aucune clé API ni donnée secrète n'est incluse. Ne jamais mettre de secret dans les variables `VITE_*` : elles sont exposées au navigateur.
