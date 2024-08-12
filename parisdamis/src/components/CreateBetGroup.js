import React, { useState } from 'react';

const CreateBetGroup = () => {
    const [betDetails, setBetDetails] = useState({
        participants: '',
        stake: '',
        duration: ''
    });

    const handleChange = (e) => {
        setBetDetails({...betDetails, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Bet Details:", betDetails);
        // Ici, vous pourriez intégrer une logique pour enregistrer ces détails dans une base de données
    };

    return (
        <div>
            <h2>Créer un Groupe de Paris</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Participants:
                    <input type="text" name="participants" value={betDetails.participants} onChange={handleChange} placeholder="Noms séparés par une virgule" />
                </label>
                <label>
                    Enjeu:
                    <input type="text" name="stake" value={betDetails.stake} onChange={handleChange} placeholder="Montant de l'enjeu" />
                </label>
                <label>
                    Durée (jours):
                    <input type="number" name="duration" value={betDetails.duration} onChange={handleChange} />
                </label>
                <button type="submit">Créer le Pari</button>
            </form>
        </div>
    );
};

export default CreateBetGroup;