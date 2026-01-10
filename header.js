// Header scroll effects - frosted when still, clear when scrolling

let scrollTimeout;
let isScrolling = false;

function updateHeaderOnScroll() {
    const header = document.querySelector('header');
    const scrollPosition = window.scrollY;
    
    // Mark that we're currently scrolling
    isScrolling = true;
    header.classList.add('scrolling');
    
    // Clear the previous timeout
    clearTimeout(scrollTimeout);
    
    // Set a timeout to detect when scrolling stops
    scrollTimeout = setTimeout(() => {
        isScrolling = false;
        header.classList.remove('scrolling');
        header.classList.add('stopped');
        
        // Remove 'stopped' class after transition completes
        setTimeout(() => {
            header.classList.remove('stopped');
        }, 300);
    }, 150); // 150ms after scrolling stops
}

// Listen for scroll events
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    // Start with frosted appearance
    header.classList.add('ready');
});
