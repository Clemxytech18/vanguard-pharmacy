import { Link } from 'react-router-dom';
import { HeartPulse, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-top">
                <div className="footer-col brand-col">
                    <Link to="/" className="logo footer-logo">
                        <img src="/vanguard-logo.png" alt="Vanguard Pharmacy Logo" style={{ height: '48px', filter: 'brightness(0) invert(1)' }} />
                    </Link>
                    <p className="footer-desc">
                        Your trusted destination for quality healthcare, veterinary supplies, and everyday supermarket essentials.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/refill">Prescription Refill</Link></li>
                        <li><Link to="/resources">Health Resources</Link></li>
                        <li><Link to="/promotions">Promotions</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Shop Categories</h4>
                    <ul className="footer-links">
                        <li><Link to="/shop?category=pharmacy">Pharmacy</Link></li>
                        <li><Link to="/shop?category=veterinary">Veterinary</Link></li>
                        <li><Link to="/shop?category=supermarket">Supermarket Essentials</Link></li>
                        <li><Link to="/shop?category=supplements">Vitamins & Supplements</Link></li>
                        <li><Link to="/shop?category=personal-care">Personal Care</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Contact Info</h4>
                    <ul className="footer-contact">
                        <li>
                            <MapPin size={24} style={{ flexShrink: 0 }} />
                            <span>Vanguard Pharmacy Building, Km 10, Along Monatan–Iwo Road, Ibadan, Nigeria.</span>
                        </li>
                        <li>
                            <Phone size={18} style={{ flexShrink: 0 }} />
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span>+234 805 406 8710</span>
                                <span>+234 707 166 6168</span>
                            </div>
                        </li>
                        <li>
                            <Mail size={18} style={{ flexShrink: 0 }} />
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span>support@vanguardpharmacy.com.ng</span>
                                <span>info@vanguardpharmacy.com</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-newsletter">
                <div className="container flex-newsletter">
                    <div className="newsletter-text">
                        <h4>Subscribe to our Newsletter</h4>
                        <p>Get the latest health updates, exclusive offers, and product news.</p>
                    </div>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address" required />
                        <button type="submit" className="btn btn-secondary">Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy; {new Date().getFullYear()} Vanguard Pharmacy. All rights reserved.</p>
                <div className="footer-legal">
                    <Link to="#">Privacy Policy</Link>
                    <Link to="#">Terms of Service</Link>
                    <Link to="#">Cookie Policy</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
