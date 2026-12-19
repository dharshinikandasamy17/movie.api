import { useState } from "react";

function MovieCard({ movie }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !posterFailed;

  return (
    <article className="movie-card">
      <div className="poster-frame">
        {hasPoster ? (
          <img
            className="poster"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div className="poster-placeholder" role="img" aria-label="No poster available">
            <span aria-hidden="true">✦</span>
            <span>Poster unavailable</span>
          </div>
        )}
        <span className="type-tag">{movie.Type}</span>
      </div>
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </article>
  );
}

export default MovieCard;
