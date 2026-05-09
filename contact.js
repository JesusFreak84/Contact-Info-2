"use strict";

import { Contact } from "./contact-model.js";

const getElement = selector => document.querySelector(selector);
const clearStoredContact = () => {
    try {
        localStorage.removeItem("contact");
    } catch {
        // Ignore storage failures.
    }
};

const clearMessages = () => {
    const inputs = document.querySelectorAll("input");
    for (let input of inputs) {
        const span = input.nextElementSibling;
        if (span) {
            span.textContent = "";
        }
    }
    if (inputs.length > 0) {
        inputs[0].focus();
    }
};

const displayContactInForm = contact => {
    if (!contact) {
        return;
    }

    getElement("#name").value = contact.name;
    getElement("#email").value = contact.email;
    getElement("#phone").value = contact.phone;
    getElement("#zip").value = contact.zip;
    getElement("#dob").value = contact.dob.toInputValue();
};

const displayConfirmPage = contact => {
    if (!contact) {
        return;
    }
    getElement("#lbl_name").textContent = contact.name;
    getElement("#lbl_email").textContent = contact.email;
    getElement("#lbl_phone").textContent = contact.phone;
    getElement("#lbl_zip").textContent = contact.zip;
    getElement("#lbl_dob").textContent = contact.dob.toDisplayValue();
};

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("form");
    const storedContact = Contact.loadFromLocal();

    if (form) {
        form.noValidate = true;

        for (let element of form.elements) {
            element.addEventListener("invalid", evt => {
                const field = evt.currentTarget;
                const msg = field.validationMessage;
                const span = field.nextElementSibling;
                if (span) {
                    span.textContent = msg;
                }
            });
        }

        displayContactInForm(storedContact);

        form.addEventListener("submit", evt => {
            evt.preventDefault();
            clearMessages();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const contact = {
                name: getElement("#name").value.trim(),
                email: getElement("#email").value.trim(),
                phone: getElement("#phone").value.trim(),
                zip: getElement("#zip").value.trim(),
                dob: getElement("#dob").value
            };

            try {
                localStorage.setItem("contact", JSON.stringify(contact));
            } catch {
                // Ignore storage failures.
            }
        });

        form.addEventListener("reset", () => {
            clearMessages();
            clearStoredContact();
        });
    } else {
        displayConfirmPage(storedContact);
    }
});