// ───────────────────────────────────────────────────────
// Certifications Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { uploadSingle, getFileUrl } from '../middleware/upload';

const router = Router();

// GET /api/certifications — public
router.get('/', async (_req, res) => {
  try {
    const certifications = await prisma.certification.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(certifications);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch certifications' });
  }
});

// POST /api/certifications — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const cert = await prisma.certification.create({ data: req.body });
    return res.status(201).json(cert);
  } catch (error) {
    console.error('Certification create error:', error);
    return res.status(500).json({ error: 'Failed to create certification' });
  }
});

// PUT /api/certifications/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const cert = await prisma.certification.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(cert);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update certification' });
  }
});

// DELETE /api/certifications/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.certification.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Certification deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete certification' });
  }
});

// POST /api/certifications/:id/upload-badge — admin only
router.post('/:id/upload-badge', authenticate, (req, res) => {
  uploadSingle(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const url = getFileUrl(req.file.filename);
    try {
      await prisma.certification.update({
        where: { id: req.params.id },
        data: { badgeImageUrl: url },
      });
      return res.json({ url });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save badge image' });
    }
  });
});

export default router;
