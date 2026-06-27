const Attendance = require("../models/Attendance");

// ================= ADD ATTENDANCE =================

exports.addAttendance = async (req, res) => {

    try {

        const { student, subject, date, status } = req.body;

        const attendance = new Attendance({
            student,
            subject,
            date,
            status
        });

        await attendance.save();

        res.status(201).json({
            message: "Attendance Added Successfully",
            attendance
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= GET ATTENDANCE =================

exports.getAttendance = async (req, res) => {

    try {

        const attendance = await Attendance.find({
            student: req.student.id
        });

        res.status(200).json(attendance);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};