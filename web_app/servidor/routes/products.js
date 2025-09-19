const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// GET all products from DB
router.get('/', productController.getAllProducts);

// POST to trigger the scraping process
router.post('/scrape', productController.scrapeProducts);

module.exports = router;
