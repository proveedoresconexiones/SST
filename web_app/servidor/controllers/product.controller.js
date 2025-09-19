const scraper = require('../services/scraper');
const Product = require('../models/product.model');

// Controller to trigger the scraping process
exports.scrapeProducts = async (req, res) => {
    try {
        const result = await scraper.scrapeYaleProducts();
        if (result.success) {
            res.status(200).json({ message: `Scraping complete. Found and updated ${result.count} products.`, count: result.count });
        } else {
            res.status(500).json({ message: 'Scraping failed.', error: result.message || result.error });
        }
    } catch (err) {
        res.status(500).json({ message: 'An error occurred during scraping.', error: err.message });
    }
};

// Controller to get all products from the database
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
