
const STORAGE_KEY = "gramPanchayatComplaints";

// Keep the admin dashboard hidden until a server confirms an authenticated session.
if (document.getElementById("admin")) {
    fetch("/api/admin/session", { credentials: "same-origin", headers: { Accept: "application/json" } })
        .then(response => response.ok ? response.json() : null)
        .then(session => {
            if (session?.authenticated === true) {
                document.body.classList.add("admin-session-active");
            } else if (window.location.hash === "#admin") {
                window.location.replace("login.html?next=index.html%23admin");
            }
        })
        .catch(() => {
            if (window.location.hash === "#admin") window.location.replace("login.html?next=index.html%23admin");
        });
}

document.getElementById("adminLogout")?.addEventListener("click", async () => {
    try { await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" }); } finally {
        window.location.replace("login.html?next=index.html%23admin");
    }
});

const VILLAGES = [
    { en: "Sankada", te: "\u0c38\u0c02\u0c15\u0c3e\u0c21" },
    { en: "Chittamamidi", te: "\u0c1a\u0c3f\u0c1f\u0c4d\u0c1f\u0c2e\u0c3e\u0c2e\u0c3f\u0c21\u0c3f" },
    { en: "Dengurai", te: "\u0c26\u0c47\u0c02\u0c17\u0c41\u0c30\u0c3e\u0c2f\u0c3f" },
    { en: "Gandepalle", te: "\u0c17\u0c02\u0c21\u0c47\u0c2a\u0c32\u0c4d\u0c32\u0c3f" },
    { en: "Gomuvada", te: "\u0c17\u0c4b\u0c2e\u0c41\u0c35\u0c3e\u0c21" },
    { en: "Jadumuru", te: "\u0c1c\u0c3e\u0c21\u0c41\u0c2e\u0c42\u0c30\u0c41" },
    { en: "Nimmalapalem", te: "\u0c28\u0c3f\u0c2e\u0c4d\u0c2e\u0c32\u0c3e\u0c2a\u0c3e\u0c32\u0c46\u0c02" },
    { en: "Pedakothuru", te: "\u0c2a\u0c46\u0c26\u0c4d\u0c26\u0c15\u0c4b\u0c24\u0c42\u0c30\u0c41" },
    { en: "Sankadakothuru", te: "\u0c38\u0c02\u0c15\u0c3e\u0c21 \u0c15\u0c4a\u0c24\u0c4d\u0c24\u0c42\u0c30\u0c41" },
    { en: "Vasuwada", te: "\u0c35\u0c38\u0c41\u0c35\u0c3e\u0c21" },
    { en: "Vusurugudem", te: "\u0c35\u0c41\u0c38\u0c41\u0c30\u0c41\u0c17\u0c42\u0c21\u0c46\u0c02" },
    { en: "Yernabilli", te: "\u0c2f\u0c46\u0c30\u0c4d\u0c28\u0c2c\u0c3f\u0c32\u0c4d\u0c32\u0c3f" }
];

const CATEGORY_ICONS = {
    water: '<svg viewBox="0 0 24 24"><path d="M12 3C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-11Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
    roads: '<svg viewBox="0 0 24 24"><path d="M5 20 9 4m6 16 4-16M12 7v3m0 4v3"/></svg>',
    drainage: '<svg viewBox="0 0 24 24"><path d="M3 7c2.2 0 2.2-2 4.5-2S9.8 7 12 7s2.3-2 4.5-2S18.8 7 21 7M3 12c2.2 0 2.2-2 4.5-2s2.3 2 4.5 2 2.3-2 4.5-2 2.3 2 4.5 2m-18 5c2.2 0 2.2-2 4.5-2s2.3 2 4.5 2 2.3-2 4.5-2 2.3 2 4.5 2"/></svg>',
    power: '<svg viewBox="0 0 24 24"><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/></svg>',
    sanitation: '<svg viewBox="0 0 24 24"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-4 4v6m3-6v6"/></svg>',
    health: '<svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/><path d="M7 12h3l1.5-3 2.5 6 1.5-3H18"/></svg>',
    other: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>'
};

function toggleMenu() {
    const menu = document.getElementById("navbar");
    const button = document.getElementById("menuButton");
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar").classList.remove("open");
        document.getElementById("menuButton").setAttribute("aria-expanded", "false");
        document.getElementById("menuButton").setAttribute("aria-label", "Open navigation menu");
    });
});

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll("#navbar a[aria-current]").forEach(link => link.removeAttribute("aria-current"));
            document.querySelector(`#navbar a[href="#${entry.target.id}"]`)?.setAttribute("aria-current", "location");
        });
    }, { rootMargin: "-22% 0px -68% 0px" });

    document.querySelectorAll("#navbar a[href^='#']").forEach(link => {
        const section = document.getElementById(link.getAttribute("href").slice(1));
        if (section) sectionObserver.observe(section);
    });
}

function populateVillageSelector() {
    const selector = document.getElementById("village");
    const datalist = document.getElementById("villageOptions");
    const search = document.getElementById("villageSearch");
    VILLAGES.forEach(village => {
        const option = document.createElement("option");
        option.value = village.en;
        option.textContent = village.en;
        selector.appendChild(option);
        const searchableOption = document.createElement("option");
        searchableOption.value = village.en;
        searchableOption.label = village.te;
        datalist.appendChild(searchableOption);
    });
    search.addEventListener("input", () => {
        const query = search.value.trim().toLocaleLowerCase();
        const match = VILLAGES.find(village => village.en.toLocaleLowerCase() === query || village.te.toLocaleLowerCase() === query);
        selector.value = match ? match.en : "";
        search.setCustomValidity(search.value && !match ? "Choose a village from the suggestions." : "");
        document.getElementById("villagePreviewTitle").textContent = match ? match.en : "12 villages, one community";
        document.getElementById("villagePreviewDescription").textContent = match ? "Selected village · ready to report a problem." : "Choose your village to begin.";
    });
}

const categorySelect = document.getElementById("category");
const categoryHint = document.getElementById("categoryHint");
const categoryIconKeys = {
    "Drinking Water":"water", "Road Problems":"roads", Drainage:"drainage",
    "Street Lights":"power", Sanitation:"sanitation", "Health Problems":"health", Other:"other"
};
document.querySelectorAll(".village-problem-card").forEach(card => {
    const category = card.dataset.category;
    const iconKey = categoryIconKeys[category];
    if (iconKey) card.querySelector("span").innerHTML = CATEGORY_ICONS[iconKey];
    card.addEventListener("click", () => {
        categorySelect.value = category;
        document.querySelectorAll(".village-problem-card").forEach(item => item.setAttribute("aria-pressed", String(item === card)));
        categoryHint.textContent = `Selected: ${card.querySelector("b").textContent}`;
    });
});

populateVillageSelector();
function updateProjectMetrics() {
    const projects = [...document.querySelectorAll("#development .project-card")];
    const progress = projects.map(project => Number.parseFloat(project.querySelector(".progress div")?.style.width) || 0);
    const completed = progress.filter(value => value >= 100).length;
    const average = progress.length ? Math.round(progress.reduce((sum, value) => sum + value, 0) / progress.length) : 0;

    document.getElementById("projectCount").textContent = projects.length;
    document.getElementById("projectCompleted").textContent = completed;
    document.getElementById("averageProgress").textContent = `${average}%`;
}

updateProjectMetrics();

// Save complaints in browser storage
function getComplaints() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveComplaints(complaints) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Complaint registration
document.getElementById("complaintForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const village = document.getElementById("village").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (!village) {
        const villageSearch = document.getElementById("villageSearch");
        villageSearch.setCustomValidity("Choose a village from the suggestions.");
        villageSearch.reportValidity();
        villageSearch.focus();
        return;
    }

    if (!category) {
        document.getElementById("categoryHint").textContent = "Please choose a problem category above.";
        document.querySelector(".village-problem-card").focus();
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a valid 10-digit mobile number.");
        return;
    }

    const complaint = {
        id: "GP-" + Date.now().toString().slice(-8),
        name,
        mobile,
        village,
        category,
        description,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    const complaints = getComplaints();
    complaints.unshift(complaint);
    saveComplaints(complaints);

    document.getElementById("message").textContent =
        "Complaint submitted successfully! Reference ID: " + complaint.id;

    this.reset();
    categorySelect.value = "";
    document.querySelectorAll(".village-problem-card").forEach(card => card.setAttribute("aria-pressed", "false"));
    document.getElementById("categoryHint").textContent = "Choose one category to continue.";
    document.getElementById("villageSearch").setCustomValidity("");
    displayComplaints();
});

document.getElementById("trackComplaintForm").addEventListener("submit", event => {
    event.preventDefault();
    const reference = document.getElementById("complaintReference").value.trim().toUpperCase();
    const complaint = getComplaints().find(item => item.id.toUpperCase() === reference);
    const result = document.getElementById("complaintTrackingResult");

    if (!complaint) {
        result.className = "tracking-result tracking-not-found";
        result.textContent = "We couldn't find that complaint. Check the reference ID and try again.";
        return;
    }

    result.className = "tracking-result tracking-found";
    result.innerHTML = `
        <strong>Complaint ${escapeHTML(complaint.id)}</strong>
        <span>${escapeHTML(complaint.status)}</span>
        <small>${escapeHTML(complaint.category)} · ${escapeHTML(complaint.village)} · Submitted ${escapeHTML(complaint.date)}</small>
    `;
});

// Render the local-demo dashboard from complaints stored in this browser.
function displayComplaints() {
    const complaints = getComplaints();
    document.getElementById("publicComplaintCount").textContent = complaints.length;
    const pending = complaints.filter(item => item.status !== "Resolved").length;
    const resolved = complaints.filter(item => item.status === "Resolved").length;
    document.getElementById("complaintCount").textContent = complaints.length;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("resolvedCount").textContent = resolved;
    document.getElementById("statusDonutTotal").textContent = complaints.length;
    document.getElementById("legendPending").textContent = pending;
    document.getElementById("legendResolved").textContent = resolved;
    const resolvedShare = complaints.length ? Math.round(resolved / complaints.length * 100) : 0;
    const donut = document.getElementById("complaintStatusDonut");
    donut.style.setProperty("--resolved-share", `${resolvedShare}%`);
    donut.style.background = complaints.length ? "" : "conic-gradient(#dfe7e1 0 100%)";
    donut.setAttribute("aria-label", `${pending} pending and ${resolved} resolved complaints`);

    const categories = complaints.reduce((counts, item) => {
        counts[item.category] = (counts[item.category] || 0) + 1;
        return counts;
    }, {});
    const chart = document.getElementById("complaintCategoryChart");
    const categoryEntries = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    chart.innerHTML = categoryEntries.length ? categoryEntries.map(([category, count]) => `
        <div class="category-bar-row">
            <span>${escapeHTML(category)}</span>
            <div class="category-bar-track"><i style="width:${Math.round(count / complaints.length * 100)}%"></i></div>
            <b>${count}</b>
        </div>
    `).join("") : `<p class="chart-empty">Complaint categories will appear here when residents submit a report.</p>`;

    const list = document.getElementById("complaintList");
    const search = document.getElementById("complaintSearch").value.trim().toLocaleLowerCase();
    const statusFilter = document.getElementById("complaintStatusFilter").value;
    const filtered = complaints.filter(item => {
        const matchesSearch = `${item.id} ${item.name} ${item.village} ${item.category}`.toLocaleLowerCase().includes(search);
        const matchesStatus = statusFilter === "all" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    if (complaints.length === 0) {
        list.innerHTML = `<p class="complaint-empty">No complaints yet. New citizen submissions will appear here.</p>`;
    } else if (filtered.length === 0) {
        list.innerHTML = `<p class="complaint-empty">No complaints match your search and filter.</p>`;
    } else {
        list.innerHTML = filtered.map(item => `
            <div class="complaint-item">
                <div class="complaint-record-main">
                    <strong>${escapeHTML(item.id)}</strong>
                    <span>${escapeHTML(item.category)}</span>
                    <small>${escapeHTML(item.village)} · ${escapeHTML(item.date)}</small>
                </div>
                <div class="complaint-record-action">
                    <span class="complaint-status ${item.status === "Resolved" ? "is-resolved" : "is-pending"}">${escapeHTML(item.status)}</span>
                    ${item.status === "Pending"
                        ? `<button type="button" data-resolve="${escapeHTML(item.id)}">Mark resolved</button>`
                        : ""}
                </div>
            </div>
        `).join("");
    }

    list.querySelectorAll("[data-resolve]").forEach(button => {
        button.addEventListener("click", () => {
            const updated = getComplaints().map(item =>
                item.id === button.dataset.resolve
                    ? {...item, status: "Resolved"}
                    : item
            );

            saveComplaints(updated);
            displayComplaints();
        });
    });
}

document.getElementById("complaintSearch").addEventListener("input", displayComplaints);
document.getElementById("complaintStatusFilter").addEventListener("change", displayComplaints);
displayComplaints();
