import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Utilisation de useNavigate ici

function SignUpForm({ onSignUp }) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [message, setMessage] = useState('');

    const navigate = useNavigate(); // Utilisation du hook ici

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch('http://localhost:5001/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ firstName, lastName, email, birthDate }),
            });

            if (response.ok) {
                const result = await response.json();
                setMessage(result.message);
                if (onSignUp) {
                    onSignUp(); // Appeler la fonction passée depuis App.js après l'inscription réussie
                }
                navigate('/'); // Redirection après inscription
            } else {
                const result = await response.json();
                setMessage(result.error || "Une erreur est survenue. Veuillez réessayer.");
            }
        } catch (error) {
            console.error("Erreur:", error);
            setMessage("Une erreur est survenue. Veuillez réessayer.");
        }
    };

    return (
        <div className="signup-form-container">
            <form onSubmit={handleSubmit} className="signup-form">
                <label>Prénom :</label>
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />
                <label>Nom :</label>
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />
                <label>Email :</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <label>Date de Naissance :</label>
                <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    required
                />
                <button type="submit">Créer un compte</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default SignUpForm;