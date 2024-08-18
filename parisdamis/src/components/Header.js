import React from 'react';
import './Header.css'; // Assurez-vous d'inclure le CSS approprié

const Header = () => {
    return (
        <header className="header">
            <h1>Paris Entre Amis</h1>
            <nav>
                <ul>
                    <li><a href="#create">Créer un Pari</a></li>
                    <li><a href="#in-progress">Paris en Cours</a></li>
                    <li><a href="#completed">Paris Terminés</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;