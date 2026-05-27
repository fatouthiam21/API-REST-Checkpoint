const mongoose = require("mongoose");

// Définition du schéma Mongoose pour un utilisateur
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Le nom est obligatoire"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Veuillez entrer un email valide"],
    },
    age: {
      type: Number,
      min: [0, "L'âge ne peut pas être négatif"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true, // Ajoute createdAt et updatedAt automatiquement
  }
);

// Export du modèle
const User = mongoose.model("User", userSchema);

module.exports = User;
