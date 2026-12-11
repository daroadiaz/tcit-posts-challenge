import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, fetchPosts, selectError } from './features/posts/postsSlice.js';
import PostFilter from './components/PostFilter.jsx';
import PostList from './components/PostList.jsx';
import PostForm from './components/PostForm.jsx';

export default function App() {
  const dispatch = useDispatch();
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <main className="container">
      <h1>Posts</h1>

      {error && (
        <div className="alert" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => dispatch(clearError())} aria-label="Cerrar aviso">
            ×
          </button>
        </div>
      )}

      <PostFilter />
      <PostList />
      <PostForm />
    </main>
  );
}
