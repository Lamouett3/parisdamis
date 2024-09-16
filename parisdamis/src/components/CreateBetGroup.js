import React, { useState } from 'react';
import './CreateBetGroup.css';

function CreateBetGroup({ addBet, currentUser }) {  // Ajout de currentUser comme prop
    const [betDetails, setBetDetails] = useState({
        participants: [],
        stake: '',
        duration: 0,
        durationType: 'days',
        betItem: '',  // Nouveau champ pour l'objet du pari
    });

    const [newParticipant, setNewParticipant] = useState('');  // Pour gérer la saisie du nouveau participant

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'stake') {
            setBetDetails({
                ...betDetails,
                [name]: value ? parseFloat(value) : '',
            });
        } else {
            setBetDetails({
                ...betDetails,
                [name]: value,
            });
        }
    };

    const handleParticipantChange = (e) => {
        setNewParticipant(e.target.value);
    };

    const handleAddParticipant = () => {
        if (newParticipant.trim() !== '') {
            setBetDetails({
                ...betDetails,
                participants: [...betDetails.participants, newParticipant],
            });
            setNewParticipant(''); 
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (betDetails.duration <= 0) {
            alert("La durée doit être positive.");
            return;
        }

        const now = new Date();
        let endDate;
        if (betDetails.durationType === 'days') {
            endDate = new Date(now.getTime() + betDetails.duration * 24 * 60 * 60 * 1000); 
        } else if (betDetails.durationType === 'hours') {
            endDate = new Date(now.getTime() + betDetails.duration * 60 * 60 * 1000);  
        } else if (betDetails.durationType === 'minutes') {
            endDate = new Date(now.getTime() + betDetails.duration * 60 * 1000);  
        }

        // Ajouter les détails de l'utilisateur connecté (currentUser)
        const newBet = { 
            ...betDetails, 
            endDate: endDate.toISOString(),
            createdBy: currentUser // Ajout de l'utilisateur qui a créé le pari
        };

        addBet(newBet);

        setBetDetails({
            participants: [],
            stake: '',
            duration: 0,
            durationType: 'days',
            betItem: '',  
        });
        setNewParticipant('');
    };

    const formatParticipants = () => {
        return betDetails.participants.join(' vs ');
    };

    return (
        <form onSubmit={handleSubmit} className="create-bet-group">
            <h3>Créer un Paris</h3>

            {/* Ajouter un participant */}
            <div className="input-group">
                <input
                    name="newParticipant"
                    value={newParticipant}
                    onChange={handleParticipantChange}
                    placeholder="Ajouter un participant"
                />
                <button type="button" onClick={handleAddParticipant}>
                    Ajouter
                </button>
            </div>

            {/* Afficher les participants ajoutés avec 'vs' */}
            {betDetails.participants.length > 0 && (
                <p className="participants-vs">{formatParticipants()}</p>
            )}

            {/* Saisie de la mise */}
            <div className="input-group">
                <input
                    name="stake"
                    value={betDetails.stake}
                    onChange={handleChange}
                    placeholder="Mise (en euros)"
                    type="number"
                    min="0"  
                />
                {betDetails.stake && <span>{betDetails.stake} €</span>}
            </div>

            {/* Saisie de l'objet du pari */}
            <div className="input-group">
                <input
                    name="betItem"
                    value={betDetails.betItem}
                    onChange={handleChange}
                    placeholder="Objet du pari (ex : une pizza)"
                />
            </div>

            {/* Saisie de la durée */}
            <div className="input-group">
                <input
                    name="duration"
                    value={betDetails.duration}
                    onChange={handleChange}
                    placeholder="Durée"
                    type="number"
                    min="1"
                />
                <select
                    name="durationType"
                    value={betDetails.durationType}
                    onChange={handleChange}
                >
                    <option value="days">Jours</option>
                    <option value="hours">Heures</option>
                    <option value="minutes">Minutes</option>
                </select>
            </div>

            {/* Soumettre le pari */}
            <button type="submit" className="submit-btn">Créer le Paris</button>
        </form>
    );
}

export default CreateBetGroup;