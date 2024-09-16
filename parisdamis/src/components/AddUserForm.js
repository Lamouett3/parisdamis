import React, { useState } from 'react';

function AddUserForm({ onAddUser }) {
    const [newUser, setNewUser] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newUser.trim()) {
            onAddUser(newUser);
            setNewUser('');  // Réinitialiser le champ après l'ajout
        }
    };

    return (
        <form onSubmit={handleSubmit} className="add-user-form">
            <input
                type="text"
                placeholder="Ajouter un utilisateur"
                value={newUser}
                onChange={(e) => setNewUser(e.target.value)}
            />
            <button type="submit">Ajouter un utilisateur</button>
        </form>
    );
}

export default AddUserForm;