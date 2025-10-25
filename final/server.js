const express = require('express');
const cors = require('cors');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB connection
let db = null;
const mongoClient = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');

// Connect to MongoDB
async function connectToMongoDB() {
    try {
        await mongoClient.connect();
        db = mongoClient.db(process.env.MONGO_DB_NAME || 'Waifu_Chan_bot');
        console.log('Connected to MongoDB successfully');
        return true;
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        return false;
    }
}

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdn.tailwindcss.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            scriptSrc: ["'self'", "https://cdnjs.cloudflare.com", "https://cdn.tailwindcss.com", "https://cdn.jsdelivr.net"],
            imgSrc: ["'self'", "data:", "https:", "http:"],
            connectSrc: ["'self'"]
        }
    },
    crossOriginEmbedderPolicy: false
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // limit each IP to 1000 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.get('/owner', (req, res) => {
    res.sendFile(path.join(__dirname, 'owner.html'));
});

// API Routes

// MongoDB Connection Status
app.get('/api/db-status', async (req, res) => {
    try {
        if (!db) {
            const connected = await connectToMongoDB();
            if (!connected) {
                return res.json({ connected: false, error: 'Database connection failed' });
            }
        }
        
        // Get database stats
        const stats = await db.stats();
        res.json({
            connected: true,
            database: db.databaseName,
            collections: Object.keys(stats).length,
            dataSize: stats.dataSize,
            indexSize: stats.indexSize
        });
    } catch (error) {
        res.json({ connected: false, error: error.message });
    }
});

// Authentication
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password, role, mongoKey, systemToken } = req.body;
        
        // Mock authentication (implement real authentication in production)
        if (role === 'admin') {
            if (username === 'admin' && password === 'admin123') {
                res.json({
                    success: true,
                    token: 'mock-jwt-token-for-admin',
                    role: 'admin',
                    user: { id: 'admin001', username: 'admin' }
                });
            } else {
                res.status(401).json({ success: false, message: 'Invalid credentials' });
            }
        } else if (role === 'owner') {
            if (username === 'owner' && password === 'owner123') {
                res.json({
                    success: true,
                    token: 'mock-jwt-token-for-owner',
                    role: 'owner',
                    user: { id: 'owner001', username: 'owner' }
                });
            } else {
                res.status(401).json({ success: false, message: 'Invalid credentials' });
            }
        } else {
            res.status(400).json({ success: false, message: 'Invalid role' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// User Management
app.get('/api/users', async (req, res) => {
    try {
        if (!db) await connectToMongoDB();
        
        // Mock user data (replace with real database queries)
        const mockUsers = [
            {
                id: "user123",
                username: "AnimeCollector",
                email: "collector@example.com",
                role: "user",
                characters: 156,
                uploadLimit: 10,
                joinDate: "2023-06-15",
                lastActive: "2025-01-25",
                status: "active"
            },
            {
                id: "user456",
                username: "WaifuHunter",
                email: "hunter@example.com",
                role: "user",
                characters: 89,
                uploadLimit: 10,
                joinDate: "2023-08-20",
                lastActive: "2025-01-24",
                status: "active"
            }
        ];
        
        res.json({ users: mockUsers });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        // Implement user lookup by ID
        res.json({ user: null, message: 'User not found' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Character Management
app.get('/api/characters', async (req, res) => {
    try {
        if (!db) await connectToMongoDB();
        
        // Mock character data
        const mockCharacters = [
            {
                id: 1,
                name: "Hatsune Miku",
                series: "Vocaloid",
                rarity: "legendary",
                image: "https://via.placeholder.com/300x400?text=Hatsune+Miku",
                tags: ["vocaloid", "blue hair", "twintails"],
                owner: "user123",
                dateAdded: "2024-01-15",
                status: "approved"
            },
            {
                id: 2,
                name: "Asuna Yuuki",
                series: "Sword Art Online",
                rarity: "epic",
                image: "https://via.placeholder.com/300x400?text=Asuna+Yuuki",
                tags: ["sword art online", "brown hair", "knight"],
                owner: "user123",
                dateAdded: "2024-01-10",
                status: "approved"
            }
        ];
        
        res.json({ characters: mockCharacters });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/characters/approve', async (req, res) => {
    try {
        const { characterId, action } = req.body;
        
        // Implement character approval logic
        res.json({ success: true, message: `Character ${action}d successfully` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin Management
app.get('/api/admins', async (req, res) => {
    try {
        const mockAdmins = [
            {
                id: "admin001",
                username: "SuperAdmin",
                email: "super@example.com",
                role: "super_admin",
                department: "Technical",
                mongoAccess: "admin",
                createdDate: "2023-01-01",
                lastLogin: "2025-01-25"
            },
            {
                id: "admin002",
                username: "ModeratorPro",
                email: "mod@example.com",
                role: "moderator",
                department: "Community",
                mongoAccess: "read-write",
                createdDate: "2023-03-15",
                lastLogin: "2025-01-24"
            }
        ];
        
        res.json({ admins: mockAdmins });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/admins/create', async (req, res) => {
    try {
        const { username, email, password, role, department, mongoAccess } = req.body;
        
        // Implement admin creation logic
        res.json({
            success: true,
            message: 'Admin created successfully',
            admin: {
                id: 'admin' + Date.now(),
                username,
                email,
                role,
                department: department || 'General',
                mongoAccess: mongoAccess || 'read-write',
                createdDate: new Date().toISOString().split('T')[0]
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// MongoDB Query Interface
app.post('/api/database/query', async (req, res) => {
    try {
        if (!db) await connectToMongoDB();
        
        const { query } = req.body;
        
        // Mock query results (implement real query execution)
        const mockResults = [
            { _id: "507f1f77bcf86cd799439011", name: "Hatsune Miku", rarity: "legendary", owner: "user123" },
            { _id: "507f1f77bcf86cd799439012", name: "Asuna Yuuki", rarity: "epic", owner: "user123" }
        ];
        
        res.json({
            success: true,
            results: mockResults,
            count: mockResults.length,
            executionTime: '45ms'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// System Statistics
app.get('/api/stats', async (req, res) => {
    try {
        const stats = {
            totalUsers: 1247,
            totalCharacters: 8956,
            pendingApprovals: 23,
            activeSessions: 127,
            databaseSize: '2.4 GB',
            systemUptime: '99.8%'
        };
        
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// System Control
app.post('/api/system/control', async (req, res) => {
    try {
        const { action } = req.body;
        
        // Implement system control actions
        res.json({
            success: true,
            message: `System action "${action}" executed successfully`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down gracefully');
    if (mongoClient) {
        await mongoClient.close();
    }
    process.exit(0);
});

// Start server
app.listen(PORT, async () => {
    console.log(`WaifuBot Admin server running on port ${PORT}`);
    
    // Connect to MongoDB on startup
    const connected = await connectToMongoDB();
    if (connected) {
        console.log('Database connected successfully');
    } else {
        console.log('Running in mock mode - database not connected');
    }
});

module.exports = app;