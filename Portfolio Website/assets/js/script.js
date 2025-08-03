// =======================================================
// === Global Constants and DOM Element Selection ===
// =======================================================

// Select the main navigation bar element using a data attribute
const navbar = document.querySelector('[data-navbar]');

// Select all elements that act as toggles for the navigation bar
const navTogglerElements = document.querySelectorAll('[data-nav-toggler]');

// Select the overlay element that appears when the navbar is active
const overlay = document.querySelector('[data-overlay]');

// Select the theme change button using its ID
const themeBtn = document.querySelector('#theme-btn');

// Select the main body element of the document
const body = document.body;

// Select all elements with the class 'divider'
const getAllDividers = document.querySelectorAll('.divider');

// =======================================================
// === Reusable Utility Functions ===
// =======================================================

/**
 * A utility function to add an event listener to a collection of elements.
 * @param {NodeList} elements - A NodeList of elements to which the listener will be added.
 * @param {string} eventType - The type of event to listen for (e.g., 'click').
 * @param {Function} callbackFunc - The function to execute when the event is triggered.
 */
function handleElementsOnClick(elements, eventType, callbackFunc) {
    // Iterate through each element in the collection
    for (let i = 0; i < elements.length; i++) {
        // Attach the event listener with the corrected method name
        elements[i].addEventListener(eventType, callbackFunc);
    }
}

// =======================================================
// === Navigation and Theme Toggle Logic ===
// =======================================================

/**
 * Toggles the 'active' class on the navbar and overlay to show/hide them.
 */
function handleToggleNavbar() {
    navbar.classList.toggle('active');
    overlay.classList.toggle('active');
}

/**
 * Toggles the theme of the website. Cycles through 'black', 'blue', and 'violet'.
 * It also saves the current theme to localStorage for persistence.
 */
function handleThemeToggle() {
    // Define the sequence of themes
    const themes = ['black', 'blue', 'violet'];
    
    // Get the current theme from the body's class list
    let currentTheme = body.className;
    
    // Find the index of the current theme in the themes array
    let currentIndex = themes.indexOf(currentTheme);
    
    // Calculate the index of the next theme in the sequence
    const nextIndex = (currentIndex + 1) % themes.length;
    
    // Get the name of the next theme
    const nextTheme = themes[nextIndex];

    // Remove the old theme class and add the new one
    if (currentTheme) {
        body.classList.remove(currentTheme);
    }
    body.classList.add(nextTheme);

    // Update the 'data-theme' attribute for all dividers
    getAllDividers.forEach(item => {
        item.setAttribute('data-theme', nextTheme);
    });

    // Save the new theme to local storage for persistence
    localStorage.setItem('website-theme', nextTheme);
}

// =======================================================
// === Initialization on Page Load ===
// =======================================================

/**
 * Sets the initial theme on page load by checking localStorage.
 * If no theme is saved, it defaults to the first theme in the sequence.
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('website-theme');
    const defaultTheme = 'black'; // The default theme to apply

    if (savedTheme) {
        // If a theme is found in localStorage, apply it
        body.classList.add(savedTheme);
        getAllDividers.forEach(item => {
            item.setAttribute('data-theme', savedTheme);
        });
    } else {
        // If no theme is found, apply the default theme
        body.classList.add(defaultTheme);
        getAllDividers.forEach(item => {
            item.setAttribute('data-theme', defaultTheme);
        });
    }
}

// =======================================================
// === Event Listeners ===
// =======================================================

// Attach the toggle function to all nav toggler elements
handleElementsOnClick(navTogglerElements, 'click', handleToggleNavbar);

// Attach the theme toggle function to the theme button
themeBtn.addEventListener('click', handleThemeToggle);

// Call the initialization function when the script runs
initializeTheme();

