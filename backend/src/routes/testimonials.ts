// ───────────────────────────────────────────────────────
// Testimonials Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/testimonials — public (only visible ones)
router.get('/', async (_req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { display: true },
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(testimonials);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// GET /api/testimonials/all — admin only (includes hidden)
router.get('/all', authenticate, async (_req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(testimonials);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// POST /api/testimonials — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const testimonial = await prisma.testimonial.create({ data: req.body });
    return res.status(201).json(testimonial);
  } catch (error) {
    console.error('Testimonial create error:', error);
    return res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// PUT /api/testimonials/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const testimonial = await prisma.testimonial.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(testimonial);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

// DELETE /api/testimonials/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.testimonial.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Testimonial deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

export default router;
