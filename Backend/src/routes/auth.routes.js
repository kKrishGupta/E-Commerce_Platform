const express = require('express');
const router = express.Router();
const {loginUser , registerUser,logoutUser,sendLoginOtp,verifyLoginOtp,verifyRegisterOtp,getUsers,getCurrentUser,sendForgotPasswordOtp,verifyForgotPasswordOtp,resetPassword} = require("../controller/auth.controller.js");
const {protect} = require("../middleware/auth.middleware.js");
const {admin} = require("../middleware/role.middleware.js");



router.post("/login", loginUser);
// Login OTP disabled. Password login is used instead.
// router.post("/login/send-otp", sendLoginOtp);
// router.post("/login/verify-otp", verifyLoginOtp);

router.post("/register" ,registerUser );

router.post("/logout",logoutUser);
router.get("/me", protect, getCurrentUser);
router.get("/users",protect,admin, getUsers);
// Registration OTP disabled. Registration now creates the account directly.
// router.post("/register/verify-otp",verifyRegisterOtp);
router.post("/forgot-password/send-otp",sendForgotPasswordOtp);
router.post("/forgot-password/verify-otp",verifyForgotPasswordOtp);
router.post("/forgot-password/reset-password",resetPassword);

module.exports = router;
