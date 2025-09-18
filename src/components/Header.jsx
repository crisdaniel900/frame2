import React from 'react';

const Header = ({ onUploadClick }) => {
    return (
        <header className="header">
            <div className="logo">Inserte Nombre</div>
            <nav className="nav">
                <a href="#" className="nav-item">Inicio</a>
                <a href="#" className="nav-item">Películas</a>
                <a href="#" className="nav-item">Series</a>
                <a href="#" className="nav-item">Mi Lista</a>
                <div className="upload-btn" onClick={onUploadClick}>📁 Subir Video</div>
            </nav>
        </header>
    );
};

export default Header;