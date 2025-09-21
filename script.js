// Check for saved user preference, if any, on page load
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

// Theme toggle button functionality
const themeToggle = document.getElementById('theme-toggle');

// Add click event listener to the theme toggle button
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        // Toggle the 'dark' class on the html element
        document.documentElement.classList.toggle('dark');
        
        // Save the current theme preference to localStorage
        if (document.documentElement.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
    });
}

// Button-related code removed
