// src/components/MovieCard.js
import { useState } from "react";
import { FaPlay, FaStar } from "react-icons/fa";

function MovieCard({ movie }) {
  const [hover, setHover] = useState(false);
  if (!movie) return null;

  return (
    <div
      style={{
        width: "200px",
        height: "300px",
        borderRadius: "10px",
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
        transform: hover ? "scale(1.15)" : "scale(1)",
        transition: "0.3s",
        boxShadow: hover
          ? "0 15px 25px rgba(255,0,0,0.7)"
          : "0 5px 15px rgba(0,0,0,0.5)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={movie.image}
        alt={movie.title}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {hover && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            background: "rgba(0,0,0,0.85)",
            color: "white",
            width: "100%",
            padding: "10px",
          }}
        >
          <h4>{movie.title}</h4>
          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <FaStar color="gold" /> {movie.rating}
          </div>
          <a href={movie.trailer} target="_blank" rel="noreferrer">
            <button
              style={{
                marginTop: "5px",
                background: "#E50914",
                border: "none",
                padding: "5px 10px",
                color: "white",
                cursor: "pointer",
              }}
            >
              <FaPlay /> Trailer
            </button>
          </a>
        </div>
      )}
    </div>
  );
}

export default MovieCard;