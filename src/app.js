const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger UI
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger/openapi.yaml'));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customSiteTitle: 'API Bibliothèque — Docs',
}));

// Routes API
app.use('/api/v1', routes);

// Gestion des routes inconnues
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route introuvable' });
});

// Gestion globale des erreurs
app.use(errorHandler);

module.exports = app;
