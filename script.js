// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get the toggle checkbox element and celestial body
    const toggleSwitch = document.getElementById('toggle');
    const celestialBody = document.querySelector('.celestial-body');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    
    // Check if there's a saved theme preference in localStorage
    const currentTheme = localStorage.getItem('theme');
    
    // If there's a saved theme, apply it
    if (currentTheme) {
        document.body.className = currentTheme;
        
        // Update the toggle switch position based on the theme
        if (currentTheme === 'dark-mode') {
            toggleSwitch.checked = true;
        }
    }
    
    // Function to switch the theme with enhanced animation
    function switchTheme(event) {
        // Add a slight bounce effect to the toggle
        const toggleBall = document.querySelector('.toggle-ball');
        toggleBall.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        
        if (event.target.checked) {
            // If the toggle is checked, enable dark mode
            document.body.className = 'dark-mode';
            localStorage.setItem('theme', 'dark-mode');
            
            // Add animation class to celestial body
            celestialBody.classList.add('animated');
        } else {
            // If the toggle is not checked, enable light mode
            document.body.className = 'light-mode';
            localStorage.setItem('theme', 'light-mode');
            
            // Add animation class to celestial body
            celestialBody.classList.add('animated');
        }
        
        // Remove animation class after transition completes
        setTimeout(() => {
            celestialBody.classList.remove('animated');
        }, 800);
    }
    
    // Add event listener to the toggle switch
    toggleSwitch.addEventListener('change', switchTheme);
    
    // Add hover effect to the celestial body
    celestialBody.addEventListener('mouseenter', () => {
        if (document.body.className === 'light-mode') {
            sunIcon.style.transform = 'translateX(-50%) rotate(20deg) scale(1.1)';
        } else {
            moonIcon.style.transform = 'translateX(-50%) rotate(20deg) scale(1.1)';
        }
    });
    
    celestialBody.addEventListener('mouseleave', () => {
        if (document.body.className === 'light-mode') {
            sunIcon.style.transform = 'translateX(-50%)';
        } else {
            moonIcon.style.transform = 'translateX(-50%)';
        }
    });
});