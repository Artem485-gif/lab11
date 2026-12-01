import { createCard } from "./card.js";

export function createEmptyState(message = "У каталозі поки немає позицій.") {
    const paragraph = document.createElement("p");
    paragraph.className = "catalog-empty";
    paragraph.textContent = message;

    return paragraph;
}

export function renderCatalog(movies, catalog, template) {
    if (!Array.isArray(movies) || movies.length === 0) {
        catalog.replaceChildren(
            createEmptyState("У каталозі поки немає фільмів або серіалів.")
        );

        return 0;
    }

    const fragment = document.createDocumentFragment();

    movies.forEach((movie) => {
        fragment.appendChild(createCard(movie, template));
    });

    catalog.replaceChildren(fragment);

    return movies.length;
}
