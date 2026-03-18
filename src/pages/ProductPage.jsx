import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Share2, Plus, Minus, CheckCircle, ShieldCheck, Lock } from 'lucide-react';
import './ProductPage.css';

function ProductPage() {
    const { id } = useParams();
    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState('desc');

    // Mock product data
    const product = {
        name: 'Premium Blood Pressure Monitor',
        price: 45.99,
        rating: 4.8,
        reviews: 124,
        category: 'Pharmacy',
        images: [
            'https://images.unsplash.com/photo-1631556097152-c3bfee8ae978?q=80&w=2680&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=2574&auto=format&fit=crop'
        ],
        desc: 'Keep track of your cardiovascular health with our clinically validated premium blood pressure monitor. Features an easy-to-read digital display, memory storage for up to 99 readings, and irregular heartbeat detection. Ideal for home use.',
        details: 'Dimensions: 5.5 x 4.8 x 2.4 inches. Weight: 12 oz. Requires 4 AA batteries (included). Cuff size: 8.7" - 16.5" (Standard to Large). 5-year warranty.',
        inStock: true
    };

    const [mainImg, setMainImg] = useState(product.images[0]);

    const relatedProducts = [
        { id: 2, name: 'Vitamin C 1000mg Supplements', price: 12.50, img: 'https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop' },
        { id: 5, name: 'Daily Defense Multivitamins', price: 18.99, img: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=2574&auto=format&fit=crop' },
        { id: 10, name: 'Omega-3 Fish Oil', price: 22.00, img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2670&auto=format&fit=crop' },
        { id: 6, name: 'Professional First Aid Kit', price: 35.50, img: 'https://images.unsplash.com/photo-1599508704512-2f19efd1e35f?q=80&w=2670&auto=format&fit=crop' }
    ];

    return (
        <div className="product-page">
            {/* Breadcrumb */}
            <div className="breadcrumb container">
                <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span>
            </div>

            {/* Main Product Area */}
            <section className="product-main container">
                {/* Left Side: Images */}
                <div className="product-gallery">
                    <div className="main-image">
                        <img src={mainImg} alt={product.name} />
                    </div>
                    <div className="thumbnail-grid">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                className={`thumb-btn ${mainImg === img ? 'active' : ''}`}
                                onClick={() => setMainImg(img)}
                            >
                                <img src={img} alt={`Thumbnail ${idx + 1}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: Details */}
                <div className="product-info">
                    <span className="prod-meta-label">{product.category}</span>
                    <h1 className="prod-title">{product.name}</h1>

                    <div className="prod-rating-row">
                        <div className="stars">
                            <Star size={18} fill="var(--secondary-green)" color="var(--secondary-green)" />
                            <Star size={18} fill="var(--secondary-green)" color="var(--secondary-green)" />
                            <Star size={18} fill="var(--secondary-green)" color="var(--secondary-green)" />
                            <Star size={18} fill="var(--secondary-green)" color="var(--secondary-green)" />
                            <Star size={18} fill="var(--secondary-green)" color="var(--secondary-green)" />
                        </div>
                        <span className="rating-value">{product.rating}</span>
                        <span className="review-link">({product.reviews} reviews)</span>
                    </div>

                    <div className="prod-price-area">
                        <h2 className="price-display">₦{product.price.toFixed(2)}</h2>
                        <span className={`stock-status ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                            <CheckCircle size={16} /> {product.inStock ? 'In Stock — Ready to Ship' : 'Out of Stock'}
                        </span>
                    </div>

                    <p className="prod-short-desc">{product.desc}</p>

                    <div className="add-to-cart-action">
                        <div className="qty-selector">
                            <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
                            <input type="number" value={qty} readOnly />
                            <button onClick={() => setQty(qty + 1)}><Plus size={16} /></button>
                        </div>

                        <button className="btn btn-primary btn-lg flex-grow">Add to Cart</button>

                        <button className="btn btn-outline icon-btn-large" aria-label="Add to Wishlist">
                            <Heart size={20} />
                        </button>
                        <button className="btn btn-outline icon-btn-large" aria-label="Share">
                            <Share2 size={20} />
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="trust-indicators">
                        <div className="trust-item">
                            <ShieldCheck size={24} color="var(--primary-blue)" />
                            <span>Pharmacist Approved</span>
                        </div>
                        <div className="trust-item">
                            <CheckCircle size={24} color="var(--secondary-green)" />
                            <span>Quality Tested</span>
                        </div>
                        <div className="trust-item">
                            <Lock size={24} color="var(--text-muted)" />
                            <span>Secure Checkout</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs Section */}
            <section className="product-tabs container">
                <div className="tabs-nav">
                    <button className={`tab-nav-btn ${activeTab === 'desc' ? 'active' : ''}`} onClick={() => setActiveTab('desc')}>Description</button>
                    <button className={`tab-nav-btn ${activeTab === 'details' ? 'active' : ''}`} onClick={() => setActiveTab('details')}>Ingredients / Details</button>
                    <button className={`tab-nav-btn ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews ({product.reviews})</button>
                </div>
                <div className="tabs-content">
                    {activeTab === 'desc' && (
                        <div className="tab-pane">
                            <h3>Product Description</h3>
                            <p>{product.desc}</p>
                            <p>Designed with leading healthcare professionals, this device ensures accuracy and reliability. It features a comfortable cuff, intuitive interface, and advanced irregular heartbeat detection to give you peace of mind.</p>
                        </div>
                    )}
                    {activeTab === 'details' && (
                        <div className="tab-pane">
                            <h3>Specification & Details</h3>
                            <ul className="details-list">
                                {product.details.split('. ').map((d, i) => d && <li key={i}>{d}</li>)}
                            </ul>
                        </div>
                    )}
                    {activeTab === 'reviews' && (
                        <div className="tab-pane">
                            <h3>Customer Reviews</h3>
                            <div className="review-summary">
                                <div className="rating-big">4.8</div>
                                <div className="stars mb-2">
                                    <Star fill="var(--secondary-green)" color="var(--secondary-green)" />
                                    <Star fill="var(--secondary-green)" color="var(--secondary-green)" />
                                    <Star fill="var(--secondary-green)" color="var(--secondary-green)" />
                                    <Star fill="var(--secondary-green)" color="var(--secondary-green)" />
                                    <Star fill="var(--secondary-green)" color="var(--secondary-green)" />
                                </div>
                                <p>Based on {product.reviews} reviews</p>
                                <button className="btn btn-outline mt-4">Write a Review</button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Related Products */}
            <section className="related-products container mb-8">
                <h2 className="section-title">Customers Also Bought</h2>
                <div className="products-grid">
                    {relatedProducts.map(prod => (
                        <div key={prod.id} className="product-card">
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
            </section>
        </div>
    );
}

export default ProductPage;
