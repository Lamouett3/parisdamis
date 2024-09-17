import React, { useState } from 'react';
import './SocialButton.css';

function SocialButton({ currentUser, onLogout, onAddUser }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    return (
        <div className="social-button" onClick={toggleDropdown}>
            <p>Connecté en tant que : {currentUser.email}</p>
            
            {isDropdownOpen && (
                <div className="dropdown-menu">
                    <p onClick={onAddUser}>Ajouter un utilisateur</p>
                    <p onClick={() => alert('Liste de mes amis à implémenter')}>Mes amis</p> {/* Nouvel élément */}
                    <button className="logout-button" onClick={onLogout}>
                        Déconnexion
                    </button>
                </div>
            )}
        </div>
    );
}

export default SocialButton;