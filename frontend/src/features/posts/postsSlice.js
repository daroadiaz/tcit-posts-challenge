import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import * as postsApi from './postsApi.js';

const initialState = {
  items: [],
  filter: '',
  status: 'idle',
  error: null,
};

// La lista completa se pide una sola vez por carga de la vista: si ya se pidió
// (o está en curso), el thunk no vuelve a llamar al endpoint.
export const fetchPosts = createAsyncThunk('posts/fetchPosts', () => postsApi.getPosts(), {
  condition: (_, { getState }) => getState().posts.status === 'idle',
});

export const addPost = createAsyncThunk('posts/addPost', (post) => postsApi.createPost(post));

export const removePost = createAsyncThunk('posts/removePost', (id) => postsApi.deletePost(id));

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.error = null;
      })
      .addCase(addPost.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.items = state.items.filter((post) => post.id !== action.payload.id);
        state.error = null;
      })
      .addCase(removePost.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { setFilter, clearError } = postsSlice.actions;

export const selectPosts = (state) => state.posts.items;
export const selectFilter = (state) => state.posts.filter;
export const selectStatus = (state) => state.posts.status;
export const selectError = (state) => state.posts.error;

const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export const selectFilteredPosts = createSelector([selectPosts, selectFilter], (posts, filter) => {
  const term = normalize(filter.trim());
  if (!term) return posts;
  return posts.filter((post) => normalize(post.name).includes(term));
});

export default postsSlice.reducer;
