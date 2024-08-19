import React, { useState } from 'react';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch('http://localhost:5001/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            const data = await response.json();
            if (response.ok) {
                setMessage(`Bienvenue ${email}!`);
            } else {
                throw new Error(data.error || 'Erreur lors de la connexion');
            }
        } catch (error) {
            setMessage(error.message === 'User not found' 
                ? 'Email non trouvé. Merci de vous créer un compte.' 
                : 'Merci de vous créer un compte');
        }
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <label htmlFor="email">Adresse mail :</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={handleEmailChange}
                    required
                />
                <button type="submit">Entrer</button>
            </form>
            {message && <p className="login-message">{message}</p>}
        </div>
    );
}

export default Login;