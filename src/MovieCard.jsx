export default function MovieCard({ title, genre, rating, isNewRelease }) {
  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <p>{genre}</p>
      <span>{rating} / 5 Stars</span>

      {isNewRelease && <div className="badge">🆕 NEW RELEASE!</div>}
    </div>
  );
}