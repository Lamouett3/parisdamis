const express = require('express');
const app = express();
const PORT = process.env.PORT || 5001; // Changez 5000 par 5001

app.use(express.json()); // Middleware pour parser le JSON

app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});