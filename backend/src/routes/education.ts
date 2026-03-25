// ───────────────────────────────────────────────────────
// Education Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/education — public
router.get('/', async (_req, res) => {
  try {
    const education = await prisma.education.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(education);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch education' });
  }
});

// POST /api/education — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const entry = await prisma.education.create({ data: req.body });
    return res.status(201).json(entry);
  } catch (error) {
    console.error('Education create error:', error);
    return res.status(500).json({ error: 'Failed to create education entry' });
  }
});

// PUT /api/education/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const entry = await prisma.education.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(entry);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update education entry' });
  }
});

// DELETE /api/education/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.education.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Education entry deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete education entry' });
  }
});

export default router;
