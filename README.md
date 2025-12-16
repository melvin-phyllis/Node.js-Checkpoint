# Node.js Checkpoint

## Apercu
- J ai suivi les exercices guides pour apprendre les bases de Node.js: console.log, serveur HTTP, lecture/criture de fichiers, generation de mots de passe et envoi d emails.
- Mon point d entree `index.js` charge mes helpers dans `controllers/`, demarre un serveur HTTP sur le port `PORT` (defaut 3000) et declenche toutes les actions de l enonce au demarrage, puis repond `<h1>Hello Node!!!!</h1>` a chaque requete.
- Tout est ecrit en modules ES.

## Comment ca marche (ce que je fais)
- Je lance le serveur avec `npm run dev`.
- Au boot, j affiche `HELLO WORLD` dans la console.
- J ecris `Hello Node` dans `welcome.txt` puis je relis et j affiche le contenu.
- Je genere un mot de passe aleatoire avec `generate-password`.
- Je tente un envoi d email de test via Nodemailer en utilisant les valeurs du `.env`.
- Le serveur reste actif et renvoie `<h1>Hello Node!!!!</h1>` a toute requete entrante.

## Prerequis
- Node.js (18+ recommande)
- npm

## Installation
Pour rejouer l exercice comme moi:
1. Installer les dependances:
   ```bash
   npm install
   ```
2. Copier le fichier d exemple et renseigner vos secrets:
   ```bash
   cp .env.exemple .env
   ```
   - `EMAIL`: mon adresse expediteur pour Nodemailer (idealement une Gmail avec mot de passe d application).
   - `PASSWORD`: le mot de passe d application correspondant.
   - `PORT`: optionnel, port HTTP (defaut 3000).
   - Le fichier `.env` est deja ignore par git.

## Lancer le projet
```bash
npm run dev
```
- Le serveur ecoute sur `http://localhost:<PORT>` (`3000` par defaut).
- Les actions de l enonce se jouent des le demarrage (console.log, ecriture/lecture, mot de passe, email, reponse HTTP).

## Fonctionnalites par exercice (ce que j ai implemente)
- 1. `controllers/hello-world.js` : j affiche le message fourni via `console.log`.
- 2. `index.js` : j ai cree un serveur HTTP simple qui renvoie la salutation HTML.
- 3. `controllers/Write.js` et `controllers/Read.js` : j ecris puis je lis le fichier `welcome.txt`.
- 4. `controllers/generate-password.js` : j utilise `generate-password` pour produire un mot de passe de 10 caracteres avec chiffres.
- 5. `controllers/email-sender.js` : je configure Nodemailer avec mon `.env` et je tente un envoi d email de test.

## Structure rapide
- `index.js` : orchestration et serveur HTTP.
- `controllers/` : helpers pour chaque exercice.
- `welcome.txt` : fichier genere lors de l ecriture/lecture.

## Notes
- J adapte le port via `PORT` si besoin (3000 reste le defaut demande dans l enonce).
- Avant tout partage public, je remplace les valeurs reelles du `.env` par des exemples.
