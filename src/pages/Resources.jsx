import { useState } from 'react';
import { ArrowRight, Calendar, User, Clock, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Resources.css';

function Resources() {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = [
        'All', 'General Health', 'Medication Safety', 'Pet Health', 'Nutrition & Wellness', 'Preventive Care'
    ];

    const articles = [
        {
            id: 1,
            title: 'Managing Blood Pressure for a Healthy Life',
            excerpt: 'Learn the essential lifestyle changes, dietary choices, and medication management techniques to keep your blood pressure in check.',
            category: 'General Health',
            author: 'Dr. Sarah Johnson, PharmD',
            date: 'March 12, 2026',
            readTime: '5 min read',
            img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=2574&auto=format&fit=crop',
            featured: true
        },
        {
            id: 2,
            title: 'Cold & Flu Prevention Tips',
            excerpt: 'Discover effective ways to boost your immune system and protect yourself and your family during cold and flu season.',
            category: 'Preventive Care',
            author: 'Farm. Adeola Benson',
            date: 'Feb 28, 2026',
            readTime: '4 min read',
            img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2660&auto=format&fit=crop'
        },
        {
            id: 3,
            title: 'Safe Use of Antibiotics',
            excerpt: 'Understanding antibiotic resistance and why it is crucial to finish your prescribed course.',
            category: 'Medication Safety',
            author: 'Farm. Chike Obinna',
            date: 'Feb 15, 2026',
            readTime: '6 min read',
            img: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2670&auto=format&fit=crop'
        },
        {
            id: 4,
            title: 'Pet Care and Veterinary Health',
            excerpt: 'Essential wellness checks, vaccination schedules, and top nutritional tips for your furry friends.',
            category: 'Pet Health',
            author: 'Dr. Mike Evans, DVM',
            date: 'Jan 30, 2026',
            readTime: '7 min read',
            img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2670&auto=format&fit=crop'
        },
        {
            id: 5,
            title: 'How to Manage Diabetes',
            excerpt: 'A comprehensive guide to monitoring blood sugar levels, diet planning, and medication adherence.',
            category: 'General Health',
            author: 'Dr. Sarah Johnson, PharmD',
            date: 'Jan 12, 2026',
            readTime: '8 min read',
            img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2680&auto=format&fit=crop'
        },
        {
            id: 6,
            title: 'Healthy Lifestyle Tips',
            excerpt: 'Simple daily habits that can significantly improve your overall physical and mental wellbeing.',
            category: 'Nutrition & Wellness',
            author: 'Farm. Adeola Benson',
            date: 'Dec 05, 2025',
            readTime: '5 min read',
            img: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2670&auto=format&fit=crop'
        }
    ];

    const filteredArticles = activeCategory === 'All'
        ? articles.filter(a => !a.featured)
        : articles.filter(a => a.category === activeCategory);

    const featuredArticle = articles.find(a => a.featured);

    return (
        <div className="resources-page">
            {/* Hero Section */}
            <section className="resources-hero text-center py-20 bg-accent-light">
                <div className="container">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary-blue mb-4">Health Resources & Wellness Tips</h1>
                    <p className="text-xl text-muted max-w-2xl mx-auto">Helpful articles, pharmacy advice, and wellness insights from professional pharmacists.</p>
                </div>
            </section>

            <div className="container py-12">
                {/* Featured Article */}
                {activeCategory === 'All' && featuredArticle && (
                    <section className="featured-article mb-16">
                        <h2 className="text-2xl font-bold mb-6 text-dark flex items-center gap-2">
                            <span className="w-1 h-6 bg-secondary-green rounded-full inline-block"></span>
                            Featured Insight
                        </h2>
                        <div className="featured-card bg-white rounded-2xl overflow-hidden shadow-md border border-border-color grid md:grid-cols-2">
                            <div className="featured-img h-64 md:h-auto">
                                <img src={featuredArticle.img} alt={featuredArticle.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="featured-content p-8 md:p-12 flex flex-col justify-center">
                                <span className="category-badge">{featuredArticle.category}</span>
                                <h3 className="text-3xl font-bold mt-4 mb-4 line-clamp-2 hover:text-primary-blue transition-colors">
                                    <Link to={`/resources/${featuredArticle.id}`}>{featuredArticle.title}</Link>
                                </h3>
                                <p className="text-lg text-muted mb-6">{featuredArticle.excerpt}</p>
                                <div className="article-meta flex flex-wrap gap-4 text-sm text-text-muted mb-8">
                                    <span className="flex items-center gap-1"><User size={16} /> {featuredArticle.author}</span>
                                    <span className="flex items-center gap-1"><Calendar size={16} /> {featuredArticle.date}</span>
                                    <span className="flex items-center gap-1"><Clock size={16} /> {featuredArticle.readTime}</span>
                                </div>
                                <Link to={`/resources/${featuredArticle.id}`} className="btn btn-primary self-start">Read Full Article</Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* Categories Tabs */}
                <section className="article-filters mb-10">
                    <div className="flex flex-wrap gap-3 pb-2 border-b border-border-color">
                        {categories.map((cat, idx) => (
                            <button
                                key={idx}
                                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Article Grid */}
                <section className="article-grid-section mb-16">
                    <div className="resource-grid">
                        {filteredArticles.map(article => (
                            <div key={article.id} className="resource-card bg-white rounded-xl overflow-hidden shadow-sm border border-border-color hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col">
                                <div className="resource-img-container h-48 relative overflow-hidden">
                                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary-blue text-xs font-bold px-3 py-1 rounded-full z-10">
                                        {article.category}
                                    </span>
                                    <img src={article.img} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                                </div>
                                <div className="resource-content p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-3 text-xs text-text-muted mb-3">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
                                        <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-primary-blue transition-colors">
                                        <Link to={`/resources/${article.id}`}>{article.title}</Link>
                                    </h3>
                                    <p className="text-muted text-sm mb-6 flex-grow">{article.excerpt}</p>

                                    <Link to={`/resources/${article.id}`} className="read-more-link inline-flex items-center gap-2 text-secondary-green font-semibold hover:text-primary-blue transition-colors mt-auto">
                                        Read More <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredArticles.length === 0 && (
                        <div className="text-center py-12 text-muted">
                            <p>No articles found in this category.</p>
                        </div>
                    )}
                </section>
            </div>

            {/* Health Advice CTA Banner */}
            <section className="health-advice-banner bg-primary-blue py-16 text-white">
                <div className="container">
                    <div className="bg-white-10 backdrop-blur-sm border border-white-20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="banner-text max-w-2xl">
                            <h2 className="text-3xl font-bold mb-4">Need professional advice?</h2>
                            <p className="text-lg opacity-90">Our team of qualified pharmacists is available physically and over the phone to answer your health-related questions, counsel you on medication combinations, and offer proactive wellness tips.</p>
                        </div>
                        <div className="banner-action shrink-0">
                            <Link to="/contact" className="btn bg-white text-primary-blue hover:bg-accent-light px-8 py-4 text-lg font-bold shadow-lg flex items-center gap-2">
                                <PhoneCall size={20} />
                                Speak to a Pharmacist
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Resources;
