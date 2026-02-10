const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const fs = require('fs');
const dbConfig = require('../db-config/db-config');

// initialize db connection
dbConfig.setUpConnection();

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(compression());
app.use(cookieParser());

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Routes
app.use('/', require('./router'));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

