const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Check for MongoDB or use Mock
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager';

// Global flag for mock mode
global.IS_MOCK_MODE = false;

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
        console.log('✅ Connected to MongoDB');
        startServer();
    })
    .catch(err => {
        console.log('⚠️ MongoDB not detected or connection failed.');
        console.log('🚀 Switching to MOCK MODE (Data will be stored in server/mock_db.json)');
        global.IS_MOCK_MODE = true;
        
        // Initialize mock DB file if not exists
        const dbPath = path.join(__dirname, 'mock_db.json');
        if (!fs.existsSync(dbPath)) {
            fs.writeFileSync(dbPath, JSON.stringify({ users: [], tasks: [] }, null, 2));
        }
        
        startServer();
    });

function startServer() {
    // Routes
    app.use('/api', authRoutes);
    app.use('/api/tasks', taskRoutes);

    app.listen(PORT, () => {
        console.log(`✨ Server running on port ${PORT}`);
        if (global.IS_MOCK_MODE) {
            console.log('🛠️  Running in MOCK MODE - No MongoDB required.');
        }
    });

    // Health check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', database: global.IS_MOCK_MODE ? 'Mock' : 'MongoDB' });
    });
}
