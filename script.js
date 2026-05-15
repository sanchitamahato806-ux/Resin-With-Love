// script.js - Shared functionality for all pages

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.25)';
            header.style.boxShadow = 'none';
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Simple cart notification
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
                this.style.background = '';
            }, 2000);

            // You can add actual cart functionality here
            console.log(`Added ${productName} - ${productPrice} to cart`);
        });
    });

    // Review system (Homepage specific)
    const reviewForm = document.getElementById('reviewForm');
    const reviewsContainer = document.getElementById('reviews-container');
    
    if (reviewForm && reviewsContainer) {
        // Load existing reviews from localStorage
        loadReviews();

        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('reviewerName').value;
            const review = document.getElementById('reviewText').value;
            
            addReview(name, review);
            
            // Reset form
            this.reset();
        });
    }

    function addReview(name, review) {
        const reviewData = {
            id: Date.now(),
            name: name,
            review: review,
            date: new Date().toLocaleDateString()
        };

        // Save to localStorage
        let reviews = JSON.parse(localStorage.getItem('resinReviews') || '[]');
        reviews.unshift(reviewData);
        localStorage.setItem('resinReviews', JSON.stringify(reviews.slice(0, 10))); // Keep only 10 reviews

        // Add to DOM
        renderReview(reviewData);
    }

    function renderReview(review) {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card fade-in';
        reviewCard.innerHTML = `
            <div class="stars" style="font-size: 1.5rem;">
                ★★★★★
            </div>
            <div class="reviewer-name">${review.name}</div>
            <p style="color: var(--text-light); line-height: 1.6;">${review.review}</p>
            <div style="font-size: 0.9rem; color: var(--text-light); margin-top: 1rem;">
                ${review.date}
            </div>
        `;
        reviewsContainer.insertBefore(reviewCard, reviewsContainer.firstChild);
    }

    function loadReviews() {
        const reviews = JSON.parse(localStorage.getItem('resinReviews') || '[]');
        reviews.forEach(review => renderReview(review));
    }

    // Custom order form
    const customOrderForm = document.getElementById('customOrderForm');
    if (customOrderForm) {
        customOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('customerName').value,
                email: document.getElementById('customerEmail').value,
                productType: document.getElementById('productType').value,
                dimensions: document.getElementById('dimensions').value,
                instructions: document.getElementById('specialInstructions').value,
                deliveryDate: document.getElementById('deliveryDate').value,
                phone: document.getElementById('phoneNumber').value
            };

            // Simple success message (in production, send to server)
            alert('Thank you for your custom order request! We will contact you within 24 hours with details and pricing.');
            this.reset();
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // WhatsApp floating button animation
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        whatsappFloat.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        whatsappFloat.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});

// Preload critical images
window.addEventListener('load', function() {
    // Page transition effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});