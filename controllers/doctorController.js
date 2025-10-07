const Appointment = require("../models/appointmentModel");
const User = require("../models/UserModel");

async function isSlotFree(doctorId, date, startTime) {
  const existing = await Appointment.findOne({
    doctorId,
    date,
    startTime,
    status: { $in: ["booked", "attended"] },
  });
  return !existing;
}

exports.createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, departmentId, date, startTime, endTime } =
      req.body;
    const slotFree = await isSlotFree(doctorId, date, startTime);

    if (!slotFree) {
      return res.status(400).json({ message: "Slot is already booked" });
    }

    const appt = new Appointment({
      patientId,
      doctorId,
      departmentId,
      date,
      startTime,
      endTime,
      createdBy: req.user._id,
    });
    await appt.save();
    res.status(201).json(appt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTodayAppointments = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const list = await Appointment.find({ date: today })
      .populate("patientId", "name")
      .populate("doctorId", "name");
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyAppointments = async (req, res) => {
  try {
    const list = await Appointment.find({ patientId: req.user._id }).populate(
      "doctorId",
      "name specialization"
    );
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.assignAvailability = async (req, res) => {
  try {
    const { departmentIds, availableSlots } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { departmentIds, availableSlots },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctors = async (req, res) => {
  try {
    const { departmentId } = req.query;
    const filter = { role: "doctor" };
    if (departmentId) filter.departmentIds = departmentId;
    const doctors = await User.find(filter).select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
