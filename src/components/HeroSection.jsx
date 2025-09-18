import React from 'react';
import './HeroSection.css'; // Assuming you have a separate CSS file for styles

const HeroSection = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <h1 className="hero-title">Bienvenido a Nuestra Plataforma de Videos</h1>
                <p className="hero-description">
                    Disfruta de una amplia selección de películas y series. ¡Sube tus propios videos y compártelos con el mundo!
                </p>
                <div className="hero-buttons">
                    <button className="btn-primary">Explorar Películas</button>
                    <button className="btn-secondary">Subir Video</button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;