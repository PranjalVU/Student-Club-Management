const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
    const { message, username } = req.body;
    if (!message || !message.trim()) {
        return res.status(400).json({ reply: "Please enter a question or query." });
    }

    const rawMsg = message.trim();
    const cleanMsg = rawMsg.toLowerCase().replace(/[?.,!]/g, "").trim();

    // 1. GREETING & GENERAL HELP
    if (['hi', 'hello', 'hey', 'help', 'what can you do', 'start'].includes(cleanMsg)) {
        return res.json({
            reply: `👋 **Welcome to the RVCE Club Assistant!**\n\nI can help you explore clubs, find events, check contact info, and get recommendations. Here are some things you can ask me:\n\n• *"Tell me about Astra Robotics"*\n• *"Who to contact for Coding Club?"*\n• *"What are the upcoming events on campus?"*\n• *"Suggest clubs for AI and robotics"*\n• *"Show all cultural clubs"*\n• *"What clubs have I joined?"*`
        });
    }

    // 2. HOW TO APPLY / JOIN INSTRUCTIONS
    if (cleanMsg.includes("how to apply") || cleanMsg.includes("how to join") || cleanMsg.includes("admission") || cleanMsg.includes("join club")) {
        return res.json({
            reply: `📋 **How to Join a Club at RVCE:**\n\n1. Go to the **Cultural** or **Technical** clubs page.\n2. Click on any club card to view its achievements and details.\n3. Click the **'Apply to Join'** button.\n4. Enter your contact details and submit.\n5. The Faculty Advisor will review your application. You can track your status on the **My Status** page!`
        });
    }

    // 3. PERSONAL ACTIVE CLUBS FOR LOGGED IN USER
    const isActiveReq = cleanMsg.includes("my club") || cleanMsg.includes("my status") || cleanMsg.includes("my membership") || cleanMsg.includes("clubs i joined") || cleanMsg.includes("applied");
    if (isActiveReq) {
        if (!username) {
            return res.json({ reply: "🔒 Please log in to see your personalized club applications and active memberships." });
        }

        const sqlActive = `
            SELECT c.club_name, c.category, m.status, m.joined_date 
            FROM memberships m
            JOIN clubs c ON m.club_id = c.id
            WHERE m.username = ?
            ORDER BY m.joined_date DESC`;

        db.query(sqlActive, [username], (err, results) => {
            if (err) return res.status(500).json({ reply: "Database error fetching memberships." });
            if (results.length === 0) {
                return res.json({ reply: `You haven't applied to any clubs yet! Head over to **Cultural** or **Technical** clubs to apply.` });
            }

            const list = results.map(r => `• **${r.club_name}** (${r.category}) — Status: **${r.status}**`).join('\n');
            return res.json({ reply: `📋 **Your Club Memberships & Applications (${username}):**\n\n${list}` });
        });
        return;
    }

    // 4. ALL UPCOMING CAMPUS EVENTS
    const isGeneralEventReq = (cleanMsg.includes("event") || cleanMsg.includes("workshop") || cleanMsg.includes("schedule") || cleanMsg.includes("upcoming")) && !cleanMsg.includes("of ");
    if (isGeneralEventReq && !cleanMsg.includes("tell me about")) {
        const sqlEvents = `
            SELECT e.event_name, e.event_date, e.venue, e.description, c.club_name
            FROM events e
            JOIN clubs c ON e.club_id = c.id
            ORDER BY e.event_date ASC
            LIMIT 10`;

        db.query(sqlEvents, (err, events) => {
            if (err) return res.status(500).json({ reply: "Database error fetching events." });
            if (events.length === 0) {
                return res.json({ reply: "📅 There are currently no upcoming events scheduled on the campus calendar." });
            }

            const list = events.map(e => `• **${e.event_name}** by *${e.club_name}*\n  📍 ${e.venue} | 🗓️ ${new Date(e.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}\n  ${e.description ? `_${e.description}_` : ''}`).join('\n\n');
            return res.json({ reply: `📅 **Upcoming Events Across RVCE Clubs:**\n\n${list}` });
        });
        return;
    }

    // 5. CATEGORY LISTING (All Cultural or All Technical)
    if (cleanMsg.includes("cultural club") || cleanMsg.includes("cultural teams") || cleanMsg.includes("list cultural")) {
        const sqlCultural = `SELECT club_name, description FROM clubs WHERE category = 'Cultural' ORDER BY club_name ASC`;
        db.query(sqlCultural, (err, rows) => {
            if (err) return res.status(500).json({ reply: "Database error." });
            const list = rows.map(r => `• **${r.club_name}**: ${r.description}`).join('\n');
            return res.json({ reply: `🎭 **RVCE Cultural Clubs (${rows.length} Active):**\n\n${list}` });
        });
        return;
    }

    if (cleanMsg.includes("technical club") || cleanMsg.includes("technical teams") || cleanMsg.includes("tech clubs") || cleanMsg.includes("list technical")) {
        const sqlTech = `SELECT club_name, description FROM clubs WHERE category = 'Technical' ORDER BY club_name ASC`;
        db.query(sqlTech, (err, rows) => {
            if (err) return res.status(500).json({ reply: "Database error." });
            const list = rows.map(r => `• **${r.club_name}**: ${r.description}`).join('\n');
            return res.json({ reply: `💻 **RVCE Technical Clubs (${rows.length} Active):**\n\n${list}` });
        });
        return;
    }

    // 6. INTEREST & DOMAIN-BASED RECOMMENDATIONS
    const isInterestReq = cleanMsg.includes("interest") || cleanMsg.includes("suggest") || cleanMsg.includes("recommend") || cleanMsg.includes("love") || cleanMsg.includes("like ");
    if (isInterestReq) {
        const stopWords = ["interest in", "interested in", "love", "recommend", "suggest", "clubs for", "teams for", "like"];
        let extracted = cleanMsg;
        stopWords.forEach(w => {
            if (extracted.includes(w)) extracted = extracted.split(w).pop();
        });
        const tokens = extracted.split(/,|and|&|\s+/g).map(s => s.trim()).filter(s => s.length > 2);

        if (tokens.length > 0) {
            const likeTerms = tokens.map(t => `%${t}%`);
            const placeholders = likeTerms.map(() => "LOWER(ci.interest) LIKE LOWER(?) OR LOWER(c.club_name) LIKE LOWER(?) OR LOWER(c.description) LIKE LOWER(?)").join(" OR ");
            const allParams = [];
            tokens.forEach(t => allParams.push(`%${t}%`, `%${t}%`, `%${t}%`));

            const sqlInterest = `
                SELECT DISTINCT c.id, c.club_name, c.category, c.description,
                       GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS tags
                FROM clubs c
                LEFT JOIN club_interests ci ON c.club_name = ci.club_name
                WHERE ${placeholders}
                GROUP BY c.id
                LIMIT 6`;

            db.query(sqlInterest, allParams, (err, rows) => {
                if (err) return res.status(500).json({ reply: "Database error." });
                if (rows.length > 0) {
                    const list = rows.map(c => `• **${c.club_name}** (${c.category})\n  📖 ${c.description}\n  🏷️ _Tags: ${c.tags || 'General'}_`).join('\n\n');
                    return res.json({ reply: `🎯 **Top Club Matches for "${extracted.trim()}":**\n\n${list}\n\n👉 *You can apply directly from the Cultural or Technical tabs!*` });
                }
            });
            return;
        }
    }

    // 7. SPECIFIC CLUB SEARCH & MULTI-TABLE DETAILS
    const isContactReq = cleanMsg.includes("contact") || cleanMsg.includes("who") || cleanMsg.includes("whom") || cleanMsg.includes("phone") || cleanMsg.includes("email") || cleanMsg.includes("lead");
    const isAchieveReq = cleanMsg.includes("achievement") || cleanMsg.includes("won") || cleanMsg.includes("award") || cleanMsg.includes("trophy") || cleanMsg.includes("record");
    const isEventReq = cleanMsg.includes("event") || cleanMsg.includes("workshop") || cleanMsg.includes("happen") || cleanMsg.includes("date");

    const cleanKeywords = cleanMsg
        .replace(/who to contact for/g, "")
        .replace(/tell me about/g, "")
        .replace(/details of/g, "")
        .replace(/achievements of/g, "")
        .replace(/events of/g, "")
        .replace(/what is/g, "")
        .replace(/contact/g, "")
        .replace(/club/g, "")
        .trim();

    const sqlClub = `
        SELECT c.id, c.club_name, c.category, c.description, 
               COALESCE(a.achievement_text, 'Milestones coming soon.') AS achievements,
               co.head_name, co.phone, co.email,
               GROUP_CONCAT(DISTINCT CONCAT('• ', e.event_name, ' (', DATE_FORMAT(e.event_date, '%b %d, %Y'), ' at ', e.venue, ')') SEPARATOR '\n') AS upcoming_events,
               GROUP_CONCAT(DISTINCT ci.interest SEPARATOR ', ') AS tags
        FROM clubs c
        LEFT JOIN club_achievements a ON c.id = a.id
        LEFT JOIN club_contacts co ON c.id = co.id
        LEFT JOIN events e ON c.id = e.club_id
        LEFT JOIN club_interests ci ON c.club_name = ci.club_name
        WHERE LOWER(c.club_name) LIKE LOWER(?) OR LOWER(c.description) LIKE LOWER(?)
        GROUP BY c.id
        LIMIT 1`;

    db.query(sqlClub, [`%${cleanKeywords}%`, `%${cleanKeywords}%`], (err, results) => {
        if (err) return res.status(500).json({ reply: "Database error looking up club details." });

        if (results.length === 0) {
            return res.json({
                reply: `🤔 I couldn't find a club matching **"${rawMsg}"**.\n\nTry asking about popular teams like **Ashwa Racing**, **Alaap**, **Astra Robotics**, **Coding Club**, **Team Chimera**, or **TEDxRVCE**!`
            });
        }

        const c = results[0];

        if (isContactReq) {
            return res.json({
                reply: `👤 **Coordinator Contact for ${c.club_name}:**\n\n• **Lead:** ${c.head_name || "Student Coordinator"}\n• 📧 **Email:** ${c.email || "club@rvce.edu.in"}\n• 📞 **Phone:** ${c.phone || "N/A"}`
            });
        }

        if (isAchieveReq) {
            return res.json({
                reply: `🏆 **Major Achievements — ${c.club_name}:**\n\n${c.achievements || "Milestones coming soon."}`
            });
        }

        if (isEventReq) {
            return res.json({
                reply: `📅 **Upcoming Events — ${c.club_name}:**\n\n${c.upcoming_events || "No upcoming events scheduled at this moment."}`
            });
        }

        return res.json({
            reply: `🏛️ **${c.club_name}** (${c.category} Club)\n\n📖 **Overview:**\n${c.description}\n\n🏆 **Key Achievements:**\n${c.achievements}\n\n👤 **Contact:** ${c.head_name || "Coordinator"} (${c.email || "club@rvce.edu.in"} | ${c.phone || "N/A"})\n\n📅 **Events:**\n${c.upcoming_events || "None scheduled currently"}`
        });
    });
});

module.exports = router;
