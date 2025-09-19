const Area = require('../models/area.model');
const Visit = require('../models/visit.model');

// Get all areas for a specific visit
exports.getAreasByVisit = async (req, res) => {
    try {
        const areas = await Area.find({ visit: req.params.visitId }).populate('photos');
        res.json(areas);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add a new area to a visit
exports.addArea = async (req, res) => {
    const { visit, name } = req.body;
    const newArea = new Area({ visit, name });

    try {
        const savedArea = await newArea.save();
        // Add the new area to the visit's areas array
        await Visit.findByIdAndUpdate(visit, { $push: { areas: savedArea._id } });
        res.status(201).json(savedArea);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get an area by ID
exports.getAreaById = async (req, res) => {
    try {
        const area = await Area.findById(req.params.id).populate('photos');
        if (area == null) {
            return res.status(404).json({ message: 'Cannot find area' });
        }
        res.json(area);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update an area
exports.updateArea = async (req, res) => {
    try {
        const updatedArea = await Area.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedArea);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete an area
exports.deleteArea = async (req, res) => {
    try {
        const area = await Area.findById(req.params.id);
        if (area == null) {
            return res.status(404).json({ message: 'Cannot find area' });
        }
        // Remove the area from the visit's areas array
        await Visit.findByIdAndUpdate(area.visit, { $pull: { areas: area._id } });
        // Also delete photos associated with the area (or handle with pre-remove hook)
        await Area.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Area' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
