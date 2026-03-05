const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const path = require("path");
const csrf = require("csurf");
const express = require("express");

const app = express();
const csrfProtection = csrf({ cookie: true });
const PORT = process.env.PORT || 3000;

app.use(csrfProtection);
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permettre les requêtes cross-origin
app.use(express.json());
app.use(express.static("public"));

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/newsletter_db";

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connecté à MongoDB avec succès");
  })
  .catch((error) => {
    console.error("Erreur de connexion à MongoDB:", error.message);
  });

// Define le schéma MongoDB pour les subscribers
const subscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  prenom: {
    type: String,
    required: true,
    trim: true,
  },
  nom: {
    type: String,
    required: true,
    trim: true,
  },
  dateInscription: {
    type: Date,
    default: Date.now,
  },
});

// Créer le modèle
const Subscriber = mongoose.model("Subscriber", subscriberSchema);

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Route pour la page d'accueil
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Inscription endpoint
app.post("/api/subscribe", async (req, res) => {
  try {
    const { email, prenom, nom } = req.body;

    // deux couches de validation (front et back). Necessary ? No, but always good to have
    const errors = {};
    let hasErrors = false;

    // Validation côté serveur
    if (!prenom || prenom.trim() === "") {
      errors.prenom = "Le prénom est obligatoire";
      hasErrors = true;
    }

    if (!nom || nom.trim() === "") {
      errors.nom = "Le nom est obligatoire";
      hasErrors = true;
    }

    if (!email || email.trim() === "") {
      errors.email = "L'email est obligatoire";
      hasErrors = true;
    } else if (!isValidEmail(email)) {
      errors.email = "L'email n'est pas valide";
      hasErrors = true;
    } else {
      // Vérifier si l'email existe déjà dans la base de données
      const existingSubscriber = await Subscriber.findOne({
        email: email.trim().toLowerCase(),
      });

      if (existingSubscriber) {
        errors.isEmailInDb = true;
        errors.email = "Cette adresse email est déjà inscrite";
        hasErrors = true;
      }
    }

    // error handling
    if (hasErrors) {
      return res.status(400).json({
        success: false,
        errors: errors,
        message: "Validation échouée",
      });
    }

    // Créer un nouveau abonné
    const newSubscriber = new Subscriber({
      email: email.trim().toLowerCase(),
      prenom: prenom.trim(),
      nom: nom.trim(),
    });

    await newSubscriber.save();

    // We're good baby bro
    res.status(201).json({
      success: true,
      message: "Inscription réussie",
      data: {
        email: newSubscriber.email,
        prenom: newSubscriber.prenom,
        nom: newSubscriber.nom,
        dateInscription: newSubscriber.dateInscription,
      },
    });
  } catch (error) {
    console.error("Erreur lors de l'inscription:", error);

    // Gérer les erreurs MongoDB spécifiques
    if (error.code === 11000) {
      // Erreur de duplication (email déjà existant)
      return res.status(400).json({
        success: false,
        errors: {
          isEmailInDb: true,
          email: "Cette adresse email est déjà inscrite",
        },
        message: "Email déjà utilisé",
      });
    }

    // Server error fallback 
    res.status(500).json({
      success: false,
      errors: {
        server: "Erreur serveur",
      },
      message: "Une erreur est survenue lors du traitement de votre demande",
    });
  }
});

// Récupérer tous les abonnés (optionnel) / use postman or sum'tin
app.get("/api/subscribers", async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ dateInscription: -1 });
    res.json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des abonnés:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des abonnés",
    });
  }
});

// Delete un abonné par email (optionnel)
app.delete("/api/subscribe/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const result = await Subscriber.deleteOne({ email: email.toLowerCase() });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Abonné non trouvé",
      });
    }

    res.json({
      success: true,
      message: "Abonné supprimé avec succès",
    });
  } catch (error) {
    console.error("Erreur lors de la suppression:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression",
    });
  }
});

// Route 404 pour les routes non trouvées
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route non trouvée",
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
  console.log(`Page d'accueil: http://localhost:${PORT}`);
  console.log(`API disponible sur: http://localhost:${PORT}/api/subscribe`);
});

/* Stop server gracefully
process.on("SIGINT", async () => {
  console.log("\n Arrêt du serveur...");
  await mongoose.connection.close();
  console.log("Connexion MongoDB fermée");
  process.exit(0);
});*/
