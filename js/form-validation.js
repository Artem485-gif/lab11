import { getValidationMessage } from "./messages.js";

function getFieldValue(input, form) {
    if (input.type === "checkbox") {
        return input.checked;
    }

    if (input.type === "radio") {
        const selected = form.querySelector(
            `input[type="radio"][name="${input.name}"]:checked`
        );

        return selected ? selected.value : "";
    }

    return input.value;
}

function getErrorElement(input) {
    const errorId = `${input.id || input.name}-error`;
    let error = document.getElementById(errorId);

    if (!error) {
        error = document.createElement("small");
        error.id = errorId;
        error.className = "field-error";
        error.setAttribute("aria-live", "polite");

        const container = input.type === "radio" ? input.closest("fieldset") : input.closest("p") || input.parentElement;
        container.appendChild(error);
    }

    const describedBy = (input.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(Boolean);

    if (!describedBy.includes(errorId)) {
        describedBy.push(errorId);
    }

    input.setAttribute("aria-describedby", describedBy.join(" "));

    return error;
}

function showError(input, message) {
    const error = getErrorElement(input);

    if (message) {
        input.setAttribute("aria-invalid", "true");
        error.textContent = message;
    } else {
        input.removeAttribute("aria-invalid");
        error.textContent = "";
    }
}

function getFieldLabel(input) {
    const label = input.labels?.[0];

    if (label) {
        return label.textContent.trim();
    }

    return input.name || input.id || "Поле";
}

function getSummaryElement(form) {
    let summary = form.querySelector(".error-summary");

    if (!summary) {
        summary = document.createElement("div");
        summary.className = "error-summary";
        summary.setAttribute("role", "alert");
        summary.setAttribute("tabindex", "-1");
        summary.setAttribute("aria-live", "assertive");
        form.prepend(summary);
    }

    return summary;
}

function renderErrorSummary(form, invalidFields) {
    const summary = getSummaryElement(form);
    summary.replaceChildren();

    if (invalidFields.length === 0) {
        summary.hidden = true;
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = `Знайдено помилок: ${invalidFields.length}`;

    const list = document.createElement("ul");

    invalidFields.forEach(({ input, message }) => {
        const item = document.createElement("li");
        const link = document.createElement("a");

        link.href = `#${input.id}`;
        link.textContent = `${getFieldLabel(input)}: ${message}`;

        link.addEventListener("click", () => {
            window.setTimeout(() => input.focus(), 0);
        });

        item.appendChild(link);
        list.appendChild(item);
    });

    summary.append(heading, list);
    summary.hidden = false;
}

export function validateField(input, form, validator) {
    input.setCustomValidity("");

    const nativeMessage = input.validity.valid
        ? ""
        : getValidationMessage(input);

    let customMessage = "";

    if (!nativeMessage && typeof validator === "function") {
        customMessage = validator(getFieldValue(input, form), input) || "";
    }

    const message = nativeMessage || customMessage;

    input.setCustomValidity(customMessage);
    showError(input, message);

    return message === "";
}

export function setupFormValidation(form, validators = {}) {
    const touchedFields = new WeakSet();

    function getValidator(input) {
        return validators[input.name] || validators[input.id] || null;
    }

    function getValidationTargets() {
        const targets = [];
        const processedRadioGroups = new Set();

        Array.from(form.elements).forEach((input) => {
            if (!input.willValidate) {
                return;
            }

            if (input.type === "radio") {
                if (processedRadioGroups.has(input.name)) {
                    return;
                }

                processedRadioGroups.add(input.name);
            }

            targets.push(input);
        });

        return targets;
    }

    function validateForm() {
        const invalidFields = [];

        getValidationTargets().forEach((input) => {
            touchedFields.add(input);

            const isValid = validateField(
                input,
                form,
                getValidator(input)
            );

            if (!isValid) {
                const message = input.validationMessage ||
                    getErrorElement(input).textContent;

                invalidFields.push({ input, message });
            }
        });

        renderErrorSummary(form, invalidFields);

        return invalidFields.length === 0;
    }

    form.addEventListener("focusout", (event) => {
        const input = event.target;

        if (!input.willValidate) {
            return;
        }

        touchedFields.add(input);
        validateField(input, form, getValidator(input));
    });

    function handleInput(event) {
        const input = event.target;

        if (!input.willValidate || !touchedFields.has(input)) {
            return;
        }

        validateField(input, form, getValidator(input));
    }

    form.addEventListener("input", handleInput);
    form.addEventListener("change", handleInput);

    form.addEventListener("submit", (event) => {
        if (!validateForm()) {
            event.preventDefault();

            const summary = getSummaryElement(form);
            summary.focus();
        }
    });

    form.addEventListener("reset", () => {
        window.setTimeout(() => {
            getValidationTargets().forEach((input) => {
                input.setCustomValidity("");
                showError(input, "");
            });

            const summary = form.querySelector(".error-summary");

            if (summary) {
                summary.hidden = true;
                summary.replaceChildren();
            }
        }, 0);
    });

    return {
        validateForm,
        validateField: (input) =>
            validateField(input, form, getValidator(input))
    };
}

