import { useParams, Link } from "react-router-dom";
import moviesData from "../moviesData";

function MovieDescription() {
  const { id } = useParams();

  const movie = moviesData.find(
    (movie) => movie.id === Number(id)
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>

      <img
        src={movie.posterURL}
        alt={movie.title}
        width="300"
      />

      <p>{movie.description}</p>

      <h3>Bande-annonce</h3>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        frameBorder="0"
        allowFullScreen
      ></iframe>

      <br />
      <br />

      <Link to="/">
        <button>Retour à l'accueil</button>
      </Link>
    </div>
  );
}

export default MovieDescription;