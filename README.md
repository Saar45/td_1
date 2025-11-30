# URL REPO

Clonez le projet en entier pour une meilleure expérience / évaluation :
https://github.com/Saar45/td_1

# TD Newsletter - Node.js, Express et MongoDB

Application web complète d'inscription à une newsletter avec validation côté client et serveur, utilisant AJAX pour une expérience utilisateur sans rechargement de page.

## Description

Ce projet est un travail dirigé (TD) qui démontre :
- ✅ Soumission asynchrone d'un formulaire avec AJAX
- ✅ Validation côté client (JavaScript)
- ✅ Validation côté serveur (Node.js)
- ✅ Traitement et stockage des données dans MongoDB
- ✅ Retour de réponses JSON
- ✅ Interface utilisateur responsive avec Bootstrap 5

## Technologies utilisées

### Front-end
- **HTML5** - Structure de la page
- **CSS3** - Styles personnalisés
- **Bootstrap 5** - Framework CSS responsive
- **JavaScript (ES6+)** - Validation et AJAX

### Back-end
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **CORS** - Gestion des requêtes cross-origin

## Structure du projet

```
td_1/
├── public/
│   ├── css/
│   │   └── style.css          # Styles personnalisés
│   ├── js/
│   │   └── app.js             # Script JavaScript client
│   └── index.html             # Page HTML du formulaire
├── server.js                  # Serveur Node.js/Express
├── package.json               # Dépendances du projet
└── README.md                  # Documentation
```

## Installation

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- [Node.js](https://nodejs.org/) (version 14 ou supérieure)
- [MongoDB](https://www.mongodb.com/try/download/community) (version 4.4 ou supérieure)

### Étapes d'installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances Node.js**
   ```bash
   cd td_1
   npm install
   ```

3. **Démarrer MongoDB**
   
   Sur macOS/Linux :
   ```bash
   mongod
   ```
   
   Sur Windows :
   ```bash
   "C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
   ```
   
   Ou si MongoDB est installé comme service, il devrait déjà être démarré.

4. **Démarrer le serveur Node.js**
   ```bash
   npm start
   ```
   
   Ou pour le mode développement avec rechargement automatique :
   ```bash
   npm run dev
   ```

5. **Ouvrir l'application dans le navigateur**
   ```
   http://localhost:3000
   ```

## Fonctionnalités

### Validation côté client (JavaScript)
- ✅ Vérification des champs vides
- ✅ Validation du format email avec regex
- ✅ Validation en temps réel pendant la saisie
- ✅ Affichage des erreurs avec la classe Bootstrap `is-invalid`
- ✅ Empêche la soumission si les données sont invalides

### Validation côté serveur (Node.js)
- ✅ Vérification de tous les champs requis
- ✅ Validation du format email
- ✅ Vérification de l'existence de l'email dans la base de données
- ✅ Gestion des erreurs MongoDB
- ✅ Retour de réponses JSON structurées

### Base de données (MongoDB)
- ✅ Stockage des abonnés (email, prénom, nom, date d'inscription)
- ✅ Index unique sur le champ email
- ✅ Validation au niveau du schéma Mongoose

### Interface utilisateur
- ✅ Design moderne et responsive avec Bootstrap 5
- ✅ Animations et transitions CSS
- ✅ Messages de succès/erreur dynamiques
- ✅ Indicateur de chargement pendant la soumission
- ✅ Réinitialisation du formulaire après succès

## API Endpoints

### POST `/api/subscribe`
Inscription d'un nouvel abonné à la newsletter.

**Body (JSON):**
```json
{
  "email": "exemple@email.com",
  "prenom": "Jean",
  "nom": "Dupont"
}
```

**Réponse succès (201):**
```json
{
  "success": true,
  "message": "Inscription réussie",
  "data": {
    "email": "exemple@email.com",
    "prenom": "Jean",
    "nom": "Dupont",
    "dateInscription": "2025-11-30T12:00:00.000Z"
  }
}
```

**Réponse erreur (400):**
```json
{
  "success": false,
  "errors": {
    "email": "Cette adresse email est déjà inscrite",
    "isEmailInDb": true
  },
  "message": "Validation échouée"
}
```

### GET `/api/subscribers`
Récupère la liste de tous les abonnés (optionnel, pour tester).

**Réponse (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### DELETE `/api/subscribe/:email`
Supprime un abonné par email (optionnel, pour tester).

## 🧪 Tests

### Tester l'application

1. **Test d'inscription réussie**
   - Remplir tous les champs avec des données valides
   - Vérifier le message de succès ✅

2. **Test de validation**
   - Laisser un champ vide → erreur affichée
   - Entrer un email invalide → erreur affichée
   - Soumettre un email déjà existant → erreur spécifique

3. **Test de la base de données**
   - Vérifier dans MongoDB Compass ou Shell :
   ```bash
   mongosh
   use newsletter_db
   db.subscribers.find()
   ```

## 🔧 Configuration

### Modifier le port du serveur
Dans `server.js` :
```javascript
const PORT = process.env.PORT || 3000;
```

### Modifier l'URL MongoDB
Dans `server.js` :
```javascript
const MONGODB_URI = 'mongodb://localhost:27017/newsletter_db';
```

## Critères de notation respectés

✅ **Formulaire HTML avec Bootstrap** - Champs email, prénom, nom  
✅ **Validation JavaScript** - Empêche le rechargement, valide les champs  
✅ **Classes Bootstrap** - Utilisation de `is-invalid` pour les erreurs  
✅ **Envoi AJAX** - Requête asynchrone vers le serveur  
✅ **Serveur Node.js** - Traitement et validation des données  
✅ **Réponse JSON** - Format avec `success` et `errors`  
✅ **Vérification email en DB** - Erreur `isEmailInDb` si existant  
✅ **Messages dynamiques** - Succès/erreur sans rechargement  
✅ **Fichiers requis** - HTML, JS, serveur Node.js  

## Dépannage

### Erreur de connexion MongoDB
```
❌ Erreur de connexion à MongoDB
```
**Solution :** Vérifiez que MongoDB est démarré :
```bash
# macOS/Linux
sudo systemctl start mongod

# ou
mongod
```

### Port 3000 déjà utilisé
**Solution :** Changez le port dans `server.js` ou tuez le processus :
```bash
lsof -ti:3000 | xargs kill -9
```

### Erreur CORS
Si vous testez depuis un autre domaine, le middleware CORS est déjà configuré dans `server.js`.

## 👨‍💻 Auteur

Projet réalisé par Mouhamed SARR dans le cadre du TD Javascript, Node.js et MongoDB.

## Licence

Ce projet est à usage éducatif.

