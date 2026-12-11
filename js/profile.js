function initializeProfile(config) {
    document.title = `${config.profile} | ${config.site.join("")}`;
    document.querySelector(".brand").href = localizedHref("index.html");

    const searchForm = document.querySelector(".search");
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const term = searchForm.elements.namedItem("nombre").value.trim();
        const parameters = term ? { nombre: term } : {};
        window.location.assign(localizedHref("index.html", parameters));
    });

    const ci = new URLSearchParams(window.location.search).get("ci");
    const entry = profiles.find((item) => item.ci === ci);
    const showUnavailable = () => showUnavailableProfile(config.profileUnavailable);
    if (!entry) {
        showUnavailable();
        return;
    }

    // El archivo declara const profile y se carga como un script clásico.
    const script = document.createElement("script");
    script.src = `${encodeURIComponent(entry.ci)}/profile.json`;
    script.addEventListener("load", () => {
        if (typeof profile === "undefined" || profile.ci !== entry.ci) {
            showUnavailable();
            return;
        }

        renderProfile(profile, config);
    });
    script.addEventListener("error", showUnavailable);
    document.head.append(script);
}

function showUnavailableProfile(message) {
    const status = document.querySelector("#profile-status");
    status.textContent = message;
    status.hidden = false;
}

function renderProfile(student, config) {
    document.title = `${student.name} | ${config.site.join("")}`;
    document.querySelector("#profile-name").textContent = student.name;
    document.querySelector(".description").textContent = student.description;

    const imagePath = `${student.ci}/${student.ci}`;
    const photo = document.querySelector(".profile-photo img");
    photo.alt = student.name;
    document.querySelector(".profile-photo source").srcset = `${imagePath}Small${student.image_ext}`;
    photo.src = `${imagePath}Big${student.image_ext}`;

    renderPreferences(student, config);

    const [beforeEmail, afterEmail = ""] = config.email.split("[email]");
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${student.email}`;
    emailLink.textContent = student.email;
    document.querySelector(".profile-contact").append(beforeEmail, emailLink, afterEmail);
    document.querySelector(".profile").hidden = false;
}

function renderPreferences(student, config) {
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

initializeLocalizedPage(initializeProfile);
