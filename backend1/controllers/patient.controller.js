const Patient = require("../models/Patient");
const User = require("../models/User");

// ======================= UPDATE PATIENT =======================
exports.updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, gender, contact, address } = req.body;

    const patient = await Patient.findById(id);
    if (!patient) {
      return res.status(400).json({
        message: "Patient Not Found",
      });
    }

    patient.name = name;
    patient.age = age;
    patient.gender = gender;
    patient.contact = contact;
    patient.address = address;

    await patient.save();

    return res.status(200).json({
      message: "Patient Updated Sucessfully",
      patient,
    });

  } catch (error) {
    console.log("Error In update patient", error);
    return res.status(500).json({
      message: "Internal Server error",
    });
  }
};

// ======================= GET ALL PATIENT =======================
exports.getAllPatient = async (req, res) => {
  try {
    const AllPatients = await Patient.find({});

    console.log(AllPatients);
    return res.status(200).json({
      message: "All patient fetch",
      patients: AllPatients,
    });

  } catch (error) {
    console.log("Error in GetAll Patient", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// ======================= GET PATIENT BY ID =======================
exports.getPatientById = async (req, res) => {
  try {
    const { id } = req.params;

    const getpatient = await Patient.findById(id);
    if (!getpatient) {
      return res.status(400).json({
        message: "User Not Found For this Id ",
      });
    }

    return res.status(200).json({
      message: "User Found",
      data: getpatient,
    });

  } catch (error) {
    console.log("Error in Patient Controller", error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};

// ======================= DELETE PATIENT =======================
exports.deletePatient = async (req, res) => {
  try {
    const { id } = req.params;

    const findUser = await User.findById(id);
    console.log(findUser);

    if (!findUser) {
      return res.status(400).json({
        message: "User Not Found",
      });
    }

    await User.findByIdAndDelete(id);
    await Patient.findOneAndDelete({ userId: id });

    return res.status(200).json({
      message: "Record Delete Sucessfull"
    });

  } catch (error) {
    console.log("Error in Patient delete Controller", error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};
