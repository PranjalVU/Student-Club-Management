const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require('bcrypt');
const saltRounds = 10;

// 1. SIGNUP: Password Hashing + Interests Storage + Non-blocking Webhook
router.post("/signup", async (req, res) => {
    const { username, email, password, role, full_name, interests } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: "Username, email, and password are required." });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const sql = "INSERT INTO users (username, email, password, role, full_name) VALUES (?, ?, ?, ?, ?)";
        db.query(sql, [username.trim(), email.trim(), hashedPassword, role || 'student', full_name || username.trim()], (err, results) => {
            if (err) {
                console.error("❌ Signup Error:", err.message);
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ error: "An account with this username or email already exists." });
                }
                return res.status(500).json({ error: "Database error during registration." });
            }

            const userId = results.insertId;

            // If user provided interests, save them
            if (interests && Array.isArray(interests) && interests.length > 0) {
                const interestValues = interests.map(interest => [userId, interest]);
                const interestSql = "INSERT INTO user_interests (user_id, interest) VALUES ?";

                db.query(interestSql, [interestValues], (err2) => {
                    if (err2) {
                        console.error("❌ Interest Save Error:", err2.message);
                    }

                    // Trigger automation non-blockingly
                    triggerN8nWebhook(username, email, interests);

                    res.status(201).json({
                        message: "Account and interests created successfully!",
                        username,
                        role: role || 'student'
                    });
                });
            } else {
                res.status(201).json({
                    message: "Account created successfully!",
                    username,
                    role: role || 'student'
                });
            }
        });
    } catch (error) {
        console.error("❌ Hashing Error:", error);
        res.status(500).json({ error: "Server error during registration." });
    }
});

// Helper function for n8n webhook with timeout protection
async function triggerN8nWebhook(username, email, interests) {
    if (!email) return;
    const WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || "https://akankshan25.app.n8n.cloud/webhook/my-webhook";

    try {
        if (typeof fetch !== "undefined") {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000);

            await fetch(WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, interests }),
                signal: controller.signal
            }).catch(e => console.log("ℹ️ Webhook notification skipped or timed out"));

            clearTimeout(timeoutId);
        }
    } catch (err) {
        // Silently handle webhook errors
    }
}

// 2. LOGIN: Authenticate against hashed password
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Please enter both username and password." });
    }

    const sql = "SELECT * FROM users WHERE username = ? OR email = ?";
    db.query(sql, [username.trim(), username.trim()], async (err, results) => {
        if (err) {
            console.error("❌ DB Query Error:", err);
            return res.status(500).json({ error: "Database error during login." });
        }

        if (results.length === 0) {
            return res.status(401).json({ error: "Invalid username or password." });
        }

        const user = results[0];

        try {
            let isMatch = false;
            // Support bcrypt hashed passwords
            if (user.password.startsWith('$2b$') || user.password.startsWith('$2a$')) {
                isMatch = await bcrypt.compare(password, user.password);
            } else {
                // Fallback for plain-text legacy passwords if any
                isMatch = (password === user.password);
            }

            if (isMatch) {
                console.log(`✅ Login successful for: ${user.username} (${user.role})`);
                res.json({
                    message: "Login successful",
                    role: user.role,
                    username: user.username,
                    email: user.email,
                    full_name: user.full_name || user.username
                });
            } else {
                res.status(401).json({ error: "Invalid username or password." });
            }
        } catch (compError) {
            console.error("❌ Bcrypt Compare Error:", compError);
            res.status(500).json({ error: "Error verifying credentials." });
        }
    });
});

// 3. GET CURRENT USER PROFILE & INTERESTS
router.get("/profile/:username", (req, res) => {
    const { username } = req.params;

    const userSql = "SELECT id, username, email, role, full_name, created_at FROM users WHERE username = ?";
    db.query(userSql, [username], (err, userResults) => {
        if (err || userResults.length === 0) {
            return res.status(404).json({ error: "User not found." });
        }

        const user = userResults[0];
        const interestSql = "SELECT interest FROM user_interests WHERE user_id = ?";
        db.query(interestSql, [user.id], (err2, interestResults) => {
            const interests = (interestResults || []).map(r => r.interest);
            res.json({
                ...user,
                interests
            });
        });
    });
});

module.exports = router;