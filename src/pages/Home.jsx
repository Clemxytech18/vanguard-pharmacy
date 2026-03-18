import { Link } from 'react-router-dom';
import { Pill, ShieldPlus, Syringe, Dog, ArrowRight, HeartPulse, ShoppingBag, MapPin, Clock, Phone } from 'lucide-react';
import './Home.css';

function Home() {
    const categories = [
        {
            id: 'pharmacy',
            title: 'Pharmacy Products',
            desc: 'Prescription medications, over-the-counter drugs, and health supplies.',
            icon: <Pill size={40} color="var(--primary-blue)" />,
            img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2660&auto=format&fit=crop'
        },
        {
            id: 'veterinary',
            title: 'Veterinary Products',
            desc: 'Quality medicines, supplements, and wellness items for your pets.',
            icon: <Dog size={40} color="var(--primary-blue)" />,
            img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop'
        },
        {
            id: 'supermarket',
            title: 'Supermarket Essentials',
            desc: 'Everyday groceries, personal care, and household items.',
            icon: <ShoppingBag size={40} color="var(--primary-blue)" />,
            img: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=2574&auto=format&fit=crop'
        }
    ];

    const services = [
        { icon: <ShieldPlus size={32} />, title: 'Prescription Refills' },
        { icon: <HeartPulse size={32} />, title: 'Health Consultations' },
        { icon: <Syringe size={32} />, title: 'Vaccination Services' },
        { icon: <Dog size={32} />, title: 'Pet Care Advice' }
    ];

    const products = [
        { id: 1, name: 'Premium Blood Pressure Monitor', price: 45.99, img: 'https://images.unsplash.com/photo-1631556097152-c3bfee8ae978?q=80&w=2680&auto=format&fit=crop', category: 'Pharmacy' },
        { id: 2, name: 'Vitamin C 1000mg Supplements', price: 12.50, img: 'https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop', category: 'Pharmacy' },
        { id: 3, name: 'Advanced Pet Joint Support', price: 28.99, img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2670&auto=format&fit=crop', category: 'Veterinary' },
        { id: 4, name: 'Organic Almond Snacks', price: 6.99, img: 'https://images.unsplash.com/photo-1599508704512-2f19efd1e35f?q=80&w=2670&auto=format&fit=crop', category: 'Supermarket' }
    ];

    const articles = [
        { id: 1, title: 'Managing High Blood Pressure Details', img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=2574&auto=format&fit=crop' },
        { id: 2, title: 'Essential Pet Health Tips for Spring', img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2670&auto=format&fit=crop' },
        { id: 3, title: 'A Daily Guide to Healthy Living', img: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2670&auto=format&fit=crop' }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <span className="badge">Welcome to Vanguard</span>
                        <h1>Trusted Pharmacy & Retail Store for Your Everyday Needs</h1>
                        <p>Quality medications, veterinary supplies, and supermarket essentials — all in one place, delivered with care.</p>
                        <div className="hero-actions">
                            <Link to="/shop?category=pharmacy" className="btn btn-primary">Shop Pharmacy</Link>
                            <Link to="/shop?category=supermarket" className="btn btn-outline bg-white">Shop Supermarket</Link>
                            <Link to="/refill" className="btn btn-secondary">Refill Prescription</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="featured-categories container mb-8">
                <div className="section-header text-center">
                    <h2>Shop by Category</h2>
                    <p>Everything you need for health, pets, and home across three main departments.</p>
                </div>
                <div className="categories-grid">
                    {categories.map(cat => (
                        <div key={cat.id} className="category-card">
                            <div className="cat-img-wrapper">
                                <img src={cat.img} alt={cat.title} />
                            </div>
                            <div className="cat-content">
                                <div className="cat-icon">{cat.icon}</div>
                                <h3>{cat.title}</h3>
                                <p>{cat.desc}</p>
                                <Link to={`/shop?category=${cat.id}`} className="btn btn-outline w-full mt-4">
                                    Shop Now <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Our Pharmacy Services</h2>
                        <p>Professional healthcare services designed around your wellbeing.</p>
                    </div>
                    <div className="services-grid">
                        {services.map((srv, idx) => (
                            <div key={idx} className="service-card">
                                <div className="service-icon">{srv.icon}</div>
                                <h4>{srv.title}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products container mb-8">
                <div className="section-header flex justify-between items-center">
                    <div>
                        <h2>Featured Products</h2>
                        <p>Top picks for this week across all departments.</p>
                    </div>
                    <Link to="/shop" className="btn btn-outline hidden-mobile">View All</Link>
                </div>

                <div className="products-grid">
                    {products.map(prod => (
                        <div key={prod.id} className="product-card">
                            <span className="prod-badge">{prod.category}</span>
                            <div className="prod-img">
                                <img src={prod.img} alt={prod.name} />
                            </div>
                            <div className="prod-info">
                                <h4><Link to={`/product/${prod.id}`}>{prod.name}</Link></h4>
                                <div className="prod-price">₦{prod.price.toFixed(2)}</div>
                                <button className="btn btn-primary w-full add-kart-btn">Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
                <Link to="/shop" className="btn btn-outline w-full mobile-only mt-4">View All Products</Link>
            </section>

            {/* Promotions Banner */}
            <section className="promo-banner container">
                <div className="promo-content">
                    <h2>Spring Sale — Up to 30% Off Selected Items</h2>
                    <p>Refresh your daily essentials and save big on top pharmacy and supermarket brands.</p>
                    <Link to="/promotions" className="btn btn-primary cta-btn">View Deals</Link>
                </div>
            </section>

            {/* Health Resources */}
            <section className="health-resources container mb-8">
                <div className="section-header text-center">
                    <h2>Health Resources</h2>
                    <p>Expert advice, living tips, and community updates.</p>
                </div>
                <div className="articles-grid">
                    {articles.map(art => (
                        <div key={art.id} className="article-card">
                            <img src={art.img} alt={art.title} />
                            <div className="article-body">
                                <h3>{art.title}</h3>
                                <Link to={`/resources/${art.id}`} className="read-more">
                                    Read More <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Store Location */}
            <section className="store-location container">
                <div className="location-grid">
                    <div className="location-info">
                        <h2>Visit Our Store</h2>
                        <p>We're conveniently located to serve your pharmacy and retail needs in person.</p>

                        <ul className="store-details">
                            <li>
                                <div className="detail-icon"><MapPin color="var(--primary-blue)" /></div>
                                <div>
                                    <strong>Address</strong>
                                    <span>Vanguard Pharmacy Building, Km 10, Along Monatan–Iwo Road, Ibadan, Nigeria.</span>
                                </div>
                            </li>
                            <li>
                                <div className="detail-icon"><Clock color="var(--primary-blue)" /></div>
                                <div>
                                    <strong>Business Hours</strong>
                                    <span>Mon-Fri: 8am - 9pm<br />Sat-Sun: 9am - 6pm</span>
                                </div>
                            </li>
                            <li>
                                <div className="detail-icon"><Phone color="var(--primary-blue)" /></div>
                                <div>
                                    <strong>Phone Number</strong>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span>+234 805 406 8710</span>
                                        <span>+234 707 166 6168</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="location-map">
                        <div className="map-placeholder">
                            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" alt="Store Location Map" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
