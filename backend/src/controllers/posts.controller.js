import * as Post from '../models/post.model.js';

export async function listPosts(req, res) {
  const posts = await Post.findAll();
  res.json(posts);
}

export async function createPost(req, res) {
  const post = await Post.create(req.body);
  res.status(201).json(post);
}

export async function deletePost(req, res) {
  const post = await Post.remove(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'El post no existe' });
  }
  res.json(post);
}
