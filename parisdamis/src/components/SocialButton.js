import React, { useState } from 'react';
import './SocialButton.css';

function SocialButton({ currentUser, onLogout }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');  // Stocke le terme de recherche
    const [errorMessage, setErrorMessage] = useState(''); // Stocke les messages d'erreur
    const [friendRequests, setFriendRequests] = useState([]); // Stocke les demandes d'amis
    const [users, setUsers] = useState([]); // Stocker les utilisateurs de users.json

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Chargement des utilisateurs depuis le fichier users.json
    const loadUsers = async () => {
        try {
            const response = await fetch('/parisdamis/backend/users.json');
            const usersData = await response.json();
            setUsers(usersData); // Stocker les utilisateurs dans le state
        } catch (error) {
            console.error("Erreur lors du chargement des utilisateurs :", error);
        }
    };

    // Appel de la fonction pour charger les utilisateurs lors du premier affichage
    useState(() => {
        loadUsers();
    }, []);

    // Fonction pour rechercher un utilisateur dans le fichier users.json
    const handleSearch = () => {
        const foundUser = users.find(user => user.email === searchTerm);
        if (foundUser) {
            // Si l'utilisateur est trouvé, envoyer une demande d'ami
            sendFriendRequest(foundUser);
        } else {
            // Sinon, afficher un message d'erreur
            setErrorMessage("Cet utilisateur n'existe pas.");
        }
    };

    // Simule l'envoi d'une demande d'amis
    const sendFriendRequest = (user) => {
        // Ajouter une demande d'amis
        setFriendRequests([...friendRequests, user]);
        setErrorMessage(''); // Réinitialiser les messages d'erreur
        setSearchTerm(''); // Vider le champ de recherche
    };

    const handleInputChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Fonction pour supprimer une demande d'amis acceptée ou refusée
    const handleRemoveFriendRequest = (user) => {
        setFriendRequests(friendRequests.filter(request => request.email !== user.email));
    };

    return (
        <div className="social-button" onClick={toggleDropdown}>
            <p>Connecté en tant que : {currentUser.email}</p>
            
            {isDropdownOpen && (
                <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                    <div className="search-user">
                        <input 
                            type="text" 
                            value={searchTerm} 
                            onChange={handleInputChange} 
                            placeholder="Rechercher un utilisateur"
                        />
                        <button onClick={handleSearch}>Rechercher</button>
                        {errorMessage && <p className="error-message">{errorMessage}</p>}
                    </div>

                    {/* Afficher les demandes d'amis */}
                    {friendRequests.length > 0 && (
                        <div className="friend-requests">
                            <h4>Demandes en attente</h4>
                            {friendRequests.map((request, index) => (
                                <div key={index} className="friend-request">
                                    <p>{request.firstName} {request.lastName} ({request.email})</p>
                                    <button 
                                        className="accept-button" 
                                        onClick={() => handleRemoveFriendRequest(request)}
                                    >
                                        Accepter
                                    </button>
                                    <button 
                                        className="decline-button" 
                                        onClick={() => handleRemoveFriendRequest(request)}
                                    >
                                        Refuser
                                    </button>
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