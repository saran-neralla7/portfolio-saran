// ───────────────────────────────────────────────────────
// Profile Routes — Public GET + Admin PUT
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { uploadSingle, getFileUrl } from '../middleware/upload';

const router = Router();

// GET /api/profile — public
router.get('/', async (_req, res) => {
  try {
    const profile = await prisma.profile.findFirst();
    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// PUT /api/profile — admin only
router.put('/', authenticate, async (req, res) => {
  try {
    const existing = await prisma.profile.findFirst();
    const data = req.body;

    if (existing) {
      const updated = await prisma.profile.update({
        where: { id: existing.id },
        data,
      });
      return res.json(updated);
    } else {
      const created = await prisma.profile.create({ data });
      return res.json(created);
    }
  } catch (error) {
    console.error('Profile update error:', error);
    return res.status(500).json({ error: 'Failed to update profile' });
  }
});

// POST /api/profile/upload-avatar — admin only
router.post('/upload-avatar', authenticate, (req, res) => {
  uploadSingle(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const url = getFileUrl(req.file.filename);
    try {
      const profile = await prisma.profile.findFirst();
      if (profile) {
        await prisma.profile.update({
          where: { id: profile.id },
          data: { avatarUrl: url },
        });
      }
      return res.json({ url });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save avatar' });
    }
  });
});

// POST /api/profile/upload-resume — admin only
router.post('/upload-resume', authenticate, (req, res) => {
  uploadSingle(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const url = getFileUrl(req.file.filename);
    try {
      const profile = await prisma.profile.findFirst();
      if (profile) {
        await prisma.profile.update({
          where: { id: profile.id },
          data: { resumeUrl: url },
        });
      }
      return res.json({ url });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save resume' });
    }
  });
});

export default router;
