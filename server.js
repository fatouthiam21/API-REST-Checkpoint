// Chargement des variables d'environnement depuis config/.env
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json()); // Parse les requêtes JSON
app.use(express.urlencoded({ extended: true }));

// ─── Connexion à MongoDB ───────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connecté à MongoDB avec succès !"))
  .catch((err) => {
    console.error("❌ Erreur de connexion à MongoDB :", err.message);
    process.exit(1);
  });

// ─── Routes ───────────────────────────────────────────────────────────────────

// ── GET /users — Retourner tous les utilisateurs ──────────────────────────────
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la récupération des utilisateurs",
      error: err.message,
    });
  }
});

// ── GET /users/:id — Retourner un utilisateur par ID ─────────────────────────
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur serveur",
      error: err.message,
    });
  }
});

// ── POST /users — Ajouter un nouvel utilisateur ───────────────────────────────
app.post("/users", async (req, res) => {
  try {
    const { name, email, age, role } = req.body;

    const newUser = new User({ name, email, age, role });
    const savedUser = await newUser.save();

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      data: savedUser,
    });
  } catch (err) {
    // Gestion de l'erreur d'email en double
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Cet email est déjà utilisé",
      });
    }
    res.status(400).json({
      success: false,
      message: "Erreur lors de la création de l'utilisateur",
      error: err.message,
    });
  }
});

// ── PUT /users/:id — Modifier un utilisateur par ID ──────────────────────────
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Retourne le document mis à jour
        runValidators: true, // Applique les validations du schéma
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      message: "Utilisateur mis à jour avec succès",
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Erreur lors de la mise à jour",
      error: err.message,
    });
  }
});

// ── DELETE /users/:id — Supprimer un utilisateur par ID ──────────────────────
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      message: "Utilisateur supprimé avec succès",
      data: deletedUser,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression",
      error: err.message,
    });
  }
});

// ── Route par défaut ──────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({
    message: "🚀 API Users en ligne",
    routes: {
      "GET /users":        "Récupérer tous les utilisateurs",
      "GET /users/:id":    "Récupérer un utilisateur par ID",
      "POST /users":       "Créer un nouvel utilisateur",
      "PUT /users/:id":    "Modifier un utilisateur par ID",
      "DELETE /users/:id": "Supprimer un utilisateur par ID",
    },
  });
});

// ─── Démarrage du serveur ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
