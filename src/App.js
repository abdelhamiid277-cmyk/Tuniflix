import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import MovieRow from "./components/MovieRow";
import Footer from "./components/Footer";

function App() {

  // 🎬 HERO (Featured)
  const heroMovies = [
    {
      id: 1,
      title: "Dachra",
      description: "Horror tunisien très célèbre 🔥",
      image: "https://cdn2.webmanagercenter.com/wmc/wp-content/uploads/2019/01/film-aff-dachra-bouchnak.jpg",
      video: "", // تنجم تحط فيديو هنا
      trailer: "https://www.youtube.com/watch?v=VQz5XzjYhZ0",
    },
    {
      id: 2,
      title: "Atyef",
      description: "Film dramatique tunisien",
      image: "https://www.tekiano.com/wp-content/uploads/2022/01/film-streams.jpg",
      video: "",
      trailer: "https://www.youtube.com/watch?v=JxF3O7W6y4M",
    },
    {
      id: 3,
      title: "Gadeha",
      description: "Film dramatique tunisien",
      image: "https://www.tekiano.com/wp-content/uploads/2022/09/film-gadeha.jpg",
      video: "",
      trailer: "https://www.youtube.com/watch?v=JxF3O7W6y4M",
    },
  ];

  // 🔥 Trending Movies
  const trendingMovies = [
    {
      id: 1,
      title: "Regarde Moi",
      image: "https://cdn2.webmanagercenter.com/wmc/wp-content/uploads/2018/10/film-regarde-moi-belkadhi-2018.jpg",
      rating: "8.8",
      trailer: "https://youtu.be/OY-Yy0GWFLE?si=Uh1S5eb6sUSwM6jm",
    },
    {
      id: 2,
      title: "Noura's Dream",
      image: "https://welovecinema.bnpparibas/sites/default/files/imported_medias/1884265jpg_r_1.ec982093357.w768.jpg",
      rating: "8.6",
      trailer: "https://youtu.be/3nh5WhTRsls?si=mIDfpgOMusqEV9u3",
    },
    {
      id: 3,
      title: "JAD",
      image: "https://linstant-m.tn/uploads/0438d868b252132d4b0adb643a2570556e9cb30c.jpg",
      rating: "8.4",
      trailer: "https://www.youtube.com/watch?v=zAGVQLHvwOY",
    },
    {
      id: 1,
      title: "borj roumi",
      image: "https://pictures.artify.tn/media/lcbd6fartyqlskqrjcaf.jpg?width=300",
      rating: "8.8",
      trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Fractus",
      image: "https://pictures.artify.tn/media/rijs1n826zno52r2sj66.jpg?width=300",
      rating: "8.6",
      trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    },
    {
      id: 3,
      title: "les enfants rouges",
      image: "https://www.nourfilms.com/wp-content/uploads/2024/02/LES-ENFANTS-ROUGES_120_UGC1.jpg",
      rating: "8.4",
      trailer: "https://www.youtube.com/watch?v=zAGVQLHvwOY",
    },
  ];

  // 🇹🇳 Tunisian Movies
  const tunisianMovies = [
    {
      id: 1,
      title: "Fatwa",
      image: "https://m.media-amazon.com/images/M/MV5BODI1NjZlMmEtNWViZC00OTRlLWE4MzgtZDAyMTQyMGY2MTIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      rating: "7.5",
      trailer: "https://youtu.be/haYHmxipXOc?si=Ah4iEkkdLnClSd6P",
    },
    {
      id: 2,
      title: "Take My Breath",
      image: "https://www.africanchallenges.com/wp-content/uploads/2024/10/fil-Take-my-BREATH-415x570.jpg",
      rating: "7.7",
      trailer: "https://youtu.be/m65xn7xsVos?si=DTigN-tGywgsPmwW",
    },
    {
      id: 3,
      title: "les filles d'olfa",
      image: "https://m.media-amazon.com/images/M/MV5BZDgxNDdmMjItOGQ4Ni00Y2ZhLWFmZmEtYTUzNGRmNDk2ZTRkXkEyXkFqcGc@._V1_.jpg",
      rating: "7.8",
      trailer: "https://youtu.be/_ET_L5K0l8Q?si=CXm3hfUg56EhqWYI",
    },
    {
      id: 4,
      title: "Tunis by Night",
      image: "https://media.senscritique.com/media/000021926192/300/tunis_by_night.jpg",
      rating: "7.7",
      trailer: "https://www.youtube.com/watch?v=Rk6z5sSx6zA",
    },
    {
      id: 5,
      title: "Un Divan à Tunis",
      image: "https://media.senscritique.com/media/000019133210/300/un_divan_a_tunis.jpg",
      rating: "7.7",
      trailer: "https://www.youtube.com/watch?v=Rk6z5sSx6zA",
    },
    {
      id: 6,
      title: "Korben",
      image: "https://pictures.artify.tn/media/sm66r8dyjvnszeiagv3n.png",
      rating: "7.7",
      trailer: "https://www.youtube.com/watch?v=Rk6z5sSx6zA",
    },
  ];

  // 🌙 Ramadan Series
  const ramadanSeries = [
    {
      id: 1,
      title: "Awled Moufida",
      image: "https://web-veo.com/wp-content/uploads/2021/05/awledmoufidaa.jpg",
      rating: "9.0",
      trailer: "https://youtu.be/7t7v21IiDdU?si=8Qf11Ok61kg5gMwL",
    },
    {
      id: 2,
      title: "Nouba",
      image: "https://pictures.artify.tn/media/aq8otuguugceteob0b86.png",
      rating: "8.5",
      trailer: "https://youtu.be/qnMF4HIPOVA?si=PpbNEdiZy6ONgVdD",
    },
    {
      id: 3,
      title: "Harga",
      image: "https://pictures.artify.tn/media/j2r6xkadjjyhn0iaalk4.jpg",
      rating: "8.2",
      trailer: "https://youtu.be/DiL9UHpP8rM?si=QP1URm3_MnSLiptM",
    },
    {
      id: 4,
      title: "choufli hal",
      image: "https://m.media-amazon.com/images/M/MV5BMDJlZjYyMzgtOTI5NS00NDFmLWI0ZjEtYWNmZWRlNzI3ZDE1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      rating: "9.5",
      trailer: "https://www.youtube.com/watch?v=abc456",
    },
    {
      id: 5,
      title: "sahbek rajel",
      image: "https://www.lagoradjerba.tn/wp-content/uploads/2024/12/unnamed-scaled.jpg",
      rating: "8.2",
      trailer: "https://youtu.be/n68kjXcImKk?si=BJ999IsjKVHYeE7H",
    },
    {
      id: 6,
      title: "Foundou",
      image: "https://m.media-amazon.com/images/M/MV5BYzc2ZDExOWEtNGY3OC00NDc2LWI2ZGEtYTI5YmY5ZWU4NmFlXkEyXkFqcGc@._V1_.jpg",
      rating: "8.2",
      trailer: "https://www.youtube.com/watch?v=abc789",
    },
  ];

  return (
    <div style={{ background: "#0b0b0b" }}>
      <Navbar />

      {/* 🎬 Hero */}
      <HeroSlider movies={heroMovies} />

      {/* 🔥 Sections */}
      <MovieRow title="🔥 Trending Now" movies={trendingMovies} />
      <MovieRow title="🇹🇳 Tunisian Movies" movies={tunisianMovies} />
      <MovieRow title="🌙 Ramadan Series" movies={ramadanSeries} />

      <Footer />
    </div>
  );
}

export default App;