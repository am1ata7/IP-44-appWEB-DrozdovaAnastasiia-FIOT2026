// Завдання №2. Фільтрувати каталог за назвою, брендом, сімейством і нотами аромату.
const fragranceSearch = document.querySelector("#search");
const fragranceInput = document.querySelector("#perfume-search");
const fragranceHeading = document.querySelector("#fragrance-heading");
const fragranceResults = document.querySelector("#fragrance-results");
const clearFragranceSearch = document.querySelector("#clear-fragrance-search");
const fragranceCards = Array.from(document.querySelectorAll(".perfume-card"));

const fragrances = fragranceCards.map(card => ({
    card: card,
    name: card.querySelector("h3").textContent,
    brand: card.querySelector(".brand").textContent,
    family: card.querySelector(".family-name").textContent,
    notes: card.dataset.notes
}));

function normalizeSearch(text) {
    return text.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/['’`]/g, "")
        .trim();
}

function filterFragrances(query) {
    const words = normalizeSearch(query).split(/\s+/);
    const matches = fragrances.filter(({ name, brand, family, notes }) => {
        const description = normalizeSearch([name, brand, family, notes].join(" "));
        return words.every(word => description.includes(word));
    });

    fragrances.forEach(({ card }) => {
        card.hidden = true;
    });
    matches.forEach(({ card }) => {
        card.hidden = false;
    });
    return matches.length;
}

function showFragrances(query) {
    const count = filterFragrances(query);
    fragranceResults.hidden = !query;
    clearFragranceSearch.hidden = !query;

    if (count === 0) {
        fragranceResults.textContent = `No fragrances found for “${query}”.`;
    } else {
        const label = count === 1 ? "fragrance" : "fragrances";
        fragranceResults.textContent = `${count} ${label} found for “${query}”.`;
    }
}

fragranceSearch.addEventListener("submit", event => {
    event.preventDefault();
    const query = fragranceInput.value.trim();
    showFragrances(query);
    if (query) {
        fragranceHeading.focus();
    }
});

clearFragranceSearch.addEventListener("click", () => {
    fragranceInput.value = "";
    showFragrances("");
    fragranceInput.focus();
});

fragranceInput.addEventListener("input", () => {
    if (!fragranceInput.value.trim()) {
        showFragrances("");
    }
});
