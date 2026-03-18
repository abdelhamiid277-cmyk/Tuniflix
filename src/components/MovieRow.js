// src/components/MovieRow.js
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import MovieCard from "./MovieCard";

function MovieRow({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ color: "white", marginBottom: "20px" }}>{title}</h2>
      <Swiper
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }}
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <MovieCard movie={movie} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default MovieRow;