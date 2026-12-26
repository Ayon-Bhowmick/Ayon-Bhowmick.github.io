// Dark mode, remembered between visits
const root = document.documentElement;

document.getElementById("themeToggle").addEventListener("click", () => {
    const isDark = root.classList.toggle("dark-mode");
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
        // Storage is blocked (some private windows). The button still works.
    }
});

// Greeting based on the visitor's local time
const hour = new Date().getHours();
let greeting = "Good evening";

if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 18) {
    greeting = "Good afternoon";
}

document.getElementById("greeting").textContent = greeting;
