function initializeIndex(config) {
    document.title = `${config.semester} | ${config.site.join("")}`;
    document.querySelector("#semester").textContent = config.semester;

    renderProfiles(profiles);
    initializeSearch(config.noSearchResults);
}

function normalizeSearch(text) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function initializeSearch(noResultsMessage) {
    const form = document.querySelector(".search");
    const input = form.elements.namedItem("nombre");
    const status = document.querySelector(".search-status");
    const cards = Array.from(document.querySelectorAll(".students .student"), (card) => ({
        card,
        name: normalizeSearch(card.querySelector(".student-name").textContent),
    }));
    const [beforeQuery, afterQuery = ""] = noResultsMessage.split("[query]");

    function filterProfiles() {
        const term = input.value.trim();
        const query = normalizeSearch(term);
        let hasResults = false;
        for (const { card, name } of cards) {
            card.hidden = !name.includes(query);
            hasResults ||= !card.hidden;
        }

        if (hasResults || !term) {
            status.replaceChildren();
            return;
        }

        const queryText = document.createElement("strong");
        queryText.textContent = term;
        status.replaceChildren(beforeQuery, queryText, afterQuery);
    }

    input.value = new URLSearchParams(window.location.search).get("nombre") ?? "";
    input.addEventListener("input", filterProfiles);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const url = new URL(window.location.href);
        const term = input.value.trim();
        if (term) {
            url.searchParams.set("nombre", term);
        } else {
            url.searchParams.delete("nombre");
        }
        window.history.replaceState(window.history.state, "", url);
        filterProfiles();
    });
    filterProfiles();
}

function renderProfiles(profileList) {
    const studentList = document.querySelector(".students");
    const template = document.querySelector("#student-template");

    const cards = profileList.map(({ ci, image_ext, name }) => {
        const card = template.content.firstElementChild.cloneNode(true);
        const link = card.querySelector(".student-link");
        link.href = localizedHref("profile.html", { ci });

        const imagePath = `${ci}/${ci}`;
        card.querySelector("source").srcset = `${imagePath}Small${image_ext}`;
        card.querySelector("img").src = `${imagePath}Big${image_ext}`;
        card.querySelector(".student-name").textContent = name;

        card.addEventListener("click", (event) => {
            // El enlace conserva su comportamiento nativo dentro de la tarjeta.
            if (!link.contains(event.target)) {
                window.location.assign(link.href);
            }
        });

        return card;
    });

    studentList.replaceChildren(...cards);
}

// Los scripts con defer se ejecutan en orden después de analizar el HTML.
initializeLocalizedPage(initializeIndex);
