const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock Database (In-memory)
let materials = [
    { 
        id: 1, 
        type: 'Aluminum', 
        weight: '150kg', 
        owner: 'SteelWorks Inc.', 
        description: 'Industrial grade aluminum sheets, slightly oxidized.',
        isArtistRecommended: true 
    },
    { 
        id: 2, 
        type: 'Bronze', 
        weight: '20kg', 
        owner: 'Creative Castings', 
        description: 'Small bronze off-cuts, perfect for melting or small statues.',
        isArtistRecommended: true 
    }
];

// --- ROUTES ---

// 1. Get all materials (For Recyclers)
app.get('/api/materials', (req, res) => {
    res.json(materials);
});

// 2. Post new material (For Business Owners)
app.post('/api/materials', (req, res) => {
    const newMaterial = {
        id: materials.length + 1,
        ...req.body,
        isArtistRecommended: Math.random() > 0.5 // Random logic for artist recommendation
    };
    materials.push(newMaterial);
    res.status(201).json(newMaterial);
});

// 3. Get recommended materials (For Artists)
app.get('/api/materials/artist', (req, res) => {
    const recommended = materials.filter(m => m.isArtistRecommended);
    res.json(recommended);
});

app.listen(PORT, () => {
    console.log(`Backend Server is running on http://localhost:${PORT}`);
});