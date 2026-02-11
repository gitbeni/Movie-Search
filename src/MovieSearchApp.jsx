import React, { useState } from "react";
import axios from "axios";

function MovieSearchApp() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const API_KEY = "67181766"; 

  const searchMovies = () => {
  if (!query.trim()) {
    setError("Please enter a movie name.");
    return;
  }

  axios
    .get(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`)
    .then((res) => { 
      if (res.data.Response === "True") {
        setMovies(res.data.Search);
        console.log(res.data.Search)
        setError("");
      } else {
        setMovies([]);
        setError("No movies found.");
      }
    })
    .catch((err) => {
      console.error(err); 
      setError("Error fetching movies.");
    });
};

  const getMovieDetails = async (id) => {
    try {
      const res = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);setSelectedMovie(res.data);
    } catch {setError("Error fetching movie details.");}
  };

  // {alternate using .then}
// const getMovieDetails = (id) => {
//   axios
//     .get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
//     .then((res) => {setSelectedMovie(res.data)})
//     .catch((err) => {console.error(err);setError("Error fetching movie details.");});
// };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4"> Movie Search</h1>

      {/* Search bar */}
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="form-control w-50 me-2"
        />
        <button onClick={searchMovies} className="btn btn-primary">
          Search
        </button>
      </div>

      {/* Error */}
      {error && <p className="text-center text-danger">{error}</p>}

      {/* Movies list */}
      <div className="row">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="col-md-3 mb-4">
            <div
              className="card h-100 shadow"
              onClick={() => getMovieDetails(movie.imdbID)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/150"
                }
                className="card-img-top"
                alt={movie.Title}
                style={{ height: "350px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{movie.Title}</h5>
                <p className="card-text">{movie.Year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMovie && (
        <div
          className="modal show fade"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedMovie.Title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedMovie(null)}
                ></button>
              </div>
              <div className="modal-body d-flex">
                <img
                  src={
                    selectedMovie.Poster !== "N/A"
                      ? selectedMovie.Poster
                      : "https://via.placeholder.com/200"
                  }
                  alt={selectedMovie.Title}
                  className="me-3"
                  style={{ width: "200px" }}
                />
                <div>
                  <p><strong>Year:</strong> {selectedMovie.Year}</p>
                  <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
                  <p><strong>Director:</strong> {selectedMovie.Director}</p>
                  <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
                  <p><strong>Plot:</strong> {selectedMovie.Plot}</p>
                  <p><strong>IMDB Rating:</strong> {selectedMovie.imdbRating}</p>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedMovie(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieSearchApp; 
