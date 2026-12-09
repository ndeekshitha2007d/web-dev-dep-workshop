
(function () {
    const themeButton = document.getElementById("theme-toggle");

    // Get previously selected theme, or use light mode by default
    const savedTheme = localStorage.getItem("workshop-theme") || "light";

    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("workshop-theme", theme);

        if (themeButton) {
            themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
        }
    }

    // Apply saved theme when page opens
    setTheme(savedTheme);

    // Change theme when button is clicked
    if (themeButton) {
        themeButton.addEventListener("click", function () {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            setTheme(currentTheme === "dark" ? "light" : "dark");
        });
    }
})();
