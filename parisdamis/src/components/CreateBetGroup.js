import React, { useState, useContext } from 'react';
import { BetsContext } from '../App';
import './CreateBetGroup.css'; // Assurez-vous d'inclure le CSS approprié

const CreateBetGroup = () => {
    const { addBet } = useContext(BetsContext);
    const [newBet, setNewBet] = useState({
        participants: [],
        stake: '',
        duration: '',
    });
    const [participantName, setParticipantName] = useState('');

    const handleAddParticipant = () => {
        if (participantName && !newBet.participants.includes(participantName)) {
            setNewBet({
                ...newBet,
                participants: [...newBet.participants, participantName]
            });
            setParticipantName(''); // Clear the input after adding
        } else {
            alert("Please enter a unique participant name.");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewBet({ ...newBet, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(newBet.participants.length > 0 && newBet.stake && newBet.duration) {
            addBet({...newBet, isCompleted: false});
            setNewBet({ participants: [], stake: '', duration: '' }); // Reset the form
        } else {
            alert("Please fill in all fields and add at least one participant.");
        }
    };

    return (
        <div className="create-bet-container">
            <h3>Create a New Bet Group</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        Participant Name:
                        <input
                            type="text"
                            value={participantName}
                            onChange={(e) => setParticipantName(e.target.value)}
                            placeholder="Enter participant name"
                        />
                        <button type="button" onClick={handleAddParticipant}>Add Participant</button>
                    </label>
                </div>
                <div>
                    <p>Participants:</p>
                    <ul>
                        {newBet.participants.map((name, index) => (
                            <li key={index}>{name}</li>
                        ))}
                    </ul>
                </div>
                <label>
                    Stake:
                    <input
                        type="text"
                        name="stake"
                        value={newBet.stake}
                        onChange={handleChange}
                        placeholder="Stake amount"
                    />
                </label>
                <label>
                    Duration (days):
                    <input
                        type="number"
                        name="duration"
                        value={newBet.duration}
                        onChange={handleChange}
                        placeholder="Duration in days"
                    />
                </label>
                <button type="submit">Create Bet</button>
            </form>
        </div>
    );
};

export default CreateBetGroup;