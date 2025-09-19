const express = require('express');
const router = express.Router();
const quotationController = require('../controllers/quotation.controller');

// GET to generate a PDF quotation for a specific visit
router.get('/visit/:visitId', quotationController.generateQuotationPDF);

module.exports = router;
