import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div
      style={{
        width: "250px",
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "10px",
        margin: "10px",
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
        }}
      />

      <h2>{movie.title}</h2>

      <p>⭐ {movie.rating}</p>

      <Link to={`/movie/${movie.id}`}>
        <button>Voir détails</button>
      </Link>
    </div>
  );
}

export default MovieCard;