import { Router } from 'express';
import { listPosts, createPost, deletePost } from '../controllers/posts.controller.js';
import { validatePostBody, validatePostId } from '../middlewares/validatePost.js';

const router = Router();

router.get('/', listPosts);
router.post('/', validatePostBody, createPost);
router.delete('/:id', validatePostId, deletePost);

export default router;
