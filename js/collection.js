const ukrainianCollator = new Intl.Collator("uk-UA", {
    sensitivity: "base",
    numeric: true
});

export const DEFAULT_STATE = {
    query: "",
    category: "all",
    sort: "title-asc"
};

export function normalize(value) {
    return String(value ?? "")
        .trim()
        .toLocaleLowerCase("uk-UA");
}

export function filterByQuery(items, query) {
    const normalizedQuery = normalize(query);

    if (!normalizedQuery) {
        return [...items];
    }

    return items.filter((item) => {
        const title = normalize(item.title);
        const description = normalize(item.description);

        return title.includes(normalizedQuery) ||
            description.includes(normalizedQuery);
    });
}

export function filterByCategory(items, category) {
    const normalizedCategory = normalize(category);

    if (!normalizedCategory || normalizedCategory === "all") {
        return [...items];
    }

    return items.filter(
        (item) => normalize(item.category) === normalizedCategory
    );
}

export const comparators = {
    "title-asc": (a, b) =>
        ukrainianCollator.compare(a.title, b.title),

    "year-asc": (a, b) =>
        a.releaseYear - b.releaseYear,

    "year-desc": (a, b) =>
        b.releaseYear - a.releaseYear,

    "duration-asc": (a, b) =>
        (a.duration ?? Infinity) - (b.duration ?? Infinity),

    "duration-desc": (a, b) =>
        (b.duration ?? -Infinity) - (a.duration ?? -Infinity),

    "added-desc": (a, b) =>
        new Date(b.addedAt) - new Date(a.addedAt)
};

export function getComparator(sortKey) {
    return comparators[sortKey] ?? comparators["title-asc"];
}

export function applyFilters(items, state = DEFAULT_STATE) {
    const searchedItems = filterByQuery(items, state.query);
    const filteredItems = filterByCategory(
        searchedItems,
        state.category
    );

    return filteredItems.toSorted(getComparator(state.sort));
}

export function calculateStats(items) {
    const stats = items.reduce(
        (result, item) => {
            result.totalCount++;

            if (item.watched === true) {
                result.watchedCount++;
            }

            if (typeof item.duration === "number") {
                result.durationCount++;
                result.durationSum += item.duration;

                result.minDuration = result.minDuration === null
                    ? item.duration
                    : Math.min(result.minDuration, item.duration);

                result.maxDuration = result.maxDuration === null
                    ? item.duration
                    : Math.max(result.maxDuration, item.duration);

                if (item.watched === true) {
                    result.totalViewingTime += item.duration;
                }
            }

            return result;
        },
        {
            totalCount: 0,
            watchedCount: 0,
            durationCount: 0,
            durationSum: 0,
            averageDuration: null,
            minDuration: null,
            maxDuration: null,
            totalViewingTime: 0
        }
    );

    stats.averageDuration = stats.durationCount > 0
        ? stats.durationSum / stats.durationCount
        : null;

    return stats;
}

export function countByCategory(items) {
    return items.reduce((counts, item) => {
        const category = item.category;

        counts[category] = (counts[category] ?? 0) + 1;

        return counts;
    }, {});
}
