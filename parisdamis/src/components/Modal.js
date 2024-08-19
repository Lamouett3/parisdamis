import React from 'react';
import './Modal.css'; // Assurez-vous de créer et styliser ce fichier

const Modal = ({ closeModal, title, children }) => {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>{title}</h2>
                {children}
                <button onClick={closeModal}>Fermer</button>
            </div>
        </div>
    );
};

export default Modal;