const Student = require("../models/Student");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================

exports.registerStudent = async (req, res) => {

    try {

        const { name, email, password, department, year } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = new Student({
            name,
            email,
            password: hashedPassword,
            department,
            year
        });

        await student.save();

        res.status(201).json({
            message: "Student Registered Successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= LOGIN =================

exports.loginStudent = async (req, res) => {

    try {

        // Get email and password from request
        const { email, password } = req.body;

        // Find student by email
        const student = await Student.findOne({ email });

        // Check if student exists
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(

            {
                id: student._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );

        // Send response
        res.status(200).json({

            message: "Login Successful",

            token,

            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                department: student.department,
                year: student.year
            }

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= GET PROFILE =================

exports.getProfile = async (req, res) => {

    try {

        // Find student using the ID stored in the JWT
        const student = await Student.findById(req.student.id).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= UPDATE PROFILE =================

exports.updateProfile = async (req, res) => {

    try {

        const { name, department, year } = req.body;

        const student = await Student.findById(req.student.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Update only if values are provided
        if (name) student.name = name;
        if (department) student.department = department;
        if (year) student.year = year;

        await student.save();

        res.status(200).json({
            message: "Profile Updated Successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= DELETE PROFILE =================

exports.deleteProfile = async (req, res) => {

    try {

        const student = await Student.findById(req.student.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        await Student.findByIdAndDelete(req.student.id);

        res.status(200).json({
            message: "Student Account Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};