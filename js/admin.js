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
const typeField = form.elements.namedItem("type");

const durationField = form.elements.namedItem("duration");
const seasonCountField = form.elements.namedItem("seasonCount");
const episodesField = form.elements.namedItem("episodesPerSeason");

const yearField = form.elements.namedItem("releaseYear");
const dateField = form.elements.namedItem("addedAt");

const summary = document.querySelector("#item-error-summary");
const previewSection = document.querySelector("#item-preview-section");
const preview = document.querySelector("#item-preview");
const jsonOutput = document.querySelector("#item-json");

const currentYear = new Date().getFullYear();
const today = new Date().toISOString().slice(0, 10);

yearField.max = String(currentYear + 1);

dateField.min = "1900-01-01";
dateField.max = today;

function toggleTypeFields() {
    const type = typeField.value;
    const isFilm = type === "film";
    const isSeries = type === "series";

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

typeField.addEventListener("change", toggleTypeFields);

const validators = {
    code(value) {
        const formatError = validateCode(value);

        if (formatError) {
            return formatError;
        }

        return validateUnique(
            value,
            movies.map((movie) => movie.code)
        );
    },

    title(value) {
        const titleError = validateTitle(value);

        if (titleError) {
            return titleError;
        }

        return validateUnique(
            value,
            movies.map((movie) => movie.title)
        );
    },

    releaseYear(value) {
        return validateYear(value, currentYear);
    },

    duration(value) {
        if (typeField.value !== "film") {
            return "";
        }

        return validateDuration(value);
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

function createItemFromForm() {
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
            year: releaseYear,
            episodes: episodesPerSeason
        }))
        : [];

    const item = {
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

    return item;
}

function addPreviewRow(container, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;
    paragraph.append(strong, document.createTextNode(String(value)));

    container.appendChild(paragraph);
}

function showPreview(item) {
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

    addPreviewRow(preview, "Код", item.code);
    addPreviewRow(
        preview,
        "Тип",
        item.type === "film" ? "Фільм" : "Серіал"
    );
    addPreviewRow(preview, "Жанр", item.category);
    addPreviewRow(preview, "Рік виходу", item.releaseYear);
    addPreviewRow(
        preview,
        "Тривалість",
        item.duration === null
            ? "Не застосовується"
            : `${item.duration} хв`
    );
    addPreviewRow(preview, "Опис", item.description);
    addPreviewRow(
        preview,
        "Наявність",
        item.inStock ? "Є в наявності" : "Немає"
    );
    addPreviewRow(
        preview,
        "Переглянуто",
        item.watched ? "Так" : "Ні"
    );

    if (item.type === "series") {
        addPreviewRow(preview, "Кількість сезонів", item.seasons.length);

        item.seasons.forEach((season) => {
            addPreviewRow(
                preview,
                `Сезон ${season.season}`,
                `${season.episodes} серій, ${season.year} рік`
            );
        });
    }

    jsonOutput.textContent = JSON.stringify(item, null, 4);

    previewSection.hidden = false;
    previewSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    summary.hidden = true;
    summary.replaceChildren();

    if (!validation.validateForm()) {
        return;
    }

    try {
        const item = createItemFromForm();
        showPreview(item);
    } catch (error) {
        summary.textContent = error.message;
        summary.hidden = false;
        summary.focus();
    }
});

form.addEventListener("reset", () => {
    previewSection.hidden = true;
    preview.replaceChildren();
    jsonOutput.textContent = "";

    window.setTimeout(() => {
        toggleTypeFields();
        summary.hidden = true;
        summary.replaceChildren();
    }, 0);
});

toggleTypeFields();
