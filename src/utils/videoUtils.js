// This file contains utility functions for handling video uploads, playback, and other related functionalities.

export const loadVideo = (file) => {
    const url = URL.createObjectURL(file);
    return {
        name: file.name,
        size: file.size,
        type: file.type,
        url: url,
        id: Date.now()
    };
};

export const formatFileSize = (size) => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let index = 0;
    let formattedSize = size;

    while (formattedSize >= 1024 && index < units.length - 1) {
        formattedSize /= 1024;
        index++;
    }

    return `${formattedSize.toFixed(2)} ${units[index]}`;
};

export const filterVideos = (videos, query) => {
    return videos.filter(video => video.name.toLowerCase().includes(query.toLowerCase()));
};