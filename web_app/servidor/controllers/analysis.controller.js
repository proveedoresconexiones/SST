const Photo = require('../models/photo.model');
const geminiService = require('../services/gemini');
const mime = require('mime-types');

// Controller to trigger the analysis of a photo
exports.analyzePhoto = async (req, res) => {
    try {
        const photo = await Photo.findById(req.params.photoId);
        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        const imagePath = photo.imageUrl;
        const mimeType = mime.lookup(imagePath);

        if (!mimeType) {
             return res.status(400).json({ message: 'Could not determine image mime type.' });
        }

        const result = await geminiService.analyzeImageAndRecommendProducts(imagePath, mimeType);

        if (result.success) {
            photo.risks = result.risks;
            photo.recommendations = result.recommendations;
            await photo.save();
            res.status(200).json({ message: 'Analysis complete.', data: photo });
        } else {
            res.status(500).json({ message: 'Analysis failed.', error: result.error });
        }
    } catch (err) {
        res.status(500).json({ message: 'An error occurred during analysis.', error: err.message });
    }
};
