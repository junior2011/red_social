import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, username: true, name: true, bio: true, avatar: true, createdAt: true }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: {
        id: true, username: true, name: true, bio: true, avatar: true, createdAt: true,
        posts: true,
        followers: { select: { id: true, username: true, avatar: true } },
        following: { select: { id: true, username: true, avatar: true } }
      }
    });

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (req.userId !== req.params.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.user.update({
      where: { id: req.params.id },
      data: { name: req.body.name, bio: req.body.bio, avatar: req.body.avatar },
      select: { id: true, username: true, name: true, bio: true, avatar: true }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/:id/follow', authMiddleware, async (req, res) => {
  try {
    if (req.userId === req.params.id) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    await prisma.user.update({
      where: { id: req.userId },
      data: { following: { connect: { id: req.params.id } } }
    });

    res.json({ message: 'User followed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/:id/unfollow', authMiddleware, async (req, res) => {
  try {
    if (req.userId === req.params.id) {
      return res.status(400).json({ error: 'Cannot unfollow yourself' });
    }

    await prisma.user.update({
      where: { id: req.userId },
      data: { following: { disconnect: { id: req.params.id } } }
    });

    res.json({ message: 'User unfollowed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;