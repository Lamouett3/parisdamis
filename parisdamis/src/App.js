import React, { useState, createContext, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from 'react-router-dom';
import LoginForm from './components/Login';
import SignUpForm from './components/SignUpForm';
import Home from './pages/Home';
import './App.css';

export const BetsContext = createContext();

function App() {
    const [bets, setBets] = useState(() => {
        const savedBets = localStorage.getItem('bets');
        return savedBets ? JSON.parse(savedBets) : [];
    });

    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); // État pour l'utilisateur connecté

    useEffect(() => {
        localStorage.setItem('bets', JSON.stringify(bets));
    }, [bets]);

    const handleLogin = (user) => {
        setIsUserLoggedIn(true);
        setCurrentUser(user); // Stocker l'utilisateur lors de la connexion
    };

    const handleLogout = () => {
        setIsUserLoggedIn(false);
        setCurrentUser(null); // Réinitialiser l'utilisateur lors de la déconnexion
    };

    // Fonction pour ajouter un pari
    const addBet = (newBet) => {
        setBets(currentBets => [...currentBets, newBet]);
    };

    // Fonction pour supprimer un pari
    const removeBet = (index) => {
        if (window.confirm("Voulez-vous vraiment clôturer ce pari ?")) {
            setBets(currentBets => currentBets.filter((_, i) => i !== index));
        }
    };

    return (
        <BetsContext.Provider value={{ bets, addBet, removeBet }}>
            <Router>
                <Routes>
                    <Route
                        path="/"
                        element={
                            isUserLoggedIn ? (
                                <Navigate to="/home" />
                            ) : (
                                <div className="login-container">
                                    <h2>Connexion</h2>
                                    {/* Passez handleLogin pour gérer la connexion et définir l'utilisateur */}
                                    <LoginForm onLogin={handleLogin} />
                                    <p>
                                        <Link to="/signup">
                                            <button>Créer un compte</button>
                                        </Link>
                                    </p>
                                </div>
                            )
                        }
                    />
                    <Route
                        path="/home"
                        element={
                            isUserLoggedIn ? (
                                // Passez currentUser à Home
                                <Home onLogout={handleLogout} currentUser={currentUser} />
                            ) : (
                                <Navigate to="/" />
                            )
                        }
                    />
                    <Route path="/signup" element={<SignUpForm />} />
                </Routes>
            </Router>
        </BetsContext.Provider>
    );
}

export default App;