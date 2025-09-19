const Photo = require('../models/photo.model');
const Area = require('../models/area.model');

// Get all photos for a specific area
exports.getPhotosByArea = async (req, res) => {
    try {
        const photos = await Photo.find({ area: req.params.areaId });
        res.json(photos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add a new photo to an area
exports.addPhoto = async (req, res) => {
    const { area } = req.body;
    // The file path is available from multer in req.file.path
    const imageUrl = req.file.path;

    const newPhoto = new Photo({
        area: area,
        imageUrl: imageUrl,
    });

    try {
        const savedPhoto = await newPhoto.save();
        // Add the new photo to the area's photos array
        await Area.findByIdAndUpdate(area, { $push: { photos: savedPhoto._id } });
        res.status(201).json(savedPhoto);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete a photo
exports.deletePhoto = async (req, res) => {
    try {
        const photo = await Photo.findById(req.params.id);
        if (photo == null) {
            return res.status(404).json({ message: 'Cannot find photo' });
        }
        // Remove the photo from the area's photos array
        await Area.findByIdAndUpdate(photo.area, { $pull: { photos: photo._id } });

        // You should also delete the actual file from the uploads folder
        // const fs = require('fs');
        // fs.unlinkSync(photo.imageUrl);

        await Photo.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Photo' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
