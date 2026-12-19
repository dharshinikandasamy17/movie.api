import { useState } from "react";

function Search({ initialValue, onSearch }) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <label className="visually-hidden" htmlFor="movie-search">
        Search movie titles
      </label>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        id="movie-search"
        type="search"
        placeholder="Try “The Grand Budapest Hotel”"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit">Search <span aria-hidden="true">→</span></button>
    </form>
  );
}

export default Search;
