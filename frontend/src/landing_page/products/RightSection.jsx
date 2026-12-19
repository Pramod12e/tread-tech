import React from 'react';

function RightSection({imageURL, productName, productDescription, learnMore }) {
    return ( 
        <div className="container p-5">
            <div className="row">
                <div className="col-lg-6 p-5 mt-5">

                    <h1>{productName}</h1>
                    <p>{productDescription}</p>

                    <div>
                        <a href={learnMore}>learn More</a>
                    </div> 

                </div>

                <div className="col-lg-6 p-5">
                    <img src={imageURL} alt="product image" className='img-fluid' />
                </div>
                
            </div>
        </div>
     );
}

export default RightSection;