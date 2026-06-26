import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <div className="movie-list">
          {movies.map((movie) => (
            <article key={movie.title} className="card">
              <img
                key={`${movie.title}-image`}
                src={movie.image}
                alt={movie.title}
                className="movie-image"
              />
              <div key={`${movie.title}-info`} className="card-body">
                <p>Title: {movie.title}</p>
                <p>Year: {movie.year}</p>
                <p>Runtime: {movie.runtime}</p>
                <p className="sr-only">Director: {movie.director}</p>
                <p key={`${movie.title}-genres`} className="genres-row">
                  <span>Genres:</span>
                  {movie.genres.map((genre) => (
                    <span className="genre-pill">{genre}</span>
                  ))}
                </p>
                <p>IMDB Ratings: {movie.imdbRating}</p>
                <p>IMDB Votes: {movie.imdbVotes}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
