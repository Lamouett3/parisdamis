import React, { useState, useContext } from 'react';
import { BetsContext } from '../App';

const CreateBetGroup = () => {
    const { addBet } = useContext(BetsContext);
    const [newBet, setNewBet] = useState({
        participants: '',
        stake: '',
        duration: '',
    });

    const handleChange = (e) => {
        setNewBet({ ...newBet, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(newBet.participants && newBet.stake && newBet.duration) {
            addBet(newBet);
            setNewBet({ participants: '', stake: '', duration: '' });
        } else {
            alert("Please fill all fields.");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    Participants:
                    <input type="text" name="participants" value={newBet.participants} onChange={handleChange} />
                </label>
                <label>
                    Stake:
                    <input type="text" name="stake" value={newBet.stake} onChange={handleChange} />
                </label>
                <label>
                    Duration (days):
                    <input type="number" name="duration" value={newBet.duration} onChange={handleChange} />
                </label>
                <button type="submit">Add Bet</button>
            </form>
        </div>
    );
};

export default CreateBetGroup;