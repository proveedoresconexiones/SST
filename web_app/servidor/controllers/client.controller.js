const Client = require('../models/client.model');

// Get all clients
exports.getAllClients = async (req, res) => {
    try {
        const clients = await Client.find();
        res.json(clients);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add a new client
exports.addClient = async (req, res) => {
    const { nit, name, contactName, phone, address, companyType } = req.body;
    const newClient = new Client({ nit, name, contactName, phone, address, companyType });

    try {
        const savedClient = await newClient.save();
        res.status(201).json(savedClient);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get a client by ID
exports.getClientById = async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (client == null) {
            return res.status(404).json({ message: 'Cannot find client' });
        }
        res.json(client);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a client
exports.updateClient = async (req, res) => {
    try {
        const updatedClient = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedClient);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete a client
exports.deleteClient = async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Client' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
