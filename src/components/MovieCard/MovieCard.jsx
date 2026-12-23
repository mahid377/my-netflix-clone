import styles from "./MovieCard.module.css";

import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

// import { movies } from "../../Data/Data"; // Accessing your data file

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// TMDB number (genre_ids) names
const GENRES = {
  12: "Adventure", 14: "Fantasy", 16: "Animation", 18: "Drama", 27: "Horror",
  28: "Action", 35: "Comedy", 36: "History", 37: "Western", 53: "Thriller",
  80: "Crime", 99: "Documentary", 878: "Sci-Fi", 9648: "Mystery",
  10402: "Music", 10749: "Romance", 10751: "Family", 10752: "War",
  10759: "Action & Adventure", 10762: "Kids", 10763: "News", 10764: "Reality",
  10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk",
  10768: "War & Politics", 10770: "TV Movie",
};

const MovieCard = ({ movie }) => {
  const genres = (movie.genre_ids || [])
    .map((id) => GENRES[id])
    .filter(Boolean)
    .slice(0, 3);
  // TV episodes first_air_date have media_type as tv, while movies have media_type as movie. So we can use this to determine the type of content.
  const type = movie.media_type === "tv" || movie.first_air_date ? "TV" : "Movie";
  return (
    <div className={styles.cardWrapper}>
      {/* Poster image */}
      <img
        src={`${IMAGE_BASE}${movie.poster_path}`}
        className={styles.poster}
        alt="poster Image"
      />
      {/* Hover card */}
      <div className={styles.hoverCard}>
        {/* image */}
        <img
          className={styles.hoverImage}
          src={`${IMAGE_BASE}${movie.poster_path}`}
          alt="hover Image"
        />
        {/* badge */}
        <div className={styles.badge}>Recently added</div>
        {/* button Row */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay
            className={styles.circleButton}
            color="white"
            size={30}
          />
          <BsPlusCircle color="white" size={30} />
          <GoCheckCircleFill color="white" size={30} />
          <IoIosArrowDropdownCircle
            color="white"
            size={30}
            className={styles.circleButtonSmall}
          />
        </div>
        {/* metadata row */}
        <div className={styles.metadataRow}>
          <span className={styles.tag}>U/A 16+</span>
          <span className={styles.tag}>{type}</span>
          <span className={styles.tag}>HD</span>
        </div>
        {/* genres */}
        <div className={styles.genres}>
          {genres.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < genres.length - 1 && (
                  <span className={styles.dot}> • </span>
                )}{" "}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
