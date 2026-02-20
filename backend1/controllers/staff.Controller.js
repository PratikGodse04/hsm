const Staff = require("../models/Staff");

// ======================= CREATE STAFF =======================
exports.createStaff = async (req, res) => {
  try {
    const { name, age, address, role, contact, gender } = req.body;

    if (!name || !age || !address || !role || !contact || !gender) {
      return res.status(400).json({
        message: "Please Provide All details",
      });
    }

    const newStaff = await Staff.create({
      name,
      age,
      address,
      role,
      contact,
      gender,
    });

    if (!newStaff) {
      return res.status(401).json({
        message: "Please Try Again",
      });
    }

    return res.status(200).json({
      message: "Staff Added to Database",
      data: newStaff,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// ======================= DELETE STAFF =======================
exports.deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    const findUser = await Staff.findById(id);
    if (!findUser) {
      return res.status(400).json({
        message: "No User Found For this Id",
      });
    }

    await Staff.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Employee Deleted Sucessfully",
      data: findUser,
    });

  } catch (error) {
    console.log("Error in deleteStaff", error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};

// ======================= UPDATE STAFF =======================
exports.updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, address, role, contact, gender } = req.body;

    if (!name || !age || !address || !role || !contact || !gender) {
      return res.status(400).json({
        message: "Please Provide All details",
      });
    }

    const findUser = await Staff.findById(id);
    if (!findUser) {
      return res.status(400).json({
        message: "No User Found",
      });
    }

    findUser.name = name;
    findUser.age = age;
    findUser.address = address;
    findUser.gender = gender;
    findUser.role = role;
    findUser.contact = contact;

    const updateUser = await findUser.save();

    if (!updateUser) {
      return res.status(400).json({
        message: "User Not Update Please Try Again",
      });
    }

    return res.status(200).json({
      message: "User updated sucessfully",
      data: updateUser,
    });

  } catch (error) {
    console.log("Update Staff Error", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error,
    });
  }
};

// ======================= GET ALL STAFF =======================
exports.getAllStaff = async (req, res) => {
  try {
    const AllStaff = await Staff.find({});

    if (!AllStaff) {
      return res.status(400).json({
        message: "Error Occur Please Try Again",
      });
    }

    return res.status(200).json({
      message: "All Staff records Fetched",
      data: AllStaff,
    });

  } catch (error) {
    console.log("Error in getAllStaff Controller", error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};
