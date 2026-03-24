const express = require('express');
const router = express.Router();
const { admin, db, storage } = require('../config/firebase');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// @route   POST /api/actions
// @desc    Log a new eco action
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { actionType, species, wasteType, quantity, gps, transportMode, distance, fuelType, isEcoFriendly } = req.body;
    const userId = req.user.id;

    // Validate required fields
    if (!actionType) {
      return res.status(400).json({ success: false, message: "Invalid input data" });
    }

    // Determine numeric values based on action type
    let pointsEarned = 0;
    let waterSaved = 0;
    let energySaved = 0;
    let co2Reduced = 0;

    const type = actionType.toLowerCase();
    if (type.includes('tree')) {
      pointsEarned = 20;
      waterSaved = 50;
      energySaved = 0;
      co2Reduced = 21;
    } else if (type.includes('recycling')) {
      pointsEarned = 10;
      waterSaved = 0;
      energySaved = 0;
      co2Reduced = 1;
    } else if (type.includes('energy')) {
      pointsEarned = 12;
      waterSaved = 0;
      energySaved = 10; // Default value as no input is provided
      co2Reduced = 3;
    } else if (type.includes('transport')) {
      const dist = Number(distance);
      if (isEcoFriendly === 'true' || isEcoFriendly === true) {
        pointsEarned = 15;
        co2Reduced = 2;
      } else {
        pointsEarned = 1; // Minimal points for non-eco travel
        co2Reduced = 0;
      }
      waterSaved = 0;
      energySaved = 0;
    } else {
      pointsEarned = 5;
      waterSaved = 0;
      energySaved = 0;
      co2Reduced = 0;
    }

    if (!db) {
      // Mock for preview
      return res.status(201).json({
        success: true,
        message: type.includes('transport') ? "Transportation logged successfully" : "Action logged successfully",
        action: { id: 'mock-' + Date.now(), pointsEarned }
      });
    }

    let imageUrl = '';
    if (req.file && storage) {
      try {
        const bucket = storage.bucket();
        const fileName = `actionImages/${Date.now()}_${req.file.originalname}`;
        const file = bucket.file(fileName);
        await file.save(req.file.buffer, { metadata: { contentType: req.file.mimetype } });
        await file.makePublic();
        imageUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
      } catch (imgErr) {
        console.error('Image upload failed:', imgErr);
        // Continue without image if upload fails
      }
    }

    const newAction = {
      userId,
      actionType,
      pointsEarned: Number(pointsEarned) || 0,
      waterSaved: Number(waterSaved) || 0,
      energySaved: Number(energySaved) || 0,
      co2Reduced: Number(co2Reduced) || 0,
      date: new Date().toISOString(),
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'verified',
      imageUrl,
      ...(species && { species }),
      ...(wasteType && { wasteType }),
      ...(quantity && { quantity: Number(quantity) || 0 }),
      ...(gps && !type.includes('transport') && { gps }),
      ...(type.includes('transport') && {
        transportMode,
        distance: Number(distance),
        fuelType,
        isEcoFriendly: isEcoFriendly === 'true' || isEcoFriendly === true
      })
    };

    const docRef = await db.collection('ecoActions').add(newAction);

    // Atomic update of user points
    const userRef = db.collection('users').doc(userId);
    let updatedUserData;
    try {
      await db.runTransaction(async (t) => {
        const userDoc = await t.get(userRef);
        if (userDoc.exists) {
          const userData = userDoc.data();
          const newEcoPoints = (Number(userData.ecoPoints) || 0) + pointsEarned;
          const newWaterSaved = (Number(userData.totalWaterSaved) || 0) + waterSaved;
          const newEnergySaved = (Number(userData.totalEnergySaved) || 0) + energySaved;
          const newCO2Reduced = (Number(userData.totalCO2Reduced) || 0) + co2Reduced;
          
          t.update(userRef, {
            ecoPoints: newEcoPoints,
            totalWaterSaved: newWaterSaved,
            totalEnergySaved: newEnergySaved,
            totalCO2Reduced: newCO2Reduced
          });

          updatedUserData = { 
            ...userData, 
            ecoPoints: newEcoPoints, 
            totalWaterSaved: newWaterSaved,
            totalEnergySaved: newEnergySaved,
            totalCO2Reduced: newCO2Reduced
          };
        }
      });
    } catch (transErr) {
      console.error('Transaction failed:', transErr);
      return res.status(500).json({ success: false, message: 'Failed to update user stats.' });
    }
    
    return res.status(201).json({ 
      success: true, 
      message: type.includes('transport') ? "Transportation logged successfully" : "Action logged successfully", 
      action: { id: docRef.id, ...newAction },
      user: updatedUserData
    });
  } catch (error) {
    console.error('Action submission error:', error);
    return res.status(500).json({ success: false, message: "Something went wrong" });
  }
});

// @route   GET /api/actions/:userId
// @desc    Get actions by userId
router.get('/:userId', authMiddleware, async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!db) {
      // Mock actions for preview
      return res.json([
        { id: '1', actionType: 'Tree planting', points: 100, date: new Date().toISOString(), status: 'verified' },
        { id: '2', actionType: 'Recycling', points: 50, date: new Date().toISOString(), status: 'pending' },
        { id: '3', actionType: 'Energy saving', points: 30, date: new Date().toISOString(), status: 'verified' }
      ]);
    }

    const actionsRef = db.collection('ecoActions');
    const snapshot = await actionsRef
      .where('userId', '==', userId)
      .get();

    const actions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // Sort manually if Firebase index is not yet created
    actions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    res.json(actions);
  } catch (error) {
    console.error('Error in GET /api/actions/:userId:', error);
    if (error.code === 7 || error.message.includes('Firestore API')) {
      return res.status(500).json({ 
        message: 'Firebase Database (Firestore) is not enabled in your Google Cloud project. Please go to the Firebase console and enable Firestore Database.'
      });
    }
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   PUT /api/actions/verify
// @desc    Verify an action and add points
router.put('/verify', authMiddleware, async (req, res) => {
  try {
    const { actionId } = req.body;
    if (!db) return res.status(500).json({ message: 'Firebase DB not initialized' });

    const actionRef = db.collection('ecoActions').doc(actionId);
    const actionDoc = await actionRef.get();

    if (!actionDoc.exists) {
      return res.status(404).json({ message: 'Action not found' });
    }

    const actionData = actionDoc.data();
    if (actionData.status === 'verified') {
      return res.status(400).json({ message: 'Action already verified' });
    }

    await actionRef.update({ status: 'verified' });

    // Update user points
    const userRef = db.collection('users').doc(actionData.userId);
    const userDoc = await userRef.get();
    
    if (userDoc.exists) {
      const userData = userDoc.data();
      await userRef.update({
        ecoPoints: (userData.ecoPoints || 0) + actionData.points
      });
    }

    res.json({ message: 'Action verified and points added' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
