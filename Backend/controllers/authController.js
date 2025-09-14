const User = require('../models/users');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const transporter = require("../config/nodemailer");

// --------------------- REGISTER ---------------------
exports.Register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if email already exists
    if (await User.findOne({ email })) {
      return res.status(400).json({ msg: "E-mail already exists!" });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 9);

    // Create user with role (default to "user")
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "user"
    });

    // Create JWT token including role
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error during registration" });
  }
};

// --------------------- LOGIN ---------------------
exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    // Create JWT token including role
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error during login" });
  }
};

// --------------------- FORGOT PASSWORD ---------------------
exports.ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const token = crypto.randomBytes(20).toString("hex");

    const user = await User.findOneAndUpdate(
      { email },
      { passwordToken: token },
      { new: true }
    );

    if (!user) return res.status(400).json({ msg: "User not found" });

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;

    await transporter.sendMail({
      from: `"Career Passport" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Password Reset Request",
      html: `
        <h3>Hello ${user.name || ""},</h3>
        <p>You requested to reset your password.</p>
        <p>Click the link below to reset it:</p>
        <a href="${resetUrl}" target="_blank">${resetUrl}</a>
        <p>If you didn’t request this, please ignore.</p>
      `
    });

    res.json({ msg: "Password reset email sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

// --------------------- RESET PASSWORD ---------------------
exports.ResetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token) return res.status(400).json({ msg: "Token is required" });
    if (!newPassword) return res.status(400).json({ msg: "New password is required" });

    const user = await User.findOne({ passwordToken: token });
    if (!user) return res.status(400).json({ msg: "Invalid or expired token" });

    const hashed = await bcrypt.hash(newPassword, 9);

    await User.findOneAndUpdate(
      { _id: user._id },
      { password: hashed, passwordToken: null },
      { new: true }
    );

    await transporter.sendMail({
      from: `"Career Passport" <${process.env.SMTP_USER}>`,
      to: user.email,
      subject: "Password Reset Successful",
      html: `
        <h3>Hello ${user.name},</h3>
        <p>Your password has been reset successfully.</p>
        <p>If you didn’t perform this action, please contact support immediately.</p>
      `
    });

    res.json({ msg: "Password has been reset successfully, email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};
