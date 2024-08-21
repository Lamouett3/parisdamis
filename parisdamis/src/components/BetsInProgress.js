import React, { useContext } from 'react';
import { BetsContext } from '../App';

function BetsInProgress() {
    const { bets } = useContext(BetsContext);

    return (
        <div>
            <h3>Paris en Cours</h3>
            {bets.map((bet, index) => (
                <div key={index}>
                    <p>{bet.participants} - {bet.stake}</p>
                </div>
            ))}
        </div>
    );
}

export default BetsInProgress;