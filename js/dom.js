export function requireElement(selector, root = document) {
    const element = root.querySelector(selector);

    if (!element) {
        throw new Error(`Не знайдено обов'язковий елемент: ${selector}`);
    }

    return element;
}
