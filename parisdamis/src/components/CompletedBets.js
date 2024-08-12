import React from 'react';
import './CompletedBets.css';

const CompletedBets = ({ bets }) => {
    return (
        <div className="completed-bets">
            <h2>Paris Terminés</h2>
            <ul>
                {bets.filter(bet => bet.isCompleted).map((bet, index) => (
                    <li key={index}>
                        <p>Participants: {bet.participants}</p>
                        <p>Enjeu: {bet.stake}</p>
                        <p>Résultat: {bet.result}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CompletedBets;