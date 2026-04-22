# 📚 API Bibliothèque — Cours 2026

API REST de gestion de bibliothèque développée avec **Express.js** et **MongoDB**.

---

## 🚀 Installation & Lancement

### Prérequis

- Node.js >= 18
- MongoDB (local ou Atlas)

### Étapes


```bash
# 1. Cloner le projet


# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditez .env avec vos valeurs

# 4. Peupler la base de données (3 auteurs, 5 livres, 2 emprunts)
npm run seed

# 5. Lancer le serveur
npm run dev       # mode développement (nodemon)
npm start         # mode production
```

---

## ⚙️ Variables d'environnement (`.env`)

| Variable        | Description                     | Exemple                                    |
|-----------------|---------------------------------|--------------------------------------------|
| `PORT`          | Port du serveur                 | `3000`                                     |
| `MONGODB_URI`   | URI de connexion MongoDB        | `mongodb://localhost:27017/bibliotheque`   |
| `JWT_SECRET`    | Clé secrète pour les tokens JWT | `super_secret_key_change_this`             |
| `JWT_EXPIRES_IN`| Durée de validité du token      | `24h`                                      |

---

## 📖 Documentation

- **Swagger UI** : [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **Fichier OpenAPI** : `swagger/openapi.yaml`

---

## 🔐 Authentification

Les routes protégées nécessitent un token JWT dans le header HTTP :

```
Authorization: Bearer <token>
```

**Obtenir un token :**

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password123"}'
```

> Le seeder crée automatiquement l'utilisateur `admin` / `password123`.

---

## 📡 Endpoints

### Authentification

| Méthode | Endpoint              | Auth | Description           |
|---------|-----------------------|------|-----------------------|
| POST    | `/api/v1/auth/login`  | Non  | Connexion → token JWT |

### Auteurs

| Méthode | Endpoint                  | Auth | Description                     |
|---------|---------------------------|------|---------------------------------|
| GET     | `/api/v1/authors`         | Non  | Liste tous les auteurs          |
| POST    | `/api/v1/authors`         | Oui  | Créer un auteur                 |
| GET     | `/api/v1/authors/:id`     | Non  | Détails + livres de l'auteur    |
| PUT     | `/api/v1/authors/:id`     | Oui  | Modifier un auteur              |
| DELETE  | `/api/v1/authors/:id`     | Oui  | Supprimer un auteur             |

### Livres

| Méthode | Endpoint                  | Auth | Description                          |
|---------|---------------------------|------|--------------------------------------|
| GET     | `/api/v1/books`           | Non  | Liste les livres (`?available=true`) |
| POST    | `/api/v1/books`           | Oui  | Ajouter un livre                     |
| GET     | `/api/v1/books/:id`       | Non  | Détails d'un livre + auteur          |
| PUT     | `/api/v1/books/:id`       | Oui  | Modifier un livre                    |
| DELETE  | `/api/v1/books/:id`       | Oui  | Supprimer un livre                   |

### Emprunts

| Méthode | Endpoint                         | Auth | Description                    |
|---------|----------------------------------|------|--------------------------------|
| GET     | `/api/v1/borrows`                | Oui  | Liste les emprunts en cours    |
| POST    | `/api/v1/borrows`                | Oui  | Enregistrer un emprunt         |
| PATCH   | `/api/v1/borrows/:id/return`     | Oui  | Marquer un livre comme rendu   |

---

## 📦 Format des réponses

Toutes les réponses suivent le format uniforme :

```json
{
  "success": true,
  "data": { ... },
  "message": "Description de l'opération"
}
```

En cas d'erreur de validation :

```json
{
  "success": false,
  "message": "Validation échouée",
  "errors": {
    "isbn": ["L'ISBN est requis."],
    "title": ["Le titre est requis."]
  }
}
```

---

## 🧪 Tests Postman

Le dossier `postman/` contient :

- `collection_bibliotheque.json` — Collection avec tous les endpoints et tests automatisés
- `env_dev.json` — Environnement Développement
- `env_prod.json` — Environnement Production

**Import dans Postman :**
1. Ouvrir Postman → Import
2. Glisser les fichiers JSON
3. Sélectionner l'environnement **Développement**
4. Lancer `POST /auth/login` en premier (remplit `{{token}}` automatiquement)
5. Utiliser **Collection Runner** pour exécuter tous les tests

---

## 🗂️ Structure du projet

```
bibliotheque-api/
├── src/
│   ├── config/         # DB et JWT
│   ├── controllers/    # Logique métier
│   ├── middlewares/    # Auth, validation, erreurs
│   ├── models/         # Schémas Mongoose
│   ├── routes/         # Définition des routes
│   ├── validators/     # Règles express-validator
│   ├── utils/          # Helper réponse uniforme
│   └── app.js
├── swagger/
│   └── openapi.yaml    # Documentation OpenAPI 3.x
├── seeders/
│   └── seed.js         # Données de test
├── postman/            # Collection + environnements
├── server.js
├── .env.example
└── README.md
```
