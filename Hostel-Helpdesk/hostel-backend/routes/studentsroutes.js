const express = require('express');
const router = express.Router();
const db = require('../config/db');
// --- FETCH STUDENT COUNT (Admin Dashboard) ---
// ✅ 1. Move this to the VERY TOP of the file (below the imports)
router.get('/count', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT COUNT(*) as total FROM students");
        res.status(200).json({ success: true, count: rows[0].total });
    } catch (err) {
        res.status(500).json({ success: false, message: "Error" });
    }
});

// ❌ All other routes (like /register, /login, /:id) MUST come AFTER /count

// --- 1. SIGNUP ROUTE (Students) ---
router.post('/register', async (req, res) => {
    const { full_name, email, phone_number, hostel_type, hostel_name, registration_number, role, password } = req.body;
    try {
        const sql = `INSERT INTO students 
            (full_name, email, phone_number, hostel_type, hostel_name, registration_number, role, password) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        await db.query(sql, [full_name, email, phone_number, hostel_type, hostel_name, registration_number, role, password]);
        res.status(201).json({ success: true, message: "Account created successfully!" });
    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ success: false, message: "Email or Registration Number already exists!" });
        } else {
            res.status(500).json({ success: false, message: "Database Error" });
        }
    }
});

// --- 2. LOGIN ROUTE (Admin + Student + Helper) ---
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // A. Admin Check
    if (email === "admin@hostel.com" && password === "admin123") {
        return res.status(200).json({
            success: true,
            user: { full_name: "System Admin", email: email, role: "Admin" }
        });
    }

    try {
        // B. Check Students Table
        const [studentRows] = await db.query("SELECT * FROM students WHERE email = ? AND password = ?", [email, password]);
        if (studentRows.length > 0) {
            return res.status(200).json({
                success: true,
                user: { ...studentRows[0], role: "Student" }
            });
        }

        // C. Check Workers Table (Helper Login)
        const [workerRows] = await db.query("SELECT * FROM workers WHERE email = ? AND password = ?", [email, password]);
        if (workerRows.length > 0) {
            return res.status(200).json({
                success: true,
                user: { ...workerRows[0], role: "Helper" } // Returns "Helper" role for redirect
            });
        }

        // If no matches in Admin, Students, or Workers
        res.status(401).json({ success: false, message: "Invalid email or password." });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// --- 3. WORKER PROFILE ROUTES (For WorkerProfile.jsx) ---

// Get specific worker profile
router.get('/worker/profile/:id', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM workers WHERE id = ?", [req.params.id]);
        if (rows.length > 0) {
            res.status(200).json({ success: true, data: rows[0] });
        } else {
            res.status(404).json({ success: false, message: "Worker not found" });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: "Database error" });
    }
});

// Update worker profile
router.put('/worker/update-profile/:id', async (req, res) => {
    const { name, phone, age, sex, experience, post } = req.body;
    try {
        const sql = "UPDATE workers SET name=?, phone=?, age=?, sex=?, experience=?, post=? WHERE id=?";
        await db.query(sql, [name, phone, age, sex, experience, post, req.params.id]);
        res.status(200).json({ success: true, message: "Profile updated!" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Update failed" });
    }
});

// --- 4. FETCH ALL STUDENTS (Admin) ---
router.get('/all-students', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT id, full_name, hostel_name, phone_number FROM students");
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to load students" });
    }
});
// --- STUDENT: TRACK COMPLAINT BY ID ---
router.get('/track/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT id, student_name, category, status, created_at FROM complaints WHERE id = ?", 
            [req.params.id]
        );

        if (rows.length > 0) {
            // Return a single object to match your frontend 'dbData'
            res.status(200).json(rows[0]); 
        } else {
            res.status(404).json({ success: false, message: "Complaint ID not found" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Database error" });
    }
});

module.exports = router;