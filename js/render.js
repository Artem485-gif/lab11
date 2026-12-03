document.addEventListener("DOMContentLoaded", () => {
    const catalog = document.querySelector(".catalog-grid");
    const template = document.querySelector("#movie-card-template");

    if (!catalog || !template || typeof movies === "undefined") {
        console.error("Не знайдено каталог, шаблон або масив фільмів.");
        return;
    }

    const fragment = document.createDocumentFragment();

    movies.forEach((movie, index) => {
        const card = template.content.cloneNode(true);

        const article = card.querySelector(".movie-card");
        const link = card.querySelector(".movie-link");
        const image = card.querySelector(".movie-image");
        const caption = card.querySelector(".movie-caption");
        const category = card.querySelector(".movie-category");
        const year = card.querySelector(".movie-year");
        const duration = card.querySelector(".movie-duration");
        const description = card.querySelector(".movie-description");

        article.id = `movie-${index + 1}`;

        link.href = `details.html?id=movie-${index + 1}`;
        link.textContent = movie.title;

        image.src = movie.imageUrl;
        image.srcset = `${movie.imageUrl} 600w`;
        image.sizes = "(max-width: 600px) 100vw, 600px";
        image.alt = `Постер фільму ${movie.title}`;
        image.title = movie.title;

        caption.textContent = `Постер фільму "${movie.title}"`;

        category.setAttribute("value", movie.category.toLowerCase());
        category.textContent = movie.category;

        year.setAttribute("datetime", movie.releaseYear);
        year.textContent = movie.releaseYear;

        duration.setAttribute("value", movie.duration);
        duration.textContent = `${movie.duration} хвилин`;

        description.textContent = movie.description
            ? `Короткий сюжет: ${movie.description}`
            : "Короткий сюжет: опис відсутній.";

        fragment.appendChild(card);
    });

    catalog.replaceChildren(fragment);

    console.log(`Каталог сформовано. Кількість карток: ${movies.length}`);
});
