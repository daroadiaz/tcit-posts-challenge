import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

vi.mock('../src/models/post.model.js', () => ({
  findAll: vi.fn(),
  create: vi.fn(),
  remove: vi.fn(),
}));

const Post = await import('../src/models/post.model.js');
const { default: app } = await import('../src/app.js');

const samplePost = {
  id: 1,
  name: 'Post 1',
  description: 'Hola, ¿cómo están?',
  createdAt: '2025-01-01T00:00:00.000Z',
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe('GET /api/posts', () => {
  it('retorna todos los posts', async () => {
    Post.findAll.mockResolvedValue([samplePost]);

    const res = await request(app).get('/api/posts');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([samplePost]);
  });
});

describe('POST /api/posts', () => {
  it('crea un post y lo retorna', async () => {
    Post.create.mockResolvedValue(samplePost);

    const res = await request(app)
      .post('/api/posts')
      .send({ name: '  Post 1 ', description: 'Hola, ¿cómo están?' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(samplePost);
    expect(Post.create).toHaveBeenCalledWith({
      name: 'Post 1',
      description: 'Hola, ¿cómo están?',
    });
  });

  it('rechaza un post sin nombre ni descripción', async () => {
    const res = await request(app).post('/api/posts').send({ name: '   ' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('name');
    expect(res.body.errors).toHaveProperty('description');
    expect(Post.create).not.toHaveBeenCalled();
  });

  it('rechaza un nombre demasiado largo', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ name: 'a'.repeat(101), description: 'ok' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('name');
  });
});

describe('DELETE /api/posts/:id', () => {
  it('elimina un post y lo retorna', async () => {
    Post.remove.mockResolvedValue(samplePost);

    const res = await request(app).delete('/api/posts/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(samplePost);
    expect(Post.remove).toHaveBeenCalledWith(1);
  });

  it('responde 404 si el post no existe', async () => {
    Post.remove.mockResolvedValue(null);

    const res = await request(app).delete('/api/posts/999');

    expect(res.status).toBe(404);
  });

  it('responde 400 si el id no es válido', async () => {
    const res = await request(app).delete('/api/posts/abc');

    expect(res.status).toBe(400);
    expect(Post.remove).not.toHaveBeenCalled();
  });
});
