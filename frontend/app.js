// =========================================================
// RVCE Student Club Management - Shared Frontend Utilities
// =========================================================

// 1. SESSION HELPERS
function getUser() {
    return {
        username: localStorage.getItem("username") || "",
        role: localStorage.getItem("role") || "",
        fullName: localStorage.getItem("fullName") || localStorage.getItem("username") || "Student",
        email: localStorage.getItem("email") || ""
    };
}

function isLoggedIn() {
    return !!localStorage.getItem("role");
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = "login.html";
    }
}

function logout() {
    if (confirm("Are you sure you want to log out?")) {
        localStorage.clear();
        window.location.href = "login.html";
    }
}

// 2. TOAST NOTIFICATIONS
function showToast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "error") icon = "❌";
    if (type === "warning") icon = "⚠️";

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "slideInRight 0.3s ease reverse";
        setTimeout(() => toast.remove(), 280);
    }, 3500);
}

// 3. UNIFIED NAVBAR GENERATOR
function renderNavbar(activePage = "") {
    const navPlaceholder = document.getElementById("mainNavbar");
    if (!navPlaceholder) return;

    const user = getUser();
    const role = user.role;

    let linksHtml = `
        <li><a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Explore Clubs</a></li>
        <li><a href="cultural.html" class="${activePage === 'cultural' ? 'active' : ''}">Cultural</a></li>
        <li><a href="technical.html" class="${activePage === 'technical' ? 'active' : ''}">Technical</a></li>
        <li><a href="recommend.html" class="${activePage === 'recommend' ? 'active' : ''}">🎯 Club Finder</a></li>
    `;

    if (role === 'student') {
        linksHtml += `<li><a href="student_status.html" class="${activePage === 'status' ? 'active' : ''}">My Applications</a></li>`;
    }

    if (role === 'faculty') {
        linksHtml += `<li><a href="faculty_dashboard.html" class="${activePage === 'faculty' ? 'active' : ''}" style="color: var(--cultural-brand); font-weight: 800;">Faculty Advisor Hub</a></li>`;
    }

    if (role === 'admin') {
        linksHtml += `<li><a href="admin.html" class="${activePage === 'admin' ? 'active' : ''}" style="color: var(--danger); font-weight: 800;">Admin Panel</a></li>`;
    }

    let authSection = '';
    if (isLoggedIn()) {
        authSection = `
            <div class="user-badge">
                <span>👤</span>
                <span>${user.username}</span>
                <span class="user-role-tag role-${user.role}">${user.role}</span>
            </div>
            <button class="btn-logout" onclick="logout()">Logout</button>
        `;
    } else {
        authSection = `
            <a href="login.html" class="btn btn-primary btn-sm">Sign In</a>
        `;
    }

    navPlaceholder.innerHTML = `
        <nav class="navbar">
            <a href="index.html" class="logo-container">
                <img src="images/images.png" alt="RVCE Logo" class="nav-logo" onerror="this.src='https://upload.wikimedia.org/wikipedia/en/3/30/RVCE_New_Logo.JPG'">
                <span class="logo-text">RVCE Clubs <span class="logo-badge">Portal</span></span>
            </a>
            <ul class="nav-links">
                ${linksHtml}
            </ul>
            <div style="display: flex; align-items: center; gap: 14px;">
                ${authSection}
            </div>
        </nav>
    `;
}

// 4. SHARED CLUB DETAIL & APPLY MODAL SYSTEM
let currentModalClub = null;

async function openClubModal(clubId) {
    let backdrop = document.getElementById("clubModalBackdrop");
    if (!backdrop) {
        createModalDOMElements();
        backdrop = document.getElementById("clubModalBackdrop");
    }

    try {
        const res = await fetch(`/api/clubs/detail/${clubId}`);
        if (!res.ok) throw new Error("Club details could not be loaded.");
        const club = await res.json();
        currentModalClub = club;

        document.getElementById("modalClubTitle").innerText = club.club_name;
        document.getElementById("modalClubCategoryBadge").className = `club-badge ${club.category === 'Technical' ? 'badge-tech' : 'badge-cultural'}`;
        document.getElementById("modalClubCategoryBadge").innerText = club.category;

        // Render Tabs
        renderModalTab("overview");

        backdrop.style.display = "flex";
        document.body.style.overflow = "hidden";
    } catch (err) {
        showToast(err.message, "error");
    }
}

function renderModalTab(tabName) {
    if (!currentModalClub) return;
    const club = currentModalClub;
    const body = document.getElementById("modalClubBody");
    const footer = document.getElementById("modalClubFooter");

    // Update active tab buttons
    document.querySelectorAll(".modal-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    const user = getUser();

    if (tabName === "overview") {
        const tagPills = (club.interests ? club.interests.split(', ') : [])
            .map(t => `<span class="tag-pill">#${t}</span>`).join('');

        body.innerHTML = `
            <p style="font-size: 15px; color: var(--ink-2); line-height: 1.7; margin-bottom: 20px;">
                ${club.description || "No description provided for this club yet."}
            </p>
            <div style="margin-bottom: 20px;">
                <h4 style="font-size: 13px; text-transform: uppercase; color: var(--ink-muted); margin-bottom: 8px;">Domain Tags & Interests</h4>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">${tagPills || '<span style="color:var(--ink-muted);">General</span>'}</div>
            </div>
            <div style="background: var(--bg-subtle); padding: 18px; border-radius: var(--radius-md); border-left: 4px solid var(--brand);">
                <h4 style="color: var(--ink); margin-bottom: 6px;">👤 Faculty & Student Contacts</h4>
                <p style="font-size: 13px; color: var(--ink-2);">
                    <strong>Coordinator:</strong> ${club.head_name || "Student Lead"}<br>
                    <strong>Email:</strong> <a href="mailto:${club.contact_email}" style="color: var(--brand);">${club.contact_email || "club@rvce.edu.in"}</a><br>
                    <strong>Phone:</strong> ${club.contact_phone || "N/A"}
                </p>
            </div>
        `;
    } else if (tabName === "achievements") {
        const rawAch = club.achievement_text || "";
        const lines = rawAch.split('\n').filter(l => l.trim());
        const listHtml = lines.length > 0 
            ? lines.map(line => `<li style="margin-bottom: 8px;">${line.replace(/^[•\-\*]\s*/, '')}</li>`).join('')
            : '<li>Milestones and competition victories will be announced soon.</li>';

        body.innerHTML = `
            <h3 style="font-size: 18px; margin-bottom: 14px; color: var(--ink);">🏆 Honors & Recognition</h3>
            <ul style="padding-left: 20px; font-size: 14px; line-height: 1.8; color: var(--ink-2);">
                ${listHtml}
            </ul>
        `;
    } else if (tabName === "events") {
        const events = club.events || [];
        if (events.length === 0) {
            body.innerHTML = `
                <div style="text-align:center; padding: 30px; color: var(--ink-muted);">
                    <p style="font-size: 30px; margin-bottom: 10px;">📅</p>
                    <p>No upcoming events currently scheduled for this team.</p>
                </div>
            `;
        } else {
            body.innerHTML = `
                <h3 style="font-size: 18px; margin-bottom: 14px; color: var(--ink);">📅 Scheduled Events & Workshops</h3>
                <div style="display:flex; flex-direction:column; gap:12px;">
                    ${events.map(e => `
                        <div style="background: var(--bg-subtle); padding: 14px 18px; border-radius: var(--radius-md); border-left: 4px solid #10b981;">
                            <strong style="font-size: 15px; color: var(--ink);">${e.event_name}</strong>
                            <p style="font-size: 13px; color: var(--ink-muted); margin: 4px 0;">
                                📍 ${e.venue} | 🗓️ ${new Date(e.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                            ${e.description ? `<p style="font-size: 13px; color: var(--ink-2); margin-top: 4px;">${e.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }

    // Modal Footer
    if (user.role === 'student' || !isLoggedIn()) {
        footer.innerHTML = `
            <button class="btn btn-secondary btn-sm" onclick="closeClubModal()">Close</button>
            <button class="btn btn-primary btn-sm" onclick="openApplyForm(${club.id}, '${club.club_name.replace(/'/g, "\\'")}')">Apply to Join This Club →</button>
        `;
    } else {
        footer.innerHTML = `
            <button class="btn btn-secondary btn-sm" onclick="closeClubModal()">Close</button>
        `;
    }
}

function closeClubModal() {
    const backdrop = document.getElementById("clubModalBackdrop");
    if (backdrop) backdrop.style.display = "none";
    const applyModal = document.getElementById("applyModalBackdrop");
    if (applyModal) applyModal.style.display = "none";
    document.body.style.overflow = "auto";
}

function openApplyForm(clubId, clubName) {
    if (!isLoggedIn()) {
        showToast("Please sign in to apply to clubs!", "warning");
        setTimeout(() => window.location.href = "login.html", 1000);
        return;
    }

    closeClubModal();

    let applyModal = document.getElementById("applyModalBackdrop");
    if (!applyModal) {
        createModalDOMElements();
        applyModal = document.getElementById("applyModalBackdrop");
    }

    const user = getUser();
    document.getElementById("applyTargetClubName").innerText = clubName;
    document.getElementById("applyClubId").value = clubId;
    document.getElementById("applyUsername").value = user.username;
    document.getElementById("applyEmail").value = user.email || `${user.username}@rvce.edu.in`;
    document.getElementById("applyPhone").value = "";

    applyModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

async function submitClubApplication(event) {
    event.preventDefault();
    const clubId = document.getElementById("applyClubId").value;
    const username = document.getElementById("applyUsername").value;
    const email = document.getElementById("applyEmail").value;
    const phone = document.getElementById("applyPhone").value;

    if (!email || !phone) {
        showToast("Please enter email and phone number.", "error");
        return;
    }

    try {
        const res = await fetch("/api/memberships/apply", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, club_id: clubId, email, phone })
        });

        const data = await res.json();
        if (res.ok) {
            showToast(data.message || "Application submitted successfully!", "success");
            closeClubModal();
        } else {
            showToast(data.error || "Failed to submit application.", "error");
        }
    } catch (err) {
        showToast("Server connection error.", "error");
    }
}

function createModalDOMElements() {
    if (!document.getElementById("clubModalBackdrop")) {
        const clubModal = document.createElement("div");
        clubModal.id = "clubModalBackdrop";
        clubModal.className = "modal-backdrop";
        clubModal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-header">
                    <div class="modal-title-box">
                        <span id="modalClubCategoryBadge" class="club-badge badge-tech">Category</span>
                        <h2 id="modalClubTitle" style="margin-top: 6px;">Club Name</h2>
                    </div>
                    <button class="modal-close" onclick="closeClubModal()">&times;</button>
                </div>
                <div class="modal-nav">
                    <button class="modal-tab-btn active" data-tab="overview" onclick="renderModalTab('overview')">Overview</button>
                    <button class="modal-tab-btn" data-tab="achievements" onclick="renderModalTab('achievements')">Achievements 🏆</button>
                    <button class="modal-tab-btn" data-tab="events" onclick="renderModalTab('events')">Upcoming Events 📅</button>
                </div>
                <div id="modalClubBody" class="modal-body"></div>
                <div id="modalClubFooter" class="modal-footer"></div>
            </div>
        `;
        document.body.appendChild(clubModal);

        clubModal.addEventListener("click", (e) => {
            if (e.target === clubModal) closeClubModal();
        });
    }

    if (!document.getElementById("applyModalBackdrop")) {
        const applyModal = document.createElement("div");
        applyModal.id = "applyModalBackdrop";
        applyModal.className = "modal-backdrop";
        applyModal.innerHTML = `
            <div class="modal-dialog" style="max-width: 500px;">
                <div class="modal-header">
                    <div>
                        <span class="club-badge badge-tech">Membership Application</span>
                        <h2 style="font-size: 20px; margin-top: 4px;">Join <span id="applyTargetClubName">Club</span></h2>
                    </div>
                    <button class="modal-close" onclick="closeClubModal()">&times;</button>
                </div>
                <form onsubmit="submitClubApplication(event)">
                    <div class="modal-body">
                        <input type="hidden" id="applyClubId">
                        <div class="form-group">
                            <label class="form-label">Student Username</label>
                            <input type="text" id="applyUsername" class="form-control" readonly style="background:var(--bg-subtle);">
                        </div>
                        <div class="form-group">
                            <label class="form-label">College Email Address *</label>
                            <input type="email" id="applyEmail" class="form-control" required placeholder="student@rvce.edu.in">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contact Phone Number *</label>
                            <input type="tel" id="applyPhone" class="form-control" required placeholder="+91 9876543210">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="closeClubModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary btn-sm">Submit Application 🚀</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(applyModal);

        applyModal.addEventListener("click", (e) => {
            if (e.target === applyModal) closeClubModal();
        });
    }
}

// Global keydown for modal closing
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeClubModal();
});
