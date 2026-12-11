const supportedLanguages = ["es", "en", "pt"];
const requestedLanguage = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
const selectedLanguage = supportedLanguages.includes(requestedLanguage) ? requestedLanguage : null;

function initializeLocalizedPage(initializePage) {
    const language = selectedLanguage ?? "es";
    const script = document.createElement("script");

    // Los archivos de configuración declaran const config como scripts clásicos.
    script.src = `conf/config${language.toUpperCase()}.json`;
    script.addEventListener("load", () => {
        document.documentElement.lang = language;
        renderSharedTexts(config);
        initializeMenu(config);
        initializePage(config);
    });
    document.head.append(script);
}

function renderSharedTexts(config) {
    const brandParts = document.querySelector(".brand").children;
    config.site.forEach((text, index) => {
        brandParts[index].textContent = text;
    });

    document.querySelector(".site-nav").setAttribute("aria-label", config.navigation);
    document.querySelector("footer").textContent = config.copyRight;

    const searchInput = document.querySelector(".search input");
    searchInput.setAttribute("aria-label", config.name);
    searchInput.placeholder = `${config.name}...`;
    document.querySelector(".search button").textContent = config.search;
}

function initializeMenu(config) {
    const menu = document.querySelector(".menu-icon");
    menu.setAttribute("aria-label", config.menu);
    menu.addEventListener("click", () => {
        const expanded = menu.getAttribute("aria-expanded") === "true";
        menu.setAttribute("aria-expanded", String(!expanded));
    });

    const shortcut = document.querySelector(".profile-shortcut");
    shortcut.setAttribute("aria-label", config.profile);
    shortcut.querySelector(".profile-shortcut-label").textContent = config.profile;
    // El paso 4 del laboratorio coloca el perfil propio al principio del directorio.
    const [ownProfile] = profiles;
    if (ownProfile) {
        shortcut.href = localizedHref("profile.html", { ci: ownProfile.ci });
    }
}

function localizedHref(page, parameters = {}) {
    const query = new URLSearchParams(parameters);
    if (selectedLanguage) {
        query.set("lang", selectedLanguage);
    }

    return query.size ? `${page}?${query}` : page;
}
