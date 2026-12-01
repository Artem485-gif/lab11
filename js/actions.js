import { pluralizeFilms } from "./format.js";

export function setupCatalogActions(catalog, favoritesCount) {
    const favorites = new Set();

    catalog.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");

        if (!button || !catalog.contains(button)) {
            return;
        }

        const card = button.closest(".movie-card");

        if (!card) {
            return;
        }

        const movieCode = card.dataset.id;

        if (button.dataset.action === "favorite") {
            if (favorites.has(movieCode)) {
                favorites.delete(movieCode);
                button.setAttribute("aria-pressed", "false");
                button.textContent = "У вибране";
            } else {
                favorites.add(movieCode);
                button.setAttribute("aria-pressed", "true");
                button.textContent = "У вибраному";
            }

            favoritesCount.textContent =
                `У вибраному ${pluralizeFilms(favorites.size)}`;
        }

        if (button.dataset.action === "toggle-description") {
            const description = card.querySelector(".movie-description");

            if (!description) {
                return;
            }

            const isExpanded = button.getAttribute("aria-expanded") === "true";

            description.hidden = isExpanded;
            button.setAttribute("aria-expanded", String(!isExpanded));
            button.textContent = isExpanded
                ? "Показати опис"
                : "Сховати опис";
        }
    });
}
