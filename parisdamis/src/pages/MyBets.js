import React, { useContext } from 'react';
import CreateBetGroup from '../components/CreateBetGroup'; // Chemin mis à jour
import BetsInProgress from '../components/BetsInProgress'; // Chemin mis à jour
import { BetsContext } from '../App'; // Assurez-vous que le chemin est correct

function MyBets() {
    const { bets, addBet, removeBet } = useContext(BetsContext);

    return (
        <div className="my-bets">
            <h1>Mes Paris</h1>
            <CreateBetGroup addBet={addBet} />
            <BetsInProgress bets={bets} removeBet={removeBet} />
        </div>
    );
}

export default MyBets;