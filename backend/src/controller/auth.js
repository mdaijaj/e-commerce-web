const prisma = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ message: "Login successful", token, user });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};


exports.signup = async (req, res) => {
  try {
    const { email, first_name, last_name, mobile, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and Password are required" });
    }
    let existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await prisma.user.create({
      data: { email, first_name, last_name, mobile: parseInt(mobile), password: hashedPassword },
    });

    res.status(201).json({ message: "Signup successful", user: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updateProfile = async (req, res) => {
  const { bio, location, avatar } = req.body;

  try {
    const existingProfile = await prisma.profile.findUnique({
      where: { userId: req.user.userId },
    });

    let updatedProfile;
    if (existingProfile) {
      updatedProfile = await prisma.profile.update({
        where: { userId: req.user.userId },
        data: { bio, location, avatar },
      });
    } else {
      updatedProfile = await prisma.profile.create({
        data: { bio, location, avatar, userId: req.user.userId },
      });
    }

    res.json({ message: "Profile updated successfully", profile: updatedProfile });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

