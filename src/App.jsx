import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        
        {movies.map((item, genres)=> (
          <li key={genres}>
            {item.title}
            {item.runtime}
            {item.genres}
            {item.imdbRating}
            {item.imdbVotes}
          </li>
        ))}
        
      </section>
    </div>
  );
}

export default App;
