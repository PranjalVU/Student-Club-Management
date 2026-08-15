<div align="center">

# 🎓 RVCE Student Club Management & Recommendation System

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.2.1-blue?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=for-the-badge&logo=mysql)](https://www.mysql.com/)
[![JavaScript](https://img.shields.io/badge/Frontend-Vanilla%20JS%20%26%20CSS-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/)
[![License](https://img.shields.io/badge/License-ISC-purple?style=for-the-badge)](LICENSE)

<p align="center">
  <b>A full-stack DBMS web platform to explore, manage, and recommend 37+ student clubs at RV College of Engineering with an intelligent recommendation engine and AI-powered conversational assistant.</b>
</p>

[Quick Start](#-quick-start-guide) •
[Demo Logins](#-demo-accounts) •
[System Architecture](#-system-architecture) •
[Database Design](#-database-design--er-model) •
[API Reference](#-api-endpoints-reference) •
[Features Tour](#-key-features)

</div>

---

## 📌 Project Overview

The **Student Club Management and Recommendation System** is an enterprise-grade academic DBMS application built to solve the discoverability, application management, and club coordination challenges across colleges.

It seamlessly integrates a **normalized MySQL relational database**, a **Node.js/Express.js RESTful backend**, and a **responsive, modern UI** engineered with bespoke CSS tokens and typography.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18.0 or higher)
- **MySQL Server 8.0+** (Running locally on default port `3306`)

### 1️⃣ Clone & Install
```bash
git clone https://github.com/Akanksha-23825/Student-Club-Management.git
cd Student-Club-Management/backend
npm install
```

### 2️⃣ Database Auto-Initialization & Seeding
Configure your MySQL credentials in `backend/.env` (or default to `root` / `pranjal28`), then run:
```bash
npm run setup
```
> **What this does:**
> - Automatically creates the database `student_club_db`.
> - Builds all 7 relational tables with primary/foreign keys and cascading integrity.
> - Seeds **37+ real RVCE clubs**, **106 domain interest tags**, **37 achievement records**, **10 upcoming events**, and pre-hashed demo accounts.

### 3️⃣ Start the Server
```bash
npm start
```
Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🔑 Demo Accounts

Use these one-click demo credentials on the [Login Page](http://localhost:3000/login.html):

| Role | Username | Password | Default Portal | Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| 🎓 **Student** | `demo_student` | `student123` | `index.html` | Browse 37+ clubs, interest recommendations, apply for clubs, track status, chat with AI |
| 🛡️ **Faculty Advisor** | `demo_faculty` | `faculty123` | `faculty_dashboard.html` | Review join requests (Approve/Reject), schedule events, edit club milestones |
| ⚙️ **Administrator** | `demo_admin` | `admin123` | `admin.html` | Register new clubs with atomic transactions, manage database registry, safe deletion |

---

## 🏛️ System Architecture

```
+───────────────────────────────────────────────────────────────────────────────────+
│                                 PRESENTATION LAYER                                │
│   [Club Directory]    [Recommendation Engine]    [Faculty Hub]    [AI Assistant]  │
│   (Vanilla JS, Space Grotesk + Inter Typography, Glassmorphic Modal Dialogs)      │
+───────────────────────────────────────────────────────────────────────────────────+
                                         │
                                   RESTful JSON
                                         ▼
+───────────────────────────────────────────────────────────────────────────────────+
│                                  BACKEND API LAYER                                │
│   [Auth & Bcrypt]     [Clubs & Events]     [Recommendations]     [NLP Chatbot]    │
│   (Express.js 5.2, CORS, Asynchronous Handlers, Error Interceptors)               │
+───────────────────────────────────────────────────────────────────────────────────+
                                         │
                             MySQL Connection Pooling
                                         ▼
+───────────────────────────────────────────────────────────────────────────────────+
│                                RELATIONAL DATABASE                                │
│   [users] ─────────< [user_interests]                                             │
│      │                                                                            │
│      └─────────────< [memberships] >───────────── [clubs]                         │
│                                                     ├───< [club_interests]        │
│                                                     ├───< [club_achievements]     │
│                                                     ├───< [club_contacts]         │
│                                                     └───< [events]                │
+───────────────────────────────────────────────────────────────────────────────────+
```

---

## 🗄️ Database Design & ER Model

The system follows strict **Third Normal Form (3NF)** normalization to guarantee zero data redundancy and full referential integrity.

```mermaid
erDiagram
    USERS ||--o{ USER_INTERESTS : has
    USERS ||--o{ MEMBERSHIPS : applies
    CLUBS ||--o{ MEMBERSHIPS : receives
    CLUBS ||--o{ CLUB_INTERESTS : categorized_by
    CLUBS ||--|| CLUB_ACHIEVEMENTS : records
    CLUBS ||--|| CLUB_CONTACTS : managed_by
    CLUBS ||--o{ EVENTS : hosts

    USERS {
        int id PK
        varchar username UK
        varchar email UK
        varchar password
        enum role
        varchar full_name
        timestamp created_at
    }

    CLUBS {
        int id PK
        varchar club_name UK
        enum category
        text description
        timestamp created_at
    }

    MEMBERSHIPS {
        int membership_id PK
        varchar username
        int club_id FK
        varchar email
        varchar phone
        enum status
        datetime joined_date
    }

    EVENTS {
        int event_id PK
        int club_id FK
        varchar event_name
        date event_date
        varchar venue
        text description
    }
```

### Table Definitions:
1. **`users`**: Manages secure user authentication, role-based authorization (`student`, `faculty`, `admin`), and profile metadata.
2. **`user_interests`**: Normalizes student interest selections (Many-to-Many relationship).
3. **`clubs`**: Core entity storing all recognized technical teams (Ashwa, Astra, Chimera, etc.) and cultural societies (Alaap, CARV, Footprints, etc.).
4. **`club_interests`**: Categorizes clubs across domain tags (*Coding*, *Robotics*, *AI*, *Space*, *Music*, *Theatre*, *Dance*).
5. **`club_achievements`**: Records honors, national rankings, and competition victories.
6. **`club_contacts`**: Contact info for faculty advisors and student coordinators.
7. **`events`**: Campus workshop, hackathon, and audition scheduling calendar.
8. **`memberships`**: Connects students to clubs with application states (`Pending`, `Active`, `Rejected`).

---

## ✨ Key Features

### 1. 🎯 Weighted Recommendation Engine
- Analyzes multiple student interest selections simultaneously.
- Calculates dynamic compatibility percentage matches (`100% Match`, `75% Match`, `50% Match`).
- Visualizes matched domain tags and allows 1-click application submissions.

### 2. 🤖 Conversational AI Assistant
- Natural Language query processing powered by multi-table JOIN execution.
- Instant responses for club inquiries, coordinator contacts, upcoming workshops, and personal memberships.
- Interactive prompt suggestions and markdown-formatted message rendering.

### 3. 🛡️ Faculty Advisor Portal
- Live review dashboard to **Approve** or **Reject** pending student applications with single clicks.
- Integrated Event Scheduler to publish campus workshops and track upcoming events.
- Real-time achievement and milestone manager.

### 4. ⚙️ System Administration Console
- Transactional club creation executing multi-table insertion across `clubs`, `club_contacts`, `club_achievements`, and `club_interests`.
- Cascade deletion protection preventing dangling foreign key references.

---

## 🔌 API Endpoints Reference

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register new student user and store interest mappings |
| `POST` | `/api/auth/login` | Authenticate user and verify bcrypt password hash |
| `GET` | `/api/auth/profile/:username` | Retrieve user profile details and chosen interests |

### 🏛️ Clubs & Events (`/api/clubs`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/clubs` | Get all clubs with search, category, and interest filters |
| `GET` | `/api/clubs/category/:category` | Get clubs filtered by Technical or Cultural category |
| `GET` | `/api/clubs/detail/:id` | Get full club profile, achievements, contacts, and events |
| `POST` | `/api/clubs/events/add` | Schedule a new club event or workshop |
| `DELETE` | `/api/clubs/events/:eventId` | Cancel and remove a scheduled event |
| `POST` | `/api/clubs/manage` | Register a new club with atomic multi-table transaction |
| `DELETE` | `/api/clubs/:id` | Delete a club and cascade-delete its records |

### 📋 Memberships (`/api/memberships`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/memberships/apply` | Submit student club membership application |
| `GET` | `/api/memberships/pending/:clubId` | Fetch pending join requests for faculty review |
| `GET` | `/api/memberships/active/:clubId` | List active enrolled members for a club |
| `PUT` | `/api/memberships/update-status` | Approve (`Active`) or Decline (`Rejected`) application |
| `DELETE` | `/api/memberships/remove/:id` | Remove a student member from a club |
| `GET` | `/api/memberships/my-clubs/:username` | Retrieve all applications and memberships for a student |

### 🎯 Recommendations & AI (`/api/recommend`, `/api/chatbot`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/recommend` | Compute weighted club compatibility rankings based on interests |
| `POST` | `/api/chatbot` | Natural language NLP assistant query processor |
| `GET` | `/api/stats` | Aggregate live metrics across clubs, events, and members |

---

## 📁 Repository Structure

```
Student-Club-Management/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Authentication, bcrypt, and profile routes
│   │   ├── clubs.js         # Club details, events & admin management
│   │   ├── memberships.js   # Application submission & faculty triage
│   │   ├── recommend.js     # Weighted interest recommendation algorithm
│   │   └── chatbot.js       # Natural language NLP assistant
│   ├── app.js               # Express application entrypoint
│   ├── db.js                # MySQL2 connection pooling configuration
│   ├── init_db.js           # Automated migration and seeding script
│   ├── package.json         # Backend dependencies and runner scripts
│   └── .env.example         # Environment template
├── database/
│   ├── schema.sql           # Complete DDL relational schema definition
│   ├── sample_data.sql      # Seed data for 37+ clubs, achievements & events
│   └── recommendation_queries.sql # DBMS queries for laboratory reference
└── frontend/
    ├── style.css            # Unified modern CSS design system
    ├── app.js               # Shared frontend helpers, modals, navbar & toasts
    ├── index.html           # Main home page & club directory
    ├── cultural.html        # Cultural societies & arts explorer
    ├── technical.html       # Technical teams & racing labs explorer
    ├── recommend.html       # Weighted recommendation engine
    ├── student_status.html  # Student application tracker
    ├── faculty_dashboard.html # Faculty advisor moderation hub
    ├── admin.html           # Administrator console
    ├── chatbot.html         # AI conversational assistant
    ├── login.html           # Sign-in portal with 1-click demo accounts
    └── signup.html          # Registration portal with interest pills
```

---

## 👨‍💻 Authors & Academic Credits

Developed as part of the **Database Management Systems (DBMS)** curriculum at **RV College of Engineering (RVCE)**.

- **Akanksha N** (1RV24CS025)
- **Pranjal Vishal Usulkar** (1RV24IS072)

---

## 📄 License
This project is open-source and licensed under the **ISC License**.
