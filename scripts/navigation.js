/**
 * Navigation functionality for responsive menu
 * Handles hamburger menu toggle and mobile navigation
 */

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const hamburger = document.getElementById('hamburger');
    const navigation = document.getElementById('navigation');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('header');
    
    // Toggle mobile menu
    function toggleMenu() {
        hamburger.classList.toggle('active');
        navigation.classList.toggle('open');
        
        // Update aria-expanded for accessibility
        const isOpen = navigation.classList.contains('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        
        // Add/remove body scroll lock for mobile
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
    // Close mobile menu
    function closeMenu() {
        hamburger.classList.remove('active');
        navigation.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
    
    // Event listeners
    hamburger.addEventListener('click', toggleMenu);
    
    // Close menu when clicking on navigation links (mobile only)
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Only close menu on mobile screens
            if (window.innerWidth < 768) {
                closeMenu();
            }
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Close menu when clicking outside of navigation (mobile only)
    document.addEventListener('click', function(event) {
        const isClickInsideHeader = header.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        const isClickOnNav = navigation.contains(event.target);
        
        if (!isClickInsideHeader && !isClickOnNav && navigation.classList.contains('open')) {
            closeMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Close mobile menu if window is resized to desktop size
        if (window.innerWidth >= 768) {
            closeMenu();
        }
    });
    
    // Handle keyboard navigation
    hamburger.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleMenu();
        }
    });
    
    // Handle escape key to close menu
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navigation.classList.contains('open')) {
            closeMenu();
            hamburger.focus(); // Return focus to hamburger button
        }
    });
    
    // Enhanced keyboard navigation for menu items
    navLinks.forEach((link, index) => {
        link.addEventListener('keydown', function(event) {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                const nextIndex = (index + 1) % navLinks.length;
                navLinks[nextIndex].focus();
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                const prevIndex = (index - 1 + navLinks.length) % navLinks.length;
                navLinks[prevIndex].focus();
            }
        });
    });
    
    // Set initial aria-expanded state
    hamburger.setAttribute('aria-expanded', 'false');
    
    // Wayfinding - highlight current page
    function setActiveNavItem() {
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            // Only mark Home as active on initial load
            if (link.textContent.trim() === 'Home') {
                link.classList.add('active');
            }
        });
    }
    
    // Scroll effect for header (optional enhancement)
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Initialize wayfinding
    setActiveNavItem();
    
    // Add smooth transitions to header
    header.style.transition = 'transform 0.3s ease-in-out';
});