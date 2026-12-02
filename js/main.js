import { movies } from "./data.js";
import { requireElement } from "./dom.js";
import { renderCatalog } from "./catalog.js";
import { setupCatalogActions } from "./actions.js";
import { formatDuration } from "./format.js";
import {
    DEFAULT_STATE,
    applyFilters,
    calculateStats,
    countByCategory
} from "./collection.js";

const catalog = requireElement("#catalog-list");
const template = requireElement("#movie-card-template");
const favoritesCount = requireElement("#favorites-count");
const filterForm = requireElement("#filter-form");

const watchedCountElement = requireElement("#stats-watched-count");
const averageDurationElement = requireElement("#stats-average-duration");
const totalViewingTimeElement = requireElement("#stats-total-viewing-time");
const categoryStatsElement = requireElement("#stats-by-category");
const statsDialog = requireElement("#stats-dialog");
const openStatsButton = requireElement("#open-stats");
const closeStatsButton = requireElement("#close-stats");

openStatsButton.addEventListener("click", () => {
    statsDialog.showModal();
});

closeStatsButton.addEventListener("click", () => {
    statsDialog.close();
});

statsDialog.addEventListener("click", (event) => {
    if (event.target === statsDialog) {
        statsDialog.close();
    }
});

setupCatalogActions(catalog, favoritesCount);

let state = { ...DEFAULT_STATE };
let searchTimer = null;

function readFilterState() {
    const formData = new FormData(filterForm);

    return {
        query: formData.get("query") ?? "",
        category: formData.get("category") ?? "all",
        sort: formData.get("sort") ?? "title-asc"
    };
}

function updateStatistics(items) {
    const stats = calculateStats(items);
    const categories = countByCategory(items);

    watchedCountElement.textContent =
        `${stats.watchedCount} Р РЋРІР‚вЂњР В Р’В· ${stats.totalCount}`;

    averageDurationElement.textContent =
        stats.averageDuration === null
            ? "Р Р†Р вЂљРІР‚Сњ"
            : formatDuration(Math.round(stats.averageDuration));

    totalViewingTimeElement.textContent =
        formatDuration(stats.totalViewingTime);

    const categoryText = Object.entries(categories)
        .map(([category, count]) => `${category}: ${count}`)
        .join(" Р вЂ™Р’В· ");

    categoryStatsElement.textContent = categoryText || "Р В РЎСљР В Р’ВµР В РЎВР В Р’В°Р РЋРІР‚Сњ Р В РўвЂР В Р’В°Р В Р вЂ¦Р В РЎвЂР РЋРІР‚В¦";
}

function updatePage() {
    const filteredMovies = applyFilters(movies, state);

    const renderedCount = renderCatalog(
        filteredMovies,
        catalog,
        template,
        state.query,
        () => filterForm.reset()
    );

    updateStatistics(filteredMovies);

    console.log(`Каталог успішно завантажено. Кількість позицій: ${movies.length}`);
}

filterForm.addEventListener("input", (event) => {
    if (event.target.name !== "query") {
        return;
    }

    clearTimeout(searchTimer);

    searchTimer = setTimeout(() => {
        state = readFilterState();
        updatePage();
    }, 250);
});

filterForm.addEventListener("change", (event) => {
    if (event.target.name === "query") {
        return;
    }

    state = readFilterState();
    updatePage();
});

filterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    clearTimeout(searchTimer);
    state = readFilterState();
    updatePage();
});

filterForm.addEventListener("reset", () => {
    clearTimeout(searchTimer);
    state = { ...DEFAULT_STATE };
    updatePage();
});

updatePage();

console.log(`Каталог успішно завантажено. Кількість позицій: ${movies.length}`);