import React from 'react';
import './BetsInProgress.css';

const BetsInProgress = ({ bets }) => {
    return (
        <div className="bets-in-progress">
            <h2>Paris en Cours</h2>
            <ul>
                {bets.filter(bet => !bet.isCompleted).map((bet, index) => (
                    <li key={index}>
                        <p>Participants: {bet.participants}</p>
                        <p>Enjeu: {bet.stake}</p>
                        <p>Durée restante: {bet.duration} jours</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BetsInProgress;