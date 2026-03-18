import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";

function Home({ movies }) {
  return (
    <div style={{ background: "#000" }}>
      <Navbar />
      <HeroSlider movies={movies} />
      <MovieRow title="Trending Movies" movies={movies} />
      <MovieRow title="Tunisian Movies" movies={movies} />
      <MovieRow title="Ramadan Series" movies={movies} />
      <Footer />
    </div>
  );
}

export default Home;