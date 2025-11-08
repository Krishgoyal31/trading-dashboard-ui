/**
 * Project: Trading Dashboard UI - Common JavaScript
 * Description: JavaScript for shared dynamic content, interactivity, and theme switching,
 *              applicable across multiple pages (e.g., Navbar, Sidebar, Theme Toggle).
 * Author: Your Name/AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Utility Functions ---
    /**
     * Updates the current time displayed in the navbar.
     */
    function updateCurrentTime() {
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            const now = new Date();
            const options = {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };
            timeElement.textContent = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', options);
        }
    }

    /**
     * Toggles between dark and light themes.
     * Stores the preference in localStorage.
     */
    function toggleTheme() {
        const body = document.body;
        body.classList.toggle('light-mode');
        const isLightMode = body.classList.contains('light-mode');
        localStorage.setItem('theme', isLightMode ? 'light' : 'dark');

        // Update theme toggle icon in navbar
        const darkIcon = document.querySelector('.theme-toggle .toggle-icon.dark');
        const lightIcon = document.querySelector('.theme-toggle .toggle-icon.light');
        if (darkIcon && lightIcon) {
            if (isLightMode) {
                darkIcon.classList.remove('active');
                lightIcon.classList.add('active');
            } else {
                lightIcon.classList.remove('active');
                darkIcon.classList.add('active');
            }
        }

        // Trigger chart color update if chartInstance exists on the current page
        if (document.getElementById('main-chart') && typeof window.updateDashboardChartColors === 'function' && window.tradingChartInstance) {
            window.updateDashboardChartColors(window.tradingChartInstance);
            window.tradingChartInstance.update();
        }
        if (document.getElementById('asset-distribution-chart') && typeof window.updatePortfolioChartColors === 'function' && window.portfolioDistributionChartInstance) {
            window.updatePortfolioChartColors(window.portfolioDistributionChartInstance);
            window.portfolioDistributionChartInstance.update();
        }
    }

    /**
     * Applies the saved theme preference on page load.
     */
    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        const body = document.body;
        const darkIcon = document.querySelector('.theme-toggle .toggle-icon.dark');
        const lightIcon = document.querySelector('.theme-toggle .toggle-icon.light');

        if (savedTheme === 'light') {
            body.classList.add('light-mode');
            if (darkIcon && lightIcon) {
                darkIcon.classList.remove('active');
                lightIcon.classList.add('active');
            }
        } else {
            // Default to dark mode if no preference or explicitly 'dark'
            body.classList.remove('light-mode');
            if (darkIcon && lightIcon) {
                lightIcon.classList.remove('active');
                darkIcon.classList.add('active');
            }
        }
    }

    /**
     * Highlights the active navigation link in the sidebar based on the current URL.
     */
    function highlightActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop(); // e.g., "index.html" or "settings.html"
        const navLinks = document.querySelectorAll('.sidebar__nav .nav-link');

        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');
            const linkFileName = linkHref.split('/').pop().split('#')[0]; // Get filename, remove hash

            // Special handling for dashboard index page
            if (currentPath === '' || currentPath === 'index.html') {
                if (linkFileName === 'index.html' || linkHref.includes('#dashboard') || linkHref.includes('#watchlist-section')) {
                    link.classList.add('active');
                }
            } else if (linkFileName === currentPath) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Smooth scrolls to an element.
     * @param {string} targetId - The ID of the element to scroll to.
     */
    function smoothScrollTo(targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // --- Preloader Logic ---
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.classList.add('hidden');
            document.body.classList.remove('loading');
            // Remove preloader from DOM after transition
            preloader.addEventListener('transitionend', () => {
                preloader.remove();
            });
        }
    });

    // --- Event Listeners and Initializations ---

    // Initialize current time and update every second
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);

    // Apply saved theme preference
    applySavedTheme();

    // Theme toggle button in the navbar
    const themeToggleButton = document.getElementById('theme-toggle');
    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }

    // Theme toggle button in settings page (if present)
    const settingsThemeToggleButton = document.getElementById('settings-theme-toggle');
    if (settingsThemeToggleButton) {
        settingsThemeToggleButton.addEventListener('click', toggleTheme);
    }

    // Mobile menu toggle for sidebar
    const menuToggleButton = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggleButton && sidebar) {
        menuToggleButton.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Close sidebar if a nav link is clicked (for better UX on mobile)
        sidebar.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                // Highlight active link immediately
                highlightActiveNavLink();

                // If it's an anchor to the current page, smooth scroll
                if (link.hash && link.pathname.split('/').pop() === window.location.pathname.split('/').pop()) {
                    e.preventDefault();
                    smoothScrollTo(link.hash.substring(1));
                }

                if (window.innerWidth <= 768) { // Only for mobile
                    sidebar.classList.remove('active');
                }
            });
        });
    }

    // Highlight the correct nav link on load
    highlightActiveNavLink();

    // Set body class for page-specific styling
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    if (currentPage === 'index' || currentPage === '') {
        document.body.classList.add('dashboard-page');
    } else {
        document.body.classList.add(`${currentPage}-page`);
    }
});