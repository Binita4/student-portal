const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    registerStudent,
    loginStudent,
    getProfile,
    updateProfile,
    deleteProfile
} = require("../controllers/studentController");

router.post("/register", registerStudent);

router.post("/login", loginStudent);

router.get("/profile", auth, getProfile);

router.put("/profile", auth, updateProfile);

router.delete("/profile", auth, deleteProfile);

module.exports = router;