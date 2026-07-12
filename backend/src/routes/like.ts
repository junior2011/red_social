import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.post('/post/:postId', authMiddleware, async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.postId } });
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const existingLike = await prisma.like.findFirst({
      where: { postId: req.params.postId, userId: req.userId }
    });

    if (existingLike) return res.status(400).json({ error: 'Already liked' });

    const like = await prisma.like.create({
      data: { postId: req.params.postId, userId: req.userId! }
    });

    res.status(201).json(like);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/post/:postId', authMiddleware, async (req, res) => {
  try {
    const like = await prisma.like.findFirst({
      where: { postId: req.params.postId, userId: req.userId }
    });

    if (!like) return res.status(404).json({ error: 'Like not found' });

    await prisma.like.delete({ where: { id: like.id } });
    res.json({ message: 'Like removed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/comment/:commentId', authMiddleware, async (req, res) => {
  try {
    const comment = await prisma.comment.findUnique({ where: { id: req.params.commentId } });
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    const existingLike = await prisma.like.findFirst({
      where: { commentId: req.params.commentId, userId: req.userId }
    });

    if (existingLike) return res.status(400).json({ error: 'Already liked' });

    const like = await prisma.like.create({
      data: { commentId: req.params.commentId, userId: req.userId! }
    });

    res.status(201).json(like);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/comment/:commentId', authMiddleware, async (req, res) => {
  try {
    const like = await prisma.like.findFirst({
      where: { commentId: req.params.commentId, userId: req.userId }
    });

    if (!like) return res.status(404).json({ error: 'Like not found' });

    await prisma.like.delete({ where: { id: like.id } });
    res.json({ message: 'Like removed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;