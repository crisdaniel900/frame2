import React from 'react';
import './InfinityStones.css'; // Assuming you have a CSS file for styles

const InfinityStones = () => {
    return (
        <div className="infinity-stones">
            <div className="stone" style={{ backgroundColor: '#ff6b35' }}></div>
            <div className="stone" style={{ backgroundColor: '#4169e1' }}></div>
            <div className="stone" style={{ backgroundColor: '#32cd32' }}></div>
            <div className="stone" style={{ backgroundColor: '#ffd700' }}></div>
            <div className="stone" style={{ backgroundColor: '#9966cc' }}></div>
            <div className="stone" style={{ backgroundColor: '#ff1493' }}></div>
        </div>
    );
};

export default InfinityStones;