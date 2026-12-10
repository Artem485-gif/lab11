import type { BaseMediaItem, Category } from "./types.js";

export interface ValidationContext {
    currentYear?: number;
    existingValues?: readonly unknown[];
    currentValue?: unknown;
    minDate?: string;
    maxDate?: string;
}

export type ValidationRule = (
    value: unknown,
    context?: ValidationContext
) => string;

const categories: readonly Category[] = [
    "Фантастика",
    "Трилер",
    "Драма",
    "Бойовик",
    "Комедія",
    "Фентезі"
];

export function validateCode(value: unknown): string {
    const code = String(value ?? "").trim();

    if (!code) {
        return "Введіть код матеріалу.";
    }

    if (!/^MOV-[0-9]{3}$/.test(code)) {
        return "Код повинен мати формат MOV-001.";
    }

    return "";
}

export function validateTitle(value: unknown): string {
    const title = String(value ?? "").trim();

    if (!title) {
        return "Введіть назву фільму або серіалу.";
    }

    if (title.length < 2) {
        return "Назва повинна містити щонайменше 2 символи.";
    }

    if (title.length > 100) {
        return "Назва не повинна перевищувати 100 символів.";
    }

    return "";
}

export function validateUnique(
    value: unknown,
    existingValues: readonly unknown[],
    currentValue: unknown = ""
): string {
    const normalizedValue = String(value ?? "").trim().toLocaleLowerCase("uk");
    const normalizedCurrent = String(currentValue ?? "").trim().toLocaleLowerCase("uk");

    if (!normalizedValue) {
        return "";
    }

    const isDuplicate = existingValues.some((item) => {
        const normalizedItem = String(item ?? "").trim().toLocaleLowerCase("uk");

        return normalizedItem === normalizedValue &&
            normalizedItem !== normalizedCurrent;
    });

    return isDuplicate ? "Таке значення вже використовується." : "";
}

export function validateYear(
    value: unknown,
    currentYear = new Date().getFullYear()
): string {
    const year = Number(value);

    if (String(value ?? "").trim() === "") {
        return "Вкажіть рік виходу.";
    }

    if (!Number.isInteger(year)) {
        return "Рік повинен бути цілим числом.";
    }

    if (year < 1888 || year > currentYear + 1) {
        return `Рік повинен бути в межах від 1888 до ${currentYear + 1}.`;
    }

    return "";
}

export function validateDuration(value: unknown): string {
    const duration = Number(value);

    if (String(value ?? "").trim() === "") {
        return "Вкажіть тривалість у хвилинах.";
    }

    if (!Number.isInteger(duration) || duration < 1 || duration > 600) {
        return "Тривалість повинна бути цілим числом від 1 до 600 хвилин.";
    }

    return "";
}

export function validateDescription(value: unknown): string {
    const description = String(value ?? "").trim();

    if (!description) {
        return "Введіть опис.";
    }

    if (description.length < 10) {
        return "Опис повинен містити щонайменше 10 символів без крайніх пробілів.";
    }

    if (description.length > 1000) {
        return "Опис не повинен перевищувати 1000 символів.";
    }

    return "";
}

export function validateSeasons(type: unknown, seasons: unknown): string {
    const seasonList = Array.isArray(seasons) ? seasons : [];

    if (type === "series" && seasonList.length === 0) {
        return "Для серіалу потрібно додати хоча б один сезон.";
    }

    if (type === "film" && seasonList.length > 0) {
        return "Для фільму список сезонів повинен бути порожнім.";
    }

    if (type !== "film" && type !== "series") {
        return "Оберіть тип матеріалу: фільм або серіал.";
    }

    return "";
}

export function validateWatchedWith(value: unknown): string {
    const watchedWith = String(value ?? "").trim();

    if (!watchedWith) {
        return "Вкажіть, з ким ви дивилися матеріал.";
    }

    if (watchedWith.length > 40) {
        return "Це поле не повинно перевищувати 40 символів.";
    }

    return "";
}

export function validateEmail(value: unknown): string {
    const email = String(value ?? "").trim();

    if (!email) {
        return "Введіть електронну пошту.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return "Введіть коректну адресу електронної пошти.";
    }

    return "";
}

export function validatePhone(value: unknown): string {
    const phone = String(value ?? "").trim();

    if (!phone) {
        return "";
    }

    if (!/^\+?[0-9\s()-]{7,20}$/.test(phone)) {
        return "Введіть коректний номер телефону.";
    }

    return "";
}

export function validateRating(value: unknown): string {
    const rating = Number(value);

    if (!value) {
        return "Оберіть оцінку від 1 до 5.";
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return "Оцінка повинна бути від 1 до 5.";
    }

    return "";
}

export function validateReview(value: unknown): string {
    const review = String(value ?? "").trim();

    if (!review) {
        return "Напишіть свій відгук.";
    }

    if (review.length < 20) {
        return "Відгук повинен містити щонайменше 20 символів без крайніх пробілів.";
    }

    if (review.length > 1000) {
        return "Відгук не повинен перевищувати 1000 символів.";
    }

    return "";
}

export function validateConsent(checked: unknown): string {
    return checked ? "" : "Потрібно погодитися з правилами публікації відгуків.";
}

export const RULES = {
    code: (value, context) => {
        const error = validateCode(value);

        return error || validateUnique(
            value,
            context?.existingValues ?? [],
            context?.currentValue ?? ""
        );
    },

    title: (value, context) => {
        const error = validateTitle(value);

        return error || validateUnique(
            value,
            context?.existingValues ?? [],
            context?.currentValue ?? ""
        );
    },

    category: (value) => {
        const category = String(value ?? "").trim();

        return categories.includes(category as Category)
            ? ""
            : "Оберіть коректну категорію.";
    },

    releaseYear: (value, context) => {
        return validateYear(value, context?.currentYear);
    },

    addedAt: (value, context) => {
        const date = String(value ?? "").trim();

        if (!date) {
            return "Вкажіть дату додавання.";
        }

        if (
            (context?.minDate && date < context.minDate) ||
            (context?.maxDate && date > context.maxDate)
        ) {
            return "Дата додавання перебуває поза допустимими межами.";
        }

        return "";
    },

    description: (value) => validateDescription(value),

    imageAlt: (value) => {
        return String(value ?? "").trim().length > 150
            ? "Альтернативний опис не повинен перевищувати 150 символів."
            : "";
    }
} satisfies Partial<Record<keyof BaseMediaItem, ValidationRule>>;
