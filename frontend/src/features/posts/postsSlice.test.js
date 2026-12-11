import { describe, expect, it } from 'vitest';
import reducer, {
  addPost,
  fetchPosts,
  removePost,
  selectFilteredPosts,
  setFilter,
} from './postsSlice.js';

const posts = [
  { id: 1, name: 'Reunión', description: 'Lunes a las 10' },
  { id: 2, name: 'Compras', description: 'Pan y leche' },
  { id: 3, name: 'Reunion de equipo', description: 'Viernes' },
];

const stateWith = (overrides) => ({
  posts: { items: posts, filter: '', status: 'succeeded', error: null, ...overrides },
});

describe('postsSlice', () => {
  it('guarda la lista al cargar los posts', () => {
    const state = reducer(undefined, fetchPosts.fulfilled(posts, 'requestId'));

    expect(state.status).toBe('succeeded');
    expect(state.items).toEqual(posts);
  });

  it('agrega el post creado sin volver a pedir la lista', () => {
    const created = { id: 4, name: 'Nuevo', description: 'Recién creado' };
    const state = reducer(stateWith().posts, addPost.fulfilled(created, 'requestId', created));

    expect(state.items).toHaveLength(4);
    expect(state.items.at(-1)).toEqual(created);
  });

  it('quita el post eliminado', () => {
    const state = reducer(stateWith().posts, removePost.fulfilled(posts[1], 'requestId', 2));

    expect(state.items.map((post) => post.id)).toEqual([1, 3]);
  });

  it('registra el error cuando falla la carga', () => {
    const state = reducer(
      undefined,
      fetchPosts.rejected(new Error('No se pudo conectar con el servidor'), 'requestId'),
    );

    expect(state.status).toBe('failed');
    expect(state.error).toBe('No se pudo conectar con el servidor');
  });
});

describe('selectFilteredPosts', () => {
  it('retorna todos los posts si no hay filtro', () => {
    expect(selectFilteredPosts(stateWith())).toEqual(posts);
  });

  it('filtra por nombre sin distinguir mayúsculas ni tildes', () => {
    const result = selectFilteredPosts(stateWith({ filter: 'REUNION' }));

    expect(result.map((post) => post.id)).toEqual([1, 3]);
  });

  it('no filtra por descripción', () => {
    expect(selectFilteredPosts(stateWith({ filter: 'leche' }))).toEqual([]);
  });

  it('actualiza el filtro con setFilter', () => {
    const state = reducer(stateWith().posts, setFilter('compras'));

    expect(state.filter).toBe('compras');
  });
});
