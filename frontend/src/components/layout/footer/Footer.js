import React from 'react';
import './Footer.css'

function Footer(props) {
    return (
        <div>
            <div className='footerinfo stickyfooter'>                
                    {/* <footer className="my-4 marginfix">   */}
                    <footer className="marginfix"> 
                        {/* <ul className="nav jtem"><a href="#" className="nav-link px-2 text-body-secondary">Home</a></li>
                            <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Features</a></li>
                            <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Pricing</a></li>
                            <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">FAQs</a></li>
                            <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">About</a></li>
                        </ul> */}
                       
                        <p class="text-center text-body-secondary footfont">                            
                            © 2023 Labuler, Inc
                        </p>
                    
                    </footer>
                
                {/* <nav class="navbar fixed-bottom navbar-light bg-light">
                    <div class="container-fluid">
                        <p className="nav justify-content-center border-bottom pb-3 mb-3"> sample text</p>
                        <p className="text-center text-body-secondary">© 2023 Company, Inc</p>
                    </div>
                </nav> */}
            </div>
        </div>
    );
}

export default Footer;