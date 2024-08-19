import React, { useState } from 'react';
import './Header.css';
import Modal from './Modal'; // Assurez-vous que le composant Modal est bien configuré
import SignUpForm from './SignUpForm'; // Importez votre composant SignUpForm
import Login from './Login'; // Importez votre composant Login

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
            {showSignUpModal && (
                <Modal closeModal={toggleSignUpModal} title="Créer un compte">
                    <SignUpForm />
                </Modal>
            )}
            {showLoginModal && (
                <Modal closeModal={toggleLoginModal} title="Se connecter">
                    <Login />
                </Modal>
            )}
        </header>
    );
};

export default Header;