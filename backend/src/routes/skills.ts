// ───────────────────────────────────────────────────────
// Skills Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/skills — public (grouped by category)
router.get('/', async (_req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(skills);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch skills' });
  }
});

// POST /api/skills — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const skill = await prisma.skill.create({ data: req.body });
    return res.status(201).json(skill);
  } catch (error) {
    console.error('Skill create error:', error);
    return res.status(500).json({ error: 'Failed to create skill' });
  }
});

// PUT /api/skills/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const skill = await prisma.skill.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(skill);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update skill' });
  }
});

// DELETE /api/skills/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.skill.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Skill deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete skill' });
  }
});

export default router;
