import React, { useContext } from 'react';
import CreateBetGroup from '../components/CreateBetGroup'; // Assurez-vous que le chemin est correct
import BetsInProgress from '../components/BetsInProgress'; // Assurez-vous que le chemin est correct
import { BetsContext } from '../App'; // Si le contexte est dans App.js

function Home({ onLogout }) {  // Ajout de la fonction onLogout
    const { bets, addBet, removeBet } = useContext(BetsContext);

    return (
        <div className="home-container">
            <h1>Bienvenue sur la page d'accueil</h1>
            <button onClick={onLogout}>Déconnexion</button> {/* Bouton de déconnexion */}
            <CreateBetGroup addBet={addBet} />
            <BetsInProgress bets={bets} removeBet={removeBet} />
        </div>
    );
}

export default Home;