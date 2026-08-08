import { discoverItems } from "../data/discover.mjs";

const discoverGrid = document.querySelector("#discover-grid");
const visitorMessage = document.querySelector("#visitor-message");

function displayDiscoverItems() {
    discoverGrid.innerHTML = "";

    discoverItems.forEach((item, index) => {
        const card = document.createElement("article");

        card.classList.add("discover-card");
        card.classList.add(`card-${index + 1}`);

        card.innerHTML = `
            <h2>${item.name}</h2>

            <figure>
                <img
                    src="images/${item.image}"
                    alt="${item.name}"
                    width="300"
                    height="200"
                    loading="lazy"
                >
            </figure>

            <address>${item.address}</address>

            <p>${item.description}</p>

            <button type="button">Learn More</button>
        `;

        discoverGrid.appendChild(card);
    });
}

function displayVisitorMessage() {
    const currentVisit = Date.now();
    const previousVisit = localStorage.getItem("lastVisit");

    if (!previousVisit) {
        visitorMessage.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        const difference = currentVisit - Number(previousVisit);
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        if (days < 1) {
            visitorMessage.textContent =
                "Back so soon! Awesome!";
        } else if (days === 1) {
            visitorMessage.textContent =
                "You last visited 1 day ago.";
        } else {
            visitorMessage.textContent =
                `You last visited ${days} days ago.`;
        }
    }

    localStorage.setItem("lastVisit", currentVisit);
}

displayDiscoverItems();
displayVisitorMessage();