// ───────────────────────────────────────────────────────
// Contact Routes — Public submit + Admin inbox
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// POST /api/contact — public (submit contact form)
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const contactMessage = await prisma.contactMessage.create({
      data: { name, email, message },
    });

    return res.status(201).json({
      message: 'Message sent successfully! I\'ll get back to you soon.',
      id: contactMessage.id,
    });
  } catch (error) {
    console.error('Contact submit error:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
});

// GET /api/contact — admin only (all messages)
router.get('/', authenticate, async (req, res) => {
  try {
    const { unread } = req.query;
    const where: any = {};
    if (unread === 'true') where.read = false;

    const messages = await prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// GET /api/contact/count — admin only (unread count)
router.get('/count', authenticate, async (_req, res) => {
  try {
    const count = await prisma.contactMessage.count({
      where: { read: false },
    });
    return res.json({ unreadCount: count });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to count messages' });
  }
});

// PUT /api/contact/:id/read — admin only (mark as read)
router.put('/:id/read', authenticate, async (req, res) => {
  try {
    const message = await prisma.contactMessage.update({
      where: { id: req.params.id },
      data: { read: true },
    });
    return res.json(message);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to mark message as read' });
  }
});

// DELETE /api/contact/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.contactMessage.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Message deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete message' });
  }
});

export default router;
