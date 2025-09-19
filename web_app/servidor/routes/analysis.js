const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysis.controller');

// POST to trigger the analysis of a photo
router.post('/photo/:photoId', analysisController.analyzePhoto);

module.exports = router;
