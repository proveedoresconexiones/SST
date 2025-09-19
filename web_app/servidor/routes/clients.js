const express = require('express');
const router = express.Router();
const clientController = require('../controllers/client.controller');

// GET all clients
router.get('/', clientController.getAllClients);

// POST a new client
router.post('/add', clientController.addClient);

// GET a client by ID
router.get('/:id', clientController.getClientById);

// UPDATE a client by ID
router.patch('/:id', clientController.updateClient);

// DELETE a client by ID
router.delete('/:id', clientController.deleteClient);

module.exports = router;
