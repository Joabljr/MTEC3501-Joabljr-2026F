import { useState } from "react";

export default function TMDBSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchMovies = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/multi?query=${query}`,
      {
        headers: {
          Authorization: "Bearer YOUR_TMDB_TOKEN"
        }
      }
    );

    const data = await response.json();

    setResults(data.results);
  };

  return (
    <div>
      <h2>Search Media</h2>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movie or TV show..."
      />

      <button onClick={searchMovies}>
        Search
      </button>

      <hr />

      {results.map((item) => (
        <div key={item.id}>
          <h3>
            {item.title || item.name}
          </h3>

          <p>
            {item.overview}
          </p>
        </div>
      ))}
    </div>
  );
}