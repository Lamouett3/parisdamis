import React, { useState, createContext, useEffect } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import CreateBetGroup from './components/CreateBetGroup';
import BetsInProgress from './components/BetsInProgress';
import CompletedBets from './components/CompletedBets';
import './App.css';

export const BetsContext = createContext(null);

function App() {
    // Charger l'état initial à partir de localStorage ou initialiser à vide si rien n'est trouvé
    const [bets, setBets] = useState(() => {
        const savedBets = localStorage.getItem('bets');
        return savedBets ? JSON.parse(savedBets) : [];
    });

    useEffect(() => {
        // Sauvegarder les paris dans localStorage à chaque mise à jour de `bets`
        localStorage.setItem('bets', JSON.stringify(bets));
    }, [bets]);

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
        <BetsContext.Provider value={{ addBet, removeBet }}>
            <div className="App">
                <Header />
                <Main />
                <CreateBetGroup />
                <BetsInProgress bets={bets} />
                <CompletedBets bets={bets} />
                <Footer />
            </div>
        </BetsContext.Provider>
    );
}

export default App;