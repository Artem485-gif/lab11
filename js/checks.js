import {
    formatNumber,
    formatDuration,
    formatDate,
    pluralizeFilms,
    buildDetailsUrl
} from "./format.js";

console.assert(
    formatNumber(1000).replace(/[\u00A0\u202F]/g, " ") === "1 000",
    "Помилка formatNumber"
);

console.assert(formatDuration(120) === "120 хв", "Помилка formatDuration");
console.assert(formatDuration(null) === "Не вказано", "Помилка обробки null");

console.assert(pluralizeFilms(1) === "1 фільм", "Помилка для 1");
console.assert(pluralizeFilms(2) === "2 фільми", "Помилка для 2");
console.assert(pluralizeFilms(5) === "5 фільмів", "Помилка для 5");
console.assert(pluralizeFilms(11) === "11 фільмів", "Помилка для 11");
console.assert(pluralizeFilms(21) === "21 фільм", "Помилка для 21");
console.assert(pluralizeFilms(22) === "22 фільми", "Помилка для 22");
console.assert(pluralizeFilms(111) === "111 фільмів", "Помилка для 111");

console.assert(
    formatDate("2026-02-14").includes("лютого"),
    "Помилка форматування дати в лютому"
);

console.assert(
    formatDate("неправильна дата") === "Дата невідома",
    "Помилка перевірки некоректної дати"
);

console.assert(
    buildDetailsUrl("MOV-001") === "/details.html?id=MOV-001",
    "Помилка формування посилання"
);

console.log("Перевірку чистих функцій завершено.");
