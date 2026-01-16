const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST: Save a new complaint to the database
// Note: Changing path to '/submit' to match your React fetch URL
router.post('/submit', async (req, res) => {
    // Destructure all fields sent from ComplaintForm.js
    const { 
        name, room, phone, email, hostelType, 
        hostelName, otherHostel, time, details, category 
    } = req.body;

    // Use otherHostel value if the user selected "Other"
    const finalHostelName = hostelName === "Other" ? otherHostel : hostelName;

    try {
        // Updated SQL to match your exact MySQL column names
        const sql = `INSERT INTO complaints
            (student_name, room_number, phone, email, hostelType, hostelName, time_slot, details, category) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        const [result] = await db.query(sql, [
            name, 
            room, 
            phone, 
            email, 
            hostelType, 
            finalHostelName, 
            time,    // mapping 'time' from form to 'time_slot' in DB
            details, 
            category
        ]);

        res.status(201).json({ 
            success: true, 
            message: "Complaint saved!", 
            complaintId: result.insertId 
        });
    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// GET: Fetch for 'Track Complaint' by ID
router.get('/track/:id', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM complaints WHERE id = ?", [req.params.id]);
        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ message: "Complaint not found" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ✅ Add this to complaintsroute.js
router.get('/stats', async (req, res) => {
    try {
        const [totalRows] = await db.query("SELECT COUNT(*) as total FROM complaints");
        const [pendingRows] = await db.query("SELECT COUNT(*) as pending FROM complaints WHERE status = 'Pending'");
        
        res.status(200).json({ 
            success: true, 
            total: totalRows[0].total, 
            pending: pendingRows[0].pending 
        });
    } catch (err) {
        res.status(500).json({ success: false });
    }
});
// --- FETCH RECENT COMPLAINTS ---
router.get('/recent', async (req, res) => {
    try {
        // Updated to include room_number from your database
        const sql = "SELECT id, room_number, student_name, category, status FROM complaints ORDER BY id DESC LIMIT 5";
        const [rows] = await db.query(sql);
        res.status(200).json({ success: true, data: rows });
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ success: false });
    }
});

module.exports = router;