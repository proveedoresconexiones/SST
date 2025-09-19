const Visit = require('../models/visit.model');

// Get all visits
exports.getAllVisits = async (req, res) => {
    try {
        const visits = await Visit.find().populate('client').populate('areas');
        res.json(visits);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all visits for a specific client
exports.getVisitsByClient = async (req, res) => {
    try {
        const visits = await Visit.find({ client: req.params.clientId }).populate('areas');
        res.json(visits);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add a new visit
exports.addVisit = async (req, res) => {
    const { client, date, description } = req.body;
    const newVisit = new Visit({ client, date, description });

    try {
        const savedVisit = await newVisit.save();
        res.status(201).json(savedVisit);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get a visit by ID
exports.getVisitById = async (req, res) => {
    try {
        const visit = await Visit.findById(req.params.id).populate('client').populate('areas');
        if (visit == null) {
            return res.status(404).json({ message: 'Cannot find visit' });
        }
        res.json(visit);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a visit
exports.updateVisit = async (req, res) => {
    try {
        const updatedVisit = await Visit.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedVisit);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete a visit
exports.deleteVisit = async (req, res) => {
    try {
        // We also need to delete all associated areas and photos. This can get complex.
        // For now, just delete the visit. A pre-remove hook in the model would be better.
        await Visit.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Visit' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
