import React from 'react';

function Hero() {
    return (  
        <div className="container p-5">
            <div className="row text-center border-bottom p-5">
                <h2>Charges</h2>
                <h3 className='text-muted'>List of all charges and taxes</h3>
            </div>

            <div className="row p-5 text-center">
                <div className="col-lg-4 ">
                    <img src="media/images/pricingEquity.svg" alt="" height="200px" width="200px" className='img-fluid ' />
                    <h2>Free equity delivery</h2>
                    <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>

                </div>
                <div className="col-lg-4 ">
                    <img src="media/images/intradayTrades.svg" alt="" 
                    height="200px" width="200px" className='img-fluid' />
                    <h2>Intraday and F&O trades</h2>
                    <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>

                </div>
                <div className="col-lg-4 ">
                    <img src="media/images/pricingEquity.svg" alt=""
                    height="200px" width="200px"  className='img-fluid' />
                    <h2>Free direct MF</h2>
                    <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>

                </div>
            </div>
        </div>
    );
}

export default Hero;