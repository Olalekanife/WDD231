// ===========================================
// Join Page Script
// WDD 231 - Chamber Membership Page
// ===========================================

// ---------------------------
// Hidden Timestamp
// ---------------------------

const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toLocaleString();
}

// ---------------------------
// Membership Dialogs
// ---------------------------

const modalLinks = document.querySelectorAll("[data-modal]");

modalLinks.forEach(link => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const dialog = document.querySelector(`#${link.dataset.modal}`);

        if (dialog) {
            dialog.showModal();
        }

    });

});

// ---------------------------
// Close Buttons
// ---------------------------

const closeButtons = document.querySelectorAll("dialog .close-btn");

closeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const dialog = button.closest("dialog");

        if (dialog) {
            dialog.close();
        }

    });

});

// ---------------------------
// Close Dialog When Clicking
// Outside the Dialog Box
// ---------------------------

const dialogs = document.querySelectorAll("dialog");

dialogs.forEach(dialog => {

    dialog.addEventListener("click", (event) => {

        const rect = dialog.getBoundingClientRect();

        const insideDialog =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

        if (!insideDialog) {
            dialog.close();
        }

    });

});

// ---------------------------
// Close Dialog with Escape Key
// (Native Browser Support)
// ---------------------------

dialogs.forEach(dialog => {

    dialog.addEventListener("cancel", () => {

        dialog.close();

    });

});