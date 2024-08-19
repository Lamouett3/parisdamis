import React from 'react';
import './Modal.css'; // Assurez-vous que le CSS du modal est bien configuré

const Modal = ({ closeModal, title, children }) => {
    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h2>{title}</h2>
                {children}
                <button onClick={closeModal}>Fermer</button>
            </div>
        </div>
    );
};

export default Modal;