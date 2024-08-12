import React from 'react';
import './Main.css';

const Main = () => {
    return (
        <main className="main">
            <section id="about">
                <h2>À propos</h2>
                <p>Bienvenue sur Paris entre Amis, la plateforme idéale pour organiser des paris entre amis de manière simple et amusante.</p>
            </section>
            <section id="features">
                <h2>Fonctionnalités</h2>
                <ul>
                    <li><a href="#createBetGroup">Créez des groupes de paris</a></li>
                    <li>Suivez les scores en temps réel</li>
                    <li>Discutez avec vos amis</li>
                    <li>Visualisez les statistiques et les classements</li>
                </ul>
            </section>
            <section id="contact">
                <h2>Contact</h2>
                <p>Pour plus d'informations, contactez-nous à <a href="mailto:info@parisentreamis.com">info@parisentreamis.com</a>.</p>
            </section>
        </main>
    );
};

export default Main;