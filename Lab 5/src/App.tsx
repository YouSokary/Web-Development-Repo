import { useState } from "react";

const MAX_STARS = 5;

function StarPicker({ value, onChange }) {
  return (
    <div className="star-picker">
      {Array.from({ length: MAX_STARS }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={`star-btn ${n <= value ? "on" : ""}`}
          onClick={() => onChange(n === value ? 0 : n)}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function MovieItem({ movie, onRemove }) {
  return (
    <li className="movie">
      <div className="movie-body">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-stars">
          {movie.rating > 0 ? "⭐".repeat(movie.rating) : "No rating"}
        </p>
        <p className={`movie-review ${movie.review ? "" : "none"}`}>
          {movie.review || "No review yet"}
        </p>
      </div>
      <button
        className="btn-delete"
        onClick={() => onRemove(movie.id)}
        aria-label={`Delete ${movie.title}`}
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </li>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setMovies([
      ...movies,
      { id: Date.now(), title: trimmed, review: review.trim(), rating },
    ]);
    setTitle("");
    setReview("");
    setRating(0);
  }

  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  const totalStars = movies.reduce((sum, m) => sum + m.rating, 0);

  return (
    <div className="card">
      <h1>🎬 Movies Watch List</h1>

      <form className="add-form" onSubmit={handleSubmit}>
        <div className="add-row">
          <input
            className="input"
            placeholder="Movie title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit" className="btn-add">Add</button>
        </div>
        <textarea
          className="textarea"
          placeholder="Write a short review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
        <div className="rating-row">
          <span>Your rating:</span>
          <StarPicker value={rating} onChange={setRating} />
        </div>
      </form>

      <div className="toolbar">
        <p className="tip">Click the same star again to clear the rating</p>
      </div>

      <ul className="movie-list">
        {movies.length === 0 ? (
          <li className="empty">No movies yet. Add one above!</li>
        ) : (
          movies.map((m) => (
            <MovieItem key={m.id} movie={m} onRemove={removeMovie} />
          ))
        )}
      </ul>

      <div className="footer">
        <span>
          {movies.length} movie{movies.length !== 1 ? "s" : ""} · {totalStars} ⭐ given
        </span>
        {movies.length > 0 && (
          <button className="btn-clear" onClick={() => setMovies([])}>
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}