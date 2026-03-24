const express = require('express');
const router = express.Router();
const { db, admin } = require('../config/firebase');
const authMiddleware = require('../middleware/auth');

// @route   GET /api/rewards
// @desc    Get all rewards
router.get('/', async (req, res) => {
  try {
    if (!db) {
      // Mock rewards for preview
      return res.json([
        { id: '1', name: 'Plant-a-Tree Certificate', points: 100, description: 'Get a certificate for planting a tree in your name.' },
        { id: '2', name: 'Reusable Tote Bag', points: 50, description: 'Eco-friendly shopping bag made from 100% recycled materials.' },
        { id: '3', name: 'Solar Phone Charger', points: 500, description: 'Portable charger powered by the sun.' },
        { id: '4', name: 'Local Organic Veggie Box', points: 300, description: 'A box of seasonal organic vegetables from a local farm.' }
      ]);
    }

    const snapshot = await db.collection('rewards').get();
    let rewards = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (rewards.length === 0) {
      rewards = [
        { id: 'sample-eco-bag', name: 'Eco Friendly Bag', points: 50, description: 'Reusable tote bag made from recycled materials.' },
        { id: 'sample-tree-cert', name: 'Tree Planting Certificate', points: 100, description: 'Certificate for a tree planted in your name.' },
        { id: 'sample-discount', name: 'Discount Voucher', points: 80, description: '10% off at participating eco-stores.' },
      ];
    }
    res.json(rewards);
  } catch (error) {
    console.error('Error in GET /api/rewards:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// @route   POST /api/rewards/redeem
// @desc    Redeem points for a reward
router.post('/redeem', authMiddleware, async (req, res) => {
  try {
    const { rewardId } = req.body;
    const userId = req.user.id;

    if (!db) {
      // Mock successful redemption for preview
      return res.json({ 
        success: true,
        message: 'Reward claimed successfully! (Demo Mode)', 
        newPoints: 450
      });
    }

    // List of possible sample rewards to handle if not in DB
    const sampleRewards = {
      'sample-eco-bag': { name: 'Eco Friendly Bag', points: 50 },
      'sample-tree-cert': { name: 'Tree Planting Certificate', points: 100 },
      'sample-discount': { name: 'Discount Voucher', points: 80 },
      '1': { name: 'Plant-a-Tree Certificate', points: 100 },
      '2': { name: 'Reusable Tote Bag', points: 50 },
      '3': { name: 'Solar Phone Charger', points: 500 },
      '4': { name: 'Local Organic Veggie Box', points: 300 }
    };

    const rewardRef = db.collection('rewards').doc(rewardId);
    const rewardDoc = await rewardRef.get();
    
    let rewardData;
    if (rewardDoc.exists) {
      rewardData = rewardDoc.data();
    } else if (sampleRewards[rewardId]) {
      rewardData = sampleRewards[rewardId];
    } else {
      return res.status(404).json({ success: false, message: 'Reward not found' });
    }

    const userRef = db.collection('users').doc(userId);
    
    const result = await db.runTransaction(async (transaction) => {
      const userDoc = await transaction.get(userRef);
      
      let userData;
      if (!userDoc.exists) {
        // If user document doesn't exist (e.g. demo-user-id or first-time user), 
        // initialize it instead of failing
        userData = {
          name: req.user.name || 'Eco Warrior',
          email: req.user.email || 'user@example.com',
          ecoPoints: 500, // Give some starting points if they don't exist
          joinDate: new Date().toISOString()
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }
      
      if ((userData.ecoPoints || 0) < rewardData.points) {
        throw new Error('Not enough eco points.');
      }

      const newPoints = (userData.ecoPoints || 0) - rewardData.points;
      transaction.update(userRef, { ecoPoints: newPoints });

      // Record the redemption
      const redemptionRef = db.collection('claimedRewards').doc();
      transaction.set(redemptionRef, {
        userId,
        rewardId,
        rewardName: rewardData.name,
        pointsRedeemed: rewardData.points,
        claimedAt: admin.firestore.FieldValue.serverTimestamp()
      });

      return newPoints;
    });

    res.json({ success: true, message: 'Reward claimed successfully!', newPoints: result });
  } catch (error) {
    console.error('Error in POST /api/rewards/redeem:', error);
    res.status(500).json({ success: false, message: error.message || 'Something went wrong' });
  }
});

// @route   POST /api/quiz/submit
// @desc    Submit quiz score and get points
router.post('/quiz/submit', authMiddleware, async (req, res) => {
  try {
    const { score } = req.body;
    const userId = req.user.id;

    if (score === undefined || score < 0 || score > 5) {
      return res.status(400).json({ success: false, message: 'Invalid score' });
    }

    let pointsAwarded = 5; // Default participation
    if (score >= 4) pointsAwarded = 30;
    else if (score >= 3) pointsAwarded = 15;

    if (!db) {
      return res.json({ 
        success: true, 
        message: 'Quiz submitted! (Demo Mode)', 
        pointsAwarded, 
        newPoints: 500 
      });
    }

    const userRef = db.collection('users').doc(userId);
    
    const result = await db.runTransaction(async (transaction) => {
      const userDoc = await transaction.get(userRef);
      
      let userData;
      if (!userDoc.exists) {
        userData = {
          name: req.user.name || 'Eco Warrior',
          email: req.user.email || 'user@example.com',
          ecoPoints: 0,
          joinDate: new Date().toISOString()
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }

      const newPoints = (userData.ecoPoints || 0) + pointsAwarded;
      
      transaction.update(userRef, { 
        ecoPoints: newPoints,
        lastQuizScore: score,
        lastQuizDate: admin.firestore.FieldValue.serverTimestamp()
      });

      return newPoints;
    });

    res.json({ 
      success: true, 
      message: `Quiz completed! You earned ${pointsAwarded} points.`, 
      pointsAwarded, 
      newPoints: result 
    });
  } catch (error) {
    console.error('Error in POST /api/quiz/submit:', error);
    res.status(500).json({ success: false, message: error.message || 'Something went wrong' });
  }
});

module.exports = router;
