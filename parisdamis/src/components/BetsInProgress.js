import React, { useContext, useEffect, useState } from 'react';
import { BetsContext } from '../App';
import './BetsInProgress.css'; // Assurez-vous d'inclure le fichier CSS correspondant

const BetsInProgress = ({ bets }) => {
    const { removeBet } = useContext(BetsContext);

    const calculateTimeLeft = (endDate) => {
        const difference = +new Date(endDate) - +new Date();
        let timeLeft = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(bets.map(bet => calculateTimeLeft(bet.endDate)));

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(bets.map(bet => calculateTimeLeft(bet.endDate)));
        }, 1000);

        return () => clearInterval(timer);
    }, [bets]);

    return (
        <div className="bets-in-progress-container">
            <h2>Paris en Cours</h2>
            <ul>
                {bets.filter(bet => !bet.isCompleted).map((bet, index) => (
                    <li key={index}>
                        <p>Participants: {bet.participants.join(", ")}</p>
                        <p>Enjeu: {bet.stake}</p>
                        <p>Temps restant: {timeLeft[index] ? `${timeLeft[index].days}d ${timeLeft[index].hours}h ${timeLeft[index].minutes}m ${timeLeft[index].seconds}s` : "Calculating..."}</p>
                        <button onClick={() => removeBet(index)} style={{ color: 'red', marginLeft: '10px' }}>✖ Annuler</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BetsInProgress;