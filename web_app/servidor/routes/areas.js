const express = require('express');
const router = express.Router();
const areaController = require('../controllers/area.controller');

// GET all areas for a specific visit
router.get('/visit/:visitId', areaController.getAreasByVisit);

// POST a new area
router.post('/add', areaController.addArea);

// GET an area by ID
router.get('/:id', areaController.getAreaById);

// UPDATE an area by ID
router.patch('/:id', areaController.updateArea);

// DELETE an area by ID
router.delete('/:id', areaController.deleteArea);

module.exports = router;
