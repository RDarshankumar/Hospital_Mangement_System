// routes/reportRoutes.js
const express = require("express");
const router = express.Router();
const {
  doctorMonthlyReport,
  adminDashboardStats,
  staffDailySchedule,
  missedVsAttended,
  userAppointmentHistory,
} = require("../utils/reportController");

const { authenticate, authorizeRoles } = require("../middleware/authMiddleware");

// Doctor Routes
router.get(
  "/doctor/monthly",
  authenticate,
  authorizeRoles("doctor"),
  doctorMonthlyReport
);

// Admin Routes
router.get(
  "/admin/departments",
  authenticate,
  authorizeRoles("admin"),
  adminDashboardStats
);

router.get(
  "/admin/status",
  authenticate,
  authorizeRoles("admin"),
  missedVsAttended
);

// Staff Routes
router.get(
  "/staff/today",
  authenticate,
  authorizeRoles("staff"),
  staffDailySchedule
);

// Patient Routes
router.get(
  "/user/history",
  authenticate,
  authorizeRoles("patient"),
  userAppointmentHistory
);

module.exports = router;
