import React, { useState } from 'react';
import './Header.css'; // Assurez-vous que le CSS est correctement relié
import Modal from './Modal'; // Assurez-vous que le composant Modal est disponible

const Header = () => {
    const [showSignUpModal, setShowSignUpModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    const toggleSignUpModal = () => setShowSignUpModal(!showSignUpModal);
    const toggleLoginModal = () => setShowLoginModal(!showLoginModal);

    return (
        <header className="header">
            <h1>Paris Entre Amis</h1>
            <div className="header-links">
                <button onClick={toggleSignUpModal} className="header-link">Créer un compte</button>
                <button onClick={toggleLoginModal} className="header-link">Se connecter</button>
            </div>
            <nav>
                <ul>
                    <li><a href="#create">Créer un Pari</a></li>
                    <li><a href="#in-progress">Paris en Cours</a></li>
                    <li><a href="#completed">Paris Terminés</a></li>
                </ul>
            </nav>
            {showSignUpModal && <Modal closeModal={toggleSignUpModal} title="Créer un compte"> {/* Contenu du modal ici */}</Modal>}
            {showLoginModal && <Modal closeModal={toggleLoginModal} title="Se connecter"> {/* Contenu du modal ici */}</Modal>}
        </header>
    );
};

export default Header;