const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function initializeDatabase() {
    console.log('🔄 Initializing MySQL Database for Student Club Management...');

    const host = process.env.DB_HOST || 'localhost';
    const user = process.env.DB_USER || 'root';
    const password = process.env.DB_PASSWORD || 'pranjal28';

    let connection;
    try {
        // 1. Initial connection to MySQL server
        connection = await mysql.createConnection({
            host,
            user,
            password,
            multipleStatements: true,
            charset: 'utf8mb4'
        });
        console.log('✅ Connected to MySQL Server at ' + host);

        // 2. Read and run schema.sql
        const schemaPath = path.join(__dirname, '../database/schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');
        console.log('📄 Executing schema.sql...');
        await connection.query(schemaSql);
        console.log('✅ Schema created successfully!');

        // 3. Read and run sample_data.sql
        const sampleDataPath = path.join(__dirname, '../database/sample_data.sql');
        const sampleDataSql = fs.readFileSync(sampleDataPath, 'utf8');
        console.log('📄 Executing sample_data.sql...');
        await connection.query(sampleDataSql);
        console.log('✅ Sample data seeded successfully!');

        // 4. Verify table counts
        const [clubs] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.clubs');
        const [users] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.users');
        const [events] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.events');
        const [achievements] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.club_achievements');
        const [memberships] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.memberships');
        const [interests] = await connection.query('SELECT COUNT(*) as count FROM student_club_db.club_interests');

        console.log('\n📊 Database Summary (student_club_db):');
        console.log(`   🏛️  Clubs:         ${clubs[0].count}`);
        console.log(`   🏷️  Interest Tags: ${interests[0].count}`);
        console.log(`   🏆  Achievements:  ${achievements[0].count}`);
        console.log(`   📅  Events:        ${events[0].count}`);
        console.log(`   👤  Users:         ${users[0].count}`);
        console.log(`   📋  Memberships:   ${memberships[0].count}`);
        console.log('\n🚀 Database is fully ready!');

    } catch (err) {
        console.error('❌ Error during database initialization:', err.message);
        process.exit(1);
    } finally {
        if (connection) await connection.end();
    }
}

if (require.main === module) {
    initializeDatabase();
}

module.exports = initializeDatabase;
