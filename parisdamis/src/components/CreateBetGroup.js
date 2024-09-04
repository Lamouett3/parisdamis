import React, { useState } from 'react';

function CreateBetGroup({ addBet }) {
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
        setBetDetails({
            ...betDetails,
            [name]: value,
        });
    };

    const handleParticipantChange = (e) => {
        setNewParticipant(e.target.value);
    };

    const handleAddParticipant = () => {
        if (newParticipant.trim() !== '') {  // Vérifier que le champ n'est pas vide
            setBetDetails({
                ...betDetails,
                participants: [...betDetails.participants, newParticipant],
            });
            setNewParticipant('');  // Réinitialiser le champ de saisie après l'ajout
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (betDetails.duration <= 0) {
            alert("La durée doit être positive.");
            return;
        }

        // Calcul de la date de fin en fonction de la durée et du type
        const now = new Date();
        let endDate;
        if (betDetails.durationType === 'days') {
            endDate = new Date(now.getTime() + betDetails.duration * 24 * 60 * 60 * 1000);  // Ajout de jours
        } else if (betDetails.durationType === 'hours') {
            endDate = new Date(now.getTime() + betDetails.duration * 60 * 60 * 1000);  // Ajout d'heures
        } else if (betDetails.durationType === 'minutes') {
            endDate = new Date(now.getTime() + betDetails.duration * 60 * 1000);  // Ajout de minutes
        }

        // Appeler addBet avec les détails du pari et la date de fin
        addBet({ ...betDetails, endDate: endDate.toISOString() });

        // Réinitialiser le formulaire après la création du pari
        setBetDetails({
            participants: [],
            stake: '',
            duration: 0,
            durationType: 'days',
            betItem: '',  // Réinitialisation du nouvel objet du pari
        });
        setNewParticipant('');  // Réinitialiser le champ de saisie des participants
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Créer un Paris</h3>

            {/* Ajouter un participant */}
            <input
                name="newParticipant"
                value={newParticipant}
                onChange={handleParticipantChange}
                placeholder="Ajouter un participant"
            />
            <button type="button" onClick={handleAddParticipant}>
                Ajouter un participant
            </button>

            {/* Afficher les participants ajoutés */}
            <ul>
                {betDetails.participants.map((participant, index) => (
                    <li key={index}>{participant}</li>
                ))}
            </ul>

            {/* Saisie de la mise */}
            <input
                name="stake"
                value={betDetails.stake}
                onChange={handleChange}
                placeholder="Mise"
            />

            {/* Saisie de l'objet du pari */}
            <input
                name="betItem"
                value={betDetails.betItem}
                onChange={handleChange}
                placeholder="Objet du pari (ex : une pizza)"
            />

            {/* Saisie de la durée */}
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

            {/* Soumettre le pari */}
            <button type="submit">Créer le Paris</button>
        </form>
    );
}

export default CreateBetGroup;