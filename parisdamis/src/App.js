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

    return (
        <div className="App">
            <Header />
            <Main />
            <CreateBetGroup />
            <BetsInProgress bets={bets} />
            <CompletedBets bets={bets} />
            <Footer />
        </div>
    );
}

export default App;