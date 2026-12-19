import React from 'react';
import Hero from './Hero';
import OpenAccount from '../OpenAccount';
import ChargeAccOpening from './ChargeAccOpening';
import DematAmc from './DematAMC';
import ChargeExplained from './ChargeExplained';


function PricingPage() {
    return ( 
        <>
            <Hero/>
            <OpenAccount/>
            <ChargeAccOpening/>
            <DematAmc/>
            <ChargeExplained/>
        </>
     );
}

export default PricingPage;