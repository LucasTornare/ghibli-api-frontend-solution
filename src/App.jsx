import './App.css'
import { useState } from 'react'
import MovieCard from './component/MovieCard'

function App() {
  const apiURL = 'https://ghibliapi.vercel.app/films'
  const [filmData, setFilmData] = useState(null)

  async function fetchFilmDataTheMordernWay() {
    const response = await fetch(apiURL)
    const data = await response.json()
    console.log(data)
    setFilmData(data)
  }

  return (
    <div className="app-shell">
      <header className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Studio Ghibli Showcase</span>
          <h1>Ghibli Frontend</h1>
          <p>Discover timeless films with beautiful cards, poster art, and magical details.</p>
        </div>
        <button className="fetch-button" onClick={fetchFilmDataTheMordernWay}>
          Fetch movies
        </button>
      </header>

      <section className="movie-list">
        {filmData?.map((film) => (
          <MovieCard key={film.id} filmData={film} />
        ))}
      </section>
    </div>
  )
}

export default App;
