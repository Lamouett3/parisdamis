import React from 'react';

function BetsInProgress({ bets }) {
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