document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const contactForm = document.getElementById('contact-form');

    // Toggle Mobile Menu
    menuButton.addEventListener('click', () => {
        const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
        
        mobileMenu.classList.toggle('hidden');
        menuButton.setAttribute('aria-expanded', !isExpanded);
    });

    // Hide mobile menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuButton.setAttribute('aria-expanded', 'false'); // Collapse menu
        });
    });

    // Handle Form Submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would collect form data and send it to a server.
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic validation and simulation
        if (name && email && message) {
            console.log("Form Data Submitted:", { name, email, message });
            alert(`Thank you, ${name}! Your message has been sent. (Simulated)`); 
            this.reset();
        } else {
            alert("Please fill out all fields.");
        }
    });
});