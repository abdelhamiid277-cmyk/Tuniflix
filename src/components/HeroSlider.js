import { useState, useEffect } from "react";
import { FaPlay } from "react-icons/fa";

function HeroSlider({ movies }) {
  const [current, setCurrent] = useState(0);

  // تغيير الفيلم كل 7 ثواني
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [movies.length]);

  const movie = movies[current];

  return (
    <div style={{ height: "90vh", position: "relative", overflow: "hidden" }}>
      {/* Background video أو صورة */}
      {movie.video ? (
        <video
          src={movie.video}
          autoPlay
          muted
          loop
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(50%)",
          }}
        />
      ) : (
        <img
          src={movie.image}
          alt={movie.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(50%)",
          }}
        />
      )}

      {/* Overlay النصوص */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "80px",
          color: "white",
          textShadow: "0 0 25px rgba(0,0,0,0.7)",
        }}
      >
        <h1
          style={{
            fontSize: "70px",
            fontWeight: "bold",
            textShadow: "0 0 25px rgba(255,255,255,0.8)",
            marginBottom: "20px",
          }}
        >
          {movie.title}
        </h1>
        <p style={{ fontSize: "20px", maxWidth: "600px", marginBottom: "30px" }}>
          {movie.description}
        </p>
        <a
          href={movie.trailer}
          target="_blank"
          rel="noreferrer"
          style={{
            textDecoration: "none",
            color: "white",
          }}
        >
          <button
            style={{
              background: "#E50914",
              padding: "12px 30px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "18px",
              boxShadow: "0 0 15px rgba(255,0,0,0.7)",
            }}
          >
            <FaPlay /> Play
          </button>
        </a>
      </div>
    </div>
  );
}

export default HeroSlider;