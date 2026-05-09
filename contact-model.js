"use strict";

import { Dob } from "./dob.js";

export class Contact {
    constructor({ name = "", email = "", phone = "", zip = "", dob = "" } = {}) {
        this.name = name.trim();
        this.email = email.trim();
        this.phone = phone.trim();
        this.zip = zip.trim();
        this.dob = dob instanceof Dob ? dob : Dob.fromInput(dob);
    }

    validateName() {
        const firstLastPattern = new RegExp(`^[A-Za-z]+(?:['-][A-Za-z]+)?\\s+[A-Za-z]+(?:['-][A-Za-z]+)?$`);
        return firstLastPattern.test(this.name) ? "" : "Please Enter first and last name";
    }

    validateEmail() {
        const emailPattern = new RegExp(`^[^\\s@]+@[^\\s@]+$`);
        return emailPattern.test(this.email) ? "" : "Please type in emailname@domain";
    }

    validatePhone() {
        const phonePattern = new RegExp(`^\\d{3}-\\d{3}-\\d{4}$`);
        return phonePattern.test(this.phone) ? "" : "Please enter phone number using this format 999-999-9999";
    }

    validateZip() {
        const zipPattern = new RegExp(`^\\d{5}$`);
        return zipPattern.test(this.zip) ? "" : "Please input your 5 digit zip code";
    }

    validateDob() {
        if (!this.dob.isValid()) {
            return "Date of birth must be between 1921 and 2008 and in the past.";
        }

        const minDob = new Date(1921, 0, 1);
        const maxDob = new Date(2008, 11, 31);
        const dobDateOnly = new Date(this.dob.getFullYear(), this.dob.getMonth(), this.dob.getDate());

        if (!this.dob.isInPast()) {
            return "Date of birth must be between 1921 and 2008 and in the past.";
        }

        return dobDateOnly >= minDob && dobDateOnly <= maxDob
            ? ""
            : "Date of birth must be between 1921 and 2008 and in the past.";
    }

    validate() {
        return {
            name: this.validateName(),
            email: this.validateEmail(),
            phone: this.validatePhone(),
            zip: this.validateZip(),
            dob: this.validateDob()
        };
    }

    toStorageObject() {
        return {
            name: this.name,
            email: this.email,
            phone: this.phone,
            zip: this.zip,
            dob: this.dob.toInputValue()
        };
    }

    saveToLocal() {
        try {
            localStorage.setItem("contact", JSON.stringify(this.toStorageObject()));
        } catch {
            // Ignore storage failures so form behavior still works.
        }
    }

    static loadFromLocal() {
        let raw = null;
        try {
            raw = localStorage.getItem("contact");
        } catch {
            return null;
        }

        if (!raw) {
            return null;
        }

        try {
            const stored = JSON.parse(raw);
            if (!stored || typeof stored !== "object") {
                return null;
            }
            return new Contact(stored);
        } catch {
            return null;
        }
    }
}