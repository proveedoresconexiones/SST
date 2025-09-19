const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path'); // Import path module
const photoController = require('../controllers/photo.controller');

// Configure Multer Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Use a relative path to the 'uploads' directory
        cb(null, path.join(__dirname, '..', 'uploads'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// GET all photos for a specific area
router.get('/area/:areaId', photoController.getPhotosByArea);

// POST a new photo (upload)
// The 'photo' string in upload.single('photo') must match the name attribute of the file input in the frontend form
router.post('/upload', upload.single('photo'), photoController.addPhoto);

// DELETE a photo by ID
router.delete('/:id', photoController.deletePhoto);

module.exports = router;
