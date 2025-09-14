const router = require("express").Router();
const {
  Register,
  Login,
  ForgotPassword,
  ResetPassword,
} = require("../controllers/authController");

// Routes
router.post("/register", Register);
router.post("/login", Login);
router.post("/forgot-password", ForgotPassword);
router.post("/reset-password", ResetPassword);

module.exports = router;
