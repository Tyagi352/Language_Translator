const express = require('express');
const cors = require('cors');
const translationRoutes = require('./routes/translationRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/translations', translationRoutes);

module.exports = app;
