import React from 'react';

function Universe() {
    return ( 
        <div className="container p-5">
            <div className="row text-center">
                <h5 className='text-muted'>Want to know more about our technology stack? Check out the <a href="">Zerodha.tech</a> blog.</h5>

                <h5 className='mt-5'>The Zerodha Universe</h5>

                <p className='mt-2'>Extend your trading and investment experience even further with our partner platforms</p>

            </div>

            <div className="row  mt-3">
                <div className="col-4  p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/smallcaseLogo.png" alt="" className='img-fluid '   />
                    </div>
                    <p className='text-small text-muted'>
                        Our asset management venture <br />
                        that is creating simple and transparent index <br />
                        funds to help you save for your goals.
                    </p>
                </div>

                <div className="col-4 p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/streakLogo.png" alt="" className='img-fluid ' />
                    </div>
                    <p className='text-small text-muted'>
                        Systematic trading platform <br/>that allows you to create and backtest <br/>strategies without coding.
                    </p>
                </div>

                <div className="col-4 p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/sensibullLogo.svg" alt="" className='img-fluid ' />
                    </div>
                    <p className='text-small text-muted'>
                        Options trading platform that lets you <br/>create strategies, analyze positions, and examine <br/>data points like open interest, FII/DII, and more.
                    </p>
                </div>
            </div>

            <div className="row  mt-5">
                <div className="col-4 p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/zerodhaFundhouse.png" alt="" className='img-fluid ' />
                    </div>
                    <p className='text-small text-muted'>
                       Thematic investing platform <br/>that helps you invest in diversified <br/>baskets of stocks on ETFs.
                    </p>
                </div>
                <div className="col-4 p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/goldenpiLogo.png" alt="" className='img-fluid ' />
                    </div>
                    <p className='text-small text-muted'>
                        Investment research platform <br/>that offers detailed insights on stocks, <br/>sectors, supply chains, and more.
                    </p>
                </div>
                <div className="col-4 p-3 ">
                    <div style={{width:"120px" ,marginBottom:"15px"}}>
                        <img src="media/images/dittoLogo.png" alt="" className='img-fluid ' />
                    </div>
                    <p className='text-small text-muted'>
                        Personalized advice on life <b/>and health insurance. No spam <br/>and no mis-selling.
                    </p>
                </div>
            </div>

            <div className="row mt-5 text-center">
                <button style={{width:"20%" , margin: "0 auto"}}
                className='btn btn-primary mt-4 fs-5 mb-5'>
                    Signup Now
                </button>
            </div>
            
        </div>
     );
}

export default Universe;