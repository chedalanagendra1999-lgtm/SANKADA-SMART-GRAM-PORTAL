
const STORAGE_KEY = "gramPanchayatComplaints";
const ADMIN_SESSION_KEY = "gramPanchayatAdminSession";

function activateAdminDashboard() {
    document.body.classList.add("admin-session-active");
    if (window.location.hash === "#admin") {
        document.getElementById("admin")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// Keep the admin dashboard hidden until a server or local demo session is active.
if (document.getElementById("admin")) {
    fetch("/api/admin/session", { credentials: "same-origin", headers: { Accept: "application/json" } })
        .then(response => response.ok ? response.json() : null)
        .then(session => {
            if (session?.authenticated === true || sessionStorage.getItem(ADMIN_SESSION_KEY) === "active") {
                activateAdminDashboard();
            } else if (window.location.hash === "#admin") {
                window.location.replace("login.html?next=index.html%23admin");
            }
        })
        .catch(() => {
            if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "active") {
                activateAdminDashboard();
            } else if (window.location.hash === "#admin") {
                window.location.replace("login.html?next=index.html%23admin");
            }
        });
}

document.getElementById("adminLogout")?.addEventListener("click", async () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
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
    other: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>',
    facilities: '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01"/></svg>',
    animals: '<svg viewBox="0 0 24 24"><circle cx="7" cy="8" r="2"/><circle cx="17" cy="8" r="2"/><circle cx="4.5" cy="13" r="1.7"/><circle cx="19.5" cy="13" r="1.7"/><path d="M8.5 18.5c0-2.5 1.5-4.5 3.5-4.5s3.5 2 3.5 4.5c0 1.4-1.5 2-3.5 2s-3.5-.6-3.5-2Z"/></svg>',
    irrigation: '<svg viewBox="0 0 24 24"><path d="M12 21V9M12 13c-4 0-7-2.5-7-6.5 3.5 0 6.5 2.5 7 6.5ZM12 11c4 0 7-2.5 7-6.5-3.5 0-6.5 2.5-7 6.5Z"/><path d="M4 21h16"/></svg>',
    transport: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v2M16 17v2M7.5 14h.01M16.5 14h.01"/></svg>',
    education: '<svg viewBox="0 0 24 24"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 10v6"/></svg>'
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
        const targetCard = link.dataset.targetCard;
        if (targetCard) {
            const scrollTarget = link.getAttribute("href")?.slice(1);
            openPortalCard(targetCard, scrollTarget);
        }
    });
});

function setCardOpen(card, open) {
    if (!card) return;
    const trigger = card.querySelector(".portal-card-trigger");
    const body = card.querySelector(".portal-card-body");
    const label = card.querySelector(".action-label");
    if (card.dataset.card === "contact") {
        card.hidden = !open;
    }
    if (body) body.hidden = !open;
    card.classList.toggle("is-open", open);
    trigger?.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Hide" : "View";
}

function openPortalCard(cardName, scrollTargetId) {
    const card = document.querySelector(`.portal-card[data-card="${cardName}"]`);
    if (!card) return;
    setCardOpen(card, true);
    if (cardName === "complaints" && scrollTargetId === "track-complaint") {
        switchComplaintTab("track");
    }
    const target = (scrollTargetId && document.getElementById(scrollTargetId)) || card;
    requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

document.querySelectorAll(".portal-card-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
        const card = trigger.closest(".portal-card");
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        setCardOpen(card, !isOpen);
    });
});

document.querySelectorAll("[data-open-card]").forEach(control => {
    control.addEventListener("click", event => {
        if (control.tagName === "A") event.preventDefault();
        openPortalCard(control.dataset.openCard, control.dataset.scrollTo || control.getAttribute("href")?.slice(1));
    });
});

if (window.location.hash) {
    const hashId = window.location.hash.slice(1);
    const hashTarget = document.getElementById(hashId);
    const parentCard = hashTarget?.closest(".portal-card");
    if (parentCard?.dataset.card) {
        openPortalCard(parentCard.dataset.card, hashId);
    }
}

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

const TIMELINE_STAGES = ["Submitted", "Under Review", "In Progress", "Resolved"];

const CATEGORY_LABELS = {
    "Drinking Water": "Water Supply",
    "Road Problems": "Roads & Access",
    "Drainage": "Drainage",
    "Street Lights": "Electricity & Street Lights",
    "Sanitation": "Waste Management",
    "Health Problems": "Health & Sanitation",
    "Other": "Other Local Concern",
    "Public Facilities": "Public Facilities",
    "Stray Animals": "Animal Problems",
    "Agriculture and Irrigation": "Agriculture & Irrigation",
    "Public Transport": "Public Transport",
    "Education and Schools": "Education"
};

function updateVillagePreview(villageName) {
    const match = VILLAGES.find(village => village.en === villageName);
    const tag = document.getElementById("villagePreviewTag");
    const title = document.getElementById("villagePreviewTitle");
    const description = document.getElementById("villagePreviewDescription");
    const badge = document.getElementById("villagePreviewBadge");
    if (!title || !description) return;
    if (match) {
        if (tag) tag.textContent = "SELECTED VILLAGE";
        title.textContent = `${match.en} (${match.te})`;
        description.textContent = `Part of Sankada Gram Panchayat · Ready to log your problem report.`;
        if (badge) badge.textContent = "SANKADA GP";
    } else {
        if (tag) tag.textContent = "OUR PANCHAYAT";
        title.textContent = "12 villages, one community";
        description.textContent = "Select a village from the dropdown to preview details.";
        if (badge) badge.textContent = "12 VILLAGES";
    }
}

function selectVillage(villageName) {
    const selector = document.getElementById("village");
    const match = VILLAGES.find(village => village.en === villageName);
    if (!match || !selector) return;
    selector.value = match.en;
    updateVillagePreview(match.en);
}

function populateVillageSelector() {
    const selector = document.getElementById("village");
    const directory = document.getElementById("villageDirectoryGrid");
    VILLAGES.forEach(village => {
        if (selector) {
            const option = document.createElement("option");
            option.value = village.en;
            option.textContent = `${village.en} (${village.te})`;
            selector.appendChild(option);
        }

        if (directory) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "village-chip";
            chip.innerHTML = `<strong>${escapeHTML(village.en)}</strong><span>${escapeHTML(village.te)}</span>`;
            chip.addEventListener("click", () => {
                selectVillage(village.en);
                openPortalCard("complaints", "complaintForm");
                switchComplaintTab("submit");
                goToStep(1);
            });
            directory.appendChild(chip);
        }
    });

    selector?.addEventListener("change", () => {
        updateVillagePreview(selector.value);
    });
}

const categorySelect = document.getElementById("category");
const problemOptionInput = document.getElementById("problemOption");
const categoryHint = document.getElementById("categoryHint");

const PROBLEM_CATEGORIES = [
    {
        value: "Drinking Water",
        title: "Water Supply",
        description: "Pipe leaks, water shortages, borewell repairs and drinking water quality.",
        iconKey: "water",
        image: "assets/categories/water-supply.jpg",
        keywords: "tap pipe leak drinking shortage quality borewell handpump tank",
        options: [
            "Drinking Water Shortage",
            "Water Pipe Leakage",
            "Contaminated or Dirty Water",
            "Borewell / Handpump Repair",
            "Irregular Water Supply Timing",
            "Overhead Tank Maintenance",
            "Public Tap Damage",
            "Water Supply Not Available"
        ]
    },
    {
        value: "Road Problems",
        title: "Roads & Access",
        description: "Damaged CC roads, potholes, muddy lanes and blocked village routes.",
        iconKey: "roads",
        image: "assets/categories/roads-access.jpg",
        keywords: "potholes street highway bridge culvert bus stop access",
        options: [
            "Potholes on Village Roads",
            "Damaged Internal CC Roads",
            "Muddy or Unpaved Roads",
            "Blocked Village Access Route",
            "Damaged Culvert or Small Bridge",
            "Waterlogging on Roads",
            "Speed Breaker / Road Safety Issue",
            "Road Repair Needed"
        ]
    },
    {
        value: "Drainage",
        title: "Drainage",
        description: "Blocked drains, overflowing water, broken slabs and water logging.",
        iconKey: "drainage",
        image: "assets/categories/drainage.jpg",
        keywords: "drain gutter sewage flood canal irrigation waterlogging odor",
        options: [
            "Blocked Open Drains",
            "Overflowing Drainage Water",
            "Broken Drainage Covers / Slabs",
            "Stagnant Water & Bad Odor",
            "Underground Drain Blockage",
            "Rainwater Drainage Issue",
            "Drain Cleaning Required",
            "New Drainage Line Needed"
        ]
    },
    {
        value: "Street Lights",
        title: "Electricity & Street Lights",
        description: "Non-working street lamps, damaged poles, loose wires and power faults.",
        iconKey: "power",
        image: "assets/categories/street-lights.jpg",
        keywords: "power light bulb lamp pole wire transformer outage dark",
        options: [
            "Street Light Not Working",
            "Damaged Electric Pole",
            "Loose or Hanging Power Wires",
            "Frequent Power Cuts / Low Voltage",
            "Transformer Fault / Sparking",
            "Dark Spots Without Street Lights",
            "Timer / Switch Box Fault",
            "New Street Light Installation Needed"
        ]
    },
    {
        value: "Sanitation",
        title: "Waste Management",
        description: "Garbage collection, overflowing dustbins, street sweeping and dumping.",
        iconKey: "sanitation",
        image: "assets/categories/waste-management.jpg",
        keywords: "garbage trash dustbin sweep plastic waste cleaning dumping",
        options: [
            "Uncollected Household Garbage",
            "Overflowing Dustbins",
            "Irregular Sanitation Sweeping",
            "Open Garbage Dumping",
            "Blocked Village Lanes with Waste",
            "Plastic Waste Accumulation",
            "Fogging / Mosquito Control Needed",
            "Sanitation Staff Support Needed"
        ]
    },
    {
        value: "Health Problems",
        title: "Health & Sanitation",
        description: "Village clinic services, mosquito control, fever risk and safety hazards.",
        iconKey: "health",
        image: "assets/categories/health-sanitation.jpg",
        keywords: "clinic hospital doctor mosquito fogging ambulance medicine safety",
        options: [
            "Village Clinic / Sub-Center Issue",
            "Mosquito Breeding / Fever Risk",
            "Unsafe Open Well / Pit Hazard",
            "Contaminated Surroundings Near Houses",
            "Medicine / First Aid Shortage",
            "Emergency Ambulance Access Issue",
            "Public Safety Hazard",
            "Health Camp / Awareness Request"
        ]
    },
    {
        value: "Education and Schools",
        title: "Education",
        description: "Village schools, classrooms, mid-day meals, teachers and Anganwadi care.",
        iconKey: "education",
        image: "assets/categories/education.jpg",
        keywords: "school teacher classroom mid-day meal textbooks uniform anganwadi library",
        options: [
            "Teacher Shortage in Village School",
            "Classroom Repair and Furniture Needed",
            "Mid-Day Meal Quality Issues",
            "Textbooks and Uniforms Delay",
            "Anganwadi Center Maintenance",
            "School Library and Digital Lab Support",
            "Scholarship and Student Aid Assistance",
            "School Boundary Wall and Safety"
        ]
    },
    {
        value: "Stray Animals",
        title: "Animal Problems",
        description: "Street dogs, stray cattle on roads, injured animals and shelter issues.",
        iconKey: "animals",
        image: "assets/categories/animal-problems.jpg",
        keywords: "dog cattle cow stray animal attack injured dead shelter menace",
        options: [
            "Street Dog Problems",
            "Stray Cattle on Roads",
            "Animal Attacks",
            "Injured Animals",
            "Dead Animals on Roads",
            "Stray Animal Menace",
            "Cattle Entering Public Places",
            "Animal Shelter Problems"
        ]
    },
    {
        value: "Public Facilities",
        title: "Public Facilities",
        description: "Community halls, public toilets, parks, playgrounds and bus shelters.",
        iconKey: "facilities",
        image: "assets/categories/public-facilities.jpg",
        keywords: "community hall public toilet park playground bus stop shelter school",
        options: [
            "School Building Damage",
            "Drinking Water in Schools",
            "School Toilet Problems",
            "Community Hall Maintenance",
            "Public Toilet Maintenance",
            "Park Maintenance",
            "Playground Damage",
            "Public Facilities Not Available"
        ]
    }
];

function renderSubOptionsForCategory(categoryValue, matchedOptions = null) {
    const box = document.getElementById("selectedSubOptionsBox");
    if (!box) return;
    const cat = PROBLEM_CATEGORIES.find(c => c.value === categoryValue);
    if (!cat && !matchedOptions?.length) {
        box.hidden = true;
        box.innerHTML = "";
        return;
    }

    const items = matchedOptions?.length
        ? matchedOptions
        : cat.options.map(opt => ({ category: cat.value, title: cat.title, option: opt }));

    const currentOption = problemOptionInput?.value || "";
    const heading = matchedOptions?.length
        ? "Matching specific problems (click to auto-select)"
        : `Specify ${cat.title} issue (optional)`;

    box.innerHTML = `
        <div class="sub-options-head">
            <strong>${escapeHTML(heading)}</strong>
            <small>${matchedOptions?.length ? "Quick-pick from your search" : "Optional detail for faster Panchayat action"}</small>
        </div>
        <div class="sub-options-chips">
            ${items.map(item => `
                <button type="button" class="sub-option-chip" data-sub-cat="${escapeHTML(item.category)}" data-sub-opt="${escapeHTML(item.option)}" aria-pressed="${String(currentOption === item.option && categorySelect.value === item.category)}">
                    ${matchedOptions?.length ? `${escapeHTML(item.title)}: ` : ""}${escapeHTML(item.option)}
                </button>
            `).join("")}
        </div>
    `;
    box.hidden = false;

    box.querySelectorAll(".sub-option-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const catVal = chip.dataset.subCat;
            const optVal = chip.dataset.subOpt;
            const isSame = categorySelect.value === catVal && problemOptionInput?.value === optVal;
            selectCategoryCard(catVal, isSame ? "" : optVal);
        });
    });
}

function selectCategoryCard(categoryValue, specificOption = "") {
    categorySelect.value = categoryValue;
    if (problemOptionInput) problemOptionInput.value = specificOption;

    document.querySelectorAll(".category-box-card").forEach(card => {
        card.setAttribute("aria-pressed", String(card.dataset.category === categoryValue));
    });

    const label = CATEGORY_LABELS[categoryValue] || categoryValue;
    if (categoryHint) {
        categoryHint.textContent = specificOption
            ? `Selected: ${label} — ${specificOption}`
            : `Selected: ${label}`;
    }

    renderSubOptionsForCategory(categoryValue);
}

function renderCategoryDirectory() {
    const directory = document.getElementById("problemCategoryDirectory");
    if (!directory) return;

    directory.innerHTML = PROBLEM_CATEGORIES.map(cat => `
        <button type="button" class="category-box-card" data-category="${escapeHTML(cat.value)}" aria-pressed="false">
            <div class="category-box-media">
                <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.title)} problem photo" loading="lazy">
                <div class="category-box-media-shade" aria-hidden="true"></div>
                <span class="category-box-icon" aria-hidden="true">${CATEGORY_ICONS[cat.iconKey] || ""}</span>
                <span class="category-box-check" aria-hidden="true">Selected ✓</span>
            </div>
            <div class="category-box-body">
                <strong class="category-box-title">${escapeHTML(cat.title)}</strong>
                <span class="category-box-desc">${escapeHTML(cat.description)}</span>
            </div>
        </button>
    `).join("");

    directory.querySelectorAll(".category-box-card").forEach(card => {
        card.addEventListener("click", () => {
            const nextVal = card.dataset.category;
            const currentOpt = categorySelect.value === nextVal ? (problemOptionInput?.value || "") : "";
            selectCategoryCard(nextVal, currentOpt);
        });
    });
}

renderCategoryDirectory();

// Automatic live search across all 9 category box cards and their specific issues
const problemSearchInput = document.getElementById("problemSearchInput");
const clearProblemSearchBtn = document.getElementById("clearProblemSearch");
const problemSearchStatus = document.getElementById("problemSearchStatus");
const problemSearchEmpty = document.getElementById("problemSearchEmpty");

function filterProblemCategories(rawQuery) {
    const query = (rawQuery || "").trim().toLocaleLowerCase();
    const cards = [...document.querySelectorAll(".category-box-card")];

    if (clearProblemSearchBtn) clearProblemSearchBtn.hidden = !query;

    if (!query) {
        cards.forEach(card => { card.hidden = false; });
        if (problemSearchStatus) {
            problemSearchStatus.hidden = true;
            problemSearchStatus.textContent = "";
        }
        if (problemSearchEmpty) problemSearchEmpty.hidden = true;
        if (categorySelect.value) {
            renderSubOptionsForCategory(categorySelect.value);
        } else {
            renderSubOptionsForCategory("");
        }
        return;
    }

    const terms = query.split(/\s+/).filter(Boolean);
    const matchesTerms = text => {
        const lower = text.toLocaleLowerCase();
        return terms.every(term => lower.includes(term));
    };

    let visibleCards = 0;
    const matchedSubOptions = [];

    PROBLEM_CATEGORIES.forEach(cat => {
        const card = document.querySelector(`.category-box-card[data-category="${cat.value}"]`);
        if (!card) return;
        const cardText = `${cat.title} ${cat.description} ${cat.value} ${cat.keywords} ${cat.options.join(" ")}`;
        const cardMatched = matchesTerms(cardText);
        card.hidden = !cardMatched;
        if (cardMatched) visibleCards += 1;

        cat.options.forEach(opt => {
            if (matchesTerms(`${cat.title} ${opt}`)) {
                matchedSubOptions.push({ category: cat.value, title: cat.title, option: opt });
            }
        });
    });

    if (matchedSubOptions.length) {
        renderSubOptionsForCategory("", matchedSubOptions.slice(0, 12));
    } else if (!categorySelect.value) {
        renderSubOptionsForCategory("");
    }

    if (problemSearchStatus) {
        problemSearchStatus.hidden = false;
        problemSearchStatus.textContent = `${visibleCards} ${visibleCards === 1 ? "category" : "categories"}`;
    }
    if (problemSearchEmpty) {
        problemSearchEmpty.hidden = visibleCards > 0;
    }
}

function resetProblemSearch() {
    if (problemSearchInput) problemSearchInput.value = "";
    filterProblemCategories("");
}

problemSearchInput?.addEventListener("input", () => {
    filterProblemCategories(problemSearchInput.value);
});
problemSearchInput?.addEventListener("search", () => {
    filterProblemCategories(problemSearchInput.value);
});

clearProblemSearchBtn?.addEventListener("click", () => {
    resetProblemSearch();
    problemSearchInput?.focus();
});

document.getElementById("resetSearchFromEmpty")?.addEventListener("click", () => {
    resetProblemSearch();
    problemSearchInput?.focus();
});

document.getElementById("selectOtherFromSearch")?.addEventListener("click", () => {
    resetProblemSearch();
    selectCategoryCard("Other", "Other Local Concern");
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
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function normalizeStatus(status) {
    if (!status || status === "Pending") return "Submitted";
    if (TIMELINE_STAGES.includes(status)) return status;
    return "Submitted";
}

function getStatusClass(status) {
    const normalized = normalizeStatus(status);
    if (normalized === "Under Review") return "status-tag-review";
    if (normalized === "In Progress") return "status-tag-progress";
    if (normalized === "Resolved") return "status-tag-resolved";
    return "status-tag-submitted";
}

function getPriorityClass(priority) {
    const key = String(priority || "Medium").toLowerCase();
    if (key === "low") return "priority-tag-low";
    if (key === "high") return "priority-tag-high";
    if (key === "emergency") return "priority-tag-emergency";
    return "priority-tag-medium";
}

function generateUniqueComplaintId() {
    const existingIds = new Set(getComplaints().map(item => item.id.toUpperCase()));
    let candidate = "";
    do {
        const suffix = Math.floor(100000 + Math.random() * 900000);
        candidate = `GP-${suffix}`;
    } while (existingIds.has(candidate));
    return candidate;
}

/* ==========================================================================
   CITIZEN COMPLAINT PORTAL: TABS, 3-STEP WIZARD, PHOTO UPLOADS, TRACKING & HISTORY
   ========================================================================== */
let currentWizardStep = 1;
let maxReachedStep = 1;
let uploadedPhotos = [];
let lastSubmittedId = "";

function switchComplaintTab(tabName) {
    document.querySelectorAll(".ccp-tab").forEach(tab => {
        const isActive = tab.dataset.ccpTab === tabName;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll(".ccp-panel").forEach(panel => {
        panel.hidden = panel.dataset.ccpPanel !== tabName;
    });
    if (tabName === "track") {
        renderRecentTrackChips();
    } else if (tabName === "history") {
        renderComplaintHistory();
    }
}

document.querySelectorAll(".ccp-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        switchComplaintTab(tab.dataset.ccpTab);
    });
});

function goToStep(stepNumber) {
    currentWizardStep = stepNumber;
    if (stepNumber > maxReachedStep) maxReachedStep = stepNumber;

    document.querySelectorAll(".ccp-step-pane").forEach(pane => {
        pane.hidden = Number(pane.dataset.stepPane) !== stepNumber;
    });

    document.querySelectorAll(".ccp-step").forEach(indicator => {
        const step = Number(indicator.dataset.stepIndicator);
        const numBox = indicator.querySelector(".ccp-step-num");
        const isCompleted = step < stepNumber;
        const isActive = step === stepNumber;
        indicator.classList.toggle("is-active", isActive);
        indicator.classList.toggle("is-completed", isCompleted);
        if (numBox) {
            numBox.textContent = isCompleted ? "✓" : `0${step}`;
        }
    });

    if (stepNumber === 3) {
        renderReviewSummary();
    }
}

document.querySelectorAll(".ccp-step").forEach(indicator => {
    indicator.addEventListener("click", () => {
        const targetStep = Number(indicator.dataset.stepIndicator);
        if (targetStep < currentWizardStep || targetStep <= maxReachedStep) {
            if (targetStep === 3 && !validateStep1(true)) return;
            if (targetStep === 3 && !validateStep2(true)) return;
            goToStep(targetStep);
        }
    });
});

// Live character counter for problem description
const descriptionInput = document.getElementById("description");
const descriptionCharCount = document.getElementById("descriptionCharCount");
descriptionInput?.addEventListener("input", () => {
    if (descriptionCharCount) {
        descriptionCharCount.textContent = String(descriptionInput.value.length);
    }
});

// Image compression & upload previews
function readAndCompressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Could not read image"));
        reader.onload = event => {
            const img = new Image();
            img.onerror = () => resolve({ name: file.name, dataUrl: event.target.result });
            img.onload = () => {
                const maxDim = 720;
                let { width, height } = img;
                if (width > maxDim || height > maxDim) {
                    if (width >= height) {
                        height = Math.round((height / width) * maxDim);
                        width = maxDim;
                    } else {
                        width = Math.round((width / height) * maxDim);
                        height = maxDim;
                    }
                }
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve({ name: file.name, dataUrl: canvas.toDataURL("image/jpeg", 0.72) });
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function renderUploadedImages() {
    const container = document.getElementById("uploadedImageList");
    if (!container) return;
    container.innerHTML = uploadedPhotos.map((photo, index) => `
        <div class="uploaded-thumb">
            <img src="${photo.dataUrl}" alt="${escapeHTML(photo.name)}">
            <div class="uploaded-thumb-meta">
                <span title="${escapeHTML(photo.name)}">${escapeHTML(photo.name)}</span>
                <button type="button" class="remove-photo-btn" data-remove-photo="${index}">Remove</button>
            </div>
        </div>
    `).join("");

    container.querySelectorAll("[data-remove-photo]").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.removePhoto);
            uploadedPhotos.splice(idx, 1);
            renderUploadedImages();
        });
    });
}

async function handleImageFiles(fileList) {
    const files = [...fileList].filter(file => file.type.startsWith("image/"));
    if (!files.length) return;
    const remainingSlots = Math.max(0, 4 - uploadedPhotos.length);
    const toProcess = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
        showStepError("step1Error", "You can attach up to 4 photos per complaint.");
    } else {
        hideStepError("step1Error");
    }
    const processed = await Promise.all(toProcess.map(readAndCompressImage));
    uploadedPhotos = [...uploadedPhotos, ...processed];
    renderUploadedImages();
}

const imageInput = document.getElementById("complaintImages");
const uploadDropzone = document.getElementById("uploadDropzone");

imageInput?.addEventListener("change", async () => {
    await handleImageFiles(imageInput.files);
    imageInput.value = "";
});

uploadDropzone?.addEventListener("dragover", event => {
    event.preventDefault();
    uploadDropzone.classList.add("is-dragover");
});

uploadDropzone?.addEventListener("dragleave", () => {
    uploadDropzone.classList.remove("is-dragover");
});

uploadDropzone?.addEventListener("drop", async event => {
    event.preventDefault();
    uploadDropzone.classList.remove("is-dragover");
    if (event.dataTransfer?.files?.length) {
        await handleImageFiles(event.dataTransfer.files);
    }
});

function showStepError(elementId, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
}

function hideStepError(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = "";
    el.hidden = true;
}

function validateStep1(silent = false) {
    hideStepError("step1Error");
    const village = document.getElementById("village").value;
    const category = document.getElementById("category").value;
    const priority = document.querySelector('input[name="priority"]:checked')?.value;
    const description = document.getElementById("description").value.trim();
    const street = document.getElementById("locationStreet").value.trim();
    const area = document.getElementById("locationArea").value.trim();

    if (!village) {
        if (!silent) {
            showStepError("step1Error", "Please select your village from the dropdown.");
            document.getElementById("village").focus();
        }
        return false;
    }
    if (!category) {
        if (!silent) {
            showStepError("step1Error", "Please select a problem category card.");
            document.querySelector(".category-box-card")?.focus();
        }
        return false;
    }
    if (!priority) {
        if (!silent) showStepError("step1Error", "Please choose a complaint priority.");
        return false;
    }
    if (!description || description.length < 10) {
        if (!silent) {
            showStepError("step1Error", "Please provide a problem description (at least 10 characters).");
            document.getElementById("description").focus();
        }
        return false;
    }
    if (!street) {
        if (!silent) {
            showStepError("step1Error", "Please enter the street name for the problem location.");
            document.getElementById("locationStreet").focus();
        }
        return false;
    }
    if (!area) {
        if (!silent) {
            showStepError("step1Error", "Please enter the area or ward for the problem location.");
            document.getElementById("locationArea").focus();
        }
        return false;
    }
    return true;
}

function validateStep2(silent = false) {
    hideStepError("step2Error");
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const language = document.querySelector('input[name="preferredLanguage"]:checked')?.value;

    if (!name) {
        if (!silent) {
            showStepError("step2Error", "Please enter your full name.");
            document.getElementById("name").focus();
        }
        return false;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
        if (!silent) {
            showStepError("step2Error", "Please enter a valid 10-digit mobile number.");
            document.getElementById("mobile").focus();
        }
        return false;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (!silent) {
            showStepError("step2Error", "Please enter a valid email address or leave it blank.");
            document.getElementById("email").focus();
        }
        return false;
    }
    if (!language) {
        if (!silent) showStepError("step2Error", "Please select your preferred language.");
        return false;
    }
    return true;
}

document.getElementById("nextToStep2")?.addEventListener("click", () => {
    if (validateStep1()) goToStep(2);
});

document.getElementById("backToStep1")?.addEventListener("click", () => {
    goToStep(1);
});

document.getElementById("nextToStep3")?.addEventListener("click", () => {
    if (validateStep2()) goToStep(3);
});

document.getElementById("backToStep2")?.addEventListener("click", () => {
    goToStep(2);
});

function collectFormState() {
    const village = document.getElementById("village").value;
    const villageObj = VILLAGES.find(v => v.en === village);
    const category = document.getElementById("category").value;
    const problemOption = document.getElementById("problemOption")?.value || "";
    const priority = document.querySelector('input[name="priority"]:checked')?.value || "Medium";
    const description = document.getElementById("description").value.trim();
    const street = document.getElementById("locationStreet").value.trim();
    const area = document.getElementById("locationArea").value.trim();
    const landmark = document.getElementById("locationLandmark").value.trim();
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const preferredLanguage = document.querySelector('input[name="preferredLanguage"]:checked')?.value || "English";

    return {
        village,
        villageTe: villageObj ? villageObj.te : "",
        category,
        categoryLabel: CATEGORY_LABELS[category] || category,
        problemOption,
        priority,
        description,
        location: { street, area, landmark },
        photos: uploadedPhotos.map(p => ({ name: p.name, dataUrl: p.dataUrl })),
        name,
        mobile,
        email,
        preferredLanguage
    };
}

function formatCategorySummary(item) {
    const base = item.categoryLabel || CATEGORY_LABELS[item.category] || item.category;
    return item.problemOption ? `${base} — ${item.problemOption}` : base;
}

function formatLocationText(location) {
    if (!location) return "Not specified";
    return [location.street, location.area, location.landmark ? `Near ${location.landmark}` : ""].filter(Boolean).join(", ");
}

function renderReviewSummary() {
    const container = document.getElementById("reviewSummaryGrid");
    if (!container) return;
    const data = collectFormState();
    const thumbsHtml = data.photos.length
        ? `<div class="review-thumbs">${data.photos.map(p => `<img src="${p.dataUrl}" alt="${escapeHTML(p.name)}">`).join("")}</div>`
        : "<strong>No photos attached</strong>";

    container.innerHTML = `
        <article class="review-card full">
            <div class="review-card-head">
                <h4>01. Problem Details</h4>
                <button type="button" class="edit-step-btn" data-edit-step="1">Edit Details</button>
            </div>
            <div class="review-kv-list">
                <div class="review-kv"><span>Village</span><strong>${escapeHTML(data.village)}${data.villageTe ? ` (${escapeHTML(data.villageTe)})` : ""}</strong></div>
                <div class="review-kv"><span>Category</span><strong>${escapeHTML(formatCategorySummary(data))}</strong></div>
                <div class="review-kv"><span>Priority</span><div><span class="priority-tag ${getPriorityClass(data.priority)}">${escapeHTML(data.priority)}</span></div></div>
                <div class="review-kv"><span>Location</span><strong>${escapeHTML(formatLocationText(data.location))}</strong></div>
                <div class="review-kv"><span>Description</span><strong>${escapeHTML(data.description)}</strong></div>
                <div class="review-kv"><span>Photos</span><div>${thumbsHtml}</div></div>
            </div>
        </article>
        <article class="review-card full">
            <div class="review-card-head">
                <h4>02. Citizen Details</h4>
                <button type="button" class="edit-step-btn" data-edit-step="2">Edit Details</button>
            </div>
            <div class="review-kv-list">
                <div class="review-kv"><span>Full Name</span><strong>${escapeHTML(data.name)}</strong></div>
                <div class="review-kv"><span>Mobile</span><strong>${escapeHTML(data.mobile)}</strong></div>
                <div class="review-kv"><span>Email</span><strong>${escapeHTML(data.email || "Not provided")}</strong></div>
                <div class="review-kv"><span>Language</span><strong>${escapeHTML(data.preferredLanguage)}</strong></div>
            </div>
        </article>
    `;

    container.querySelectorAll("[data-edit-step]").forEach(btn => {
        btn.addEventListener("click", () => {
            goToStep(Number(btn.dataset.editStep));
        });
    });
}

function showSuccessScreen(complaint) {
    lastSubmittedId = complaint.id;
    document.getElementById("complaintForm").hidden = true;
    document.querySelector(".ccp-stepper").hidden = true;
    const screen = document.getElementById("complaintSuccessScreen");
    screen.hidden = false;
    document.getElementById("successRefId").textContent = complaint.id;

    document.getElementById("successDetailsSummary").innerHTML = `
        <div class="review-kv-list">
            <div class="review-kv"><span>Village</span><strong>${escapeHTML(complaint.village)}</strong></div>
            <div class="review-kv"><span>Category</span><strong>${escapeHTML(formatCategorySummary(complaint))}</strong></div>
            <div class="review-kv"><span>Priority</span><div><span class="priority-tag ${getPriorityClass(complaint.priority)}">${escapeHTML(complaint.priority)}</span></div></div>
            <div class="review-kv"><span>Location</span><strong>${escapeHTML(formatLocationText(complaint.location))}</strong></div>
            <div class="review-kv"><span>Submitted By</span><strong>${escapeHTML(complaint.name)} (${escapeHTML(complaint.mobile)})</strong></div>
            <div class="review-kv"><span>Status</span><div><span class="status-tag status-tag-submitted">${escapeHTML(complaint.status)}</span></div></div>
        </div>
    `;
}

function resetComplaintWizard() {
    const form = document.getElementById("complaintForm");
    form.reset();
    form.hidden = false;
    document.querySelector(".ccp-stepper").hidden = false;
    document.getElementById("complaintSuccessScreen").hidden = true;

    categorySelect.value = "";
    if (problemOptionInput) problemOptionInput.value = "";
    resetProblemSearch();
    document.querySelectorAll(".category-box-card").forEach(card => {
        card.setAttribute("aria-pressed", "false");
    });
    renderSubOptionsForCategory("");
    categoryHint.textContent = "Choose one category card to continue.";
    updateVillagePreview("");
    if (descriptionCharCount) descriptionCharCount.textContent = "0";
    uploadedPhotos = [];
    renderUploadedImages();
    maxReachedStep = 1;
    hideStepError("step1Error");
    hideStepError("step2Error");
    goToStep(1);
}

// Final form submission
document.getElementById("complaintForm")?.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateStep1()) {
        goToStep(1);
        return;
    }
    if (!validateStep2()) {
        goToStep(2);
        return;
    }

    const data = collectFormState();
    const now = new Date();
    const complaint = {
        id: generateUniqueComplaintId(),
        ...data,
        status: "Submitted",
        timeline: [{ stage: "Submitted", time: now.toLocaleString() }],
        date: now.toLocaleDateString(),
        createdAt: now.toISOString(),
        rating: null,
        feedback: ""
    };

    const complaints = getComplaints();
    complaints.unshift(complaint);
    try {
        saveComplaints(complaints);
    } catch {
        // Fallback if attached images exceed browser localStorage quota
        complaint.photos = [];
        complaints[0] = complaint;
        saveComplaints(complaints);
    }

    showSuccessScreen(complaint);
    displayComplaints();
});

// Success Screen Actions
document.getElementById("copyComplaintIdBtn")?.addEventListener("click", async event => {
    const btn = event.currentTarget;
    if (!lastSubmittedId) return;
    try {
        await navigator.clipboard.writeText(lastSubmittedId);
    } catch {
        const temp = document.createElement("textarea");
        temp.value = lastSubmittedId;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
    }
    const original = btn.textContent;
    btn.textContent = "Copied! ✓";
    setTimeout(() => { btn.textContent = original; }, 2000);
});

document.getElementById("trackCreatedBtn")?.addEventListener("click", () => {
    if (!lastSubmittedId) return;
    switchComplaintTab("track");
    const refInput = document.getElementById("complaintReference");
    refInput.value = lastSubmittedId;
    renderTrackedComplaint(lastSubmittedId);
});

document.getElementById("submitAnotherBtn")?.addEventListener("click", () => {
    resetComplaintWizard();
});

// Track Complaint & 4-Stage Status Timeline + Feedback
function getStageTimestamp(complaint, stage) {
    const entry = complaint.timeline?.find(item => item.stage === stage);
    if (entry) return entry.time;
    if (stage === "Submitted") return complaint.date || "";
    return "";
}

function renderFeedbackSection(complaint) {
    if (normalizeStatus(complaint.status) !== "Resolved") return "";

    if (complaint.rating) {
        const stars = "★".repeat(complaint.rating) + "☆".repeat(5 - complaint.rating);
        return `
            <div class="feedback-box">
                <h5>Your Resolution Feedback</h5>
                <div class="feedback-saved">
                    <strong>${stars} (${complaint.rating}/5)</strong>
                    ${complaint.feedback ? `<p style="margin-top:6px;">${escapeHTML(complaint.feedback)}</p>` : ""}
                    <small style="display:block;margin-top:4px;color:#4f6458;">Submitted on ${escapeHTML(complaint.feedbackDate || complaint.date)}</small>
                </div>
            </div>
        `;
    }

    return `
        <div class="feedback-box" data-feedback-for="${escapeHTML(complaint.id)}">
            <h5>Rate Resolution &amp; Share Feedback</h5>
            <p>Your complaint has been marked resolved. Please rate your experience.</p>
            <div class="star-rating-group" role="radiogroup" aria-label="Star rating">
                ${[1, 2, 3, 4, 5].map(star => `<button type="button" class="star-btn" data-star="${star}" aria-label="${star} star">★</button>`).join("")}
            </div>
            <textarea id="feedbackTextInput" placeholder="Share optional feedback about how quickly and well this issue was resolved..."></textarea>
            <button type="button" class="primary-btn" id="submitFeedbackBtn">Submit Feedback</button>
            <p class="ccp-error-banner" id="feedbackError" hidden></p>
        </div>
    `;
}

function renderTrackedComplaint(referenceId) {
    const result = document.getElementById("complaintTrackingResult");
    if (!result) return;
    const query = referenceId.trim().toUpperCase();
    const complaint = getComplaints().find(item => item.id.toUpperCase() === query);

    if (!complaint) {
        result.className = "ccp-tracking-card is-error";
        result.textContent = "We couldn't find a complaint with that reference ID. Check the ID and try again.";
        return;
    }

    const currentStatus = normalizeStatus(complaint.status);
    const currentIndex = TIMELINE_STAGES.indexOf(currentStatus);
    const nextStage = currentIndex < TIMELINE_STAGES.length - 1 ? TIMELINE_STAGES[currentIndex + 1] : null;

    const timelineHtml = TIMELINE_STAGES.map((stage, idx) => {
        const stateClass = idx < currentIndex ? "is-done" : (idx === currentIndex ? "is-current" : "");
        const dotText = idx < currentIndex ? "✓" : `0${idx + 1}`;
        const timeText = getStageTimestamp(complaint, stage);
        return `
            <li class="timeline-step ${stateClass}">
                <span class="timeline-dot">${dotText}</span>
                <strong>${escapeHTML(stage)}</strong>
                <small>${escapeHTML(timeText || (idx <= currentIndex ? "Completed" : "Pending"))}</small>
            </li>
        `;
    }).join("");

    const photosHtml = complaint.photos?.length
        ? `<div class="review-thumbs" style="margin-top:10px;">${complaint.photos.map(p => `<img src="${p.dataUrl}" alt="${escapeHTML(p.name || "Uploaded photo")}">`).join("")}</div>`
        : "";

    result.className = "ccp-tracking-card is-visible";
    result.innerHTML = `
        <div class="tracking-top-row">
            <h4>Complaint ${escapeHTML(complaint.id)}</h4>
            <div class="tracking-badges">
                ${complaint.priority ? `<span class="priority-tag ${getPriorityClass(complaint.priority)}">${escapeHTML(complaint.priority)}</span>` : ""}
                <span class="status-tag ${getStatusClass(currentStatus)}">${escapeHTML(currentStatus)}</span>
            </div>
        </div>

        <div class="review-kv-list" style="margin-bottom:12px;">
            <div class="review-kv"><span>Village</span><strong>${escapeHTML(complaint.village)}</strong></div>
            <div class="review-kv"><span>Category</span><strong>${escapeHTML(formatCategorySummary(complaint))}</strong></div>
            ${complaint.location ? `<div class="review-kv"><span>Location</span><strong>${escapeHTML(formatLocationText(complaint.location))}</strong></div>` : ""}
            <div class="review-kv"><span>Description</span><strong>${escapeHTML(complaint.description)}</strong></div>
            <div class="review-kv"><span>Submitted On</span><strong>${escapeHTML(complaint.date)}</strong></div>
        </div>
        ${photosHtml}

        <ol class="timeline-steps" aria-label="Complaint status timeline">${timelineHtml}</ol>

        ${nextStage ? `
            <div class="timeline-demo-bar">
                <span>Demo Preview: Simulate Panchayat status update to <strong>${escapeHTML(nextStage)}</strong>.</span>
                <button type="button" class="secondary-outline-btn" id="advanceDemoStatusBtn">Advance to ${escapeHTML(nextStage)}</button>
            </div>
        ` : ""}

        ${renderFeedbackSection(complaint)}
    `;

    document.getElementById("advanceDemoStatusBtn")?.addEventListener("click", () => {
        if (!nextStage) return;
        const updated = getComplaints().map(item => {
            if (item.id !== complaint.id) return item;
            const timeline = Array.isArray(item.timeline) ? [...item.timeline] : [{ stage: "Submitted", time: item.date }];
            timeline.push({ stage: nextStage, time: new Date().toLocaleString() });
            return { ...item, status: nextStage, timeline };
        });
        saveComplaints(updated);
        displayComplaints();
        renderTrackedComplaint(complaint.id);
    });

    const feedbackBox = result.querySelector("[data-feedback-for]");
    if (feedbackBox) {
        let selectedRating = 0;
        const starButtons = feedbackBox.querySelectorAll(".star-btn");
        starButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                selectedRating = Number(btn.dataset.star);
                starButtons.forEach(s => {
                    s.classList.toggle("is-lit", Number(s.dataset.star) <= selectedRating);
                });
            });
        });

        feedbackBox.querySelector("#submitFeedbackBtn")?.addEventListener("click", () => {
            const errEl = feedbackBox.querySelector("#feedbackError");
            if (!selectedRating) {
                errEl.textContent = "Please select a 1 to 5 star rating.";
                errEl.hidden = false;
                return;
            }
            const feedbackText = feedbackBox.querySelector("#feedbackTextInput").value.trim();
            const updated = getComplaints().map(item =>
                item.id === complaint.id
                    ? { ...item, rating: selectedRating, feedback: feedbackText, feedbackDate: new Date().toLocaleDateString() }
                    : item
            );
            saveComplaints(updated);
            displayComplaints();
            renderTrackedComplaint(complaint.id);
        });
    }
}

function renderRecentTrackChips() {
    const container = document.getElementById("recentTrackChips");
    if (!container) return;
    const recent = getComplaints().slice(0, 4);
    if (!recent.length) {
        container.innerHTML = "";
        return;
    }
    container.innerHTML = `<span>Recent IDs:</span>` + recent.map(item =>
        `<button type="button" class="recent-chip-btn" data-track-id="${escapeHTML(item.id)}">${escapeHTML(item.id)}</button>`
    ).join("");
    container.querySelectorAll("[data-track-id]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.trackId;
            document.getElementById("complaintReference").value = id;
            renderTrackedComplaint(id);
        });
    });
}

document.getElementById("trackComplaintForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const reference = document.getElementById("complaintReference").value.trim();
    if (reference) renderTrackedComplaint(reference);
});

// My Complaint History
function renderComplaintHistory() {
    const list = document.getElementById("complaintHistoryList");
    if (!list) return;

    const complaints = getComplaints();
    const search = (document.getElementById("historySearch")?.value || "").trim().toLocaleLowerCase();
    const statusFilter = document.getElementById("historyStatusFilter")?.value || "all";
    const categoryFilter = document.getElementById("historyCategoryFilter")?.value || "all";
    const priorityFilter = document.getElementById("historyPriorityFilter")?.value || "all";

    const filtered = complaints.filter(item => {
        const status = normalizeStatus(item.status);
        const locationText = formatLocationText(item.location);
        const haystack = `${item.id} ${item.village} ${item.category} ${item.categoryLabel || ""} ${item.problemOption || ""} ${item.description} ${locationText} ${item.name}`.toLocaleLowerCase();
        const matchesSearch = !search || haystack.includes(search);
        const matchesStatus = statusFilter === "all" || status === statusFilter;
        const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
        const matchesPriority = priorityFilter === "all" || (item.priority || "Medium") === priorityFilter;
        return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });

    if (!complaints.length) {
        list.innerHTML = `<div class="history-empty">No complaints submitted yet. Use the <strong>Submit Complaint</strong> tab to file your first report.</div>`;
        return;
    }

    if (!filtered.length) {
        list.innerHTML = `<div class="history-empty">No complaints match your search or filter criteria.</div>`;
        return;
    }

    list.innerHTML = filtered.map(item => {
        const status = normalizeStatus(item.status);
        const priority = item.priority || "Medium";
        const label = formatCategorySummary(item);
        const ratingHtml = item.rating
            ? `<span class="status-tag status-tag-resolved">${"★".repeat(item.rating)} (${item.rating}/5)</span>`
            : "";
        const thumbs = item.photos?.length
            ? `<div class="review-thumbs">${item.photos.map(p => `<img src="${p.dataUrl}" alt="${escapeHTML(p.name || "Photo")}">`).join("")}</div>`
            : "";

        return `
            <article class="history-card">
                <div class="history-card-top">
                    <div class="history-card-id">
                        <strong>${escapeHTML(item.id)}</strong>
                        <span class="priority-tag ${getPriorityClass(priority)}">${escapeHTML(priority)}</span>
                        <span class="status-tag ${getStatusClass(status)}">${escapeHTML(status)}</span>
                        ${ratingHtml}
                    </div>
                    <small style="color:#65746b;">${escapeHTML(item.date)}</small>
                </div>
                <div class="history-card-meta">
                    <strong>${escapeHTML(item.village)}</strong> · ${escapeHTML(label)}
                    ${item.location ? ` · ${escapeHTML(formatLocationText(item.location))}` : ""}
                </div>
                <p class="history-card-desc">${escapeHTML(item.description)}</p>
                ${thumbs}
                <div class="history-card-footer">
                    <small style="color:#5c6b62;">Reported by ${escapeHTML(item.name)}</small>
                    <button type="button" class="secondary-outline-btn" style="min-height:36px;padding:0 12px;font-size:12px;" data-open-track="${escapeHTML(item.id)}">
                        ${status === "Resolved" && !item.rating ? "View Timeline &amp; Rate" : "View Status Timeline"}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    list.querySelectorAll("[data-open-track]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.openTrack;
            switchComplaintTab("track");
            document.getElementById("complaintReference").value = id;
            renderTrackedComplaint(id);
        });
    });
}

["historySearch", "historyStatusFilter", "historyCategoryFilter", "historyPriorityFilter"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderComplaintHistory);
});

// Render the local-demo dashboard and public counts from complaints stored in this browser.
function displayComplaints() {
    const complaints = getComplaints();
    document.getElementById("publicComplaintCount").textContent = complaints.length;
    const historyBadge = document.getElementById("historyCountBadge");
    if (historyBadge) historyBadge.textContent = complaints.length;

    const pending = complaints.filter(item => normalizeStatus(item.status) !== "Resolved").length;
    const resolved = complaints.filter(item => normalizeStatus(item.status) === "Resolved").length;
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
            <span>${escapeHTML(CATEGORY_LABELS[category] || category)}</span>
            <div class="category-bar-track"><i style="width:${Math.round(count / complaints.length * 100)}%"></i></div>
            <b>${count}</b>
        </div>
    `).join("") : `<p class="chart-empty">Complaint categories will appear here when residents submit a report.</p>`;

    const list = document.getElementById("complaintList");
    const search = document.getElementById("complaintSearch").value.trim().toLocaleLowerCase();
    const statusFilter = document.getElementById("complaintStatusFilter").value;
    const filtered = complaints.filter(item => {
        const normalized = normalizeStatus(item.status);
        const matchesSearch = `${item.id} ${item.name} ${item.village} ${item.category}`.toLocaleLowerCase().includes(search);
        const matchesStatus =
            statusFilter === "all" ||
            (statusFilter === "Pending" && normalized !== "Resolved") ||
            (statusFilter === "Resolved" && normalized === "Resolved");
        return matchesSearch && matchesStatus;
    });

    if (complaints.length === 0) {
        list.innerHTML = `<p class="complaint-empty">No complaints yet. New citizen submissions will appear here.</p>`;
    } else if (filtered.length === 0) {
        list.innerHTML = `<p class="complaint-empty">No complaints match your search and filter.</p>`;
    } else {
        list.innerHTML = filtered.map(item => {
            const normalized = normalizeStatus(item.status);
            const isResolved = normalized === "Resolved";
            return `
                <div class="complaint-item">
                    <div class="complaint-record-main">
                        <strong>${escapeHTML(item.id)}</strong>
                        <span>${escapeHTML(CATEGORY_LABELS[item.category] || item.category)}</span>
                        <small>${escapeHTML(item.village)} · ${escapeHTML(item.date)}</small>
                    </div>
                    <div class="complaint-record-action">
                        <span class="complaint-status ${isResolved ? "is-resolved" : "is-pending"}">${escapeHTML(normalized)}</span>
                        ${!isResolved
                            ? `<button type="button" data-resolve="${escapeHTML(item.id)}">Mark resolved</button>`
                            : ""}
                    </div>
                </div>
            `;
        }).join("");
    }

    list.querySelectorAll("[data-resolve]").forEach(button => {
        button.addEventListener("click", () => {
            const updated = getComplaints().map(item => {
                if (item.id !== button.dataset.resolve) return item;
                const timeline = Array.isArray(item.timeline) ? [...item.timeline] : [{ stage: "Submitted", time: item.date }];
                if (!timeline.some(t => t.stage === "Resolved")) {
                    timeline.push({ stage: "Resolved", time: new Date().toLocaleString() });
                }
                return { ...item, status: "Resolved", timeline };
            });

            saveComplaints(updated);
            displayComplaints();
        });
    });

    renderRecentTrackChips();
    renderComplaintHistory();
}

document.getElementById("complaintSearch").addEventListener("input", displayComplaints);
document.getElementById("complaintStatusFilter").addEventListener("change", displayComplaints);
displayComplaints();

/* ==========================================================================
   HERO BANNER: MP4 VIDEO FALLBACK + LIVE ATMOSPHERIC VALLEY ANIMATION
   ========================================================================== */
function initHeroAtmosphere() {
    const video = document.getElementById("heroBgVideo");
    const canvas = document.getElementById("valleyAtmosphereCanvas");
    if (!canvas) return;

    let rafId = null;
    let videoReady = false;

    if (video) {
        video.addEventListener("canplay", () => {
            videoReady = true;
            video.hidden = false;
            canvas.hidden = true;
            if (rafId) cancelAnimationFrame(rafId);
            video.play().catch(() => {});
        }, { once: true });
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clouds = Array.from({ length: 6 }, (_, i) => ({
        x: (i / 6) * 1.2 - 0.1,
        y: 0.05 + (i % 3) * 0.045,
        rx: 0.14 + (i % 3) * 0.04,
        ry: 0.028 + (i % 2) * 0.014,
        speed: 0.012 + (i % 3) * 0.005,
        alpha: 0.13 + (i % 2) * 0.06
    }));

    const mists = Array.from({ length: 9 }, (_, i) => ({
        x: (i / 9) * 1.3 - 0.15,
        y: 0.37 + (i % 4) * 0.042,
        rx: 0.18 + (i % 3) * 0.06,
        ry: 0.032 + (i % 2) * 0.016,
        speed: (i % 2 === 0 ? 1 : -1) * (0.016 + (i % 3) * 0.006),
        alpha: 0.18 + (i % 3) * 0.06
    }));

    const motes = Array.from({ length: 28 }, (_, i) => ({
        x: ((i * 37) % 100) / 100,
        y: 0.48 + ((i * 53) % 46) / 100,
        r: 1.2 + (i % 2) * 0.9,
        vx: 0.02 + (i % 5) * 0.005,
        vy: -0.006 - (i % 3) * 0.002,
        alpha: 0.28 + (i % 4) * 0.08
    }));

    function resize() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
    }

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();
    function render(now) {
        if (videoReady) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Soft golden sunrise rays fanning across the valley pass
        const rayPulse = prefersReduced ? 0.8 : 0.65 + 0.35 * Math.sin(now * 0.0009);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let i = 0; i < 3; i++) {
            const rayGrad = ctx.createLinearGradient(0.14 * w, 0.18 * h, (0.42 + i * 0.16) * w, 0.72 * h);
            rayGrad.addColorStop(0, `rgba(255, 224, 140, ${0.14 * rayPulse})`);
            rayGrad.addColorStop(0.55, `rgba(255, 218, 120, ${0.06 * rayPulse})`);
            rayGrad.addColorStop(1, "rgba(255, 218, 120, 0)");
            ctx.fillStyle = rayGrad;
            ctx.beginPath();
            ctx.moveTo(0.12 * w, 0.16 * h);
            ctx.lineTo((0.36 + i * 0.16) * w, 0.76 * h);
            ctx.lineTo((0.52 + i * 0.16) * w, 0.76 * h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Soft drifting clouds across the upper sky
        clouds.forEach(c => {
            if (!prefersReduced) {
                c.x += c.speed * dt;
                if (c.x - c.rx > 1.15) c.x = -c.rx - 0.1;
            }
            const gx = c.x * w;
            const gy = c.y * h;
            const gr = c.rx * w;
            ctx.save();
            ctx.translate(gx, gy);
            ctx.scale(1, (c.ry * h) / Math.max(1, gr));
            const grad = ctx.createRadialGradient(0, 0, gr * 0.1, 0, 0, gr);
            grad.addColorStop(0, `rgba(255, 248, 224, ${c.alpha})`);
            grad.addColorStop(1, "rgba(255, 248, 224, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, gr, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // Valley mist & fog rolling gently between mountain ridges
        mists.forEach(m => {
            if (!prefersReduced) {
                m.x += m.speed * dt;
                if (m.speed > 0 && m.x - m.rx > 1.2) m.x = -m.rx - 0.1;
                if (m.speed < 0 && m.x + m.rx < -0.2) m.x = 1.1 + m.rx;
            }
            const gx = m.x * w;
            const gy = m.y * h;
            const gr = m.rx * w;
            ctx.save();
            ctx.translate(gx, gy);
            ctx.scale(1, (m.ry * h) / Math.max(1, gr));
            const grad = ctx.createRadialGradient(0, 0, gr * 0.08, 0, 0, gr);
            grad.addColorStop(0, `rgba(255, 253, 244, ${m.alpha})`);
            grad.addColorStop(0.55, `rgba(246, 250, 245, ${m.alpha * 0.45})`);
            grad.addColorStop(1, "rgba(255, 253, 244, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, gr, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // Warm morning breeze shimmer over fields
        motes.forEach(p => {
            if (!prefersReduced) {
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                if (p.x > 1.05) p.x = -0.05;
                if (p.y < 0.35) p.y = 0.98;
            }
            ctx.fillStyle = `rgba(255, 234, 170, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
            ctx.fill();
        });

        if (!prefersReduced) {
            rafId = requestAnimationFrame(render);
        }
    }

    rafId = requestAnimationFrame(render);
}

initHeroAtmosphere();
