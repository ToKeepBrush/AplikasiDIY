import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tutorialAPI } from '../api';
import './DetailPage.css';

const DetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [tutorial, setTutorial] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
    }, [navigate]);

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data } = await tutorialAPI.getById(id);
                setTutorial(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [id]);

    if (loading) {
        return <div className="container" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Memuat tutorial...</div>;
    }

    if (!tutorial) {
        return <div className="container" style={{ padding: '2rem' }}>Tutorial tidak ditemukan</div>;
    }

    return (
        <div className="detail-page">
            <div className="container">
                <Link to="/" className="back-link">
                    <i data-lucide="arrow-left"></i> Kembali ke Beranda
                </Link>

                <div className="detail-header">
                    <div className="detail-image-wrapper">
                        <img src={tutorial.thumbnail} alt={tutorial.title} className="detail-image" />
                        <div className="play-button">
                            <span className="play-triangle"></span>
                        </div>
                    </div>
                    <div className="detail-meta">
                        <span className="badge badge-category">{tutorial.category}</span>
                        <h1 className="detail-title">{tutorial.title}</h1>
                        <div className="meta-items">
                            <span className="meta-item"><i data-lucide="bar-chart"></i> {tutorial.difficulty}</span>
                            <span className="meta-item"><i data-lucide="clock"></i> {tutorial.duration}</span>
                        </div>
                        <p className="detail-desc">{tutorial.description}</p>
                    </div>
                </div>

                <div className="detail-content">
                    <div className="sidebar">
                        <div className="card materials-card">
                            <h3><i data-lucide="hammer"></i> Alat & Bahan</h3>
                            <ul>
                                {tutorial.materials.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="card safety-card">
                            <h3><i data-lucide="shield-alert"></i> Tips Keselamatan</h3>
                            <ul>
                                {tutorial.safetyTips.map((tip, index) => (
                                    <li key={index}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="main-content">
                        <h2>Langkah-Langkah Pengerjaan</h2>
                        <div className="steps-list">
                            {tutorial.steps.map((step, index) => (
                                <div key={index} className="step-item">
                                    <div className="step-number">{index + 1}</div>
                                    <div className="step-text">
                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DetailPage;
