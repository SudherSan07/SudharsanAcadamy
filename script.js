/**
 * Sudhar Embedded Academy
 * Main Logic Script v2.0
 */

// Function to set the theme
function setTheme(themeName) {
    localStorage.setItem('theme', themeName);
    document.documentElement.setAttribute('data-theme', themeName);
    document.body.setAttribute('data-theme', themeName); // Set on body too for specific selectors
    updateActiveButton(themeName);
    console.log("Theme set to:", themeName);
}

// Function to update button states
function updateActiveButton(themeName) {
    const btns = document.querySelectorAll('.theme-btn');
    btns.forEach(btn => {
        if (btn.getAttribute('data-theme-value') === themeName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Function to initialize logic
function init() {
    // 1. Restore Theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // 2. Attach Event Listeners to Theme Buttons
    const themeBtns = document.querySelectorAll('.theme-btn');
    themeBtns.forEach(btn => {
        btn.onclick = function () {
            const theme = this.getAttribute('data-theme-value');
            setTheme(theme);
        };
    });

    // 3. Handle Enrollment Form if present
    const enrollForm = document.getElementById('enroll-form');
    if (enrollForm) {
        enrollForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = "sudhersan505@gmail.com";
            const subject = "Enrollment Request";
            const body = `Name: ${enrollForm.name.value}\nPhone: ${enrollForm.phone.value}\nCourse: ${enrollForm.course.value}`;
            window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
            alert("Opening your email client to send enrollment details...");
        });
    }

    console.log("Sudhar Academy Script Initialized.");
}

// Run immediately (for fast theme apply) then again on load
(function () {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
})();

// Wait for DOM
document.addEventListener('DOMContentLoaded', init);
