const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const registerController = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All field are required" });
    }
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User Already Exist",
      });
    }
    const salt = await bcrypt.genSalt();

    const hashPassword = await bcrypt.hash(password, salt);
    user = await User.create({
      name,
      email,
      password: hashPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "2d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ message: "User  registered sucessfully" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};

const loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All field are required" });
    }
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User Not Found",
      });
    }
    let isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Password Invalid",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "2d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ message: "login sucessfully", user });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};

const logoutController = (req, res) => {
  res.cookie(
    "token",
    {},
    {
      httpOnly: true,
      expires: new Date(0),
    },
  );

  res.status(200).json({ message: "Logout Succesfully" });
};

const profileController = (req, res) => {
  res.status(200).json({ user: req.user });
};

module.exports = {
  registerController,
  loginController,
  logoutController,
  profileController,
};
