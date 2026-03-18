import { Swiper,SwiperSlide } from "swiper/react"
import "swiper/css"

import MovieCard from "./MovieCard"

function MovieRow({title,movies}){

return(

<div style={{padding:"40px"}}>

<h2 style={{color:"white"}}>{title}</h2>

<Swiper

spaceBetween={20}

breakpoints={{

320:{slidesPerView:2},

640:{slidesPerView:3},

1024:{slidesPerView:5}

}}

>

{movies.map((movie,i)=>(

<SwiperSlide key={i}>

<MovieCard

title={movie.title}

image={movie.image}

/>

</SwiperSlide>

))}

</Swiper>

</div>

)

}

export default MovieRow;