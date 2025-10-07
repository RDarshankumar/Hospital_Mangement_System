const express = require('express');
const router = express.Router();
const {
  assignAvailability,
  getDoctors
} = require('../controllers/doctorController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/', authenticate, getDoctors);
router.post('/:id/availability', authenticate, authorizeRoles('admin', 'subadmin'), assignAvailability);

module.exports = router;
