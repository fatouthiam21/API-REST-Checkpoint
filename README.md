# 📦 API REST — Node.js + Express + MongoDB/Mongoose

## Structure du projet

```
nodejs-mongoose-project/
│
├── config/
│   └── .env              ← Variables d'environnement
│
├── models/
│   └── User.js           ← Schéma & Modèle Mongoose
│
├── server.js             ← Serveur Express + Routes CRUD
├── package.json
└── .gitignore
```

---

## 🚀 Installation & Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur (mode normal)
npm start

# 3. Lancer avec rechargement automatique (mode développement)
npm run dev
```

---

## ⚙️ Configuration `.env`

Le fichier `config/.env` contient :

```env
PORT=3000

# Connexion locale
MONGO_URI=mongodb://127.0.0.1:27017/usersdb

# Connexion Atlas (remplacez les valeurs)
# MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/usersdb
```

---

## 📋 Modèle User (User.js)

| Champ      | Type    | Obligatoire | Détail                    |
|------------|---------|-------------|---------------------------|
| `name`     | String  | ✅ Oui      | Nom de l'utilisateur      |
| `email`    | String  | ✅ Oui      | Unique, format email      |
| `age`      | Number  | ❌ Non      | Min : 0                   |
| `role`     | String  | ❌ Non      | `"user"` ou `"admin"`     |
| `createdAt`| Date    | auto        | Généré automatiquement    |
| `updatedAt`| Date    | auto        | Généré automatiquement    |

---

## 🧪 Tests avec Postman

### 1. GET — Tous les utilisateurs
```
GET http://localhost:3000/users
```

### 2. GET — Un utilisateur par ID
```
GET http://localhost:3000/users/<id>
```

### 3. POST — Créer un utilisateur
```
POST http://localhost:3000/users
Content-Type: application/json

{
  "name": "Alice Dupont",
  "email": "alice@example.com",
  "age": 28,
  "role": "user"
}
```

### 4. PUT — Modifier un utilisateur
```
PUT http://localhost:3000/users/<id>
Content-Type: application/json

{
  "name": "Alice Martin",
  "age": 29
}
```

### 5. DELETE — Supprimer un utilisateur
```
DELETE http://localhost:3000/users/<id>
```

---

## 📌 Codes de réponse HTTP

| Code | Signification                          |
|------|----------------------------------------|
| 200  | Succès (GET, PUT, DELETE)              |
| 201  | Créé avec succès (POST)                |
| 400  | Données invalides (validation échouée) |
| 404  | Utilisateur introuvable                |
| 500  | Erreur interne du serveur              |
