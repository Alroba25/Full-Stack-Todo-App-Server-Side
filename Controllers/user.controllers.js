const User = require("../Models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all the required fields" });
    }
    const validateEmail = (email) => {
      return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
    };
    if (!validateEmail(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }
    const validatePassword = (password) => {
      return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        password,
      );
    };
    if (!validatePassword(password)) {
      return res.status(400).json({
        message:
          "The Password Must Contain At Least One Uppercase Letter, One Lowercase Letter, One Number, and One Special Character.",
      });
    }
    const handelPassword = await bcrypt.hash(password, 10);

    const isUserExists = await User.findOne({ email });
    if (isUserExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const newUser = new User({
      name,
      email,
      password: handelPassword,
    });
    await newUser.save();
    const token = jwt.sign(
      {
        id: newUser._id,
        role: newUser.role,
        email: newUser.email,
        name: newUser.name,
      },
      "secretKey",
      {
        expiresIn: "1h",
      },
    );
    return res.status(201).json({
      message: "User registered successfully",
      user: { name, email, role: newUser.role },
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all the required fields" });
    }

    const isUserExists = await User.findOne({ email });
    if (!isUserExists) {
      return res.status(400).json({ message: "User not exists" });
    }
    const isMatch = await bcrypt.compare(password, isUserExists.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      {
        id: isUserExists._id,
        role: isUserExists.role,
        email: isUserExists.email,
        name: isUserExists.name,
      },
      "secretKey",
      {
        expiresIn: "1h",
      },
    );
    return res.status(201).json({
      message: "User Login successfully",
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.userProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res
      .status(200)
      .json({ message: "User profile fetched successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.allUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    if (!users) {
      return res.status(404).json({ message: "Users not found" });
    }
    return res.status(200).json({ message: "Fetched all users", users });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }
    const deleteUser = await User.findByIdAndDelete(id);
    if (!deleteUser) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.makeUserAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }
    const updateRole = await User.findByIdAndUpdate(
      id,
      { role: "admin" },
      { new: true },
    ).select("-password");
    if (!updateRole) {
      return res.status(404).json({ message: "User not found" });
    }
    return res
      .status(200)
      .json({ message: "User role updated to admin", user: updateRole });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
