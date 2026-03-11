// ============================================================
// 🚀 APP.JS — Le fichier principal de l'application
// ============================================================

const express = require("express");
const app = express();

// ────────────────────────────────────────────────────────────
// ÉTAPE 1 : Activer le middleware JSON
// ────────────────────────────────────────────────────────────
// express.json() lit le body des requêtes POST et le met dans req.body
app.use(express.json());

// ────────────────────────────────────────────────────────────
// ÉTAPE 2 : Brancher les routes des produits
// ────────────────────────────────────────────────────────────
// Toutes les routes de productRoutes.js commenceront par /api/products
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// ────────────────────────────────────────────────────────────
// ÉTAPE 3 : Route catch-all pour les erreurs 404
// ────────────────────────────────────────────────────────────
// Si aucune route ne correspond, on renvoie une erreur 404
app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée" });
});

module.exports = app;