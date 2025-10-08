const mongoose = require("mongoose");
const Appointment = require("../models/appointmentModel");
const Department = require("../models/deparmentModel");
const User = require("../models/UserModel");

// ✅ 1. Doctor Monthly Appointment Report
exports.doctorMonthlyReport = async (req, res) => {
  try {
    const doctorId = new mongoose.Types.ObjectId(req.user._id);
    const report = await Appointment.aggregate([
      { $match: { doctorId } },
      {
        $group: {
          _id: { month: { $month: { $toDate: "$date" } }, year: { $year: { $toDate: "$date" } } },
          totalAppointments: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ 2. Admin Dashboard - Appointments by Department
exports.adminDashboardStats = async (req, res) => {
  try {
    const data = await Appointment.aggregate([
      {
        $lookup: {
          from: "departments",
          localField: "departmentId",
          foreignField: "_id",
          as: "department",
        },
      },
      { $unwind: "$department" },
      {
        $group: {
          _id: "$department.name",
          totalAppointments: { $sum: 1 },
        },
      },
      { $sort: { totalAppointments: -1 } },
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ 3. Staff Daily Schedule
exports.staffDailySchedule = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const schedule = await Appointment.aggregate([
      {
        $addFields: {
          parsedDate: { $toDate: "$date" },
        },
      },
      { $match: { parsedDate: { $gte: start, $lt: end } } },
      {
        $lookup: {
          from: "users",
          localField: "patientId",
          foreignField: "_id",
          as: "patient",
        },
      },
      { $unwind: "$patient" },
      {
        $lookup: {
          from: "users",
          localField: "doctorId",
          foreignField: "_id",
          as: "doctor",
        },
      },
      { $unwind: "$doctor" },
      {
        $project: {
          "doctor.name": 1,
          "doctor.specialization": 1,
          "patient.name": 1,
          "patient.contact": 1,
          date: 1,
          startTime: 1,
          endTime: 1,
          status: 1,
        },
      },
    ]);
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ 4. Missed vs Attended Appointments
exports.missedVsAttended = async (req, res) => {
  try {
    const stats = await Appointment.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ 5. User Appointment History
exports.userAppointmentHistory = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);
    const history = await Appointment.aggregate([
      { $match: { patientId: userId } },
      {
        $lookup: {
          from: "users",
          localField: "doctorId",
          foreignField: "_id",
          as: "doctor",
        },
      },
      { $unwind: "$doctor" },
      {
        $lookup: {
          from: "departments",
          localField: "departmentId",
          foreignField: "_id",
          as: "department",
        },
      },
      { $unwind: "$department" },
      {
        $project: {
          date: 1,
          startTime: 1,
          endTime: 1,
          status: 1,
          "doctor.name": 1,
          "doctor.specialization": 1,
          "department.name": 1,
        },
      },
    ]);
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
