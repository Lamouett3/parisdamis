import React, { useState, createContext } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import CreateBetGroup from './components/CreateBetGroup';
import BetsInProgress from './components/BetsInProgress';
import CompletedBets from './components/CompletedBets';
import './App.css';

export const BetsContext = createContext(null);  // Création du contexte

function App() {
    const [bets, setBets] = useState([]);

    const addBet = (newBet) => {
        setBets(currentBets => [...currentBets, newBet]);
    };

    return (
        <BetsContext.Provider value={{ addBet }}>  {/* Fournir `addBet` à travers le contexte */}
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