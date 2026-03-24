const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, admin, storage } = require('../config/firebase');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// @route   PUT /api/update-profile
// @desc    Update user profile
router.put('/update-profile', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    if (!db) {
      // Mock for preview
      return res.json({
        success: true,
        user: { id: userId, name: name || 'Demo Warrior', email: 'demo@greentracker.com', ecoPoints: 450 }
      });
    }

    const userRef = db.collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updateData = {};
    if (name) updateData.name = name;

    if (req.file && storage) {
      const bucket = storage.bucket();
      const fileName = `avatars/${userId}_${Date.now()}_${req.file.originalname}`;
      const file = bucket.file(fileName);

      await file.save(req.file.buffer, {
        metadata: { contentType: req.file.mimetype }
      });

      await file.makePublic();
      updateData.avatar = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
    }

    await userRef.update(updateData);

    const updatedDoc = await userRef.get();
    const userData = updatedDoc.data();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: userId,
        name: userData.name,
        email: userData.email,
        ecoPoints: userData.ecoPoints || 0,
        avatar: userData.avatar
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   POST /api/google-login
// @desc    Login with Google
router.post('/google-login', async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ message: 'No token provided' });
    }

    if (!admin) {
      // Mock for preview if admin is not initialized
      return res.json({
        token: 'mock-google-token',
        user: { id: 'google-mock-id', name: 'Google Warrior', email: 'google@example.com', ecoPoints: 100 }
      });
    }

    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { name, email, uid } = decodedToken;

    let userRef = db.collection('users').doc(uid);
    let userDoc = await userRef.get();

    if (!userDoc.exists) {
      // Create user if not exists
      const newUser = {
        name: name || 'Google Warrior',
        email,
        ecoPoints: 0,
        joinDate: new Date().toISOString(),
        authMethod: 'google'
      };
      await userRef.set(newUser);
      userDoc = await userRef.get();
    }

    const token = jwt.sign({ id: uid }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    res.json({
      token,
      user: {
        id: uid,
        name: userDoc.data().name,
        email: userDoc.data().email,
        ecoPoints: userDoc.data().ecoPoints || 0
      }
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   POST /api/register
// @desc    Register a new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    if (!db) {
      // Demo mode bypass for preview
      const demoUser = {
        id: 'demo-user-id',
        name: name,
        email: email,
        ecoPoints: 0
      };
      const token = jwt.sign({ id: demoUser.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
      return res.status(201).json({ token, user: demoUser });
    }

    const userRef = db.collection('users');
    const snapshot = await userRef.where('email', '==', email).get();

    if (!snapshot.empty) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      name,
      email,
      password: hashedPassword,
      ecoPoints: 0,
      joinDate: new Date().toISOString()
    };

    const docRef = await userRef.add(newUser);
    const token = jwt.sign({ id: docRef.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    res.status(201).json({
      token,
      user: {
        id: docRef.id,
        name,
        email,
        ecoPoints: 0
      }
    });
  } catch (error) {
    console.error('Error in /register:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   POST /api/login
// @desc    Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    if (!db) {
      // Demo mode bypass for preview
      const demoUser = {
        id: 'demo-user-id',
        name: 'Demo Warrior',
        email: email,
        ecoPoints: 450
      };
      const token = jwt.sign({ id: demoUser.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
      return res.json({ token, user: demoUser });
    }

    const userRef = db.collection('users');
    const snapshot = await userRef.where('email', '==', email).get();

    if (snapshot.empty) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const userDoc = snapshot.docs[0];
    const user = userDoc.data();

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: userDoc.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    res.json({
      token,
      user: {
        id: userDoc.id,
        name: user.name,
        email: user.email,
        ecoPoints: user.ecoPoints || 0
      }
    });
  } catch (error) {
    console.error('Error in /login:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   GET /api/me
// @desc    Get current user data
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    if (!db) {
      return res.json({
        user: { id: userId, name: 'Demo Warrior', email: 'demo@greentracker.com', ecoPoints: 450 }
      });
    }

    const userRef = db.collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userData = userDoc.data();
    res.json({
      user: {
        id: userId,
        name: userData.name,
        email: userData.email,
        ecoPoints: userData.ecoPoints || 0,
        totalWaterSaved: userData.totalWaterSaved || 0,
        totalEnergySaved: userData.totalEnergySaved || 0,
        totalCO2Reduced: userData.totalCO2Reduced || 0,
        avatar: userData.avatar
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
