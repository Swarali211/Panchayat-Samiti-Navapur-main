const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');

// GET /api/schemes — returns all schemes sorted by id
router.get('/', async (req, res) => {
  try {
    const schemes = await Scheme.find({}).sort({ id: 1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching schemes', error: error.message });
  }
});

// GET /api/schemes/:id — returns a single scheme by numeric id
router.get('/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findOne({ id: Number(req.params.id) });
    if (!scheme) return res.status(404).json({ message: 'Scheme not found' });
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
