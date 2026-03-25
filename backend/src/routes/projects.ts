// ───────────────────────────────────────────────────────
// Projects Routes — Full CRUD
// ───────────────────────────────────────────────────────

import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { uploadSingle, getFileUrl } from '../middleware/upload';

const router = Router();

// GET /api/projects — public (ordered by displayOrder)
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    const where: any = {};

    if (category && typeof category === 'string') {
      where.category = category;
    }
    if (featured === 'true') {
      where.featured = true;
    }

    const projects = await prisma.project.findMany({
      where,
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(projects);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// GET /api/projects/:id — public
router.get('/:id', async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
    });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    return res.json(project);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// POST /api/projects — admin only
router.post('/', authenticate, async (req, res) => {
  try {
    const project = await prisma.project.create({ data: req.body });
    return res.status(201).json(project);
  } catch (error) {
    console.error('Project create error:', error);
    return res.status(500).json({ error: 'Failed to create project' });
  }
});

// PUT /api/projects/:id — admin only
router.put('/:id', authenticate, async (req, res) => {
  try {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json(project);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update project' });
  }
});

// DELETE /api/projects/:id — admin only
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await prisma.project.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Project deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete project' });
  }
});

// POST /api/projects/:id/upload-image — admin only
router.post('/:id/upload-image', authenticate, (req, res) => {
  uploadSingle(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const url = getFileUrl(req.file.filename);
    try {
      await prisma.project.update({
        where: { id: req.params.id },
        data: { imageUrl: url },
      });
      return res.json({ url });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save image' });
    }
  });
});

// PUT /api/projects/reorder — admin only (batch update display orders)
router.put('/reorder/batch', authenticate, async (req, res) => {
  try {
    const { items } = req.body; // [{ id, displayOrder }]
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items array required' });
    }

    await prisma.$transaction(
      items.map((item: { id: string; displayOrder: number }) =>
        prisma.project.update({
          where: { id: item.id },
          data: { displayOrder: item.displayOrder },
        })
      )
    );

    return res.json({ message: 'Reorder successful' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to reorder projects' });
  }
});

export default router;
