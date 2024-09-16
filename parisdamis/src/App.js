import React, { useState, createContext, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from 'react-router-dom';
import LoginForm from './components/Login';
import SignUpForm from './components/SignUpForm';
import Home from './pages/Home';
import Presentation from './components/Presentation'; // Importation du composant Presentation
import './App.css';

// Création du contexte pour les paris, qui permettra de partager les informations entre plusieurs composants
export const BetsContext = createContext();

function App() {
    // État pour stocker les paris (récupérés depuis le localStorage s'ils existent)
    const [bets, setBets] = useState(() => {
        const savedBets = localStorage.getItem('bets');
        return savedBets ? JSON.parse(savedBets) : [];
    });

    // État pour savoir si l'utilisateur est connecté ou non
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    // État pour stocker les informations de l'utilisateur connecté
    const [currentUser, setCurrentUser] = useState(null); 

    // Effet pour récupérer l'utilisateur connecté à partir du localStorage lors du premier rendu
    useEffect(() => {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            setIsUserLoggedIn(true);
            setCurrentUser(JSON.parse(savedUser)); // Charger les infos de l'utilisateur connecté
        }
    }, []);

    // Effet pour sauvegarder les paris dans le localStorage à chaque fois que 'bets' est mis à jour
    useEffect(() => {
        localStorage.setItem('bets', JSON.stringify(bets));
    }, [bets]);

    // Fonction qui est appelée lorsque l'utilisateur se connecte
    const handleLogin = (user) => {
        setIsUserLoggedIn(true); // Marquer l'utilisateur comme connecté
        setCurrentUser(user); // Stocker les informations de l'utilisateur connecté
        localStorage.setItem('currentUser', JSON.stringify(user)); // Sauvegarder l'utilisateur dans le localStorage
    };

    // Fonction qui est appelée lorsque l'utilisateur se déconnecte
    const handleLogout = () => {
        setIsUserLoggedIn(false); // Marquer l'utilisateur comme déconnecté
        setCurrentUser(null); // Réinitialiser les informations de l'utilisateur
        localStorage.removeItem('currentUser'); // Supprimer l'utilisateur du localStorage
    };

    // Fonction pour ajouter un nouveau pari à la liste des paris
    const addBet = (newBet) => {
        setBets(currentBets => [...currentBets, newBet]);
    };

    // Fonction pour supprimer un pari de la liste des paris en fonction de son index
    const removeBet = (index) => {
        if (window.confirm("Voulez-vous vraiment clôturer ce pari ?")) {
            setBets(currentBets => currentBets.filter((_, i) => i !== index));
        }
    };

    return (
        // Fournir le contexte des paris aux composants enfants
        <BetsContext.Provider value={{ bets, addBet, removeBet }}>
            <Router>
                <Routes>
                    {/* Route pour la page de connexion */}
                    <Route
                        path="/"
                        element={
                            // Si l'utilisateur est connecté, rediriger vers la page d'accueil (Home)
                            isUserLoggedIn ? (
                                <Navigate to="/home" />
                            ) : (
                                // Sinon, afficher la présentation et le formulaire de connexion
                                <div className="login-container">
                                    {/* Composant de présentation */}
                                    <Presentation />
                                    <h2>Connexion</h2>
                                    {/* Passez handleLogin pour gérer la connexion et définir l'utilisateur */}
                                    <LoginForm onLogin={handleLogin} />
                                    <p>
                                        {/* Lien pour aller à la page de création de compte */}
                                        <Link to="/signup">
                                            <button>Créer un compte</button>
                                        </Link>
                                    </p>
                                </div>
                            )
                        }
                    />
                    {/* Route pour la page d'accueil après la connexion */}
                    <Route
                        path="/home"
                        element={
                            // Si l'utilisateur est connecté, afficher la page Home
                            isUserLoggedIn ? (
                                // Passez currentUser à Home pour l'utiliser dans la page d'accueil
                                <Home onLogout={handleLogout} currentUser={currentUser} />
                            ) : (
                                // Si l'utilisateur n'est pas connecté, rediriger vers la page de connexion
                                <Navigate to="/" />
                            )
                        }
                    />
                    {/* Route pour la page d'inscription */}
                    <Route path="/signup" element={<SignUpForm />} />
                </Routes>
            </Router>
        </BetsContext.Provider>
    );
}

export default App;