const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. STUDENT: Apply to Join a Club
router.post("/apply", (req, res) => {
    const { username, club_id, email, phone } = req.body;

    if (!username || !club_id || !email || !phone) {
        return res.status(400).json({ error: "Missing required fields (username, club_id, email, phone)." });
    }

    // Check if membership already exists
    const checkSql = "SELECT * FROM memberships WHERE username = ? AND club_id = ?";
    db.query(checkSql, [username.trim(), club_id], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error during check." });

        if (results.length > 0) {
            const existing = results[0];
            if (existing.status === 'Active') {
                return res.status(400).json({ error: "You are already an Active member of this club!" });
            }
            if (existing.status === 'Pending') {
                return res.status(400).json({ error: "You already have a Pending application for this club." });
            }
            // If previously rejected, allow re-applying
            const updateSql = "UPDATE memberships SET status = 'Pending', email = ?, phone = ?, joined_date = NOW() WHERE membership_id = ?";
            db.query(updateSql, [email.trim(), phone.trim(), existing.membership_id], (err2) => {
                if (err2) return res.status(500).json({ error: "Failed to resubmit application." });
                return res.json({ message: "Application resubmitted successfully! Awaiting faculty review." });
            });
            return;
        }

        // Insert new membership application
        const insertSql = "INSERT INTO memberships (username, club_id, email, phone, status, joined_date) VALUES (?, ?, ?, ?, 'Pending', NOW())";
        db.query(insertSql, [username.trim(), club_id, email.trim(), phone.trim()], (err, result) => {
            if (err) {
                console.error("❌ Apply Error:", err);
                return res.status(500).json({ error: "Failed to submit application." });
            }
            res.status(201).json({ message: "Application submitted successfully! Awaiting faculty review.", membership_id: result.insertId });
        });
    });
});

// 2. FACULTY: View Pending Applications for a Club
router.get("/pending/:club_id", (req, res) => {
    const { club_id } = req.params;
    const sql = `
        SELECT m.membership_id, m.username, m.email, m.phone, m.joined_date, m.status, c.club_name
        FROM memberships m 
        JOIN clubs c ON m.club_id = c.id
        WHERE m.club_id = ? AND m.status = 'Pending'
        ORDER BY m.joined_date DESC`;

    db.query(sql, [club_id], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error fetching pending requests." });
        res.json(results);
    });
});

// 3. FACULTY: View Active Members for a Club
router.get("/active/:club_id", (req, res) => {
    const { club_id } = req.params;
    const sql = `
        SELECT m.membership_id, m.username, m.email, m.phone, m.joined_date, m.status, c.club_name
        FROM memberships m 
        JOIN clubs c ON m.club_id = c.id
        WHERE m.club_id = ? AND m.status = 'Active'
        ORDER BY m.joined_date DESC`;

    db.query(sql, [club_id], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error fetching active members." });
        res.json(results);
    });
});

// 4. FACULTY: Update Membership Status (Approve / Reject)
router.put("/update-status", (req, res) => {
    const { membership_id, new_status } = req.body;

    if (!['Active', 'Rejected'].includes(new_status)) {
        return res.status(400).json({ error: "Invalid status update. Must be 'Active' or 'Rejected'." });
    }

    const sql = `
        UPDATE memberships 
        SET status = ?, 
            joined_date = IF(? = 'Active', NOW(), joined_date)
        WHERE membership_id = ?`;

    db.query(sql, [new_status, new_status, membership_id], (err, result) => {
        if (err) return res.status(500).json({ error: "Database error updating membership." });
        if (result.affectedRows === 0) return res.status(404).json({ error: "Membership record not found." });
        res.json({ message: `Membership status updated to ${new_status}!` });
    });
});

// 5. FACULTY: Remove Member
router.delete("/remove/:membership_id", (req, res) => {
    const { membership_id } = req.params;
    if (!membership_id) return res.status(400).json({ error: "membership_id is required" });

    const sql = "DELETE FROM memberships WHERE membership_id = ?";
    db.query(sql, [membership_id], (err, result) => {
        if (err) return res.status(500).json({ error: "Database error removing member." });
        if (result.affectedRows === 0) return res.status(404).json({ error: "Member not found." });
        res.json({ message: "Member removed successfully." });
    });
});

// 6. STUDENT: View My Club Memberships
router.get("/my-clubs/:username", (req, res) => {
    const { username } = req.params;
    const sql = `
        SELECT 
            m.membership_id,
            m.status, 
            m.joined_date,
            c.id AS club_id,
            c.club_name, 
            c.category, 
            c.description,
            co.head_name,
            co.email AS contact_email,
            co.phone AS contact_phone
        FROM memberships m 
        JOIN clubs c ON m.club_id = c.id
        LEFT JOIN club_contacts co ON c.id = co.id
        WHERE m.username = ?
        ORDER BY m.joined_date DESC`;

    db.query(sql, [username], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error fetching memberships." });
        res.json(results);
    });
});

// 7. FACULTY: Get Club Summary Metrics
router.get("/stats/:club_id", (req, res) => {
    const { club_id } = req.params;
    const sql = `
        SELECT 
            COUNT(CASE WHEN status = 'Pending' THEN 1 END) AS pending_count,
            COUNT(CASE WHEN status = 'Active' THEN 1 END) AS active_count,
            COUNT(CASE WHEN status = 'Rejected' THEN 1 END) AS rejected_count,
            COUNT(*) AS total_applicants
        FROM memberships
        WHERE club_id = ?`;

    db.query(sql, [club_id], (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch club metrics." });
        res.json(results[0] || { pending_count: 0, active_count: 0, rejected_count: 0, total_applicants: 0 });
    });
});

module.exports = router;
