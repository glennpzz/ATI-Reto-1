function initializeIndex(config) {
    document.title = `${config.semester} | ${config.site.join("")}`;
    document.querySelector("#semester").textContent = config.semester;

    renderProfiles(profiles);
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
