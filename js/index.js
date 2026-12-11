function initializeIndex() {
    const [sitePrefix, university, siteSuffix] = config.site;
    const [brandPrefix, brandUniversity, brandSuffix] = document.querySelector(".brand").children;
    brandPrefix.textContent = sitePrefix;
    brandUniversity.textContent = university;
    brandSuffix.textContent = siteSuffix;

    document.title = `${config.semester} | ${config.site.join("")}`;
    document.querySelector("#semester").textContent = config.semester;
    document.querySelector("footer").textContent = config.copyRight;

    const searchInput = document.querySelector(".search input");
    searchInput.setAttribute("aria-label", config.name);
    searchInput.placeholder = `${config.name}...`;
    document.querySelector(".search button").textContent = config.search;

    renderProfiles(profiles);
}

function renderProfiles(profileList) {
    const studentList = document.querySelector(".students");
    const template = document.querySelector("#student-template");

    const cards = profileList.map(({ ci, image_ext, name }) => {
        const card = template.content.firstElementChild.cloneNode(true);
        const link = card.querySelector(".student-link");
        const query = new URLSearchParams({ ci });
        link.href = `profile.html?${query}`;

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
initializeIndex();
