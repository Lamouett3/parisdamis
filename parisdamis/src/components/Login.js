import React, { useState } from 'react';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log('onLogin is:', typeof onLogin);  // Voir ce qu'est réellement onLogin
        if (typeof onLogin === 'function') {
            onLogin();  // Appel de la fonction si c'est bien une fonction
        } else {
            console.error('onLogin is not a function, something went wrong');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Adresse mail :</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit">Entrer</button>
            </form>
        </div>
    );
}

export default Login;