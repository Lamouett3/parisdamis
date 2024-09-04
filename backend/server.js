const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware pour autoriser les requêtes cross-origin
app.use(cors({
    origin: 'http://localhost:3000' // Autorise uniquement les requêtes provenant du frontend
}));

// Middleware pour parser les requêtes JSON
app.use(bodyParser.json());

// Chemin vers le fichier JSON qui simule une base de données pour les utilisateurs
const USER_FILE = './users.json';

// Route pour l'inscription d'un nouvel utilisateur
app.post('/signup', (req, res) => {
    const { firstName, lastName, email, birthDate } = req.body;

    // Lecture du fichier users.json
    fs.readFile(USER_FILE, (err, data) => {
        if (err && err.code === 'ENOENT') {
            return fs.writeFile(USER_FILE, JSON.stringify([req.body], null, 2), (err) => {
                if (err) {
                    return res.status(500).json({ error: 'Erreur lors de la création de l\'utilisateur' });
                }
                return res.status(201).json({ message: 'Utilisateur créé avec succès' });
            });
        } else if (err) {
            return res.status(500).json({ error: 'Erreur lors de la lecture du fichier' });
        }

        const users = JSON.parse(data.toString() || "[]");
        if (users.some(user => user.email === email)) {
            return res.status(400).json({ error: 'L\'adresse e-mail existe déjà' });
        }

        users.push(req.body);
        fs.writeFile(USER_FILE, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Erreur lors de l\'écriture dans le fichier' });
            }
            return res.status(201).json({ message: 'Utilisateur créé avec succès' });
        });
    });
});

// Route pour la connexion d'un utilisateur
app.post('/login', (req, res) => {
    const { email } = req.body;

    // Lire le fichier users.json pour vérifier si l'utilisateur existe
    fs.readFile(USER_FILE, (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Erreur lors de la lecture des données utilisateur.' });
        }

        const users = JSON.parse(data.toString());
        const user = users.find(user => user.email === email);

        if (!user) {
            return res.status(404).json({ error: 'Adresse mail non trouvée.' });
        }

        // Si l'utilisateur est trouvé, renvoyer une réponse de succès
        return res.status(200).json({ success: true });
    });
});

// Middleware pour la gestion des erreurs globales
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erreur serveur interne', message: err.message });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Le serveur tourne sur le port ${PORT}`);
});