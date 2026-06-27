const express = require("express");

const router = express.Router();

const {
    addAttendance,
    getAttendance
} = require("../controllers/attendanceController");

const auth = require("../middleware/auth");

router.post("/", auth, addAttendance);

router.get("/", auth, getAttendance);

module.exports = router;