const express = require("express");
const router = express.Router();
const db = require("../db");

// POST: Recommend Clubs based on selected interests
router.post("/", (req, res) => {
    const { interests } = req.body;

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
        return res.status(400).json({ error: "Please select at least one interest." });
    }

    const cleanInterests = interests.map(i => i.trim()).filter(Boolean);
    if (cleanInterests.length === 0) {
        return res.status(400).json({ error: "Invalid interest list provided." });
    }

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
            GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS matched_interests,
            COUNT(DISTINCT ci.interest) AS match_count,
            (SELECT GROUP_CONCAT(DISTINCT ci2.interest SEPARATOR ', ') FROM club_interests ci2 WHERE ci2.club_name = c.club_name) AS all_interests
        FROM clubs c
        JOIN club_interests ci ON c.club_name = ci.club_name
        LEFT JOIN club_achievements a ON c.id = a.id
        LEFT JOIN club_contacts co ON c.id = co.id
        WHERE ci.interest IN (?)
        GROUP BY c.id
        ORDER BY match_count DESC, c.club_name ASC`;

    db.query(sql, [cleanInterests], (err, results) => {
        if (err) {
            console.error("❌ Recommendation Error:", err.message);
            return res.status(500).json({ error: "Database error computing recommendations." });
        }

        const totalSelected = cleanInterests.length;
        const formattedResults = results.map(club => {
            const matchScore = Math.min(100, Math.round((club.match_count / totalSelected) * 100));
            return {
                ...club,
                match_score: matchScore,
                matched_tags: club.matched_interests ? club.matched_interests.split(', ') : []
            };
        });

        res.json(formattedResults);
    });
});

module.exports = router;