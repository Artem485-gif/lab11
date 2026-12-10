const numberFormatter = new Intl.NumberFormat("uk-UA");

const dateFormatter = new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
});

const pluralRules = new Intl.PluralRules("uk-UA");

export function formatNumber(value: number): string {
    return numberFormatter.format(value);
}

export function formatDuration(minutes: number | null | undefined): string {
    if (minutes === null || minutes === undefined) {
        return "Не вказано";
    }

    return `${formatNumber(minutes)} хв`;
}

export function formatDate(dateString: string | null | undefined): string {
    if (!dateString) {
        return "Дата невідома";
    }

    const date = new Date(`${dateString}T00:00:00Z`);

    if (Number.isNaN(date.getTime())) {
        return "Дата невідома";
    }

    return dateFormatter.format(date);
}

export function pluralizeFilms(count: number): string {
    const category = pluralRules.select(count);

    const forms: Record<Intl.LDMLPluralRule, string> = {
        zero: "фільмів",
        one: "фільм",
        two: "фільми",
        few: "фільми",
        many: "фільмів",
        other: "фільму"
    };

    return `${formatNumber(count)} ${forms[category]}`;
}

export function buildDetailsUrl(code: string): string {
    const url = new URL("details.html", "http://localhost/");
    url.searchParams.set("id", code);

    return `${url.pathname}${url.search}`;
}

import type { MediaItem } from "./types.js";

export function categoryLabel(item: MediaItem): string {
    switch (item.type) {
        case "film":
            return "Фільм";

        case "series":
            return "Серіал";

        default: {
            const exhaustiveCheck: never = item;
            return exhaustiveCheck;
        }
    }
}
