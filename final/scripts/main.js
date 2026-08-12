// ==========================================
// BOOK & READING HUB - MAIN JAVASCRIPT
// ==========================================

// ---------- DOM ELEMENTS ----------

const bookContainer = document.querySelector("#book-container");
const featuredBooks = document.querySelector("#featured-books");

const modal = document.querySelector("#book-modal");
const modalContent = document.querySelector("#modal-content");
const closeModal = document.querySelector("#close-modal");

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const favoriteMessage = document.querySelector("#favorite-message");

const menuButton = document.querySelector("#menu-button");
const primaryNav = document.querySelector("#primary-nav");

const currentYear = document.querySelector("#current-year");

let books = [];

// ==========================================
// CURRENT YEAR
// ==========================================

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

if (menuButton && primaryNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );
    });
}

// ==========================================
// FETCH BOOK DATA
// ==========================================

async function getBooks() {
    try {
        const response = await fetch("data/books.json");

        if (!response.ok) {
            throw new Error("Unable to load book data.");
        }

        books = await response.json();

        if (bookContainer) {
            displayBooks(books);
            populateCategories(books);
        }

        if (featuredBooks) {
            displayFeaturedBooks(books);
        }

    } catch (error) {
        console.error("Error loading books:", error);

        if (bookContainer) {
            bookContainer.innerHTML = `
                <p class="error-message">
                    Sorry, the books could not be loaded.
                    Please try again later.
                </p>
            `;
        }

        if (featuredBooks) {
            featuredBooks.innerHTML = `
                <p class="error-message">
                    Sorry, featured books could not be loaded.
                </p>
            `;
        }
    }
}

// ==========================================
// DISPLAY ALL BOOKS
// ==========================================

function displayBooks(bookList) {
    if (!bookContainer) {
        return;
    }

    bookContainer.innerHTML = "";

    if (bookList.length === 0) {
        bookContainer.innerHTML = `
            <p class="no-results">
                No books found. Try another search.
            </p>
        `;

        return;
    }

    bookList.forEach((book) => {
        const card = createBookCard(book);

        bookContainer.appendChild(card);
    });

    addBookEvents();
}

// ==========================================
// CREATE BOOK CARD
// ==========================================

function createBookCard(book) {
    const card = document.createElement("article");

    card.classList.add("book-card");

    card.innerHTML = `
        <img
            src="images/${book.image}"
            alt="Cover of ${book.title}"
            loading="lazy"
            width="300"
            height="450"
        >

        <div class="book-info">

            <h2>${book.title}</h2>

            <p>
                <strong>Author:</strong>
                ${book.author}
            </p>

            <p>
                <strong>Genre:</strong>
                ${book.genre}
            </p>

            <p>
                <strong>Year:</strong>
                ${book.year}
            </p>

            <button
                type="button"
                class="details-button"
                data-id="${book.id}">
                View Details
            </button>

            <button
                type="button"
                class="favorite-button"
                data-id="${book.id}">
                ♡ Favorite
            </button>

        </div>
    `;

    return card;
}

// ==========================================
// FEATURED BOOKS - HOME PAGE
// ==========================================

function displayFeaturedBooks(bookList) {
    if (!featuredBooks) {
        return;
    }

    featuredBooks.innerHTML = "";

    const featured = bookList.slice(0, 6);

    featured.forEach((book) => {
        const card = createBookCard(book);

        featuredBooks.appendChild(card);
    });

    addBookEvents();
}

// ==========================================
// BOOK BUTTON EVENTS
// ==========================================

function addBookEvents() {
    const detailButtons =
        document.querySelectorAll(".details-button");

    const favoriteButtons =
        document.querySelectorAll(".favorite-button");

    detailButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const bookId = Number(button.dataset.id);

            openBookModal(bookId);
        });
    });

    favoriteButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const bookId = Number(button.dataset.id);

            saveFavorite(bookId);
        });
    });
}

// ==========================================
// MODAL
// ==========================================

function openBookModal(bookId) {
    const book = books.find(
        (item) => item.id === bookId
    );

    if (!book || !modal || !modalContent) {
        return;
    }

    modalContent.innerHTML = `
        <img
            src="images/${book.image}"
            alt="Cover of ${book.title}"
            width="250"
            height="375"
        >

        <h2>${book.title}</h2>

        <p>
            <strong>Author:</strong>
            ${book.author}
        </p>

        <p>
            <strong>Genre:</strong>
            ${book.genre}
        </p>

        <p>
            <strong>Published:</strong>
            ${book.year}
        </p>

        <p>
            <strong>Pages:</strong>
            ${book.pages}
        </p>

        <p>
            <strong>Description:</strong>
            ${book.description}
        </p>
    `;

    modal.showModal();
}

// Close modal button

if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
        modal.close();
    });
}

// Close modal when clicking outside

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
}

// ==========================================
// SEARCH
// ==========================================

if (searchInput) {
    searchInput.addEventListener(
        "input",
        filterBooks
    );
}

// ==========================================
// CATEGORY FILTER
// ==========================================

if (categorySelect) {
    categorySelect.addEventListener(
        "change",
        filterBooks
    );
}

// ==========================================
// FILTER BOOKS
// ==========================================

function filterBooks() {
    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedCategory = categorySelect
        ? categorySelect.value
        : "all";

    const filteredBooks = books.filter((book) => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.genre.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            book.genre === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayBooks(filteredBooks);
}

// ==========================================
// CATEGORY OPTIONS
// ==========================================

function populateCategories(bookList) {
    if (!categorySelect) {
        return;
    }

    const categories = [
        ...new Set(
            bookList.map((book) => book.genre)
        )
    ];

    categories.sort();

    categories.forEach((category) => {
        const option =
            document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.appendChild(option);
    });
}

// ==========================================
// LOCAL STORAGE - FAVORITES
// ==========================================

function saveFavorite(bookId) {
    let favorites =
        JSON.parse(
            localStorage.getItem("favoriteBooks")
        ) || [];

    if (!favorites.includes(bookId)) {

        favorites.push(bookId);

        localStorage.setItem(
            "favoriteBooks",
            JSON.stringify(favorites)
        );

        showFavoriteMessage(
            "Book added to your favorites."
        );

    } else {

        favorites = favorites.filter(
            (id) => id !== bookId
        );

        localStorage.setItem(
            "favoriteBooks",
            JSON.stringify(favorites)
        );

        showFavoriteMessage(
            "Book removed from your favorites."
        );
    }
}

// ==========================================
// FAVORITE MESSAGE
// ==========================================

function showFavoriteMessage(message) {
    if (!favoriteMessage) {
        return;
    }

    favoriteMessage.textContent = message;

    setTimeout(() => {
        favoriteMessage.textContent = "";
    }, 3000);
}

// ==========================================
// START APPLICATION
// ==========================================

getBooks();