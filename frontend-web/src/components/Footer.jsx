import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">

                <div className="footer-brand">
                    <div className="logo">
                        <i data-lucide="hammer"></i>
                        <span>GoDIY</span>
                    </div>
                    <p className="footer-desc">
                        Memberdayakan pemuda melalui keterampilan praktis. Belajar, berkarya, dan berdaya bersama Karang Taruna Indonesia.
                    </p>
                </div>

                <div className="footer-links">
                    <div className="link-group">
                        <h4>Tentang Kami</h4>
                        <Link to="/about">Visi Misi</Link>
                        <Link to="/team">Tim Kami</Link>
                        <Link to="/careers">Karir</Link>
                    </div>

                    <div className="link-group">
                        <h4>Bantuan</h4>
                        <Link to="/faq">FAQ</Link>
                        <Link to="/contact">Kontak</Link>
                        <Link to="/terms">Syarat & Ketentuan</Link>
                    </div>

                    <div className="link-group">
                        <h4>Ikuti Kami</h4>
                        <div className="social-links">
                            <a href="#" className="social-icon"><i data-lucide="facebook"></i></a>
                            <a href="#" className="social-icon"><i data-lucide="instagram"></i></a>
                            <a href="#" className="social-icon"><i data-lucide="youtube"></i></a>
                        </div>
                    </div>
                </div>

            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 GoDIY - Karang Taruna Indonesia. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
