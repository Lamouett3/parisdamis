import React, { useEffect, useState } from 'react';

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
            // Formater pour afficher 'a, b, et c ont un pari en cours'
            const lastParticipant = participants.pop();
            return `${participants.join(', ')} et ${lastParticipant} ont un pari en cours`;
        }
        return participants[0] || 'Participants non définis';
    };

    return (
        <div>
            <h3>Paris en Cours</h3>
            {bets.map((bet, index) => (
                <div key={index}>
                    <p>{formatParticipants([...bet.participants])} - {bet.stake}</p>
                    <p>Objet du pari : {bet.betItem}</p> {/* Affichage de l'objet du pari */}
                    <p>Temps restant : {timers[index] || 'Calcul en cours...'}</p>
                    <button onClick={() => removeBet(index)}>Clôturer</button> {/* Bouton Clôturer */}
                </div>
            ))}
        </div>
    );
}

export default BetsInProgress;