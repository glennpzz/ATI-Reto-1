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
}

// Los scripts con defer se ejecutan en orden después de analizar el HTML.
initializeIndex();
