import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin, Send } from 'lucide-react';
import './Contact.css';

function Contact() {
    const branches = [
        { name: 'Monatan Branch (Head Office)', address: 'Vanguard Pharmacy Building, Km 10, Along Monatan–Iwo Road, Ibadan' },
        { name: 'Ventura Mall Branch', address: 'Ventura Mall, Samonda, Ibadan' },
        { name: 'Ologuneru Branch', address: 'Along Eleyele-Erroa Road, Ologuneru, Ibadan' },
        { name: 'Ring Road Branch', address: 'Ring Road, Ibadan' },
        { name: 'Abeokuta Branch', address: 'Abeokuta, Ogun State' },
        { name: 'Osogbo Branch', address: 'Osogbo, Osun State' }
    ];

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero py-20 bg-accent-light text-center">
                <div className="container">
                    <h1 className="text-4xl md-text-5xl font-bold text-primary-blue mb-4">Contact Vanguard Pharmacy</h1>
                    <p className="text-xl text-muted max-w-2xl mx-auto">We're here to help with your health and wellness needs. Reach out to our team or visit any of our branches.</p>
                </div>
            </section>

            <div className="container py-16">
                <div className="contact-layout">
                    {/* Main Content Area */}
                    <div className="contact-main">
                        {/* Contact Form */}
                        <div className="contact-form-card mb-12">
                            <h2 className="text-3xl font-bold mb-6 text-dark border-b pb-4">Send Us a Message</h2>
                            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Full Name *</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address *</label>
                                        <input type="email" placeholder="john@example.com" required />
                                    </div>
                                </div>

                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input type="tel" placeholder="+234 800 000 0000" />
                                    </div>
                                    <div className="form-group">
                                        <label>Subject *</label>
                                        <select required>
                                            <option value="">Select a subject...</option>
                                            <option value="general">General Inquiry</option>
                                            <option value="pharmacy">Pharmacy & Prescriptions</option>
                                            <option value="veterinary">Veterinary Products</option>
                                            <option value="feedback">Feedback & Suggestions</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Your Message *</label>
                                    <textarea rows="6" placeholder="How can we help you today?" required></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary submit-btn">
                                    Send Message <Send size={18} />
                                </button>
                            </form>
                        </div>

                        {/* Branches List */}
                        <div className="branches-section">
                            <h2 className="text-3xl font-bold mb-6 text-dark border-b pb-4">Our Store Locations</h2>
                            <div className="branches-grid">
                                {branches.map((branch, idx) => (
                                    <div key={idx} className="branch-card">
                                        <div className="branch-icon"><MapPin size={24} /></div>
                                        <div className="branch-info">
                                            <h3>{branch.name}</h3>
                                            <p>{branch.address}</p>
                                            <a href={`https://maps.google.com/?q=${branch.address}`} target="_blank" rel="noreferrer" className="get-directions">Get Directions</a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="contact-sidebar">
                        {/* Head Office Info */}
                        <div className="head-office-card">
                            <h2 className="text-2xl font-bold mb-6 text-primary-blue">Head Office</h2>

                            <ul className="contact-details-list">
                                <li>
                                    <div className="detail-icon"><MapPin /></div>
                                    <div className="detail-content">
                                        <strong>Address</strong>
                                        <p>Vanguard Pharmacy Building, Km 10, Along Monatan–Iwo Road, Ibadan, Nigeria.</p>
                                    </div>
                                </li>

                                <li>
                                    <div className="detail-icon"><Phone /></div>
                                    <div className="detail-content">
                                        <strong>Phone numbers</strong>
                                        <a href="tel:+2348054068710">+234 805 406 8710</a>
                                        <a href="tel:+2347071666168">+234 707 166 6168</a>
                                    </div>
                                </li>

                                <li>
                                    <div className="detail-icon"><Mail /></div>
                                    <div className="detail-content">
                                        <strong>Email Addresses</strong>
                                        <a href="mailto:support@vanguardpharmacy.com.ng">support@vanguardpharmacy.com.ng</a>
                                        <a href="mailto:info@vanguardpharmacy.com">info@vanguardpharmacy.com</a>
                                    </div>
                                </li>

                                <li>
                                    <div className="detail-icon"><Clock /></div>
                                    <div className="detail-content">
                                        <strong>Opening Hours</strong>
                                        <p>Monday – Sunday<br />8:00 AM – 9:00 PM</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Social Media */}
                        <div className="social-media-card text-center">
                            <h3 className="text-xl font-bold mb-4 text-dark">Connect With Us</h3>
                            <p className="text-muted text-sm mb-6">Follow us on social media for health tips and updates.</p>

                            <div className="social-icon-row">
                                <a href="#" aria-label="Facebook" className="social-icon fb"><Facebook size={24} /></a>
                                <a href="#" aria-label="Instagram" className="social-icon ig"><Instagram size={24} /></a>
                                <a href="#" aria-label="Twitter" className="social-icon tw"><Twitter size={24} /></a>
                                <a href="#" aria-label="LinkedIn" className="social-icon in"><Linkedin size={24} /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
