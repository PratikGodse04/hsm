// controllers/appointmentController.js
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");

// ======================= GET AVAILABLE SLOTS =======================
exports.getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date, slotDurationMinutes = 30 } = req.body;

    // Fixed slots (9 AM – 5 PM)
    const fixedSlots = [
      "09:00:00","09:30:00","10:00:00","10:30:00",
      "11:00:00","11:30:00","12:00:00","12:30:00",
      "13:00:00","13:30:00","14:00:00","14:30:00",
      "15:00:00","15:30:00","16:00:00","16:30:00"
    ];

    // Fetch booked slots
    const bookedAppointments = await Appointment.find(
      { doctorId, appointmentDate: date },
      { appointmentTime: 1, _id: 0 }
    );

    const bookedTimes = bookedAppointments.map(a => a.appointmentTime);
    const availableSlots = fixedSlots.filter(
      slot => !bookedTimes.includes(slot)
    );

    res.json({
      doctorId,
      date,
      slotDurationMinutes,
      availableSlots
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch available slots" });
  }
};

// ======================= BOOK APPOINTMENT =======================
exports.bookAppointment = async (req, res) => {
  try {
    const userId = req.payload.id;
    // console.log(userId)
    const { doctorId, appointmentDate, appointmentTime, notes } = req.body;
    // console.log(doctorId, appointmentDate, appointmentTime, notes)

    const patient = await Patient.findOne({userId});
    // console.log(patient)
    const patientId = patient._id;

    if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
      // console.log(`patientId,${patientId},Doctorid ,${doctorId} , AppointmentDate ${appointmentDate}${appointmentTime}`)
      return res.status(400).json({ message: "All fields are required" });
    }

    const today = new Date();
    today.setHours(0,0,0,0);
    const bookingDate = new Date(appointmentDate);

    if (bookingDate < today) {
      return res.status(400).json({
        message: "You can not Book Appointment For yesterday"
      });
    }

    const existing = await Appointment.findOne({
      doctorId,
      appointmentDate,
      appointmentTime,
      status: "Scheduled"
    });

    if (existing) {
      return res.status(400).json({ message: "This slot is already booked!" });
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      appointmentDate,
      appointmentTime,
      notes: notes || "Follow-up visit"
    });

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (err) {
    console.error("Booking Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ======================= GET APPOINTMENTS (DOCTOR) =======================
exports.getAppointments = async (req, res) => {
  try {
    const userId = req.payload.id;

    const doctor = await Doctor.findOne({ userId });
    console.log("running this")
    const myAppointment = await Appointment.find({ doctorId: doctor._id })
      .populate("patientId");
      console.log(myAppointment)

    if (!myAppointment.length) {
      return res.status(400).json({ message: "No Appointments Now" });
    }

    return res.status(200).json({
      message: "Your Appointment",
      data: myAppointment
    });

  } catch (err) {
    console.log("Error in getAppointments", err);
    return res.status(500).json({ error: err.message });
  }
};

// ======================= GET TODAY'S APPOINTMENTS =======================
exports.getTodaysAppointment = async (req, res) => {
  try {
    const userId = req.payload.id;
    const doctor = await Doctor.findOne({ userId });

    const today = new Date().toISOString().split("T")[0];

    const myAppointment = await Appointment.find({
      doctorId: doctor._id,
      appointmentDate: today
    }).populate("patientId", "name");

    if (!myAppointment.length) {
      return res.status(400).json({ message: "No Appointments Now" });
    }

    return res.status(200).json({
      message: "Your Todays Appointment",
      data: myAppointment
    });

  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// ======================= GET ALL APPOINTMENTS (PATIENT) =======================
exports.getAllAppointment = async (req, res) => {
  try {
    const userId = req.payload.id;

    const patient = await Patient.findOne({ userId });

    const myAppointment = await Appointment.find({ patientId: patient._id })
      .populate("doctorId", "name");

    const CompletedAppointments = await Appointment.find({
      patientId: patient._id,
      status: "Completed"
    });

    if (!myAppointment.length) {
      return res.status(400).json({
        message: "No Appointments You Booked"
      });
    }

    return res.status(200).json({
      message: "Your Booked Appointments",
      data: { myAppointment, CompletedAppointments }
    });

  } catch (error) {
    console.log("Error in getAllAppointment", error);
    return res.status(500).json({ err: error.message });
  }
};

// ======================= EDIT APPOINTMENT =======================
exports.EditAppointment = async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const { status, notes } = req.body;

    if (!status || !notes) {
      return res.status(400).json({
        message: "Need Status And Notes For Updation"
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      appointmentId,
      { status, notes },
      { new: true }
    );

    return res.status(200).json({
      message: "Appointment Updated",
      data: appointment
    });

  } catch (error) {
    console.log("error in editAppointment Controller", error);
    return res.status(500).json({ err: error.message });
  }
};

// ======================= GET ALL APPOINTMENTS (ADMIN) =======================
exports.getAllAppointmentForAdmin = async (req, res) => {
  try {
    const response = await Appointment.find({});
    return res.status(200).json({
      message: "Fetched all Appointment sucessfully",
      data: response
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server Error"
    });
  }
};
