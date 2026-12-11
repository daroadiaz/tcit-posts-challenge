import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../features/posts/postsSlice.js';

const emptyForm = { name: '', description: '' };

export default function PostForm() {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const isValid = form.name.trim() !== '' && form.description.trim() !== '';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    const result = await dispatch(addPost(form));
    setSubmitting(false);

    if (addPost.fulfilled.match(result)) setForm(emptyForm);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Nombre"
        aria-label="Nombre"
        maxLength={100}
      />
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Descripción"
        aria-label="Descripción"
        maxLength={500}
      />
      <button type="submit" disabled={!isValid || submitting}>
        {submitting ? 'Creando...' : 'Crear'}
      </button>
    </form>
  );
}
