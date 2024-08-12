import React, { useContext } from 'react';
import './BetsInProgress.css';
import { BetsContext } from '../App';

const BetsInProgress = ({ bets }) => {
    const { removeBet } = useContext(BetsContext);

    return (
        <div>
            <h2>Paris en Cours</h2>
            <ul>
                {bets.filter(bet => !bet.isCompleted).map((bet, index) => (
                    <li key={index}>
                        <p>Participants: {bet.participants}</p>
                        <p>Enjeu: {bet.stake}</p>
                        <p>Durée restante: {bet.duration} jours</p>
                        <button onClick={() => removeBet(index)} style={{ color: 'red', marginLeft: '10px' }}>✖</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BetsInProgress;