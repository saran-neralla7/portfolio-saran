// ───────────────────────────────────────────────────────
// Experience Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/experience — public
router.get('/', async (_req, res) => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(experiences);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch experience' });
  }
});

// POST /api/experience — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const experience = await prisma.experience.create({ data: req.body });
    return res.status(201).json(experience);
  } catch (error) {
    console.error('Experience create error:', error);
    return res.status(500).json({ error: 'Failed to create experience' });
  }
});

// PUT /api/experience/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const experience = await prisma.experience.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(experience);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update experience' });
  }
});

// DELETE /api/experience/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.experience.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Experience deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete experience' });
  }
});

// PUT /api/experience/reorder/batch — admin only
router.put('/reorder/batch', authenticate, async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items array required' });
    }

    await prisma.$transaction(
      items.map((item: { id: string; displayOrder: number }) =>
        prisma.experience.update({
          where: { id: item.id },
          data: { displayOrder: item.displayOrder },
        })
      )
    );

    return res.json({ message: 'Reorder successful' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to reorder experiences' });
  }
});

export default router;
