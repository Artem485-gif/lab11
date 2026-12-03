import { movies } from "./data.js";

import {
    validateCode,
    validateTitle,
    validateUnique,
    validateYear,
    validateDuration,
    validateDescription,
    validateSeasons
} from "./validators.js";

import { setupFormValidation } from "./form-validation.js";

const form = document.querySelector("#item-form");
const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id");

const movieIndex = requestedId?.match(/^movie-(\d+)$/);
const movie = movieIndex
    ? movies[Number(movieIndex[1]) - 1]
    : movies.find((item) => item.code === requestedId);

const summary = document.querySelector("#item-error-summary");

if (!movie) {
    form.hidden = true;
    const message = document.createElement("p");
    message.className = "error-summary";
    message.textContent = "Запис не знайдено. Перевірте ідентифікатор у посиланні.";
    form.before(message);
} else {
    const typeField = form.elements.namedItem("type");
    const durationField = form.elements.namedItem("duration");
    const seasonCountField = form.elements.namedItem("seasonCount");
    const episodesField = form.elements.namedItem("episodesPerSeason");
    const dateField = form.elements.namedItem("addedAt");
    const yearField = form.elements.namedItem("releaseYear");

    const currentYear = new Date().getFullYear();
    const today = new Date().toISOString().slice(0, 10);

    yearField.max = String(currentYear + 1);
    dateField.min = "1900-01-01";
    dateField.max = today;

    function toggleTypeFields() {
        const isFilm = typeField.value === "film";
        const isSeries = typeField.value === "series";

        durationField.disabled = !isFilm;
        durationField.required = isFilm;

        seasonCountField.disabled = !isSeries;
        seasonCountField.required = isSeries;

        episodesField.disabled = !isSeries;
        episodesField.required = isSeries;

        durationField.closest("p").hidden = !isFilm;
        seasonCountField.closest("p").hidden = !isSeries;
        episodesField.closest("p").hidden = !isSeries;

        document.querySelector("#seasons-hint").hidden = !isSeries;

        if (!isFilm) {
            durationField.value = "";
        }

        if (!isSeries) {
            seasonCountField.value = "";
            episodesField.value = "";
        }
    }

    function fillForm() {
        form.elements.namedItem("code").value = movie.code;
        form.elements.namedItem("title").value = movie.title;
        typeField.value = movie.type;
        form.elements.namedItem("category").value = movie.category;
        form.elements.namedItem("imageUrl").value = movie.imageUrl;
        form.elements.namedItem("imageAlt").value = movie.imageAlt || "";
        yearField.value = movie.releaseYear;
        dateField.value = movie.addedAt;
        form.elements.namedItem("description").value = movie.description;
        form.elements.namedItem("inStock").checked = movie.inStock;
        form.elements.namedItem("watched").checked = movie.watched;

        if (movie.type === "film") {
            durationField.value = movie.duration ?? "";
        } else {
            seasonCountField.value = movie.seasons.length;
            episodesField.value = movie.seasons[0]?.episodes ?? "";
        }

        toggleTypeFields();
    }

    const validators = {
        code(value) {
            const error = validateCode(value);

            if (error) {
                return error;
            }

            return validateUnique(
                value,
                movies.map((item) => item.code),
                movie.code
            );
        },

        title(value) {
            const error = validateTitle(value);

            if (error) {
                return error;
            }

            return validateUnique(
                value,
                movies.map((item) => item.title),
                movie.title
            );
        },

        releaseYear(value) {
            return validateYear(value, currentYear);
        },

        duration(value) {
            return typeField.value === "film"
                ? validateDuration(value)
                : "";
        },

        seasonCount(value) {
            if (typeField.value !== "series") {
                return "";
            }

            const count = Number(value);

            if (!String(value ?? "").trim()) {
                return "Вкажіть кількість сезонів.";
            }

            if (!Number.isInteger(count) || count < 1 || count > 100) {
                return "Кількість сезонів повинна бути від 1 до 100.";
            }

            return "";
        },

        episodesPerSeason(value) {
            if (typeField.value !== "series") {
                return "";
            }

            const count = Number(value);

            if (!String(value ?? "").trim()) {
                return "Вкажіть кількість серій у сезоні.";
            }

            if (!Number.isInteger(count) || count < 1 || count > 100) {
                return "Кількість серій повинна бути від 1 до 100.";
            }

            return "";
        },

        description(value) {
            return validateDescription(value);
        },

        addedAt(value) {
            if (!value) {
                return "Вкажіть дату додавання.";
            }

            if (value < dateField.min || value > dateField.max) {
                return "Дата повинна бути в межах від 01.01.1900 до сьогодні.";
            }

            return "";
        },

        imageAlt(value) {
            return String(value ?? "").trim().length > 150
                ? "Альтернативний опис не повинен перевищувати 150 символів."
                : "";
        }
    };

    const validation = setupFormValidation(form, validators);

    function createUpdatedItem() {
        const formData = new FormData(form);
        const type = formData.get("type");
        const releaseYear = Number(formData.get("releaseYear"));

        const seasonCount = type === "series"
            ? Number(formData.get("seasonCount"))
            : 0;

        const episodesPerSeason = type === "series"
            ? Number(formData.get("episodesPerSeason"))
            : 0;

        const seasons = type === "series"
            ? Array.from({ length: seasonCount }, (_, index) => ({
                season: index + 1,
                year: movie.seasons[index]?.year ?? releaseYear,
                episodes: episodesPerSeason
            }))
            : [];

        const updatedItem = {
            code: String(formData.get("code") ?? "").trim(),
            title: String(formData.get("title") ?? "").trim(),
            type,
            imageUrl: String(formData.get("imageUrl") ?? "").trim(),
            imageAlt: String(formData.get("imageAlt") ?? "").trim(),
            category: String(formData.get("category") ?? "").trim(),
            duration: type === "film"
                ? Number(formData.get("duration"))
                : null,
            releaseYear,
            addedAt: String(formData.get("addedAt") ?? ""),
            description: String(formData.get("description") ?? "").trim(),
            inStock: formData.get("inStock") === "true",
            watched: formData.get("watched") === "true",
            seasons
        };

        const seasonsError = validateSeasons(type, seasons);

        if (seasonsError) {
            throw new Error(seasonsError);
        }

        return updatedItem;
    }

    function showPreview(item) {
        const previewSection = document.querySelector("#item-preview-section");
        const preview = document.querySelector("#item-preview");
        const jsonOutput = document.querySelector("#item-json");

        preview.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = item.title;
        preview.appendChild(heading);

        const image = document.createElement("img");
        image.src = item.imageUrl;
        image.alt = item.imageAlt || item.title;
        image.width = 180;
        image.loading = "lazy";
        preview.appendChild(image);

        const rows = [
            ["Код", item.code],
            ["Тип", item.type === "film" ? "Фільм" : "Серіал"],
            ["Жанр", item.category],
            ["Рік виходу", item.releaseYear],
            ["Тривалість", item.duration === null ? "Не застосовується" : `${item.duration} хв`],
            ["Дата додавання", item.addedAt],
            ["Опис", item.description],
            ["Наявність", item.inStock ? "Є в наявності" : "Немає"],
            ["Переглянуто", item.watched ? "Так" : "Ні"]
        ];

        rows.forEach(([label, value]) => {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${label}: `;
            paragraph.append(strong, document.createTextNode(String(value)));
            preview.appendChild(paragraph);
        });

        if (item.type === "series") {
            item.seasons.forEach((season) => {
                const paragraph = document.createElement("p");
                paragraph.textContent =
                    `Сезон ${season.season}: ${season.episodes} серій, ${season.year} рік`;
                preview.appendChild(paragraph);
            });
        }

        jsonOutput.textContent = JSON.stringify(item, null, 4);
        previewSection.hidden = false;
        previewSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    typeField.addEventListener("change", toggleTypeFields);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        summary.hidden = true;
        summary.replaceChildren();

        if (!validation.validateForm()) {
            return;
        }

        try {
            const updatedItem = createUpdatedItem();
            showPreview(updatedItem);
        } catch (error) {
            summary.textContent = error.message;
            summary.hidden = false;
            summary.focus();
        }
    });

    document.querySelector("#edit-heading").textContent =
        `Редагування: ${movie.title}`;

    document.title = `Редагування: ${movie.title} | FILM CATALOG`;

    fillForm();
}
