import React from 'react';

function CreateTicket() {
    return (  
        <div className="container">
            <div className="row p-5 mt-5 ">
                <h1 className='fs-2 '>To create a ticket, select a relevant topic</h1>

                <div className="col-4 p-5 mt-5 ">
                    <h4> Account Opening</h4>
                    <a href="" style={{lineHeight:"2"}}>Resident individual</a><br />
                    <a href="" style={{lineHeight:"2"}}>Non Resident Indian (NRI)</a><br />
                    <a href="" style={{lineHeight:"2"}}>Company, Partnership, HUF and LLP</a><br />
                    <a href="" style={{lineHeight:"2"}}>Glossary</a><br />
                </div>

                <div className="col-4 p-5 mt-5 ">
                    <h4>Your Zerodha Account</h4>
                    <a href="" style={{lineHeight:"2"}}>Your Profile</a><br />
                    <a href="" style={{lineHeight:"2"}}>Account modification</a><br />
                    <a href="" style={{lineHeight:"2"}}>Client Master Report (CMR) and Depository </a><br />
                    <a href="" style={{lineHeight:"2"}}>Participant (DP)</a><br />
                    <a href="" style={{lineHeight:"2"}}>Nomination</a><br />
                    <a href="" style={{lineHeight:"2"}}>Transfer and conversion of securities</a><br />
                </div>

                <div className="col-4 p-5 mt-5 ">
                    <h4>Kite</h4>
                    <a href="" style={{lineHeight:"2"}}>IPO</a><br />
                    <a href="" style={{lineHeight:"2"}}>Trading FAQs</a><br />
                    <a href="" style={{lineHeight:"2"}}>Margin Trading Facility (MTF) and Margins</a><br />
                    <a href="" style={{lineHeight:"2"}}>Charts and orders</a><br />
                    <a href="" style={{lineHeight:"2"}}>Alerts and Nudges</a><br />
                    <a href="" style={{lineHeight:"2"}}>General</a><br />
                </div>

            </div>

            <div className="row p-5 ">
                <div className="col-4 p-5 ">
                    <h4> Funds</h4>
                    <a href="" style={{lineHeight:"2"}}>Add money</a><br />
                    <a href="" style={{lineHeight:"2"}}>Withdraw money</a><br />
                    <a href="" style={{lineHeight:"2"}}>Add bank accounts</a><br />
                    <a href="" style={{lineHeight:"2"}}>eMandates</a><br />
                </div>

                <div className="col-4 p-5 ">
                    <h4>Console</h4>
                    <a href="" style={{lineHeight:"2"}}>Portfolio</a><br />
                    <a href="" style={{lineHeight:"2"}}>Corporate actions</a><br />
                    <a href="" style={{lineHeight:"2"}}>Funds statement </a><br />
                    <a href="" style={{lineHeight:"2"}}>Reports (DP)</a><br />
                    <a href="" style={{lineHeight:"2"}}>Profile</a><br />
                    <a href="" style={{lineHeight:"2"}}>Segments</a><br />
                </div>

                <div className="col-4 p-5 ">
                    <h4>Coin</h4>
                    <a href="" style={{lineHeight:"2"}}>Mutual funds</a><br />
                    <a href="" style={{lineHeight:"2"}}>National Pension Scheme (NPS)</a><br />
                    <a href="" style={{lineHeight:"2"}}>Fixed Deposit (FD)</a><br />
                    <a href="" style={{lineHeight:"2"}}>Features on Coin</a><br />
                    <a href="" style={{lineHeight:"2"}}>Payments and Orders</a><br />
                    <a href="" style={{lineHeight:"2"}}>General</a><br />
                </div>

            </div>

           
        </div>
    );
}

export default CreateTicket;