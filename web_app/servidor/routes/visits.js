const express = require('express');
const router = express.Router();
const visitController = require('../controllers/visit.controller');

// GET all visits
router.get('/', visitController.getAllVisits);

// GET all visits for a specific client
router.get('/client/:clientId', visitController.getVisitsByClient);

// POST a new visit
router.post('/add', visitController.addVisit);

// GET a visit by ID
router.get('/:id', visitController.getVisitById);

// UPDATE a visit by ID
router.patch('/:id', visitController.updateVisit);

// DELETE a visit by ID
router.delete('/:id', visitController.deleteVisit);

module.exports = router;
