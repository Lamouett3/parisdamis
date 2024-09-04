import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Utilisation de useNavigate pour la redirection

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // Utilisation du hook useNavigate pour rediriger après connexion réussie

    const handleSubmit = async (event) => {
        event.preventDefault();

        console.log("Tentative de connexion avec l'email :", email); // Débogage de l'email saisi

        try {
            const response = await fetch('http://localhost:5001/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                const result = await response.json();
                console.log("Réponse du serveur :", result); // Débogage de la réponse du serveur

                // Vérification si le message de connexion est "User logged in successfully"
                if (result.message === 'User logged in successfully') {
                    setMessage(`Bienvenue ${email}! Vous êtes connecté.`);
                    onLogin();  // Appeler la fonction pour changer l'état de connexion
                    navigate('/home');  // Redirection vers la page d'accueil
                } else {
                    setMessage("Adresse mail non trouvée. Veuillez créer un compte.");
                }
            } else {
                const result = await response.json();
                console.log("Erreur du serveur :", result); // Débogage des erreurs du serveur
                setMessage(result.error || "Une erreur est survenue. Veuillez réessayer.");
            }
        } catch (error) {
            console.error("Erreur lors de la requête :", error);
            setMessage("Une erreur est survenue. Veuillez réessayer.");
        }
    };

    return (
        <div className="login-form-container">
            <form onSubmit={handleSubmit} className="login-form">
                <label htmlFor="email">Adresse mail :</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit">Se connecter</button>
            </form>
            {message && <p className="login-message">{message}</p>}
        </div>
    );
}

export default Login;