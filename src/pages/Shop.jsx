import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Star, ChevronLeft, ChevronRight, SlidersHorizontal, Grid, List } from 'lucide-react';
import './Shop.css';

function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category') || 'all';

    const [activeTab, setActiveTab] = useState(categoryParam);
    const [view, setView] = useState('grid');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    useEffect(() => {
        setActiveTab(categoryParam);
    }, [categoryParam]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSearchParams({ category: tab });
    };

    const categories = [
        { id: 'all', label: 'All Products' },
        { id: 'pharmacy', label: 'Pharmacy' },
        { id: 'veterinary', label: 'Veterinary' },
        { id: 'supermarket', label: 'Supermarket' }
    ];

    const products = Array.from({ length: 12 }).map((_, i) => ({
        id: i + 1,
        name: [
            'Premium Blood Pressure Monitor', 'Vitamin C 1000mg Supplements',
            'Advanced Pet Joint Support', 'Organic Almond Snacks',
            'Daily Defense Multivitamins', 'Professional First Aid Kit',
            'Hypoallergenic Dog Shampoo', 'Eucalyptus Essential Oil',
            'Children\'s Cough Syrup', 'Omega-3 Fish Oil',
            'Herbal Green Tea', 'Dental Care Chews for Dogs'
        ][i % 12],
        price: (Math.random() * 40 + 5).toFixed(2),
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        reviews: Math.floor(Math.random() * 150 + 10),
        category: ['pharmacy', 'veterinary', 'supermarket'][i % 3],
        img: [
            'https://images.unsplash.com/photo-1631556097152-c3bfee8ae978?q=80&w=2680&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1550572017-edb7996c56db?q=80&w=2755&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1599508704512-2f19efd1e35f?q=80&w=2670&auto=format&fit=crop'
        ][i % 4]
    }));

    const filteredProducts = activeTab === 'all'
        ? products
        : products.filter(p => p.category === activeTab);

    return (
        <div className="shop-page">
            <div className="shop-header">
                <div className="container">
                    <h1>Shop</h1>
                    <nav className="category-tabs">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
                                onClick={() => handleTabChange(cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            <div className="container shop-container">
                {/* Mobile Filters Toggle */}
                <div className="mobile-controls">
                    <button className="btn btn-outline" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}>
                        <SlidersHorizontal size={18} /> Filters
                    </button>
                    <div className="sort-dropdown">
                        <select>
                            <option>Sort by Popularity</option>
                            <option>Sort by Price: Low to High</option>
                            <option>Sort by Price: High to Low</option>
                            <option>Sort by Newest</option>
                        </select>
                    </div>
                </div>

                {/* Sidebar Filters */}
                <aside className={`shop-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
                    <div className="filter-group">
                        <h3>Price Range</h3>
                        <div className="price-inputs">
                            <input type="number" placeholder="Min" />
                            <span>-</span>
                            <input type="number" placeholder="Max" />
                            <button className="btn btn-secondary btn-sm">Go</button>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h3>Brand</h3>
                        <ul className="filter-list">
                            <li><label><input type="checkbox" /> Vanguard Health</label></li>
                            <li><label><input type="checkbox" /> Nature's Best</label></li>
                            <li><label><input type="checkbox" /> Pet Wellness Co</label></li>
                            <li><label><input type="checkbox" /> Pure Organics</label></li>
                            <li><label><input type="checkbox" /> MediPro</label></li>
                        </ul>
                    </div>

                    <div className="filter-group">
                        <h3>Health Category</h3>
                        <ul className="filter-list">
                            <li><label><input type="radio" name="hc" /> All Categories</label></li>
                            <li><label><input type="radio" name="hc" /> Heart Health</label></li>
                            <li><label><input type="radio" name="hc" /> Digestion to Immunity</label></li>
                            <li><label><input type="radio" name="hc" /> Pain Relief</label></li>
                            <li><label><input type="radio" name="hc" /> Personal Care</label></li>
                        </ul>
                    </div>

                    <div className="filter-group">
                        <h3>Product Type</h3>
                        <ul className="filter-list">
                            <li><label><input type="checkbox" /> Tablets & Capsules</label></li>
                            <li><label><input type="checkbox" /> Liquids & Syrups</label></li>
                            <li><label><input type="checkbox" /> Creams & Ointments</label></li>
                            <li><label><input type="checkbox" /> Medical Devices</label></li>
                        </ul>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="shop-main">
                    <div className="shop-toolbar">
                        <p className="results-count">Showing 1-{filteredProducts.length} of {products.length} results</p>
                        <div className="toolbar-actions">
                            <div className="view-toggle">
                                <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}>
                                    <Grid size={18} />
                                </button>
                                <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>
                                    <List size={18} />
                                </button>
                            </div>
                            <div className="sort-dropdown hidden-mobile">
                                <select>
                                    <option>Sort by Popularity</option>
                                    <option>Sort by Price: Low to High</option>
                                    <option>Sort by Price: High to Low</option>
                                    <option>Sort by Newest</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className={`product-grid ${view === 'list' ? 'list-view' : ''}`}>
                        {filteredProducts.map(product => (
                            <div key={product.id} className="shop-product-card">
                                <div className="product-img">
                                    <img src={product.img} alt={product.name} />
                                    {product.rating > 4.5 && <span className="best-seller-badge">Best Seller</span>}
                                </div>
                                <div className="product-details">
                                    <div className="product-meta">
                                        <span className="product-cat">{product.category}</span>
                                        <div className="product-rating">
                                            <Star size={14} fill="var(--secondary-green)" color="var(--secondary-green)" />
                                            <span>{product.rating}</span>
                                            <span className="review-count">({product.reviews})</span>
                                        </div>
                                    </div>
                                    <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
                                    <div className="price-row">
                                        <span className="price">₦{product.price}</span>
                                        <button className="btn btn-primary add-btn">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pagination">
                        <button className="page-btn" disabled><ChevronLeft size={18} /></button>
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <span className="page-dots">...</span>
                        <button className="page-btn">10</button>
                        <button className="page-btn"><ChevronRight size={18} /></button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Shop;
