(() => {
    // ====== ELEMENT SELECTORS ======
    const menuButtons = document.querySelectorAll(".menu-button");
    const screenOverlay = document.querySelector(".main-layout .screen-overlay");
    const themeButton = document.querySelector(".navbar .theme-button i");
    const searchButton = document.querySelector("#search-button");
    const searchBackButton = document.querySelector("#search-back-button");
    const searchInput = document.querySelector(".search-input");

    // ====== SIDEBAR TOGGLE ======
    const toggleSidebar = () => {
        document.body.classList.toggle("sidebar-hidden");
    };

    menuButtons.forEach((button) => button.addEventListener("click", toggleSidebar));
    if (screenOverlay) screenOverlay.addEventListener("click", toggleSidebar);

    // ====== DARK MODE TOGGLE ======
    const setDarkMode = (enabled) => {
        document.body.classList.toggle("dark-mode", enabled);
        themeButton.classList.toggle("uil-sun", enabled);
        themeButton.classList.toggle("uil-moon", !enabled);
        localStorage.setItem("darkMode", enabled ? "enabled" : "disabled");
    };

    // Initialize dark mode based on saved preference
    const isDarkMode = localStorage.getItem("darkMode") === "enabled";
    setDarkMode(isDarkMode);

    themeButton.addEventListener("click", () => {
        const enabled = !document.body.classList.contains("dark-mode");
        setDarkMode(enabled);
    });

    // ====== MOBILE SEARCH TOGGLE ======
    const toggleSearchBar = () => {
        document.body.classList.toggle("show-mobile-search");

        if (document.body.classList.contains("show-mobile-search")) {
            // Focus search input when search bar appears
            setTimeout(() => searchInput?.focus(), 100);
        } else {
            searchInput?.blur();
        }
    };

    if (searchButton && searchBackButton) {
        searchButton.addEventListener("click", toggleSearchBar);
        searchBackButton.addEventListener("click", toggleSearchBar);
    }

    // ====== RESPONSIVE BEHAVIOR ======
    const handleResize = () => {
        if (window.innerWidth >= 768) {
            document.body.classList.remove("sidebar-hidden");
            document.body.classList.remove("show-mobile-search");
        } else {
            // Hide sidebar by default on small screens
            document.body.classList.add("sidebar-hidden");
        }
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // Run once on load

    // ====== KEYBOARD SHORTCUTS ======
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            document.body.classList.add("sidebar-hidden");
            document.body.classList.remove("show-mobile-search");
        }
    });

    // ====== CLICK OUTSIDE TO CLOSE SIDEBAR (MOBILE) ======
    document.addEventListener("click", (e) => {
        const sidebar = document.querySelector(".sidebar");
        const isMenuButton = e.target.closest(".menu-button");
        const isInsideSidebar = e.target.closest(".sidebar");

        if (window.innerWidth < 768 && !isInsideSidebar && !isMenuButton) {
            document.body.classList.add("sidebar-hidden");
        }
    });
})();
