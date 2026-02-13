import React from 'react';
import { Link } from 'react-router-dom';
import './TutorialCard.css';

const TutorialCard = ({ tutorial }) => {
    const getDifficultyBadge = (level) => {
        switch (level.toLowerCase()) {
            case 'easy': return 'badge-easy';
            case 'medium': return 'badge-medium';
            case 'hard': return 'badge-hard';
            default: return 'badge-medium';
        }
    };

    return (
        <Link to={`/tutorial/${tutorial._id}`} className="tutorial-card">
            <div className="card-image">
                <img src={tutorial.thumbnail} alt={tutorial.title} />
                <span className="duration-badge">
                    <i data-lucide="clock" width="14"></i> {tutorial.duration}
                </span>
            </div>

            <div className="card-content">
                <div className="card-meta">
                    <span className="category">{tutorial.category}</span>
                    <span className={`badge ${getDifficultyBadge(tutorial.difficulty)}`}>
                        {tutorial.difficulty}
                    </span>
                </div>

                <h3 className="card-title">{tutorial.title}</h3>

                <div className="card-footer">
                    <span>Lihat Tutorial</span>
                    <i data-lucide="arrow-right" width="16"></i>
                </div>
            </div>
        </Link>
    );
};

export default TutorialCard;
