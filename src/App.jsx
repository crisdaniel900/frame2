import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MovieRow from './components/MovieRow';
import UploadZone from './components/UploadZone';
import VideoModal from './components/VideoModal';
import InfinityStones from './components/InfinityStones';

const App = () => {
    const [userVideos, setUserVideos] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);

    const handleVideoUpload = (videoData) => {
        setUserVideos((prevVideos) => [...prevVideos, videoData]);
        playVideo(videoData);
    };

    const playVideo = (videoData) => {
        setSelectedVideo(videoData);
    };

    const closeModal = () => {
        setSelectedVideo(null);
    };

    return (
        <div>
            <Header />
            <HeroSection />
            <div className="content">
                <UploadZone onUpload={handleVideoUpload} />
                <MovieRow videos={userVideos} onVideoSelect={playVideo} />
            </div>
            <InfinityStones />
            {selectedVideo && (
                <VideoModal video={selectedVideo} onClose={closeModal} />
            )}
        </div>
    );
};

export default App;