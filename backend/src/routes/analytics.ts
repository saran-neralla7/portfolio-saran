// ───────────────────────────────────────────────────────
// Analytics Routes — Visitor Counter
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';

const router = Router();

// POST /api/analytics/visit — public (increment visitor count)
router.post('/visit', async (_req, res) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    if (settings) {
      const updated = await prisma.siteSettings.update({
        where: { id: settings.id },
        data: { visitorCount: { increment: 1 } },
      });
      return res.json({ visitorCount: updated.visitorCount });
    }
    return res.json({ visitorCount: 0 });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to track visit' });
  }
});

// GET /api/analytics/visitors — public (get visitor count)
router.get('/visitors', async (_req, res) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    return res.json({ visitorCount: settings?.visitorCount || 0 });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch visitor count' });
  }
});

export default router;
