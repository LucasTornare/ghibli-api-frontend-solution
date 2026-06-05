function MovieCard({ filmData }) {
  return (
    <article className="movie-card">
      <div className="movie-card-media">
        <img src={filmData.image} alt={filmData.title} />
      </div>
      <div className="movie-card-body">
        <h2>{filmData.title}</h2>
        <p>{filmData.description?.slice(0, 140)}...</p>
        <div className="movie-card-meta">
          <span>{filmData.release_date}</span>
          <span>{filmData.rt_score} ⭐</span>
        </div>
      </div>
    </article>
  )
}

export default MovieCard;
