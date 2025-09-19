const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path'); // Import path module

// Cargar variables de entorno
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Conexión a MongoDB
const uri = process.env.MONGO_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API del Servidor de SST funcionando!');
});

// Routes
const clientsRouter = require('./routes/clients');
app.use('/api/clients', clientsRouter);

const visitsRouter = require('./routes/visits');
app.use('/api/visits', visitsRouter);

const areasRouter = require('./routes/areas');
app.use('/api/areas', areasRouter);

const photosRouter = require('./routes/photos');
app.use('/api/photos', photosRouter);

const productsRouter = require('./routes/products');
app.use('/api/products', productsRouter);

const analysisRouter = require('./routes/analysis');
app.use('/api/analysis', analysisRouter);

const quotationsRouter = require('./routes/quotations');
app.use('/api/quotations', quotationsRouter);

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});

module.exports = app;
