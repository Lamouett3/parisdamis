import React, { useState, createContext } from 'react';
import CreateBetGroup from './components/CreateBetGroup';
import BetsInProgress from './components/BetsInProgress';
import './App.css';

export const BetsContext = createContext(null);

function App() {
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [bets, setBets] = useState([]);

    const handleLogin = () => {
        setIsUserLoggedIn(true);
    };

    const addBet = (newBet) => {
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + parseInt(newBet.duration));
        const betWithEndDate = { ...newBet, endDate: endDate.toISOString(), isCompleted: false };
        setBets(currentBets => [...currentBets, betWithEndDate]);
    };

    const removeBet = (index) => {
        if (window.confirm("Voulez-vous vraiment annuler ce pari?")) {
            setBets(currentBets => currentBets.filter((_, i) => i !== index));
        }
    };

    return (
        <BetsContext.Provider value={{ bets, addBet, removeBet }}>
            <div className="App">
                {!isUserLoggedIn ? (
                    <div className="login-container">
                        <h2>Connexion</h2>
                        <LoginForm onLogin={handleLogin} />
                        <p>
                            <button onClick={() => alert('Créer un compte non implémenté')}>
                                Créer un compte
                            </button>
                        </p>
                    </div>
                ) : (
                    <div className="betting-section">
                        <CreateBetGroup />
                        <BetsInProgress />
                    </div>
                )}
            </div>
        </BetsContext.Provider>
    );
}

function LoginForm({ onLogin }) {
    const [email, setEmail] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (email) {
            onLogin();
        }
    };

    return (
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
    );
}

export default App;