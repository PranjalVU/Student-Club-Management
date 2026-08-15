-- =========================================================
-- STUDENT CLUB MANAGEMENT & RECOMMENDATION SYSTEM
-- Comprehensive Seed Data for All 37+ RVCE Clubs & Demo Users
-- =========================================================

USE student_club_db;

-- 1. SEED DEMO USERS (Passwords are bcrypt hashed)
-- student123: $2b$10$A6TMIf5APW9hq1OeY.w7MevaKmaiiBqHjx8TpOQU9UM1Qh.Oe0qXK
-- faculty123: $2b$10$pvkrW7bUT75o4vt3a5bLp.eNoGAsbtO8UrOcfvbOt1XafQxefGDda
-- admin123:   $2b$10$8bBjO/ptwf50Ha.zscGAzutREX.RRJIp0Il.paH8gO07kXPp8kttC
INSERT INTO users (username, email, password, role, full_name) VALUES
('demo_student', 'student@rvce.edu.in', '$2b$10$A6TMIf5APW9hq1OeY.w7MevaKmaiiBqHjx8TpOQU9UM1Qh.Oe0qXK', 'student', 'Akash Sharma'),
('demo_faculty', 'faculty@rvce.edu.in', '$2b$10$pvkrW7bUT75o4vt3a5bLp.eNoGAsbtO8UrOcfvbOt1XafQxefGDda', 'faculty', 'Dr. Ramesh Babu'),
('demo_admin',   'admin@rvce.edu.in',   '$2b$10$8bBjO/ptwf50Ha.zscGAzutREX.RRJIp0Il.paH8gO07kXPp8kttC', 'admin',   'System Administrator'),
('pranjal28',    'pranjal@rvce.edu.in', '$2b$10$A6TMIf5APW9hq1OeY.w7MevaKmaiiBqHjx8TpOQU9UM1Qh.Oe0qXK', 'student', 'Pranjal Vishal Usulkar'),
('akankshan25',  'akanksha@rvce.edu.in','$2b$10$A6TMIf5APW9hq1OeY.w7MevaKmaiiBqHjx8TpOQU9UM1Qh.Oe0qXK', 'student', 'Akanksha N')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- 2. SEED USER INTERESTS
INSERT INTO user_interests (user_id, interest) VALUES
(1, 'Coding'), (1, 'Robotics'), (1, 'AI'), (1, 'Aerospace'),
(4, 'Web Development'), (4, 'Coding'), (4, 'Music'), (4, 'Debate'),
(5, 'Machine Learning'), (5, 'Cloud Computing'), (5, 'Dance'), (5, 'Photography')
ON DUPLICATE KEY UPDATE interest = VALUES(interest);

-- 3. SEED CLUBS
INSERT INTO clubs (id, club_name, category, description) VALUES
(1, 'Accelerate', 'Technical', 'Innovation club focused on hackathons, bootcamps, and rapid prototyping of hardware & software.'),
(2, 'ACM RVCE', 'Technical', 'Official student chapter of Association for Computing Machinery fostering algorithmic problem solving and open source development.'),
(3, 'Alaap', 'Cultural', 'The premier official music club of RVCE fostering vocal, instrumental, classical, and western band talent across all genres.'),
(4, 'Anoraniya', 'Technical', 'Quantum Technology Club exploring quantum computing algorithms, cryptography, and quantum mechanics fundamentals.'),
(5, 'Ashwa Racing', 'Technical', 'World-renowned Formula Student combustion racing team designing, fabricating, and testing high-performance formula racecars.'),
(6, 'Astra Robotics', 'Technical', 'Premier robotics research club advancing autonomous mobile robots, computer vision, manipulation, and humanoid systems.'),
(7, 'Bookworm club', 'Cultural', 'Vibrant literary and book lovers club organizing reading circles, author dialogues, poetry, and creative writing workshops.'),
(8, 'CARV English', 'Cultural', 'Premier English theatrical troupe of RVCE fostering stage acting, scriptwriting, voice modulation, and dramatic performances.'),
(9, 'CARV Hindi', 'Cultural', 'Hindi Drama Club of RVCE dedicated to social awareness, nukkad natak (street plays), and creative theatrical storytelling.'),
(10, 'Coding Club', 'Technical', 'Promoting campus-wide coding culture through weekly contests, data structures & algorithms bootcamps, and web engineering.'),
(11, 'CubeX', 'Cultural', 'Student club dedicated to the art and sport of Speedcubing, Rubik\'s cube algorithms, and competitive speedsolving.'),
(12, 'DebSoc', 'Cultural', 'The official Debate Society focusing on parliamentary debates, Model United Nations (MUN), oratory, and critical argumentation.'),
(13, 'Dhruva', 'Technical', 'The official Astronomy and Astrophysics club of RVCE exploring planetary observations, deep-sky cosmology, and astrophotography.'),
(14, 'E-Cell', 'Cultural', 'Student-driven entrepreneurship hub igniting startup passion, incubation, angel investor pitches, and E-Summit conferences.'),
(15, 'Evoke', 'Cultural', 'Official fashion society celebrating contemporary fashion design, runway modeling, creative styling, and wearable art.'),
(16, 'F/6.3 Photography', 'Cultural', 'Photography and cinematography community capturing campus life, visual storytelling, darkroom arts, and digital photo editing.'),
(17, 'Footprints', 'Cultural', 'Premier dance club of RVCE with specialized western hip-hop, classical, contemporary, and fusion dance championship teams.'),
(18, 'Frequency Club', 'Technical', 'Technical innovation hub fostering embedded systems, IoT sensors, PCB design, and cross-domain engineering hardware.'),
(19, 'GDG RVCE', 'Technical', 'Google Developer Groups on Campus focusing on Flutter, Android, Google Cloud Platform, TensorFlow, and modern software stacks.'),
(20, 'Ham Club', 'Technical', 'Amateur radio and wireless communication club exploring RF engineering, satellite tracking, antennas, and emergency radio networks.'),
(21, 'Kannada CARV', 'Cultural', 'Official Kannada theatre troupe specializing in Center Stage proscenium plays, Mad Ads, and impactful street drama.'),
(22, 'Project Garuda', 'Technical', 'The Super Mileage Club of RVCE building ultra-fuel-efficient, aerodynamic prototype vehicles for Shell Eco-marathon.'),
(23, 'Project Jatayu', 'Technical', 'Autonomous UAV (unmanned aerial vehicle) and drone team focused on search-and-rescue, AI path planning, and computer vision.'),
(24, 'RAAG', 'Cultural', 'Youth and cultural festivity club organizing RVCE Ethnic Day, 8th Mile cultural extravaganza, DJ nights, and college spirit.'),
(25, 'Rotaract Club', 'Cultural', 'Youth wing of Rotary International dedicated to community service, blood donation drives, environmental literacy, and leadership.'),
(26, 'RV QuizCorp', 'Cultural', 'Official quizzing club of RVCE renowned nationwide for hosting high-octane general, business, pop culture, and tech quizzes.'),
(27, 'Sattva', 'Cultural', 'Visual fine arts community dedicated to oil painting, charcoal sketching, murals, origami, and canvas exhibitions.'),
(28, 'SPARK', 'Technical', 'IUCEE Student Chapter dedicated to transformative engineering pedagogy, leadership development, and knowledge sharing.'),
(29, 'Studio Zero', 'Cultural', 'Filmmaking club of RVCE for short films, docudramas, video editing, script directing, and cinematic festival submissions.'),
(30, 'Team Antariksh', 'Technical', 'Space technology club designing nanosatellites, sound rockets, payload telemetry, and Mars rover prototypes.'),
(31, 'Team Chimera', 'Technical', 'Formula Student Electric racecar team designing high-voltage custom battery packs, regenerative braking, and electric powertrains.'),
(32, 'Team Chitrak', 'Technical', 'Electric motorcycle design and fabrication team pushing the boundaries of two-wheeler EV dynamics and telemetry.'),
(33, 'Team Helios Racing', 'Technical', 'Off-road motorsports engineering team building rugged All-Terrain Vehicles (ATVs) for BAJA SAE international competitions.'),
(34, 'Team KRUSHI', 'Technical', 'Multidisciplinary team creating technology-driven agricultural solutions, automated harvesters, and smart irrigation drones.'),
(35, 'TEDxRVCE', 'Cultural', 'Independently organized TED event at RVCE bringing world-class thinkers, innovators, and changemakers to campus.'),
(36, 'Vyoma', 'Technical', 'Aero-design team and NASA Systems Engineering Award winner specializing in fixed-wing UAVs and micro-aerial vehicles.'),
(37, 'Women in Cloud', 'Technical', 'Socio-technical community empowering women engineers in cloud architecture, DevOps, open source, and cybersecurity.')
ON DUPLICATE KEY UPDATE club_name = VALUES(club_name), category = VALUES(category), description = VALUES(description);

-- 4. SEED CLUB INTERESTS (Domain mapping for recommendations)
INSERT INTO club_interests (club_name, interest) VALUES
('Accelerate', 'Coding'), ('Accelerate', 'Web Development'), ('Accelerate', 'Entrepreneurship'), ('Accelerate', 'AI'),
('ACM RVCE', 'Coding'), ('ACM RVCE', 'Web Development'), ('ACM RVCE', 'Machine Learning'), ('ACM RVCE', 'Cloud Computing'),
('Alaap', 'Music'), ('Alaap', 'Event Management'),
('Anoraniya', 'Quantum Computing'), ('Anoraniya', 'AI'), ('Anoraniya', 'Astronomy'),
('Ashwa Racing', 'Aerospace'), ('Ashwa Racing', 'Robotics'), ('Ashwa Racing', 'Leadership'),
('Astra Robotics', 'Robotics'), ('Astra Robotics', 'AI'), ('Astra Robotics', 'Coding'), ('Astra Robotics', 'Machine Learning'),
('Bookworm club', 'Debate'), ('Bookworm club', 'Social Awareness'),
('CARV English', 'Acting'), ('CARV English', 'Leadership'), ('CARV English', 'Event Management'),
('CARV Hindi', 'Acting'), ('CARV Hindi', 'Social Awareness'), ('CARV Hindi', 'Community Service'),
('Coding Club', 'Coding'), ('Coding Club', 'Web Development'), ('Coding Club', 'Cloud Computing'),
('CubeX', 'Leadership'), ('CubeX', 'Coding'),
('DebSoc', 'Debate'), ('DebSoc', 'Leadership'), ('DebSoc', 'Public Policy'),
('Dhruva', 'Astronomy'), ('Dhruva', 'Aerospace'), ('Dhruva', 'Rocketry'),
('E-Cell', 'Entrepreneurship'), ('E-Cell', 'Leadership'), ('E-Cell', 'Public Policy'),
('Evoke', 'Fashion'), ('Evoke', 'Event Management'),
('F/6.3 Photography', 'Photography'), ('F/6.3 Photography', 'Film Making'),
('Footprints', 'Dance'), ('Footprints', 'Event Management'),
('Frequency Club', 'Robotics'), ('Frequency Club', 'Cloud Computing'), ('Frequency Club', 'Coding'),
('GDG RVCE', 'Web Development'), ('GDG RVCE', 'Cloud Computing'), ('GDG RVCE', 'AI'), ('GDG RVCE', 'Machine Learning'),
('Ham Club', 'HAM Radio'), ('Ham Club', 'Astronomy'), ('Ham Club', 'Aerospace'),
('Kannada CARV', 'Acting'), ('Kannada CARV', 'Social Awareness'),
('Project Garuda', 'Aerospace'), ('Project Garuda', 'Robotics'),
('Project Jatayu', 'Aerospace'), ('Project Jatayu', 'Robotics'), ('Project Jatayu', 'AI'),
('RAAG', 'Music'), ('RAAG', 'Dance'), ('RAAG', 'Event Management'),
('Rotaract Club', 'Community Service'), ('Rotaract Club', 'Teaching'), ('Rotaract Club', 'Plantation'), ('Rotaract Club', 'Leadership'),
('RV QuizCorp', 'Debate'), ('RV QuizCorp', 'Coding'), ('RV QuizCorp', 'Astronomy'),
('Sattva', 'Painting'), ('Sattva', 'Sketching'), ('Sattva', 'Crochet'),
('SPARK', 'Teaching'), ('SPARK', 'Leadership'), ('SPARK', 'Public Policy'),
('Studio Zero', 'Film Making'), ('Studio Zero', 'Photography'), ('Studio Zero', 'Acting'),
('Team Antariksh', 'Rocketry'), ('Team Antariksh', 'Aerospace'), ('Team Antariksh', 'Astronomy'),
('Team Chimera', 'Robotics'), ('Team Chimera', 'Coding'), ('Team Chimera', 'Leadership'),
('Team Chitrak', 'Robotics'), ('Team Chitrak', 'Leadership'),
('Team Helios Racing', 'Robotics'), ('Team Helios Racing', 'Aerospace'),
('Team KRUSHI', 'Robotics'), ('Team KRUSHI', 'Plantation'), ('Team KRUSHI', 'AI'),
('TEDxRVCE', 'Public Policy'), ('TEDxRVCE', 'Leadership'), ('TEDxRVCE', 'Event Management'),
('Vyoma', 'Aerospace'), ('Vyoma', 'Rocketry'), ('Vyoma', 'Robotics'),
('Women in Cloud', 'Cloud Computing'), ('Women in Cloud', 'Coding'), ('Women in Cloud', 'AI');

-- 5. SEED CLUB ACHIEVEMENTS
INSERT INTO club_achievements (id, achievement_text) VALUES
(1, '• Winner of Smart India Hackathon 2024\n• 1st Place in HackRV Inter-College Hackathon\n• Incubated 4 student tech startups in 2025'),
(2, '• Global Finalist at ACM ICPC Regionals 2024\n• Hosted Asia\'s largest Collegiate Hackathon with 1200+ participants\n• 15+ Open Source Contributions accepted in GSoC 2025'),
(3, '• Best Collegiate Band Award at Waves BITS Goa 2024\n• 1st Place Western Vocals at Saarang IIT Madras\n• Released 2 Original Campus Music Tracks on Spotify with 50K+ streams'),
(4, '• Selected for IBM Quantum Challenge Excellence Track 2024\n• Published 3 Quantum Algorithm papers in IEEE Quantum Week\n• Conducted Quantum Hardware Simulation Workshop with Qiskit'),
(5, '• Overall Champions at Formula Bharat 2024 (Combustion Category)\n• 2nd Place in Endurance Race at Formula Student Germany (Hockenheimring)\n• Fastest 0-100 km/h acceleration award in Indian Collegiate Motorsports'),
(6, '• 1st Prize in Autonomous Maze Solver at Techfest IIT Bombay 2024\n• Winner of University Rover Challenge South Asia Qualifier\n• Developed AI Robotic Arm for Assistive Healthcare with RVCE Labs'),
(7, '• Organized 10-day Annual RV Book Fest with over 5,000 visitors\n• Hosted 12 Author Interactive Masterclasses including Booker Prize nominees\n• Published 4th Edition of RV Student Anthology "The RV Chronicles"'),
(8, '• Best Play & Best Director at Mood Indigo IIT Bombay Theatre Fest 2024\n• Staged 6 sell-out proscenium productions at Ranga Shankara\n• Won 1st Prize in Street Play at National Youth Festival'),
(9, '• 1st Place in National Street Play Competition (Nukkad Natak) at Rendezvous IIT Delhi\n• Special Jury Award for Social Awareness on Mental Health\n• Staged acclaimed play "Court Martial" at Chowdiah Memorial Hall'),
(10, '• 100+ members placed in Top Tier-1 Tech Giants (Google, Microsoft, Amazon)\n• 5 teams in Top 50 of Google Hash Code & LeetCode Biweekly\n• Hosted 24-Hour CodeWars with 800+ active coders'),
(11, '• National Record for Fastest 3x3 Rubik\'s Cube Solve (4.12s) by club member\n• Hosted WCA (World Cube Association) Certified Championship at RVCE\n• Trained 300+ school students in speedsolving techniques'),
(12, '• Winners of Parliamentary Debate at Harvard National MUN (Asia Track)\n• Best Delegation Award at St. Stephen\'s College National Debate 2024\n• Organized RVCE National Parliamentary Debate (RVPD) with 64 teams'),
(13, '• Discovered 2 Near-Earth Asteroid Candidates in Pan-STARRS Data Collaboration\n• Organized All-Night Messier Marathon Skygazing at Gauribidanur Observatory\n• Hosted ISRO Scientist Guest Lecture Series on Chandrayaan-3 & Aditya-L1'),
(14, '• Hosted E-Summit 2025 with ₹10 Lakhs seed funding pool\n• Facilitated 6 successful angel funding rounds for student startups\n• Partnered with NSRCEL IIM Bangalore for venture mentorship'),
(15, '• 1st Place at National Fashion Show Mood Indigo IIT Bombay\n• Featured in Vogue India Youth Talent Spotlight 2024\n• Pioneer in Upcycled and Zero-Waste Eco-Fashion on Runway'),
(16, '• Winner of National Geographic Student Photography Grant 2024\n• Official Media Partner for all RVCE Cultural & Technical Megafests\n• Curated "Lens & Light" Photo Exhibition at Karnataka Chitrakala Parishath'),
(17, '• Mega Champions at Alcheringa IIT Guwahati & Saarang IIT Madras\n• 1st Place in Western Mega-Crew Dance Battle at Waves BITS Goa\n• Represented India at World Hip Hop Dance Championship Qualifiers'),
(18, '• Winner of Texas Instruments Innovation Challenge 2024\n• Developed Smart Solar Campus Energy Monitor IoT Network\n• Filed 2 Patents for Low-Power Wearable Health Trackers'),
(19, '• Ranked #1 Google Developer Student Club in Karnataka Chapter\n• Trained 1500+ students on Generative AI & Google Cloud Platform\n• Hosted Solution Challenge Hackathon with Google Developer Experts'),
(20, '• Established RVCE Satellite Ground Station tracking NOAA and ISS weather passes\n• Certified 45 student members with Government Amateur Radio Licenses (HAM)\n• Deployed Emergency Radio Mesh during Disaster Response drills'),
(21, '• 1st Prize in State Level Kannada Nataka Spardhe 2024\n• Staged acclaimed historical Kannada drama "Tughlaq" to standing ovation\n• Received Rajyotsava Youth Theatre Excellence Recognition'),
(22, '• Record 820 km/litre Super Mileage Run at Shell Eco-marathon Asia-Pacific\n• 1st in Technical Inspection and Safety Standards at Sepang Circuit\n• Best Carbon-Fiber Monocoque Aerodynamic Chassis Award'),
(23, '• 1st Place in Autonomous Navigation at SUAS (Student Unmanned Aerial Systems) USA\n• Deployed Flood Relief Surveillance UAV with NDRF Karnataka\n• Integrated Real-Time Edge AI Target Detection on Fixed-Wing Drones'),
(24, '• Successfully organized 8th Mile Megafest hosting 20,000+ footfalls\n• Raised ₹5 Lakhs for charity through Mega Campus DJ Night & Concerts\n• Curated the Grand RVCE Traditional Ethnic Day celebration'),
(25, '• Collected 1,200+ units of blood in Annual Megadrive with Red Cross\n• Planted 5,000 saplings in Bangalore Green Corridor Initiative\n• Recognized as Outstanding Rotaract Club in RI District 3190'),
(26, '• Champions of Tata Crucible Campus Quiz National Finals 2024\n• 1st Place at BITS Pilani Quark National Quiz\n• Hosted Under the Peepal Tree (UTPT) - Asia\'s Largest Annual College Quiz Fest'),
(27, '• Created 150-foot campus wall mural celebrating Karnataka heritage\n• 1st Place in Live Canvas Painting at Rendezvous IIT Delhi\n• Conducted Art Therapy and Mandala workshops for 400+ attendees'),
(28, '• Awarded Best IUCEE Student Chapter in South India 2024\n• Organized Global Grand Challenges Student Colloquium\n• Conducted Peer-to-Peer Engineering Mentorship for 600+ Freshmen'),
(29, '• Best Short Film Award at Bangalore International Short Film Festival (BISFF)\n• Official Selection at Mumbai Film Festival Youth Showcase\n• Produced official RVCE Corporate Ad and 10+ campus documentaries'),
(30, '• Launch of 3U CubeSat Payload aboard ISRO PS4 Orbital Platform\n• 2nd Place at European Rover Challenge (ERC) Poland in Mars Rover Category\n• Developed Indigenous Hybrid Rocket Engine reaching 3km apogee'),
(31, '• 1st Place in Formula Bharat Electric Category 2024\n• Best High-Voltage Powertrain Design and BMS Safety Architecture\n• Top 10 World Ranking at Formula Student UK (Silverstone Circuit)'),
(32, '• 1st Place in National Electric Two-Wheeler Innovation Cup\n• Developed Fast-Charging Liquid Cooled Battery System\n• Reached 140 km/h top speed on test track with custom torque vectoring'),
(33, '• Overall 2nd in BAJA SAE India Off-Road Challenge\n• Winner of Best Suspension Design and Hill Climb Test in Ropar\n• Engineered custom 4WD transfer case for rocky terrain endurance'),
(34, '• 1st Prize in AgTech Innovation Summit for Autonomous Seed Sower\n• Deployed IoT Smart Soil & Moisture Sensor network across 10 Karnataka villages\n• Received NABARD Technology Innovation Grant for Farmer Upliftment'),
(35, '• Curated TEDxRVCE with 12 Renowned Global Speakers & 1M+ YouTube Views\n• Hosted live interactive workshop pavilions on AI, Art, and Social Impact\n• Awarded Best Collegiate TEDx organizing committee in South India'),
(36, '• Overall Winner at NASA SAE Aero Design East (Florida, USA) 2024\n• NASA Systems Engineering Award for Outstanding Aircraft Mission Design\n• 1st Place in Highest Payload Fraction in Micro-Class UAV'),
(37, '• Mentored 300+ young women engineers in AWS/GCP Cloud Architecture\n• Organized All-Women Cloud Hackathon with ₹2 Lakhs in industry prizes\n• Partnered with Women in Tech International for Executive Mentorship');

-- 6. SEED CLUB CONTACTS
INSERT INTO club_contacts (id, head_name, email, phone) VALUES
(1, 'Rohan Mehta', 'accelerate@rvce.edu.in', '+91 9845012345'),
(2, 'Aditi Sharma', 'acm@rvce.edu.in', '+91 9845023456'),
(3, 'Varun Kulkarni', 'alaap@rvce.edu.in', '+91 9845034567'),
(4, 'Siddharth Rao', 'anoraniya@rvce.edu.in', '+91 9845045678'),
(5, 'Karthik Gowda', 'ashwa@rvce.edu.in', '+91 9845056789'),
(6, 'Ananya Bhat', 'astra@rvce.edu.in', '+91 9845067890'),
(7, 'Pooja Hegde', 'bookworm@rvce.edu.in', '+91 9845078901'),
(8, 'Tanvi Deshmukh', 'carv.english@rvce.edu.in', '+91 9845089012'),
(9, 'Rahul Verma', 'carv.hindi@rvce.edu.in', '+91 9845090123'),
(10, 'Prateek Jain', 'codingclub@rvce.edu.in', '+91 9845101234'),
(11, 'Nikhil Shenoy', 'cubex@rvce.edu.in', '+91 9845112345'),
(12, 'Arjun Menon', 'debsoc@rvce.edu.in', '+91 9845123456'),
(13, 'Sanya Nair', 'dhruva@rvce.edu.in', '+91 9845134567'),
(14, 'Yash Kothari', 'ecell@rvce.edu.in', '+91 9845145678'),
(15, 'Meera Sen', 'evoke@rvce.edu.in', '+91 9845156789'),
(16, 'Shashank Reddy', 'f6.3@rvce.edu.in', '+91 9845167890'),
(17, 'Kavya Pillai', 'footprints@rvce.edu.in', '+91 9845178901'),
(18, 'Harish Kumar', 'frequency@rvce.edu.in', '+91 9845189012'),
(19, 'Sanjana Gupta', 'gdg@rvce.edu.in', '+91 9845190123'),
(20, 'Gautam Pai', 'ham@rvce.edu.in', '+91 9845201234'),
(21, 'Manjunath Swamy', 'kannada.carv@rvce.edu.in', '+91 9845212345'),
(22, 'Darshan Naik', 'garuda@rvce.edu.in', '+91 9845223456'),
(23, 'Abhishek Roy', 'jatayu@rvce.edu.in', '+91 9845234567'),
(24, 'Ritu Sen', 'raag@rvce.edu.in', '+91 9845245678'),
(25, 'Vikram Simha', 'rotaract@rvce.edu.in', '+91 9845256789'),
(26, 'Shreyas Murthy', 'quizcorp@rvce.edu.in', '+91 9845267890'),
(27, 'Divya Prakash', 'sattva@rvce.edu.in', '+91 9845278901'),
(28, 'Preeti Joshi', 'spark@rvce.edu.in', '+91 9845289012'),
(29, 'Tejasvi Rao', 'studiozero@rvce.edu.in', '+91 9845290123'),
(30, 'Arya Varma', 'antariksh@rvce.edu.in', '+91 9845301234'),
(31, 'Naveen Kumar', 'chimera@rvce.edu.in', '+91 9845312345'),
(32, 'Roshan Shetty', 'chitrak@rvce.edu.in', '+91 9845323456'),
(33, 'Deepak Gowda', 'helios@rvce.edu.in', '+91 9845334567'),
(34, 'Chetan Patil', 'krushi@rvce.edu.in', '+91 9845345678'),
(35, 'Sneha Iyer', 'tedx@rvce.edu.in', '+91 9845356789'),
(36, 'Vinay Bharadwaj', 'vyoma@rvce.edu.in', '+91 9845367890'),
(37, 'Neha Hegde', 'womenincloud@rvce.edu.in', '+91 9845378901')
ON DUPLICATE KEY UPDATE head_name = VALUES(head_name), email = VALUES(email), phone = VALUES(phone);

-- 7. SEED UPCOMING EVENTS (For 2026 calendar)
INSERT INTO events (club_id, event_name, event_date, venue, description) VALUES
(10, 'CodeSprint 2026: 24-Hr Hackathon', '2026-09-10', 'ISE Computer Lab 3', 'Intensive 24-hour hackathon building solutions for campus efficiency and open-source tooling.'),
(6,  'RoboWars & Line Follower Challenge', '2026-09-15', 'IEM Quadrangle Ground', 'Battlebot and high-speed line-follower robot tournament across engineering colleges.'),
(3,  'Acoustic Unplugged Night', '2026-09-20', 'RVCE Amphitheatre', 'Live open-air acoustic musical performances, beatboxing duels, and campus jam sessions.'),
(5,  'Formula Vehicle Rollout & Track Day', '2026-09-25', 'RVCE Mech Labs & Track', 'Official unveiling of the new AR-26 Formula racecar with live track acceleration demonstration.'),
(12, 'RVCE National Parliamentary Debate (RVPD)', '2026-10-02', 'ECE Seminar Hall', 'Asian Parliamentary Debate Championship with 40+ national teams debating geopolitics and economics.'),
(13, 'Deep Sky Astrophotography & Skygazing', '2026-10-08', 'RVCE Science Block Terrace', 'Observation of Saturn\'s Rings, Andromeda Galaxy, and astrophotography workshop with 8-inch telescopes.'),
(19, 'Google Cloud Next & GenAI Buildathon', '2026-10-15', 'Sir M.V. Auditorium', 'Hands-on Generative AI, Vertex AI, and cloud certification crash course by Google Dev Experts.'),
(17, 'Footprints Annual Dance Showcase: RHYTHM', '2026-10-22', 'Kuvempu Kalakshetra', 'Grand inter-college dance production featuring classical, eastern, and hip-hop mega crews.'),
(30, 'CanSat Satellite Launch Simulation', '2026-11-05', 'RV Football Stadium', 'Live sounding rocket launch deploying student CanSat sensor packages with telemetry transmission.'),
(26, 'Under the Peepal Tree (UTPT) 2026', '2026-11-12', 'Peepal Tree Lawn & Audi', 'Asia\'s biggest undergraduate open quiz fest covering Sci-Tech, General, Biz, and MELA quizzes.');

-- 8. SEED SAMPLE MEMBERSHIPS
INSERT INTO memberships (username, club_id, email, phone, status, joined_date) VALUES
('demo_student', 10, 'student@rvce.edu.in', '+91 9845112233', 'Active', '2026-01-15 10:00:00'),
('demo_student', 6,  'student@rvce.edu.in', '+91 9845112233', 'Active', '2026-02-01 11:30:00'),
('demo_student', 30, 'student@rvce.edu.in', '+91 9845112233', 'Pending', '2026-08-10 14:20:00'),
('demo_student', 3,  'student@rvce.edu.in', '+91 9845112233', 'Pending', '2026-08-12 16:45:00'),
('pranjal28',    10, 'pranjal@rvce.edu.in', '+91 9876543210', 'Active', '2026-01-10 09:00:00'),
('pranjal28',    12, 'pranjal@rvce.edu.in', '+91 9876543210', 'Active', '2026-01-20 15:00:00'),
('akankshan25',  19, 'akanksha@rvce.edu.in','+91 9812345678', 'Active', '2026-02-05 10:00:00'),
('akankshan25',  17, 'akanksha@rvce.edu.in','+91 9812345678', 'Pending', '2026-08-14 11:00:00');
