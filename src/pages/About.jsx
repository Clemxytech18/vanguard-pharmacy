import { ShieldCheck, HeartPulse, Lightbulb, ThumbsUp, Leaf, TrendingUp, Users, MapPin, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
    const values = [
        { icon: <Award size={32} />, title: 'Excellence' },
        { icon: <ThumbsUp size={32} />, title: 'Customer Experience' },
        { icon: <Lightbulb size={32} />, title: 'Innovation' },
        { icon: <ShieldCheck size={32} />, title: 'Simplicity' },
        { icon: <Leaf size={32} />, title: 'Sustainability' }
    ];

    const services = [
        'Medication dispensing',
        'Drug information & counselling',
        'Basic medical checks',
        'Veterinary product supply',
        'Health food and wellness products'
    ];

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container text-center text-white">
                    <span className="badge badge-light mb-4">Our Story</span>
                    <h1>About Vanguard Pharmacy</h1>
                    <p className="hero-subtext">A trusted community pharmacy committed to delivering quality healthcare products and services.</p>
                </div>
            </section>

            {/* Company Overview Section */}
            <section className="overview-section container py-16">
                <div className="overview-grid">
                    <div className="overview-content">
                        <h2>Company Overview</h2>
                        <div className="divider"></div>
                        <p className="lead-text text-muted mb-4">
                            Vanguard Pharmacy Limited is a retail community pharmaceutical company registered as a limited liability company and licensed by the Pharmacists' Council of Nigeria and the Veterinary Council of Nigeria to sell pharmaceutical and veterinary products.
                        </p>
                        <p className="mission-highlight p-6 bg-accent-light rounded-lg border-l-4 border-primary-blue text-lg italic text-dark mb-6">
                            "Provide quality healthcare products and services at affordable prices."
                        </p>
                    </div>
                    <div className="overview-image rounded-xl overflow-hidden shadow-xl">
                        <img src="https://images.unsplash.com/photo-1576602975754-5df40f1a9a8d?q=80&w=2670&auto=format&fit=crop" alt="Pharmacists serving customers" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="vision-mission-section bg-primary-blue text-white py-16">
                <div className="container">
                    <div className="vm-grid gap-12">
                        <div className="vm-card bg-white-10 p-8 rounded-xl backdrop-blur-md border border-white-20">
                            <div className="icon-wrapper mb-6 bg-secondary-green p-4 inline-block rounded-full">
                                <TrendingUp size={32} color="white" />
                            </div>
                            <h3 className="text-2xl mb-4 font-bold">Our Vision</h3>
                            <p className="text-lg opacity-90 leading-relaxed">
                                Transform pharmacy practice through efficient and innovative delivery of healthcare products and services.
                            </p>
                        </div>

                        <div className="vm-card bg-white-10 p-8 rounded-xl backdrop-blur-md border border-white-20">
                            <div className="icon-wrapper mb-6 bg-secondary-green p-4 inline-block rounded-full">
                                <HeartPulse size={32} color="white" />
                            </div>
                            <h3 className="text-2xl mb-4 font-bold">Our Mission</h3>
                            <p className="text-lg opacity-90 leading-relaxed">
                                Create smart health benefits that help people succeed and thrive.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="core-values-section container py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                <p className="text-muted mb-12 max-w-2xl mx-auto">The principles that guide our everyday actions and commitment to our community.</p>

                <div className="values-grid">
                    {values.map((v, idx) => (
                        <div key={idx} className="value-card p-8 bg-white rounded-xl shadow-sm border border-border-color hover-lift transition-all">
                            <div className="value-icon text-primary-blue mb-4 flex justify-center">{v.icon}</div>
                            <h4 className="font-bold text-lg">{v.title}</h4>
                        </div>
                    ))}
                </div>
            </section>

            {/* What We Do */}
            <section className="services-highlight bg-bg-color py-16">
                <div className="container">
                    <div className="services-layout">
                        <div className="services-text">
                            <h2 className="text-3xl font-bold mb-6">What We Do</h2>
                            <p className="text-muted mb-8 leading-relaxed">
                                We offer a comprehensive range of health and wellness services designed to support our community's diverse needs, from professional medical advice to daily supermarket essentials.
                            </p>
                            <ul className="services-list space-y-4">
                                {services.map((service, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-lg font-medium text-dark">
                                        <CheckCircleIcon />
                                        {service}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="services-images-grid">
                            <img src="https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop" alt="Pharmacy" className="rounded-lg shadow-md object-cover h-48 w-full" />
                            <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop" alt="Veterinary" className="rounded-lg shadow-md object-cover h-48 w-full" />
                            <img src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=2574&auto=format&fit=crop" alt="Supermarket" className="rounded-lg shadow-md object-cover h-48 w-full col-span-2" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="trust-stats-section py-16 container">
                <div className="stats-grid">
                    <div className="stat-card text-center p-8 bg-white rounded-2xl shadow-md border-t-4 border-t-primary-blue">
                        <Users size={48} className="mx-auto text-primary-blue mb-4" />
                        <h3 className="text-4xl font-bold text-dark mb-2">100,000+</h3>
                        <p className="text-muted font-medium text-lg">Customers Served</p>
                    </div>
                    <div className="stat-card text-center p-8 bg-white rounded-2xl shadow-md border-t-4 border-t-secondary-green">
                        <MapPin size={48} className="mx-auto text-secondary-green mb-4" />
                        <h3 className="text-4xl font-bold text-dark mb-2">Multiple</h3>
                        <p className="text-muted font-medium text-lg">Pharmacy Locations</p>
                    </div>
                    <div className="stat-card text-center p-8 bg-white rounded-2xl shadow-md border-t-4 border-t-primary-blue">
                        <ShieldCheck size={48} className="mx-auto text-primary-blue mb-4" />
                        <h3 className="text-4xl font-bold text-dark mb-2">Qualified</h3>
                        <p className="text-muted font-medium text-lg">Pharmacists On-Duty</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section bg-secondary-green py-20 text-center text-white">
                <div className="container max-w-3xl">
                    <h2 className="text-4xl font-bold mb-6 text-white">Ready to Experience Better Health?</h2>
                    <p className="text-xl opacity-90 mb-10">Discover our wide range of products or speak to our qualified professionals today.</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <Link to="/shop" className="btn bg-white text-secondary-green hover:bg-bg-color text-lg px-8 py-4">Shop Products</Link>
                        <Link to="/contact" className="btn btn-outline border-white text-white hover:bg-white-10 text-lg px-8 py-4">Contact Our Pharmacists</Link>
                    </div>
                </div>
            </section>

        </div>
    );
}

function CheckCircleIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
    );
}

export default About;
