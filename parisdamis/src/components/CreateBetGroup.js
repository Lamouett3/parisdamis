import React, { useState } from 'react';

function CreateBetGroup({ addBet }) {
    const [betDetails, setBetDetails] = useState({
        participants: '',
        stake: '',
        duration: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBetDetails({
            ...betDetails,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addBet(betDetails);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Créer un Paris</h3>
            <input
                name="participants"
                value={betDetails.participants}
                onChange={handleChange}
                placeholder="Participants"
            />
            <input
                name="stake"
                value={betDetails.stake}
                onChange={handleChange}
                placeholder="Mise"
            />
            <input
                name="duration"
                value={betDetails.duration}
                onChange={handleChange}
                placeholder="Durée (jours)"
                type="number"
            />
            <button type="submit">Créer le Paris</button>
        </form>
    );
}

export default CreateBetGroup;