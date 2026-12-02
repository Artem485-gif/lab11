import {
    formatNumber,
    formatDuration,
    formatDate,
    buildDetailsUrl
} from "./format.js";

export function createCard(movie, template, query = "") {
    const normalizedQuery = query.trim().toLocaleLowerCase("uk-UA");

    function highlightTitle(title) {
        if (!normalizedQuery) {
            return [document.createTextNode(title)];
        }

        const lowerTitle = title.toLocaleLowerCase("uk-UA");
        const index = lowerTitle.indexOf(normalizedQuery);

        if (index === -1) {
            return [document.createTextNode(title)];
        }

        const mark = document.createElement("mark");
        mark.textContent = title.slice(index, index + normalizedQuery.length);

        return [
            document.createTextNode(title.slice(0, index)),
            mark,
            document.createTextNode(title.slice(index + normalizedQuery.length))
        ];
    }
    const fragment = template.content.cloneNode(true);

    const article = fragment.querySelector(".movie-card");
    const link = fragment.querySelector(".movie-link");
    const image = fragment.querySelector(".movie-image");
    const caption = fragment.querySelector(".movie-caption");
    const category = fragment.querySelector(".movie-category");
    const year = fragment.querySelector(".movie-year");
    const duration = fragment.querySelector(".movie-duration");
    const date = fragment.querySelector(".movie-date");
    const description = fragment.querySelector(".movie-description");
    const status = fragment.querySelector(".movie-status");
    const favoriteButton = fragment.querySelector('[data-action="favorite"]');
    const descriptionButton = fragment.querySelector('[data-action="toggle-description"]');

    article.dataset.id = movie.code;
    article.dataset.inStock = String(movie.inStock);

    link.href = buildDetailsUrl(movie.code);
    link.replaceChildren(...highlightTitle(movie.title));

    image.src = movie.imageUrl;
    image.alt = movie.imageAlt;
    image.title = movie.title;

    const posterLabel = document.createElement("strong");
    posterLabel.textContent = "Постер: ";
    caption.replaceChildren(posterLabel, document.createTextNode(movie.title));

    category.value = movie.category;
    category.textContent = movie.category;

    year.dateTime = String(movie.releaseYear);
    year.textContent = String(movie.releaseYear);

    duration.value = movie.duration ?? "";
    duration.textContent = movie.type === "series"
        ? "Серіал"
        : formatDuration(movie.duration);

    date.dateTime = movie.addedAt;
    date.textContent = formatDate(movie.addedAt);

    description.id = `description-${movie.code}`;
    description.textContent = movie.description || "Опис відсутній.";
    description.hidden = true;

    status.textContent = movie.inStock
        ? "Є в наявності"
        : "Немає в наявності";

    favoriteButton.dataset.id = movie.code;
    descriptionButton.setAttribute("aria-controls", description.id);

    return fragment;
}
