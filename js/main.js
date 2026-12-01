import { movies } from "./data.js";
import { requireElement } from "./dom.js";
import { renderCatalog } from "./catalog.js";
import { setupCatalogActions } from "./actions.js";

const catalog = requireElement("#catalog-list");
const template = requireElement("#movie-card-template");
const favoritesCount = requireElement("#favorites-count");

setupCatalogActions(catalog, favoritesCount);

const renderedCount = renderCatalog(movies, catalog, template);

console.log(`Каталог успішно завантажено. Кількість позицій: ${renderedCount}`);
