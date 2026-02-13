import React, { useState, useEffect, useMemo } from 'react';
import { tutorialAPI } from '../api';
import TutorialCard from '../components/TutorialCard';
import './ExplorePage.css';

const ExplorePage = () => {
    const [tutorials, setTutorials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [activeDifficulty, setActiveDifficulty] = useState('Semua');
    const [sortBy, setSortBy] = useState('default');

    const categories = ['Semua', 'Kayu', 'Pipa', 'Listrik', 'Cat', 'Semen'];
    const difficulties = ['Semua', 'Easy', 'Medium', 'Hard'];

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data } = await tutorialAPI.getAll();
                setTutorials(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const filtered = useMemo(() => {
        let result = tutorials;

        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(
                t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
            );
        }

        if (activeCategory !== 'Semua') {
            result = result.filter(t => t.category === activeCategory);
        }

        if (activeDifficulty !== 'Semua') {
            result = result.filter(t => t.difficulty === activeDifficulty);
        }

        if (sortBy === 'title') {
            result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'duration') {
            result = [...result].sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
        }

        return result;
    }, [tutorials, search, activeCategory, activeDifficulty, sortBy]);

    const handleReset = () => {
        setSearch('');
        setActiveCategory('Semua');
        setActiveDifficulty('Semua');
        setSortBy('default');
    };

    return (
        <div className="explore-page">
            <div className="container">
                <div className="explore-header">
                    <h1>Jelajahi Tutorial</h1>
                    <p>Temukan tutorial DIY sesuai kebutuhan dan tingkat kemampuan Anda.</p>
                </div>

                <div className="explore-search">
                    <i data-lucide="search" className="explore-search-icon"></i>
                    <input
                        type="text"
                        placeholder="Cari tutorial berdasarkan judul atau deskripsi..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="explore-filters">
                    <div className="filter-section">
                        <span className="filter-label">Kategori</span>
                        <div className="filter-chips">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`chip ${activeCategory === cat ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <span className="filter-label">Tingkat Kesulitan</span>
                        <div className="filter-chips">
                            {difficulties.map(d => (
                                <button
                                    key={d}
                                    className={`chip ${activeDifficulty === d ? 'active' : ''}`}
                                    onClick={() => setActiveDifficulty(d)}
                                >
                                    {d === 'Semua' ? 'Semua' : d === 'Easy' ? 'Mudah' : d === 'Medium' ? 'Sedang' : 'Sulit'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-row">
                        <div className="sort-select">
                            <label htmlFor="sortBy">Urutkan</label>
                            <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                <option value="default">Default</option>
                                <option value="title">Judul (A-Z)</option>
                                <option value="duration">Durasi (Tercepat)</option>
                            </select>
                        </div>

                        {(search || activeCategory !== 'Semua' || activeDifficulty !== 'Semua') && (
                            <button className="btn-reset" onClick={handleReset}>
                                <i data-lucide="x" width="14"></i>
                                Reset Filter
                            </button>
                        )}
                    </div>
                </div>

                <div className="explore-results">
                    <p className="result-count">{filtered.length} tutorial ditemukan</p>

                    {loading ? (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Memuat tutorial...</p>
                    ) : filtered.length > 0 ? (
                        <div className="tutorials-grid">
                            {filtered.map(tutorial => (
                                <TutorialCard key={tutorial._id} tutorial={tutorial} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <i data-lucide="search-x" width="48" height="48"></i>
                            <h3>Tutorial tidak ditemukan</h3>
                            <p>Coba ubah kata kunci atau filter pencarian Anda.</p>
                            <button className="btn btn-primary" onClick={handleReset}>Reset Filter</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;
