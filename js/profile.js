function initializeProfile() {
    const [sitePrefix, university, siteSuffix] = config.site;
    const [brandPrefix, brandUniversity, brandSuffix] = document.querySelector(".brand").children;
    brandPrefix.textContent = sitePrefix;
    brandUniversity.textContent = university;
    brandSuffix.textContent = siteSuffix;

    document.title = `${config.profile} | ${config.site.join("")}`;
    document.querySelector("footer").textContent = config.copyRight;

    const searchInput = document.querySelector(".search input");
    searchInput.setAttribute("aria-label", config.name);
    searchInput.placeholder = `${config.name}...`;
    document.querySelector(".search button").textContent = config.search;

    const ci = new URLSearchParams(window.location.search).get("ci");
    const entry = profiles.find((item) => item.ci === ci);
    if (!entry) {
        showUnavailableProfile();
        return;
    }

    // El archivo declara const profile y se carga como un script clásico.
    const script = document.createElement("script");
    script.src = `${encodeURIComponent(entry.ci)}/profile.json`;
    script.addEventListener("load", () => {
        if (typeof profile === "undefined" || profile.ci !== entry.ci) {
            showUnavailableProfile();
            return;
        }

        renderProfile(profile);
    });
    script.addEventListener("error", showUnavailableProfile);
    document.head.append(script);
}

function showUnavailableProfile() {
    const status = document.querySelector("#profile-status");
    status.textContent = config.profileUnavailable;
    status.hidden = false;
}

function renderProfile(student) {
    document.title = `${student.name} | ${config.site.join("")}`;
    document.querySelector("#profile-name").textContent = student.name;
    document.querySelector(".description").textContent = student.description;

    const imagePath = `${student.ci}/${student.ci}`;
    const photo = document.querySelector(".profile-photo img");
    photo.alt = student.name;
    document.querySelector(".profile-photo source").srcset = `${imagePath}Small${student.image_ext}`;
    photo.src = `${imagePath}Big${student.image_ext}`;

    renderPreferences(student);

    const [beforeEmail, afterEmail = ""] = config.email.split("[email]");
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${student.email}`;
    emailLink.textContent = student.email;
    document.querySelector(".profile-contact").append(beforeEmail, emailLink, afterEmail);
    document.querySelector(".profile").hidden = false;
}

function renderPreferences(student) {
    const preferences = document.querySelector(".preferences");
    for (const key of ["color", "book", "music", "video_game", "language"]) {
        const value = student[key];
        const values = Array.isArray(value) ? value : [value];
        if (values.length === 0 || !values[0]) {
            continue;
        }

        const labels = config[key];
        const label = Array.isArray(labels) ? labels[values.length > 1 ? 1 : 0] : labels;
        const term = document.createElement("dt");
        term.textContent = `${label}:`;
        const definition = document.createElement("dd");
        definition.textContent = values.join(", ");
        preferences.append(term, definition);
    }
}

initializeProfile();
