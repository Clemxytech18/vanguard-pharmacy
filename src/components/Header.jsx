import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, HeartPulse } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Header.css';

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">

                <Link to="/" className="logo">
                    <img src="/vanguard-logo.png" alt="Vanguard Pharmacy Logo" style={{ height: '64px' }} />
                </Link>

                <div className={`nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>

                <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                    <button className="mobile-close" onClick={() => setIsMobileMenuOpen(false)}>
                        <X size={24} />
                    </button>

                    <ul className="nav-list">
                        <li><NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
                        <li><NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink></li>
                        <li className="nav-dropdown">
                            <NavLink to="/shop" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Shop</NavLink>
                            <div className="dropdown-menu">
                                <Link to="/shop?category=pharmacy">Pharmacy</Link>
                                <Link to="/shop?category=veterinary">Veterinary</Link>
                                <Link to="/shop?category=supermarket">Supermarket</Link>
                            </div>
                        </li>
                        <li><NavLink to="/refill" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Prescription Refill</NavLink></li>
                        <li><NavLink to="/resources" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Health Resources</NavLink></li>
                        <li><NavLink to="/promotions" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Promotions</NavLink></li>
                        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <div className="search-bar">
                        <input type="text" placeholder="Search products..." />
                        <button className="search-btn"><Search size={18} /></button>
                    </div>

                    <button className="icon-btn">
                        <User size={24} />
                    </button>
                    <button className="icon-btn cart-btn">
                        <ShoppingCart size={24} />
                        <span className="cart-badge">3</span>
                    </button>

                    <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)}>
                        <Menu size={28} />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
