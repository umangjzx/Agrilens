const express = require('express');
const { createScan, getMyScans, getScanById } = require('../controllers/scanController');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
router.post('/', optionalAuth, upload.single('image'), createScan);
router.get('/mine', requireAuth, getMyScans);
router.get('/:id', getScanById);

module.exports = router;
