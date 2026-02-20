const Doctor = require("../models/Doctor");
const User = require("../models/User");
const bcrypt = require("bcrypt");

// ======================= GET ALL DOCTORS =======================
exports.getAllDoctors = async (req, res) => {
  try {
    const AllDoctor = await Doctor.find({});

    console.log(AllDoctor);
    return res.status(200).json({
      message: "All Doctors fetch",
      doctors: AllDoctor,
    });

  } catch (error) {
    console.log("Error in GetAll Patient", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// ======================= GET DOCTOR BY ID =======================
exports.getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    const getDoctor = await Doctor.findById(id);
    if (!getDoctor) {
      return res.status(400).json({
        message: "User Not Found For this Id ",
      });
    }

    return res.status(200).json({
      message: "User Found",
      data: getDoctor,
    });

  } catch (error) {
    console.log("Error in Doctor Controller", error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};

// ======================= CREATE DOCTOR =======================
exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, contact, address, gender } = req.body;

    if (!name || !email || !password || !specialization || !contact || !address || !gender) {
      return res.status(400).json({
        message: "All Details are mandatory"
      });
    }

    const oldUser = await User.findOne({ email });
    if (oldUser) {
      return res.status(401).json({
        message: "User Already exist"
      });
    }

    const hashPass = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashPass,
      role: "Doctor"
    });

    if (!newUser) {
      return res.status(400).json({
        message: "Employee creation failed"
      });
    }

    const newDoctor = await Doctor.create({
      userId: newUser._id,
      name,
      specialization,
      gender,
      contact,
      address
    });

    if (!newDoctor) {
      await User.findByIdAndDelete(newUser._id);
      return res.status(400).json({
        message: "Doctor Not registered please try again"
      });
    }

    return res.status(200).json({
      message: "Doctor Added In Our System",
      data: newDoctor
    });

  } catch (error) {
    console.log("Error in Create Doctor", error);
    return res.status(500).json({
      message: "Internal server Error"
    });
  }
};

// ======================= UPDATE DOCTOR =======================
exports.updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const { name, specialization, contact, address, gender } = req.body;

    if (!name || !specialization || !contact || !address || !gender) {
      return res.status(400).json({
        message: "All Details are mandatory"
      });
    }

    const findDoctor = await Doctor.findById(id);
    if (!findDoctor) {
      return res.status(400).json({
        message: "No User Found for This Id"
      });
    }

    const findUser = await User.findById(findDoctor.userId);
    if (!findUser) {
      return res.status(400).json({
        message: "No User Found for This Id"
      });
    }

    findUser.name = name;
    await findUser.save();

    findDoctor.name = name;
    findDoctor.specialization = specialization;
    findDoctor.contact = contact;
    findDoctor.address = address;
    findDoctor.gender = gender;
    await findDoctor.save();

    return res.status(200).json({
      message: "updated SUcess",
      findUser,
      findDoctor
    });

  } catch (error) {
    console.log("Error in updateDoctor", error);
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// ======================= DELETE DOCTOR =======================
exports.deleteDoctor = async (req, res) => {
  try {
    const doid = req.params.id;

    const doctor = await Doctor.findById(doid);
    if (!doctor) {
      return res.status(400).json({
        message: "Error To delete Doctor"
      });
    }

    const user = await User.findById(doctor.userId);
    if (!user) {
      return res.status(400).json({
        message: "Error To delete Doctor"
      });
    }

    await Doctor.findByIdAndDelete(doid);
    await User.findByIdAndDelete(doctor.userId);

    return res.status(200).json({
      message: "Doctor Deleted Sucessfully"
    });

  } catch (error) {
    console.log("Error in Delete Doctor", error);
    return res.status(500).json({
      message: "Internal server Error"
    });
  }
};
