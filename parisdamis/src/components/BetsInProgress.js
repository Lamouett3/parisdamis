import React from 'react';
import './BetsInProgress.css'; // Ensure you have this CSS file

const BetsInProgress = ({ bets }) => {
    console.log("Paris en cours: ", bets.filter(bet => !bet.isCompleted)); // Debug pour voir les données filtrées

    return (
        <div>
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