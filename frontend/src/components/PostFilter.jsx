import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../features/posts/postsSlice.js';

export default function PostFilter() {
  const dispatch = useDispatch();
  const [term, setTerm] = useState('');

  const handleChange = (event) => {
    const { value } = event.target;
    setTerm(value);
    // Al vaciar el campo se vuelve a mostrar la lista completa sin tener que buscar de nuevo.
    if (value === '') dispatch(setFilter(''));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(setFilter(term));
  };

  return (
    <form className="filter" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        value={term}
        onChange={handleChange}
        placeholder="Filtro de Nombre"
        aria-label="Filtro de nombre"
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
