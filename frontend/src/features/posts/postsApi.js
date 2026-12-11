const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = data?.errors ? Object.values(data.errors).join('. ') : data?.message;
    throw new Error(detail || 'Ocurrió un error inesperado');
  }
  return data;
}

export const getPosts = () => request('/posts');

export const createPost = (post) =>
  request('/posts', { method: 'POST', body: JSON.stringify(post) });

export const deletePost = (id) => request(`/posts/${id}`, { method: 'DELETE' });
