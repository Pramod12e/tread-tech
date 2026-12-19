import React from 'react';

function Hero() {
    return ( 
        <div className="container-fluid" style={{backgroundColor:"rgb(56, 126, 209)", color:"white"}}>
            <div className="row p-5">
                <div className="col"><h3>Support Portal</h3></div>
                <div className="col text-end" ><a style={{color:"white"}}href="">Track Ticket</a></div>
            </div>

            <div className="row p-5">
                <div className="col-6">
                    <h3>Search for an answer or browse help topics to create a ticket</h3> 
                    <br />

                    <textarea type="text"  cols="55" placeholder='Eg:how do i active F&O ,why is my order getting rejected..' className='p-1'/>
                    <br />
                    <a style={{color:"white"}}href="">Track account opening.  </a>&nbsp;
                    <a style={{color:"white"}}href="">Track segment activation.  </a>&nbsp;
                    <a style={{color:"white"}}href="">Intrady margins.  </a>&nbsp;
                    <a style={{color:"white"}}href="">Kite user manual.  </a>&nbsp;
                </div>
                <div className="col-6 d-flex flex-column align-items-end ">
                    <h3>Featured</h3>
                    <br />
                    <ol>
                        <li><a style={{color:"white"}}href="">Intrady margins</a></li>
                        <li><a style={{color:"white"}}href="">Kite user manual</a></li>
                    </ol>  
                </div>
            </div>

        </div>
     );
}

export default Hero;
