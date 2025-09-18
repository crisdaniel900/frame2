import React from 'react';

const MovieRow = ({ movies, onMovieClick }) => {
    return (
        <div className="movie-row">
            {movies.map((movie) => (
                <div className="movie-card" key={movie.id} onClick={() => onMovieClick(movie)}>
                    <div className="movie-placeholder">
                        <div className="movie-icon">🎬</div>
                        <div className="movie-title">{movie.name.length > 20 ? `${movie.name.substring(0, 20)}...` : movie.name}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MovieRow;