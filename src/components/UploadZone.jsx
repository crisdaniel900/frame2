import React from 'react';

const UploadZone = ({ onFileUpload }) => {
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file && file.type.startsWith('video/')) {
            onFileUpload(file);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        const file = event.dataTransfer.files[0];
        if (file && file.type.startsWith('video/')) {
            onFileUpload(file);
        }

    };a

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    return (
        <div 
            className="upload-zone" 
            onDrop={handleDrop} 
            onDragOver={handleDragOver}
            onClick={() => document.getElementById('fileInput').click()}
        >
            <div className="upload-content">
                <div className="upload-icon">📁</div>
                <div className="upload-text">Arrastra tu video aquí</div>
                <div className="upload-hint">O haz clic para seleccionar un archivo</div>
                <input 
                    type="file" 
                    id="fileInput" 
                    accept="video/*" 
                    onChange={handleFileChange} 
                    style={{ display: 'none' }} 
                />
            </div>
        </div>
    );
};

export default UploadZone;