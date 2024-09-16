import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Hook pour naviguer entre les pages

function LoginForm({ onLogin }) {
    // États pour stocker l'email saisi par l'utilisateur et les messages d'erreur/succès
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // Hook utilisé pour rediriger l'utilisateur après la connexion

    // Fonction déclenchée lors de la soumission du formulaire de connexion
    const handleSubmit = async (event) => {
        event.preventDefault(); // Empêcher le comportement par défaut de rechargement de la page

        try {
            // Effectuer une requête POST vers le serveur pour tenter de se connecter avec l'email fourni
            const response = await fetch('http://localhost:5001/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }), // Envoyer l'email au serveur
            });

            if (response.ok) {
                const result = await response.json(); // Récupérer la réponse du serveur
                if (result.success) {
                    // Si la connexion réussit
                    setMessage(`Bienvenue ${email}! Vous êtes connecté.`);
                    onLogin({ email });  // Appeler la fonction pour marquer l'utilisateur comme connecté
                    navigate('/home');   // Rediriger vers la page d'accueil après connexion
                } else {
                    // Si l'email n'est pas trouvé dans la base de données
                    setMessage("Adresse mail non trouvée. Veuillez créer un compte.");
                }
            } else {
                // Si le serveur renvoie une erreur autre que l'email non trouvé
                setMessage("Une erreur est survenue. Veuillez réessayer.");
            }
        } catch (error) {
            // Gérer les erreurs liées à la requête (par exemple, si le serveur est injoignable)
            console.error("Erreur:", error);
            setMessage("Une erreur est survenue. Veuillez réessayer.");
        }
    };

    return (
        <div className="login-form-container">
            {/* Formulaire de connexion */}
            <form onSubmit={handleSubmit} className="login-form">
                <label htmlFor="email">Adresse mail :</label>
                {/* Champ de saisie pour l'email */}
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} // Mettre à jour l'état lorsque l'utilisateur saisit son email
                    required // Rend le champ obligatoire
                />
                <button type="submit">Se connecter</button> {/* Bouton de soumission */}
            </form>
            {/* Affichage du message d'erreur ou de succès */}
            {message && <p className="login-message">{message}</p>}
        </div>
    );
}

export default LoginForm;