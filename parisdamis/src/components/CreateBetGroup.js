import React, { useState, useContext } from 'react';
import { BetsContext } from '../App';  // Supposons que vous avez créé un contexte pour partager `setBets`

const CreateBetGroup = () => {
    const { addBet } = useContext(BetsContext);  // Utiliser le contexte pour accéder à `addBet`
    const [newBet, setNewBet] = useState({
        participants: '',
        stake: '',
        duration: '',
        isCompleted: false
    });

    const handleChange = (e) => {
        setNewBet({ ...newBet, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(newBet.participants && newBet.stake && newBet.duration) {
            addBet(newBet);
            setNewBet({ participants: '', stake: '', duration: '', isCompleted: false });  // Réinitialiser le formulaire
        } else {
            alert("Please fill all fields.");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    Participants:
                    <input type="text" name="participants" value={newBet.participants} onChange={handleChange} placeholder="Participants" />
                </label>
                <label>
                    Stake:
                    <input type="text" name="stake" value={newBet.stake} onChange={handleChange} placeholder="Stake amount" />
                </label>
                <label>
                    Duration (days):
                    <input type="number" name="duration" value={newBet.duration} onChange={handleChange} placeholder="Duration in days" />
                </label>
                <button type="submit">Add Bet</button>
            </form>
        </div>
    );
};

export default CreateBetGroup;