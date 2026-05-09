"use strict";

export class Dob extends Date {
    constructor(value) {
        super(value);
    }

    static fromInput(inputValue) {
        return new Dob(`${inputValue}T00:00:00`);
    }

    isValid() {
        return !Number.isNaN(this.getTime());
    }

    isInPast() {
        if (!this.isValid()) {
            return false;
        }

        const today = new Date();
        const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const dobDateOnly = new Date(this.getFullYear(), this.getMonth(), this.getDate());

        return dobDateOnly < todayDateOnly;
    }

    toInputValue() {
        if (!this.isValid()) {
            return "";
        }

        const year = this.getFullYear();
        const month = String(this.getMonth() + 1).padStart(2, "0");
        const day = String(this.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }

    toDisplayValue() {
        if (!this.isValid()) {
            return "";
        }

        const month = String(this.getMonth() + 1).padStart(2, "0");
        const day = String(this.getDate()).padStart(2, "0");
        const year = this.getFullYear();
        return `${month}/${day}/${year}`;
    }
}