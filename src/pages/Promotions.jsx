import { useState } from 'react';
import { Tag, ShoppingCart, Percent, Gift, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Promotions.css';

function Promotions() {
    const [activeTab, setActiveTab] = useState('All');

    const categories = ['All', 'Pharmacy Deals', 'Veterinary Deals', 'Supermarket Deals'];

    const promos = [
        {
            id: 1,
            name: 'Vitamin C 1000mg Supplements',
            category: 'Pharmacy Deals',
            originalPrice: 15.00,
            salePrice: 10.50,
            discount: '30% OFF',
            img: 'https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Premium Joint Support for Dogs',
            category: 'Veterinary Deals',
            originalPrice: 45.00,
            salePrice: 36.00,
            discount: '20% OFF',
            img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2670&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Organic Almond Snacks (Pack of 3)',
            category: 'Supermarket Deals',
            originalPrice: 24.00,
            salePrice: 18.00,
            discount: '25% OFF',
            img: 'https://images.unsplash.com/photo-1599508704512-2f19efd1e35f?q=80&w=2670&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Advanced Blood Pressure Monitor',
            category: 'Pharmacy Deals',
            originalPrice: 65.00,
            salePrice: 45.50,
            discount: '30% OFF',
            img: 'https://images.unsplash.com/photo-1631556097152-c3bfee8ae978?q=80&w=2680&auto=format&fit=crop'
        },
        {
            id: 5,
            name: 'Hypoallergenic Dog Shampoo',
            category: 'Veterinary Deals',
            originalPrice: 18.00,
            salePrice: 14.40,
            discount: '20% OFF',
            img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop'
        },
        {
            id: 6,
            name: 'Premium Skincare Bundle',
            category: 'Supermarket Deals',
            originalPrice: 55.00,
            salePrice: 44.00,
            discount: '20% OFF',
            img: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=2574&auto=format&fit=crop'
        }
    ];

    const filteredPromos = activeTab === 'All'
        ? promos
        : promos.filter(p => p.category === activeTab);

    return (
        <div className="promotions-page">
            {/* Hero Section */}
            <section className="promo-hero py-20 bg-accent-light text-center">
                <div className="container">
                    <div className="promo-badge inline-flex items-center justify-center gap-2 mb-4 bg-white px-4 py-2 rounded-full text-secondary-green font-bold shadow-sm">
                        <Percent size={20} /> Special Offers
                    </div>
                    <h1 className="text-4xl md-text-5xl font-bold text-primary-blue mb-4">Current Promotions & Special Offers</h1>
                    <p className="text-xl text-muted max-w-2xl mx-auto">Save big on premium healthcare products, veterinary supplies, and daily supermarket essentials.</p>
                </div>
            </section>

            {/* Promotions Banner */}
            <section className="container mt-10 mb-16">
                <div className="seasonal-banner text-white relative overflow-hidden">
                    <div className="seasonal-banner-bg-icon">
                        <Tag size={300} />
                    </div>
                    <div className="seasonal-banner-content">
                        <span className="limited-time-badge">Limited Time</span>
                        <h2>Seasonal Health Sale — Up to 30% Off Selected Products</h2>
                        <p>Stock up on vitamins, pain relief, and immune support to keep your family healthy all season long.</p>
                        <Link to="/shop" className="btn btn-white shop-deals-btn">
                            Shop Deals Now <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Deals Filter & Grid */}
            <section className="container mb-24">
                {/* Tabs */}
                <div className="deals-tabs border-b border-border-color">
                    {categories.map((cat, idx) => (
                        <button
                            key={idx}
                            className={`deals-tab-btn ${activeTab === cat ? 'active' : ''}`}
                            onClick={() => setActiveTab(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="deals-grid">
                    {filteredPromos.map(promo => (
                        <div key={promo.id} className="promo-card">
                            <div className="promo-img-wrapper">
                                <span className="discount-badge">
                                    <Tag size={16} /> {promo.discount}
                                </span>
                                <img src={promo.img} alt={promo.name} />
                            </div>

                            <div className="promo-info">
                                <span className="promo-cat">{promo.category}</span>
                                <h3>
                                    <Link to={`/product/${promo.id}`}>{promo.name}</Link>
                                </h3>

                                <div className="price-container">
                                    <span className="original-price">₦{promo.originalPrice.toFixed(2)}</span>
                                    <span className="sale-price">₦{promo.salePrice.toFixed(2)}</span>
                                </div>

                                <button className="btn btn-primary w-full add-kart-btn">
                                    <ShoppingCart size={20} /> Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Loyalty Program Section */}
            <section className="loyalty-section py-20 border-t border-border-color">
                <div className="container">
                    <div className="loyalty-card">
                        <div className="loyalty-bg-circle"></div>
                        <div className="loyalty-bg-icon">
                            <Award size={200} />
                        </div>

                        <div className="loyalty-icon-box">
                            <Gift size={80} color="white" />
                        </div>

                        <div className="loyalty-content">
                            <h2>Join the Vanguard Loyalty Program</h2>
                            <p>Earn points on every purchase across pharmacy, veterinary, and supermarket departments to unlock exclusive rewards.</p>

                            <div className="loyalty-benefits">
                                <div className="benefit-item">
                                    <div className="benefit-icon bg-primary-blue"><Award size={20} /></div>
                                    <span className="text-primary-blue font-bold">Earn Rewards</span>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon bg-secondary-green"><Percent size={20} /></div>
                                    <span className="text-secondary-green font-bold">Exclusive Discounts</span>
                                </div>
                                <div className="benefit-item">
                                    <div className="benefit-icon bg-primary-blue"><Gift size={20} /></div>
                                    <span className="text-primary-blue font-bold">Special Offers</span>
                                </div>
                            </div>

                            <button className="btn btn-primary btn-join-loyalty">
                                Join Loyalty Program Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Promotions;
