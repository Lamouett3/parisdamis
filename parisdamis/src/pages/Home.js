import React, { useContext } from 'react';
import './Home.css';
import CreateBetGroup from '../components/CreateBetGroup'; 
import BetsInProgress from '../components/BetsInProgress'; 
import SocialButton from '../components/SocialButton';  // Importer le composant SocialButton
import { BetsContext } from '../App'; 

function Home({ onLogout, currentUser, onAddUser }) {
    const { bets, addBet, removeBet } = useContext(BetsContext);

    return (
        <div className="home-container">
            <h1>Paris d’Amis : <br /> Des paris sans limite, des amis sans peur</h1>
            
            {/* Intégrer le bouton social */}
            <SocialButton currentUser={currentUser} onLogout={onLogout} onAddUser={onAddUser} />
            
            <CreateBetGroup addBet={addBet} />
            <BetsInProgress bets={bets} removeBet={removeBet} />
        </div>
    );
}

export default Home;