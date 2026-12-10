export function debounce(callback, delay) {
    let timeoutId;
    const debounced = (...args) => {
        if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
            timeoutId = undefined;
            callback(...args);
        }, delay);
    };
    debounced.cancel = () => {
        if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
            timeoutId = undefined;
        }
    };
    return debounced;
}
//# sourceMappingURL=debounce.js.map