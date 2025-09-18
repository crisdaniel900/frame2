import React from 'react';

const VideoModal = ({ videoData, onClose, onChangeVideo }) => {
    return (
        <div className="video-modal" style={{ display: videoData ? 'block' : 'none' }}>
            <div className="modal-content">
                <div className="modal-header">
                    <h3 className="modal-title">{videoData ? videoData.name : 'Reproduciendo Video'}</h3>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <div className="video-container">
                    <video id="videoPlayer" controls>
                        <source src={videoData ? videoData.url : ''} type={videoData ? videoData.type : ''} />
                        Tu navegador no soporta la reproducción de video.
                    </video>
                </div>
                <div className="video-info">
                    <div className="video-details">
                        <div id="videoFileName">{videoData ? videoData.name : ''}</div>
                        <div id="videoFileDetails">
                            {videoData ? `Tamaño: ${(videoData.size / (1024 * 1024)).toFixed(2)} MB | Tipo: ${videoData.type}` : ''}
                        </div>
                    </div>
                    <div className="video-controls">
                        <button className="control-btn" onClick={() => document.getElementById('videoPlayer').requestFullscreen()}>⛶ Pantalla Completa</button>
                        <button className="control-btn" onClick={onChangeVideo}>📁 Cambiar Video</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoModal;