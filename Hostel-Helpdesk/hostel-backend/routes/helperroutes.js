const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 🔹 Get specific worker profile
router.get('/profile/:id', async (req, res) => {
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

// 🔹 Update worker profile
router.put('/update-profile/:id', async (req, res) => {
    const { name, phone, age, sex, experience, post } = req.body;
    try {
        const sql = "UPDATE workers SET name=?, phone=?, age=?, sex=?, experience=?, post=? WHERE id=?";
        await db.query(sql, [name, phone, age, sex, experience, post, req.params.id]);
        res.status(200).json({ success: true, message: "Profile updated!" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Update failed" });
    }
});
// 🔹 Get complaints assigned to a specific worker based on their category
router.get('/assigned/:id', async (req, res) => {
    try {
        // 1. Get the worker's post
        const [worker] = await db.query("SELECT post FROM workers WHERE id = ?", [req.params.id]);

        if (worker.length === 0) {
            return res.status(404).json({ success: false, message: "Worker not found" });
        }

        const workerCategory = worker[0].post;

        // 2. Fetch complaints matching that category 
        // REMOVED THE JOIN because 'student_id' is missing in your complaints table
        const sql = `
            SELECT 
                id, 
                student_name, 
                room_number AS room, 
                details AS description, 
                created_at AS date, 
                status 
            FROM complaints 
            WHERE category = ? AND status != 'Completed'
        `;

        const [complaints] = await db.query(sql, [workerCategory]);
        
        console.log(`Worker ID ${req.params.id} (${workerCategory}) found ${complaints.length} complaints.`);
        res.status(200).json({ success: true, data: complaints });
    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});


// 🔹 Update complaint status
router.put('/update-status/:id', async (req, res) => {
    const { status } = req.body;
    try {
        const sql = "UPDATE complaints SET status = ? WHERE id = ?";
        await db.query(sql, [status, req.params.id]);
        res.status(200).json({ success: true, message: "Status updated!" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Update failed" });
    }
});
module.exports = router;