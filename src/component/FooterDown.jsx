import React from "react";
import instrgram_icon from '../Assets/instagram_icon.png'
import pintrester_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'
import footer_logo from '../Assets/logo_big.png'
import './footer.css'

const FooterDown = () =>{
    return(
        <>
       < div className="footer">
            <div className="footer-logo">
                <img src={footer_logo}/>
                <p>Urban Wadrobe</p>
            </div>
            <ul className="footer-links">
                <li>Company</li>
                <li>Product</li>
                <li>Office</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <div className="footer-social-icons">
                <div className="footer-icons-container">
                    <img src={instrgram_icon}/>
                </div>
                <div className="footer-icons-container">
                    <img src={pintrester_icon}/>
                </div>
                <div className="footer-icons-container">
                    <img src={whatsapp_icon}/>
                </div>
             </div>   
            <div className="footer-copyright">
                <hr/>
                <p>Copyright @ 2025 - All Right Reserved.</p>
            </div>
            </div>
        
        
        </>
    )
}

export default FooterDown