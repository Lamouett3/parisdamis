import React, { useState } from 'react';
import './SocialButton.css';

function SocialButton({ currentUser, onLogout, onAddUser }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [friendRequests, setFriendRequests] = useState([{ id: 1, name: 'Jean Dupont' }]); // Exemple de demande
    const [friends, setFriends] = useState([{ id: 2, name: 'Marie Curie' }]); // Exemple d'ami

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const acceptRequest = (requestId) => {
        const acceptedFriend = friendRequests.find((request) => request.id === requestId);
        setFriends((prevFriends) => [...prevFriends, acceptedFriend]); // Ajouter à la liste des amis
        setFriendRequests((prevRequests) => prevRequests.filter((request) => request.id !== requestId)); // Retirer de la liste des demandes
    };

    const declineRequest = (requestId) => {
        setFriendRequests((prevRequests) => prevRequests.filter((request) => request.id !== requestId)); // Supprimer la demande
    };

    const removeFriend = (friendId) => {
        if (window.confirm("Voulez-vous vraiment supprimer cet ami ?")) {
            setFriends((prevFriends) => prevFriends.filter((friend) => friend.id !== friendId)); // Supprimer l'ami de la liste
        }
    };

    return (
        <div className="social-button" onClick={toggleDropdown}>
            <p>Connecté en tant que : {currentUser.email}</p>
            
            {isDropdownOpen && (
                <div className="dropdown-menu">
                    <p onClick={onAddUser}>Ajouter un utilisateur</p>
                    <p>Mes amis</p>
                    
                    {/* Demandes d'amis en attente */}
                    {friendRequests.length > 0 && (
                        <div className="friend-requests">
                            <h4>Demandes en attente</h4>
                            {friendRequests.map((request) => (
                                <div key={request.id} className="friend-request">
                                    <span>{request.name}</span>
                                    <button onClick={() => acceptRequest(request.id)} className="accept-button">Accepter</button>
                                    <button onClick={() => declineRequest(request.id)} className="decline-button">Refuser</button>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {/* Liste des amis */}
                    {friends.length > 0 && (
                        <div className="friends-list">
                            <h4>Amis</h4>
                            {friends.map((friend) => (
                                <div key={friend.id} className="friend-item">
                                    <span>{friend.name}</span>
                                    {/* Ajouter une petite croix pour supprimer un ami */}
                                    <span className="remove-friend" onClick={() => removeFriend(friend.id)}>&times;</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <button className="logout-button" onClick={onLogout}>
                        Déconnexion
                    </button>
                </div>
            )}
        </div>
    );
}

export default SocialButton;