const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();

// 1. Middleware Configuration
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// 2. Import API Routes
const authRoutes = require("./routes/auth");
const clubsRoute = require("./routes/clubs");
const recommendRoute = require("./routes/recommend");
const chatbotRoute = require("./routes/chatbot");
const membershipRoutes = require("./routes/memberships");

// 3. Mount API Routes
app.use("/api/auth", authRoutes);
app.use("/api/clubs", clubsRoute);
app.use("/api/recommend", recommendRoute);
app.use("/api/chatbot", chatbotRoute);
app.use("/api/memberships", membershipRoutes);

// 4. API Stats Endpoint for Live Dashboard
app.get("/api/stats", (req, res) => {
    const sql = `
        SELECT 
            (SELECT COUNT(*) FROM clubs) AS total_clubs,
            (SELECT COUNT(*) FROM clubs WHERE category = 'Technical') AS technical_clubs,
            (SELECT COUNT(*) FROM clubs WHERE category = 'Cultural') AS cultural_clubs,
            (SELECT COUNT(*) FROM memberships WHERE status = 'Active') AS active_memberships,
            (SELECT COUNT(*) FROM events) AS total_events,
            (SELECT COUNT(DISTINCT interest) FROM club_interests) AS total_interests`;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: "Failed to load system stats." });
        }
        res.json(results[0] || {
            total_clubs: 37,
            technical_clubs: 20,
            cultural_clubs: 17,
            active_memberships: 8,
            total_events: 10,
            total_interests: 25
        });
    });
});

// Root Route Fallback
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("🔥 Server Error:", err.stack);
    res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`\n=================================================`);
        console.log(`🎓 RVCE Student Club Management Portal Running!`);
        console.log(`🌐 Web App:  http://localhost:${PORT}`);
        console.log(`🔌 API Base: http://localhost:${PORT}/api`);
        console.log(`=================================================\n`);
    });
}

module.exports = app;