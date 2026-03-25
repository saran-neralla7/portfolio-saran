// ───────────────────────────────────────────────────────
// Hero Content Routes
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/hero — public
router.get('/', async (_req, res) => {
  try {
    const hero = await prisma.heroContent.findFirst();
    return res.json(hero);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch hero content' });
  }
});

// PUT /api/hero — admin only
router.put('/', authenticate, async (req, res) => {
  try {
    const existing = await prisma.heroContent.findFirst();
    const data = req.body;

    if (existing) {
      const updated = await prisma.heroContent.update({
        where: { id: existing.id },
        data,
      });
      return res.json(updated);
    } else {
      const created = await prisma.heroContent.create({ data });
      return res.json(created);
    }
  } catch (error) {
    console.error('Hero update error:', error);
    return res.status(500).json({ error: 'Failed to update hero content' });
  }
});

export default router;
