import { movies } from "./data.js";
import { formatNumber, formatDuration, formatDate } from "./format.js";
import { requireElement } from "./dom.js";
import {
    validateWatchedWith,
    validateEmail,
    validatePhone,
    validateRating,
    validateReview,
    validateConsent
} from "./validators.js";
import { setupFormValidation } from "./form-validation.js";

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

const movie = movies.find((item) => item.code === movieId);

const title = requireElement("#movie-title");
const breadcrumb = requireElement("#breadcrumb-title");
const intro = requireElement("#movie-intro");
const tableBody = requireElement("#movie-table");

function addTableRow(parameter, value, description) {
    const row = document.createElement("tr");

    [parameter, value, description].forEach((text) => {
        const cell = document.createElement("td");
        cell.textContent = text;
        row.appendChild(cell);
    });

    tableBody.appendChild(row);
}

if (!movie) {
    document.title = "Позицію не знайдено | FILM CATALOG";
    title.textContent = "Позицію не знайдено";
    breadcrumb.textContent = "Позицію не знайдено";
    intro.textContent = "На жаль, фільм або серіал із таким кодом відсутній у каталозі.";

    document.querySelector(".details-layout").hidden = true;
    document.querySelector("#versions").hidden = true;
    document.querySelector("#review").hidden = true;

} else {
    const type = movie.type === "series" ? "Серіал" : "Фільм";
    const totalEpisodes = movie.seasons.reduce(
        (sum, season) => sum + season.episodes,
        0
    );

    const duration = movie.type === "series"
        ? `${formatNumber(movie.seasons.length)} сезонів, ${formatNumber(totalEpisodes)} серій`
        : formatDuration(movie.duration);

    document.title = `${movie.title} — детальна інформація | FILM CATALOG`;

    document.querySelector('meta[name="description"]').content =
        `Детальна інформація про ${movie.title}: опис, жанр, рік виходу та характеристики.`;

    title.textContent = movie.title;
    breadcrumb.textContent = movie.title;
    intro.textContent = movie.description;

    const poster = requireElement("#movie-poster");
    poster.src = movie.imageUrl;
    poster.alt = movie.imageAlt;
    poster.title = movie.title;

    const oldSource = document.getElementById("poster-png");
    if (oldSource) {
        oldSource.remove();
    }

    requireElement("#poster-caption").textContent = `Постер: ${movie.title}`;

    requireElement("#description-one").textContent = movie.description;
    requireElement("#description-two").textContent =
        movie.inStock ? "Позиція доступна в каталозі." : "Позиція наразі недоступна.";

    requireElement("#movie-genre").textContent = movie.category;

    requireElement("#info-title").textContent = movie.title;
    requireElement("#info-genre").textContent = movie.category;
    requireElement("#info-year").textContent = formatNumber(movie.releaseYear);
    requireElement("#info-duration").textContent = duration;
    requireElement("#info-type").textContent = type;

    tableBody.replaceChildren();

    addTableRow("Назва", movie.title, "Назва вибраного матеріалу");
    addTableRow("Жанр", movie.category, "Жанрова категорія");
    addTableRow("Рік виходу", formatNumber(movie.releaseYear), "Рік прем'єри");
    addTableRow("Тривалість", duration, "Тривалість перегляду");
    addTableRow("Тип", type, "Формат матеріалу");
    addTableRow("Дата додавання", formatDate(movie.addedAt), "Дата внесення до каталогу");
    addTableRow(
        "Наявність",
        movie.inStock ? "Є в наявності" : "Немає в наявності",
        "Статус позиції в каталозі"
    );

    if (movie.seasons.length === 0) {
        addTableRow("Сезони", "Не застосовується", "Це повнометражний фільм");
    } else {
        movie.seasons.forEach((season) => {
            addTableRow(
                `Сезон ${season.season}`,
                `${season.year} рік, ${season.episodes} серій`,
                "Інформація про сезон серіалу"
            );
        });
    }
}

console.log(`Сторінка деталей завантажена: ${movie ? movie.code : "позицію не знайдено"}`);


// Валідація форми відгуку
const reviewForm = document.querySelector("#review form");

if (reviewForm) {
    const reviewValidators = {
        name(value) {
            const name = String(value ?? "").trim();

            if (name.length < 2) {
                return "Ім'я повинно містити щонайменше 2 символи.";
            }

            if (name.length > 50) {
                return "Ім'я не повинно перевищувати 50 символів.";
            }

            return "";
        },

        email: validateEmail,
        phone: validatePhone,
        rating: validateRating,
        watchedWith: validateWatchedWith,
        review: validateReview,
        agreement: validateConsent
    };

    const reviewValidation = setupFormValidation(
        reviewForm,
        reviewValidators
    );

    reviewForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!reviewValidation.validateForm()) {
            return;
        }

        let successMessage = reviewForm.nextElementSibling;

        if (!successMessage?.classList.contains("success-message")) {
            successMessage = document.createElement("p");
            successMessage.className = "success-message";
            successMessage.setAttribute("role", "status");
            reviewForm.insertAdjacentElement("afterend", successMessage);
        }

        successMessage.textContent =
            "Відгук успішно перевірено! Усі поля заповнені правильно.";
    });

    reviewForm.addEventListener("input", () => {
        const successMessage = reviewForm.nextElementSibling;

        if (successMessage?.classList.contains("success-message")) {
            successMessage.remove();
        }
    });

    reviewForm.addEventListener("reset", () => {
        const successMessage = reviewForm.nextElementSibling;

        if (successMessage?.classList.contains("success-message")) {
            successMessage.remove();
        }
    });
}
