
import { useEffect, useState } from "react";

function App() {
    const [movies, setmovies] = useState([]);
    const [count, setCount] = useState(1);

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=fa601c4be6cd5e7be77332e5f945dbb9&page=${count}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setmovies(data.results);
            })
            .catch(error => console.log(error));
    }, [count]);

    function add() {
        setCount(count + 1);
    }

    function film() {
        return movies.slice(0, 18).map(movie => (
            <div className="movie-card" key={movie.id}>
                <div className="poster-container">
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="movie-poster"
                    />

                    {!movie.adult && (
                        <span className="age-badge">16+</span>
                    )}
                </div>

                <h2 className="movie-title">{movie.title}</h2>

                <p className="movie-rating">
                    ⭐ {movie.vote_average.toFixed(1)} / 10
                </p>

                <p className="movie-language">
                    {movie.original_language.toUpperCase()}
                </p>
            </div>
        ));
    }

    return (
        <div className="app">
            <header className="header">
                <p>
                    <span>Discover</span> your next{" "}
                    <span>favorite</span> movie
                </p>
            </header>

            <main>
                <div className="section-header">
                    <h2>Popular Movies</h2>

                    <button onClick={add} className="next-button">
                        Next Page →
                    </button>
                </div>

                {movies.length > 0 && (
                    <div className="movie-container">
                        {film()}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
