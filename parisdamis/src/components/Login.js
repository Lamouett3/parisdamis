import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginForm({ onLogin }) {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        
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
                if (result.success) {
                    setMessage(`Bienvenue ${email}! Vous êtes connecté.`);
                    onLogin({ email });  // Passer l'utilisateur connecté
                    navigate('/home');
                } else {
                    setMessage("Adresse mail non trouvée. Veuillez créer un compte.");
                }
            } else {
                setMessage("Une erreur est survenue. Veuillez réessayer.");
            }
        } catch (error) {
            console.error("Erreur:", error);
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

export default LoginForm;