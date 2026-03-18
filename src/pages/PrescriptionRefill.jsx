import { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, ShieldAlert } from 'lucide-react';
import './PrescriptionRefill.css';

function PrescriptionRefill() {
    const [submitted, setSubmitted] = useState(false);
    const [file, setFile] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Simulate API call
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="refill-page">
            <div className="refill-header">
                <div className="container text-center">
                    <h1>Prescription Refill Request</h1>
                    <p>Easily request a refill for your medications. Fill out the form below securely.</p>
                </div>
            </div>

            <div className="container refill-container">
                {submitted ? (
                    <div className="success-message">
                        <CheckCircle size={64} color="var(--secondary-green)" />
                        <h2>Request Submitted Successfully!</h2>
                        <p>Your prescription refill request has been received. Our pharmacy team will review it and notify you via email when it's ready for pickup or delivery.</p>
                        <button className="btn btn-primary mt-4" onClick={() => setSubmitted(false)}>Submit Another Request</button>
                    </div>
                ) : (
                    <div className="form-wrapper">
                        <div className="privacy-notice">
                            <ShieldAlert size={24} color="var(--primary-blue)" />
                            <p>Your health information is secure. We use industry-standard encryption to protect your personal and medical data.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="refill-form">
                            <div className="form-section">
                                <h3>Personal Information</h3>
                                <div className="form-grid">
                                    <div className="form-group full-width">
                                        <label>Full Name *</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address *</label>
                                        <input type="email" placeholder="john@example.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone Number *</label>
                                        <input type="tel" placeholder="(123) 456-7890" required />
                                    </div>
                                </div>
                            </div>

                            <div className="form-section">
                                <h3>Prescription Details</h3>
                                <div className="form-group full-width">
                                    <label>Medication Name(s) *</label>
                                    <textarea rows="2" placeholder="List the medications you need refilled..." required></textarea>
                                </div>

                                <div className="form-group full-width file-upload-group">
                                    <label>Upload Prescription (Optional)</label>
                                    <div className="file-upload-zone">
                                        <input type="file" id="prescription-file" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
                                        <label htmlFor="prescription-file" className="file-upload-content">
                                            <UploadCloud size={40} color="var(--text-muted)" />
                                            <span className="upload-title">Click to upload or drag and drop</span>
                                            <span className="upload-subtitle">SVG, PNG, JPG or PDF (MAX. 5MB)</span>
                                        </label>
                                    </div>
                                    {file && (
                                        <div className="file-preview">
                                            <FileText size={18} color="var(--primary-blue)" />
                                            <span>{file.name}</span>
                                            <button type="button" onClick={() => setFile(null)}>Remove</button>
                                        </div>
                                    )}
                                </div>

                                <div className="form-group full-width">
                                    <label>Additional Notes or Instructions</label>
                                    <textarea rows="4" placeholder="Any special instructions for the pharmacist?"></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary btn-lg full-width">
                                    Send Refill Request
                                </button>
                                <p className="terms-text">
                                    By submitting this form, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                                </p>
                            </div>
                        </form>
                    </div>
                )}

                <aside className="refill-sidebar">
                    <div className="info-card">
                        <h3>How It Works</h3>
                        <ul className="steps-list">
                            <li>
                                <div className="step-num">1</div>
                                <div>
                                    <h4>Submit Form</h4>
                                    <p>Provide your details and medication info securely.</p>
                                </div>
                            </li>
                            <li>
                                <div className="step-num">2</div>
                                <div>
                                    <h4>Pharmacist Review</h4>
                                    <p>Our team verifies your prescription and prepares it.</p>
                                </div>
                            </li>
                            <li>
                                <div className="step-num">3</div>
                                <div>
                                    <h4>Ready for Pickup</h4>
                                    <p>You'll receive a text/email when your order is ready.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="info-card contact-card">
                        <h3>Need Help?</h3>
                        <p>If you have any questions or need immediate assistance with your prescription.</p>
                        <div className="contact-action">
                            <strong>Call Us:</strong>
                            <a href="tel:+2348054068710">+234 805 406 8710</a>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default PrescriptionRefill;
