const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware pour autoriser les requêtes cross-origin
app.use(cors({
    origin: 'http://localhost:3000' // Autorise uniquement les requêtes de cette origine
}));

// Middleware pour parser les requêtes JSON
app.use(bodyParser.json());

// Définition du chemin du fichier JSON qui stocke les données des utilisateurs
const USER_FILE = './users.json';

// Route pour l'inscription d'un nouvel utilisateur
app.post('/signup', (req, res) => {
    const { firstName, lastName, email, birthDate } = req.body;

    fs.readFile(USER_FILE, (err, data) => {
        if (err && err.code === 'ENOENT') {
            // Si le fichier n'existe pas, créez-le avec le premier utilisateur
            const users = [req.body];
            fs.writeFile(USER_FILE, JSON.stringify(users, null, 2), err => {
                if (err) {
                    res.status(500).json({ error: 'Error writing to file', message: err.message });
                } else {
                    res.status(201).json({ message: 'User created successfully' });
                }
            });
        } else if (err) {
            res.status(500).json({ error: 'Error reading file', message: err.message });
        } else {
            const users = JSON.parse(data.toString() || "[]");
            if (users.some(user => user.email === email)) {
                res.status(400).json({ error: 'Email already exists' });
            } else {
                users.push(req.body);
                fs.writeFile(USER_FILE, JSON.stringify(users, null, 2), err => {
                    if (err) {
                        res.status(500).json({ error: 'Error writing to file', message: err.message });
                    } else {
                        res.status(201).json({ message: 'User created successfully' });
                    }
                });
            }
        }
    });
});

// Route pour la connexion d'un utilisateur
app.post('/login', (req, res) => {
    const { email } = req.body;

    fs.readFile(USER_FILE, (err, data) => {
        if (err) {
            res.status(500).json({ error: 'Error reading user data', message: err.message });
        } else {
            const users = JSON.parse(data.toString());
            const user = users.find(user => user.email === email);

            if (!user) {
                res.status(404).json({ error: 'User not found' });
            } else {
                res.status(200).json({ message: 'User logged in successfully' });
            }
        }
    });
});

// Middleware pour la gestion des erreurs globale
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});