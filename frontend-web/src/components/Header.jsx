import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
        window.location.reload();
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link to="/" className="logo">
                    <i data-lucide="hammer"></i>
                    <span>GoDIY</span>
                </Link>

                <nav className="nav-links">
                    <Link to="/" className="nav-item">Beranda</Link>
                    <Link to="/explore" className="nav-item">Jelajahi</Link>
                    {user ? (
                        <div className="user-menu">
                            <span className="user-greeting">Halo, {user.name.split(' ')[0]}</span>
                            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Keluar</button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary">Masuk</Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
