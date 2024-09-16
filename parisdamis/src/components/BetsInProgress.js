import React, { useEffect, useState } from 'react';
import './BetsInProgress.css';

function BetsInProgress({ bets, removeBet }) {
    const [timers, setTimers] = useState({});

    // Utiliser useEffect pour mettre à jour le compte à rebours toutes les secondes
    useEffect(() => {
        const intervalId = setInterval(() => {
            const updatedTimers = {};
            bets.forEach((bet, index) => {
                const timeRemaining = calculateTimeRemaining(bet.endDate);
                updatedTimers[index] = timeRemaining;
            });
            setTimers(updatedTimers);
        }, 1000);

        // Nettoyage de l'intervalle lorsque le composant est démonté
        return () => clearInterval(intervalId);
    }, [bets]);

    // Fonction pour calculer le temps restant pour chaque pari
    const calculateTimeRemaining = (endDate) => {
        const now = new Date();
        const end = new Date(endDate);
        const timeDiff = end - now;

        if (timeDiff <= 0) {
            return 'Temps écoulé';
        }

        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        return `${days}j ${hours}h ${minutes}m ${seconds}s`;
    };

    // Fonction pour formater l'affichage des participants
    const formatParticipants = (participants) => {
        if (participants.length === 2) {
            return `${participants[0]} a parié contre ${participants[1]}`;
        } else if (participants.length > 2) {
            const lastParticipant = participants.pop();
            return `${participants.join(', ')} et ${lastParticipant} ont un pari en cours`;
        }
        return participants[0] || 'Participants non définis';
    };

    return (
        <div className="bets-in-progress">
            <h3>Paris en Cours</h3>
            {bets.map((bet, index) => (
                <div key={index} className="bet-card">
                    <p className="bet-participants">{formatParticipants([...bet.participants])}</p>
                    <p className="bet-item">Objet du pari : {bet.betItem}</p> {/* Affichage de l'objet du pari */}
                    <p className="bet-stake">Mise : {bet.stake} €</p> {/* Affichage de la mise en euros */}
                    <p className="bet-timer">Temps restant : {timers[index] || 'Calcul en cours...'}</p>
                    <button className="bet-close-btn" onClick={() => removeBet(index)}>Clôturer</button>
                </div>
            ))}
        </div>
    );
}

export default BetsInProgress;