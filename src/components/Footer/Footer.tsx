import {Phone, Instagram} from 'lucide-react'
import './Footer.css'


export default function Footer() {
    return(
        <footer className="footer">
            <img className="footer-logo" src="/Logo PETshop.png" alt="Logo PETshop" />
            <div className="footer-info">
                <div className="contact-info">
                    <Phone className="phone-icon"/>
                    <span className="phone-number" >(18) 4002-8922</span>
                </div>
                <div className="instagram-info">
                    <Instagram className="instagram-icon"/>
                    <span className="instagram-handle">PETSHOP</span>
                </div>
            </div>
        </footer>
    )
}