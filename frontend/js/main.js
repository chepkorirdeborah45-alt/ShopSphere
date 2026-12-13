
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = navLinks.querySelectorAll("a");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// Product search elements
const searchToggle = document.getElementById("searchToggle");
const searchContainer = document.getElementById("searchContainer");
const productSearch = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

// Category filtering elements
const categoryCards = document.querySelectorAll(".category-card");
const showAllProducts = document.getElementById("showAllProducts");
const showAllProductsBottom = document.getElementById("showAllProductsBottom");

let selectedCategory = "";

// Filter products using search and category
function filterProducts() {
    const searchTerms = productSearch.value
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    let visibleProducts = 0;

    productCards.forEach((card) => {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const productCategory = card.querySelector(".product-category").textContent.toLowerCase();

        const productDetails = `${productName} ${productCategory}`.split(/\W+/);

        const matchesSearch = searchTerms.every((term) =>
            productDetails.includes(term)
        );

        const matchesCategory = !selectedCategory ||
            productCategory === selectedCategory;

        const matches = matchesSearch && matchesCategory;

        card.style.display = matches ? "" : "none";

        if (matches) {
            visibleProducts++;
        }
    });

    noResults.hidden = visibleProducts > 0;
}

// Open and close search
searchToggle.addEventListener("click", () => {
    const isOpen = searchContainer.classList.toggle("active");

    searchToggle.setAttribute("aria-expanded", isOpen);
    searchToggle.setAttribute(
        "aria-label",
        isOpen ? "Close search" : "Open search"
    );

    searchToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-magnifying-glass"></i>';

    if (isOpen) {
        productSearch.focus();
    } else {
        productSearch.value = "";
        filterProducts();
    }
});

// Search as the customer types
productSearch.addEventListener("input", filterProducts);

// Filter by selected category
categoryCards.forEach((categoryCard) => {
    categoryCard.addEventListener("click", () => {
        selectedCategory = categoryCard.dataset.category.toLowerCase();
        filterProducts();
    });
});

// Show all products
function resetFilters() {
    selectedCategory = "";
    productSearch.value = "";
    filterProducts();
}

showAllProducts.addEventListener("click", resetFilters);
showAllProductsBottom.addEventListener("click", resetFilters);
