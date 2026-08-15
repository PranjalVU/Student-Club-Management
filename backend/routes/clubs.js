const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. GET ALL CLUBS (Supports search, category filter, and interest filter)
router.get("/", (req, res) => {
    const { category, search, interest } = req.query;

    let sql = `
        SELECT 
            c.id, 
            c.club_name, 
            c.category, 
            c.description, 
            c.created_at,
            COALESCE(a.achievement_text, 'Milestones coming soon.') AS achievement_text,
            co.head_name, 
            co.email AS contact_email, 
            co.phone AS contact_phone,
            GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS interests,
            COUNT(DISTINCT m.membership_id) AS active_members
        FROM clubs c
        LEFT JOIN club_achievements a ON c.id = a.id
        LEFT JOIN club_contacts co ON c.id = co.id
        LEFT JOIN club_interests ci ON c.club_name = ci.club_name
        LEFT JOIN memberships m ON c.id = m.club_id AND m.status = 'Active'
        WHERE 1=1
    `;

    const params = [];

    if (category) {
        sql += ` AND LOWER(c.category) = LOWER(?)`;
        params.push(category);
    }

    if (search) {
        sql += ` AND (LOWER(c.club_name) LIKE LOWER(?) OR LOWER(c.description) LIKE LOWER(?))`;
        params.push(`%${search}%`, `%${search}%`);
    }

    if (interest) {
        sql += ` AND LOWER(ci.interest) = LOWER(?)`;
        params.push(interest);
    }

    sql += ` GROUP BY c.id ORDER BY c.club_name ASC`;

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error("❌ Error fetching clubs:", err.message);
            return res.status(500).json({ error: "Failed to fetch clubs from database." });
        }
        res.json(results);
    });
});

// 2. GET CLUBS BY CATEGORY (Convenience endpoint)
router.get("/category/:category", (req, res) => {
    const category = req.params.category;
    const sql = `
        SELECT 
            c.id, 
            c.club_name, 
            c.category, 
            c.description,
            COALESCE(a.achievement_text, 'Milestones coming soon.') AS achievement_text,
            co.head_name, 
            co.email AS contact_email, 
            co.phone AS contact_phone,
            GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS interests,
            COUNT(DISTINCT m.membership_id) AS active_members
        FROM clubs c
        LEFT JOIN club_achievements a ON c.id = a.id
        LEFT JOIN club_contacts co ON c.id = co.id
        LEFT JOIN club_interests ci ON c.club_name = ci.club_name
        LEFT JOIN memberships m ON c.id = m.club_id AND m.status = 'Active'
        WHERE LOWER(c.category) = LOWER(?)
        GROUP BY c.id
        ORDER BY c.club_name ASC`;

    db.query(sql, [category], (err, results) => {
        if (err) {
            console.error("❌ Category Fetch Error:", err);
            return res.status(500).json({ error: "Database query failed" });
        }
        res.json(results);
    });
});

// 3. GET SINGLE CLUB DETAILS (with events, achievements, contacts, interests)
router.get("/detail/:id", (req, res) => {
    const clubId = req.params.id;

    const clubSql = `
        SELECT 
            c.*, 
            COALESCE(a.achievement_text, '') AS achievement_text,
            co.head_name, 
            co.email AS contact_email, 
            co.phone AS contact_phone,
            GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS interests
        FROM clubs c
        LEFT JOIN club_achievements a ON c.id = a.id
        LEFT JOIN club_contacts co ON c.id = co.id
        LEFT JOIN club_interests ci ON c.club_name = ci.club_name
        WHERE c.id = ?
        GROUP BY c.id`;

    db.query(clubSql, [clubId], (err, clubRows) => {
        if (err || clubRows.length === 0) {
            return res.status(404).json({ error: "Club not found." });
        }

        const club = clubRows[0];
        const eventSql = `SELECT * FROM events WHERE club_id = ? ORDER BY event_date ASC`;
        db.query(eventSql, [clubId], (err2, eventRows) => {
            club.events = eventRows || [];
            res.json(club);
        });
    });
});

// 4. GET EVENTS BY CLUB ID
router.get("/events/:clubId", (req, res) => {
    const clubId = req.params.clubId;
    const sql = `SELECT event_id, event_name, venue, event_date, description FROM events WHERE club_id = ? ORDER BY event_date ASC`;
    db.query(sql, [clubId], (err, results) => {
        if (err) return res.status(500).json({ error: "Event fetch failed" });
        res.json(results);
    });
});

// 5. GET ACHIEVEMENTS BY CLUB ID
router.get("/achievements/:clubId", (req, res) => {
    const clubId = req.params.clubId;
    const sql = `SELECT achievement_text FROM club_achievements WHERE id = ?`;
    db.query(sql, [clubId], (err, results) => {
        if (err) return res.status(500).json({ error: "Achievement fetch failed" });
        if (results.length === 0) return res.json({ achievement_text: "" });
        res.json(results[0]);
    });
});

// 6. POST NEW EVENT
router.post("/events/add", (req, res) => {
    const { club_id, event_name, event_date, venue, description } = req.body;
    if (!club_id || !event_name || !event_date) {
        return res.status(400).json({ error: "Required event fields are missing (club_id, event_name, event_date)." });
    }

    const sql = `INSERT INTO events (club_id, event_name, event_date, venue, description) VALUES (?, ?, ?, ?, ?)`;
    db.query(sql, [club_id, event_name, event_date, venue || 'RVCE Campus', description || ''], (err, result) => {
        if (err) {
            console.error("❌ Event Insert Error:", err);
            return res.status(500).json({ error: "Database insertion failed." });
        }
        res.json({ message: "Event scheduled successfully!", event_id: result.insertId });
    });
});

// 7. DELETE EVENT
router.delete("/events/:eventId", (req, res) => {
    const eventId = req.params.eventId;
    const sql = `DELETE FROM events WHERE event_id = ?`;
    db.query(sql, [eventId], (err, result) => {
        if (err) return res.status(500).json({ error: "Failed to delete event." });
        if (result.affectedRows === 0) return res.status(404).json({ error: "Event not found." });
        res.json({ message: "Event deleted successfully." });
    });
});

// 8. UPDATE ACHIEVEMENTS (Atomic Upsert)
router.post("/achievements", (req, res) => {
    const { club_id, achievement_text } = req.body;
    if (!club_id) return res.status(400).json({ error: "club_id is required" });

    const sql = `
        INSERT INTO club_achievements (id, achievement_text) 
        VALUES (?, ?) 
        ON DUPLICATE KEY UPDATE achievement_text = VALUES(achievement_text)`;

    db.query(sql, [club_id, (achievement_text || "").trim()], (err) => {
        if (err) return res.status(500).json({ error: "Upsert failed" });
        res.json({ message: "Achievements updated successfully!" });
    });
});

// 9. ADMIN: CREATE CLUB (Transaction across clubs, achievements, contacts, interests)
router.post("/manage", (req, res) => {
    const { club_name, category, description, achievement_text, head_name, email, phone, interests } = req.body;
    if (!club_name || !category || !description) {
        return res.status(400).json({ error: "club_name, category, and description are required" });
    }

    db.getConnection((err, conn) => {
        if (err) return res.status(500).json({ error: "Database connection failed" });

        conn.beginTransaction(err => {
            if (err) {
                conn.release();
                return res.status(500).json({ error: "Failed to start transaction" });
            }

            const insertClubSql = `INSERT INTO clubs (club_name, category, description) VALUES (?, ?, ?)`;
            conn.query(insertClubSql, [club_name.trim(), category, description.trim()], (err, result) => {
                if (err) {
                    return conn.rollback(() => {
                        conn.release();
                        if (err.code === 'ER_DUP_ENTRY') {
                            return res.status(409).json({ error: "A club with this name already exists." });
                        }
                        res.status(500).json({ error: "Club creation failed: " + err.message });
                    });
                }

                const clubId = result.insertId;
                const insertAchSql = `INSERT INTO club_achievements (id, achievement_text) VALUES (?, ?)`;
                const insertContactSql = `INSERT INTO club_contacts (id, head_name, email, phone) VALUES (?, ?, ?, ?)`;

                conn.query(insertAchSql, [clubId, achievement_text || "Milestones coming soon!"], (err) => {
                    if (err) {
                        return conn.rollback(() => {
                            conn.release();
                            res.status(500).json({ error: "Achievement init failed" });
                        });
                    }

                    conn.query(insertContactSql, [clubId, head_name || "Student Coordinator", email || "club@rvce.edu.in", phone || "+91 9876543210"], (err) => {
                        if (err) {
                            return conn.rollback(() => {
                                conn.release();
                                res.status(500).json({ error: "Contact init failed" });
                            });
                        }

                        // Insert interest tags if provided
                        if (interests && Array.isArray(interests) && interests.length > 0) {
                            const interestRows = interests.map(i => [club_name.trim(), i.trim()]);
                            const insertIntSql = `INSERT INTO club_interests (club_name, interest) VALUES ?`;
                            conn.query(insertIntSql, [interestRows], (err) => {
                                if (err) {
                                    return conn.rollback(() => {
                                        conn.release();
                                        res.status(500).json({ error: "Interests init failed" });
                                    });
                                }

                                conn.commit(err => {
                                    conn.release();
                                    if (err) return res.status(500).json({ error: "Commit failed" });
                                    res.status(201).json({ message: "Club registered successfully!", club_id: clubId });
                                });
                            });
                        } else {
                            conn.commit(err => {
                                conn.release();
                                if (err) return res.status(500).json({ error: "Commit failed" });
                                res.status(201).json({ message: "Club registered successfully!", club_id: clubId });
                            });
                        }
                    });
                });
            });
        });
    });
});

// 10. ADMIN: DELETE CLUB BY ID OR NAME (Cascading clean-up)
router.delete("/:identifier", (req, res) => {
    const { identifier } = req.params;
    if (!identifier) return res.status(400).json({ error: "Club identifier is required." });

    const isNumeric = !isNaN(identifier);
    const findSql = isNumeric ? `SELECT id, club_name FROM clubs WHERE id = ?` : `SELECT id, club_name FROM clubs WHERE LOWER(club_name) = LOWER(?)`;

    db.query(findSql, [identifier], (err, results) => {
        if (err) return res.status(500).json({ error: "Lookup failed" });
        if (results.length === 0) return res.status(404).json({ error: "Club not found." });

        const club = results[0];
        const deleteSql = `DELETE FROM clubs WHERE id = ?`;
        db.query(deleteSql, [club.id], (err2, result) => {
            if (err2) return res.status(500).json({ error: "Deletion failed: " + err2.message });

            // Also clean up interest table by name
            db.query(`DELETE FROM club_interests WHERE LOWER(club_name) = LOWER(?)`, [club.club_name], () => {});

            res.json({ message: `Club '${club.club_name}' deleted successfully.` });
        });
    });
});

module.exports = router;
