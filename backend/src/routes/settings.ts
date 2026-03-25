// ───────────────────────────────────────────────────────
// Site Settings Routes
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/settings — public
router.get('/', async (_req, res) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    return res.json(settings);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// PUT /api/settings — admin only
router.put('/', authenticate, async (req, res) => {
  try {
    const existing = await prisma.siteSettings.findFirst();
    const data = req.body;

    if (existing) {
      const updated = await prisma.siteSettings.update({
        where: { id: existing.id },
        data,
      });
      return res.json(updated);
    } else {
      const created = await prisma.siteSettings.create({ data });
      return res.json(created);
    }
  } catch (error) {
    console.error('Settings update error:', error);
    return res.status(500).json({ error: 'Failed to update settings' });
  }
});

export default router;
