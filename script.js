// Dark mode toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create dark mode toggle button
    const toggleButton = document.createElement('button');
    toggleButton.className = 'dark-mode-toggle';
    toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
    toggleButton.setAttribute('aria-label', 'Toggle dark mode');
    document.body.appendChild(toggleButton);

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Toggle dark mode
    toggleButton.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);

        // Update button icon
        toggleButton.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // Animated counters for statistics
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(counter);
    });

    // "Did You Know?" popup functionality
    const facts = [
        "The first computer mouse was made of wood!",
        "The tradition of wedding rings dates back to ancient Egypt.",
        "Kimchi has been designated as UNESCO Intangible Cultural Heritage.",
        "The abacus is still used in some parts of the world for mental math training.",
        "Traditional African textiles have influenced modern sportswear designs."
    ];

    const createPopup = () => {
        const popup = document.createElement('div');
        popup.className = 'did-you-know';
        popup.innerHTML = `
            <button class="close-popup">&times;</button>
            <h3><i class="fas fa-lightbulb"></i> Did You Know?</h3>
            <p>${facts[Math.floor(Math.random() * facts.length)]}</p>
        `;
        document.body.appendChild(popup);

        // Close popup functionality
        const closeBtn = popup.querySelector('.close-popup');
        closeBtn.addEventListener('click', () => {
            popup.remove();
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (popup.parentNode) {
                popup.remove();
            }
        }, 5000);
    };

    // Show popup after 3 seconds
    setTimeout(createPopup, 3000);

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add pulse animation to statistics on hover
    const statItems = document.querySelectorAll('li');
    statItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease-in-out';
        });
        item.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
});
