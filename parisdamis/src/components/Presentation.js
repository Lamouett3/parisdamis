import React from 'react';
import './Presentation.css';

function Presentation() {
    return (
        <div className="presentation-container">
            <div className="presentation">
                <h1>Bienvenue sur Paris d'Amis !</h1>
                <p>
                    Que serait une amitié sans un peu de compétition amicale ? Sur <strong>Paris d'Amis</strong>, nous vous offrons l'opportunité de défier vos amis dans des paris créatifs, qu'il s'agisse de deviner qui gagnera le prochain match de foot ou de parier sur qui aura le dernier mot lors d'un débat passionné.
                </p>
                <p>
                    Saviez-vous que les paris entre amis remontent à l’Antiquité ? Les Grecs anciens étaient de grands amateurs de compétitions et n'hésitaient pas à parier entre amis sur les résultats des Jeux Olympiques ou des défis locaux. Nous perpétuons cette tradition avec des paris modernes adaptés à nos vies actuelles.
                </p>
                <p>
                    Alors, qui sera le prochain à relever le défi ?
                </p>
            </div>
        </div>
    );
}

export default Presentation;