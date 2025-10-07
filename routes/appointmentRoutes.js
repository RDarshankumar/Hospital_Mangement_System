const express = require('express');
const router = express.Router();
const {
  createAppointment,
  updateAppointmentStatus,
  getTodayAppointments,
  getMyAppointments
} = require('../controllers/appointmentController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', authenticate, createAppointment);
router.put('/:id/status', authenticate, authorizeRoles('admin', 'subadmin', 'staff'), updateAppointmentStatus);
router.get('/today', authenticate, authorizeRoles('admin', 'subadmin', 'staff'), getTodayAppointments);
router.get('/me', authenticate, authorizeRoles('patient'), getMyAppointments);

module.exports = router;
