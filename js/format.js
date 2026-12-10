const numberFormatter = new Intl.NumberFormat("uk-UA");
const dateFormatter = new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
});
const pluralRules = new Intl.PluralRules("uk-UA");
export function formatNumber(value) {
    return numberFormatter.format(value);
}
export function formatDuration(minutes) {
    if (minutes === null || minutes === undefined) {
        return "Не вказано";
    }
    return `${formatNumber(minutes)} хв`;
}
export function formatDate(dateString) {
    if (!dateString) {
        return "Дата невідома";
    }
    const date = new Date(`${dateString}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
        return "Дата невідома";
    }
    return dateFormatter.format(date);
}
export function pluralizeFilms(count) {
    const category = pluralRules.select(count);
    const forms = {
        zero: "фільмів",
        one: "фільм",
        two: "фільми",
        few: "фільми",
        many: "фільмів",
        other: "фільму"
    };
    return `${formatNumber(count)} ${forms[category]}`;
}
export function buildDetailsUrl(code) {
    const url = new URL("details.html", "http://localhost/");
    url.searchParams.set("id", code);
    return `${url.pathname}${url.search}`;
}
export function categoryLabel(item) {
    switch (item.type) {
        case "film":
            return "Фільм";
        case "series":
            return "Серіал";
        default: {
            const exhaustiveCheck = item;
            return exhaustiveCheck;
        }
    }
}
//# sourceMappingURL=format.js.map