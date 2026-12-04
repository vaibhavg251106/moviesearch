import { use, useState } from "react";
import "./App.css"
const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function searchMovie(e) {
    e.preventDefault();
    let apikey = "cbc35845";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Movie not found!")
      const data = await res.json();
      setResult(data);
    } catch (error) {
      setError(error.message)
    }
    finally {
      setLoading(false)
    }
  }
  return (<>
    <div className="container">
      <h1>MOvvvvvvIe search App</h1>
      <form onSubmit={searchMovie}>
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button>Search</button>
      </form>
      {error && <span>{Error}</span>}
      {loading && <span>Loading .... </span>}
      <div className="movie-List">
        {result && (result.Error ? <h1>{result.Error}</h1> : 
        result.Search.map((val)=>(
          <div className="movie" key={val.imdbID}>
            <img src={val.Poster} alt="image" />
            <h2>{val.Title}</h2>
          </div>
        )))}
      </div>
    </div>
  </>)
}

export default App