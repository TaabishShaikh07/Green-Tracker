const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to GreenTracker API' });
});

// Routes
app.use('/api', require('./routes/auth'));
app.use('/api/actions', require('./routes/actions'));
app.use('/api/rewards', require('./routes/rewards'));

// Leaderboard route
app.get('/api/leaders', async (req, res) => {
  try {
    const { db } = require('./config/firebase');
    if (!db) {
      // Mock data for preview when Firebase is not connected
      return res.json([
        { id: '1', name: 'Eco Jane', email: 'jane@example.com', ecoPoints: 1250 },
        { id: '2', name: 'Green Tom', email: 'tom@example.com', ecoPoints: 980 },
        { id: '3', name: 'Nature Sam', email: 'sam@example.com', ecoPoints: 850 },
        { id: '4', name: 'Tree Planter', email: 'tree@example.com', ecoPoints: 720 },
        { id: '5', name: 'Recycle King', email: 'king@example.com', ecoPoints: 600 }
      ]);
    }

    const snapshot = await db.collection('users')
      .get();

    const leaders = snapshot.docs.map(doc => ({
      id: doc.id,
      name: doc.data().name,
      email: doc.data().email,
      ecoPoints: doc.data().ecoPoints || 0
    }));

    // Manual sort to avoid index requirement
    leaders.sort((a, b) => (b.ecoPoints || 0) - (a.ecoPoints || 0));

    res.json(leaders.slice(0, 10));
  } catch (error) {
    console.error('Error in GET /api/leaders:', error);
    if (error.code === 7 || error.message.includes('Firestore API')) {
      return res.status(500).json({ 
        message: 'Firebase Database (Firestore) is not enabled. Please enable it in the Firebase console.'
      });
    }
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
