import React, { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import CreateBetGroup from './components/CreateBetGroup';
import BetsInProgress from './components/BetsInProgress';
import CompletedBets from './components/CompletedBets';
import './App.css';

function App() {
    const [bets, setBets] = useState([
        { participants: 'Alice, Bob', stake: '100$', duration: 5, isCompleted: false },
        { participants: 'Alice, Charlie', stake: '200$', duration: 0, isCompleted: true, result: 'Charlie wins' }
    ]);

    const addBet = (newBet) => {
        setBets(currentBets => {
            const updatedBets = [...currentBets, newBet];
            console.log("Updated Bets:", updatedBets);  // Debugging: Show updated bets
            return updatedBets;
        });
    };

    const handleNewBet = () => {
        const newBet = {
            participants: 'Dave, Eva', // Assurez-vous que les noms sont bien formatés
            stake: '150$', // Vérifiez le format des montants des enjeux
            duration: 10, // Assurez-vous que la durée est un nombre valide
            isCompleted: false // Ceci est crucial pour que le pari apparaisse dans les paris en cours
        };
        addBet(newBet);
        console.log("New Bet Added: ", newBet); // Vérifiez que le pari ajouté est correct
    };

    return (
        <div className="App">
            <Header />
            <Main />
            <button onClick={handleNewBet}>Ajouter un Pari</button> {/* Button to add a bet */}
            <CreateBetGroup />
            <BetsInProgress bets={bets} />
            <CompletedBets bets={bets} />
            <Footer />
        </div>
    );
}

export default App;