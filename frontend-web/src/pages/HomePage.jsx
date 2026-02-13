import React, { useState, useEffect } from 'react';
import TutorialCard from '../components/TutorialCard';
import { tutorialAPI } from '../api';
import './HomePage.css';

const HomePage = () => {
    const [tutorials, setTutorials] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Kayu', 'Listrik', 'Cat', 'Pipa', 'Semen'];

    useEffect(() => {
        const fetchTutorials = async () => {
            try {
                const params = filter !== 'All' ? { category: filter } : {};
                const { data } = await tutorialAPI.getAll(params);
                setTutorials(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTutorials();
    }, [filter]);

    return (
        <div className="home-page">
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">Bangun Keahlian, Bangun Masa Depan</h1>
                    <p className="hero-subtitle">
                        Platform belajar tukang & kerajinan tangan khusus untuk anggota Karang Taruna.
                        Tingkatkan skillmu sekarang!
                    </p>
                    <div className="hero-actions">
                        <a href="#tutorials" className="btn btn-primary btn-lg">Mulai Belajar</a>
                        <a href="#" className="btn btn-outline btn-lg">Tentang Kami</a>
                    </div>
                </div>
            </section>

            <section id="tutorials" className="container tutorials-section">
                <div className="section-header">
                    <h2>Tutorial Terbaru</h2>
                    <div className="filter-chips">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`chip ${filter === cat ? 'active' : ''}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Memuat tutorial...</p>
                ) : (
                    <div className="tutorials-grid">
                        {tutorials.map(tutorial => (
                            <TutorialCard key={tutorial._id} tutorial={tutorial} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default HomePage;
