const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = 5001;

app.use(bodyParser.json());

// Emplacement du fichier JSON pour stocker les données des utilisateurs
const USER_FILE = './users.json';

app.post('/signup', (req, res) => {
    const { username, email } = req.body;

    if (!username || !email) {
        return res.status(400).send('Username and email are required');
    }

    // Lire le fichier JSON pour ajouter un nouvel utilisateur
    fs.readFile(USER_FILE, (err, data) => {
        if (err && err.code === 'ENOENT') {
            // Si le fichier n'existe pas, créez-le avec le premier utilisateur
            return fs.writeFile(USER_FILE, JSON.stringify([req.body], null, 2), (err) => {
                if (err) {
                    return res.status(500).send('Error writing to file');
                }
                return res.status(201).send('User created successfully');
            });
        } else if (err) {
            return res.status(500).send('Error reading user file');
        }

        // Ajouter l'utilisateur si le fichier existe déjà
        const users = JSON.parse(data.toString());
        users.push(req.body);
        fs.writeFile(USER_FILE, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).send('Error writing to file');
            }
            return res.status(201).send('User created successfully');
        });
    });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));