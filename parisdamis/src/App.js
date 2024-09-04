import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from 'react-router-dom'; // Retrait de useNavigate ici
import LoginForm from './components/Login';
import SignUpForm from './components/SignUpForm'; // Utilisation de SignUpForm
import Home from './pages/Home';
import './App.css';

export const BetsContext = createContext();

function App() {
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [bets, setBets] = useState([]);

    const handleLogin = () => {
        setIsUserLoggedIn(true);
    };

    const handleLogout = () => {
        setIsUserLoggedIn(false); // Déconnexion
    };

    // Fonction pour ajouter un pari
    const addBet = (newBet) => {
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + parseInt(newBet.duration));
        const betWithEndDate = { ...newBet, endDate: endDate.toISOString(), isCompleted: false };
        setBets(currentBets => [...currentBets, betWithEndDate]);
    };

    // Fonction pour supprimer un pari
    const removeBet = (index) => {
        if (window.confirm("Voulez-vous vraiment annuler ce pari?")) {
            setBets(currentBets => currentBets.filter((_, i) => i !== index));
        }
    };

    return (
        <BetsContext.Provider value={{ bets, addBet, removeBet }}>
            <Router>
                <Routes>
                    {/* Route pour la page de connexion */}
                    <Route
                        path="/"
                        element={
                            isUserLoggedIn ? (
                                <Navigate to="/home" />
                            ) : (
                                <div className="login-container">
                                    <h2>Connexion</h2>
                                    <LoginForm onLogin={handleLogin} />
                                    <p>
                                        {/* Utilisation de Link pour rediriger vers la page d'inscription */}
                                        <Link to="/signup">
                                            <button>Créer un compte</button>
                                        </Link>
                                    </p>
                                </div>
                            )
                        }
                    />
                    {/* Route pour la page d'accueil après connexion */}
                    <Route
                        path="/home"
                        element={
                            isUserLoggedIn ? (
                                <Home onLogout={handleLogout} />  // Passer la fonction de déconnexion ici
                            ) : (
                                <Navigate to="/" />
                            )
                        }
                    />
                    {/* Route pour le formulaire de création de compte */}
                    <Route path="/signup" element={<SignUpForm />} />
                </Routes>
            </Router>
        </BetsContext.Provider>
    );
}

export default App;