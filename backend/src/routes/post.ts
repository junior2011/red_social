import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { content, image } = req.body;

    if (!content) return res.status(400).json({ error: 'Content required' });

    const post = await prisma.post.create({
      data: { content, image, authorId: req.userId! },
      include: {
        author: { select: { id: true, username: true, avatar: true } },
        comments: true,
        likes: true
      }
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: { select: { id: true, username: true, avatar: true, name: true } },
        comments: { include: { author: { select: { id: true, username: true, avatar: true } } } },
        likes: { select: { userId: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const post = await prisma.post.findUnique({
      where: { id: req.params.id },
      include: {
        author: { select: { id: true, username: true, avatar: true, name: true } },
        comments: { include: { author: { select: { id: true, username: true, avatar: true } } } },
        likes: { select: { userId: true } }
      }
    });

    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });

    if (!post || post.authorId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.post.update({
      where: { id: req.params.id },
      data: { content: req.body.content, image: req.body.image },
      include: { author: { select: { id: true, username: true, avatar: true } }, comments: true, likes: true }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });

    if (!post || post.authorId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await prisma.post.delete({ where: { id: req.params.id } });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;