import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removePost,
  selectFilter,
  selectFilteredPosts,
  selectStatus,
} from '../features/posts/postsSlice.js';

export default function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectFilteredPosts);
  const status = useSelector(selectStatus);
  const filter = useSelector(selectFilter);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    await dispatch(removePost(id));
    setDeletingId(null);
  };

  const emptyMessage = () => {
    if (status === 'idle' || status === 'loading') return 'Cargando posts...';
    if (status === 'failed') return 'No se pudieron cargar los posts.';
    if (filter.trim()) return `No hay posts cuyo nombre contenga "${filter.trim()}".`;
    return 'Aún no hay posts. Crea el primero con el formulario de abajo.';
  };

  return (
    <table className="posts">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {posts.length === 0 ? (
          <tr>
            <td colSpan={3} className="empty">
              {emptyMessage()}
            </td>
          </tr>
        ) : (
          posts.map((post) => (
            <tr key={post.id}>
              <td>{post.name}</td>
              <td>{post.description}</td>
              <td>
                <button
                  type="button"
                  className="link"
                  onClick={() => handleDelete(post.id)}
                  disabled={deletingId === post.id}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
