document.addEventListener('DOMContentLoaded', () => {
    
    // --- Dark Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;
    
    // Check local storage for theme preference
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('ph-moon', 'ph-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (htmlElement.hasAttribute('data-theme')) {
            htmlElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        }
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Booking Modal State Logic ---
    const openBookingBtn = document.getElementById('open-booking-btn');
    const bookingModal = document.getElementById('booking-modal');
    const closeBookingBtn = document.getElementById('close-booking-btn');
    const bookingForm = document.getElementById('booking-form');
    const bookingSuccess = document.getElementById('booking-success');
    const doneBookingBtn = document.getElementById('done-booking-btn');

    // Open Modal
    const bookingTriggers = document.querySelectorAll('.open-booking-trigger');
    
    bookingTriggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent bg scrolling
        });
    });

    // Close Modal Function
    const closeModal = () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = ''; // restore bg scrolling
        
        // Reset form state after animation completes
        setTimeout(() => {
            bookingForm.reset();
            bookingSuccess.classList.remove('visible');
            bookingForm.classList.remove('hidden');
        }, 500); 
    };

    closeBookingBtn.addEventListener('click', closeModal);
    doneBookingBtn.addEventListener('click', closeModal);

    // Close on clicking backdrop
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeModal();
        }
    });

    // Form Submission Animation & Formspree Integration
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button during "submitting"
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Confirming...';
        submitBtn.style.pointerEvents = 'none';

        const formData = new FormData(bookingForm);

        fetch(bookingForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                bookingForm.classList.add('hidden');
                bookingSuccess.classList.add('visible');
                
                // Trigger colourful confetti barrage
                const duration = 3 * 1000;
                const animationEnd = Date.now() + duration;
                (function frame() {
                    confetti({
                        particleCount: 7, angle: 60, spread: 55, origin: { x: 0 },
                        colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'],
                        zIndex: 9999
                    });
                    confetti({
                        particleCount: 7, angle: 120, spread: 55, origin: { x: 1 },
                        colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'],
                        zIndex: 9999
                    });
                    if (Date.now() < animationEnd) {
                        requestAnimationFrame(frame);
                    }
                }());
            } else {
                alert("Oops! There was a problem submitting your form");
            }
            submitBtn.innerHTML = originalText;
            submitBtn.style.pointerEvents = '';
        }).catch(error => {
            alert("Oops! There was a problem submitting your form");
            submitBtn.innerHTML = originalText;
            submitBtn.style.pointerEvents = '';
        });
    });

    // --- Custom Cursor Logic ---
    const customCursor = document.getElementById('custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });

    // Add scale effect when hovering over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .flush-booking-tab, .project-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            customCursor.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            customCursor.classList.remove('hovering');
        });
    });

    // --- Project Details Modal Logic ---
    const projectCards = document.querySelectorAll('.project-card');
    const projectModal = document.getElementById('project-modal');
    const closeProjectBtn = document.getElementById('close-project-btn');

    if (projectModal && closeProjectBtn && projectCards.length > 0) {
        const pmImg = document.getElementById('pm-img');
        const pmTitle = document.getElementById('pm-title');
        const pmAddress = document.getElementById('pm-address');
        const pmOwner = document.getElementById('pm-owner');
        const pmInfo = document.getElementById('pm-info');

        // Open Modal
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const imgUrl = card.getAttribute('data-img');
                const title = card.getAttribute('data-title');
                const address = card.getAttribute('data-address');
                const owner = card.getAttribute('data-owner');
                const info = card.getAttribute('data-info');

                if (imgUrl) pmImg.src = imgUrl;
                pmTitle.textContent = title || 'Project Name';
                pmAddress.textContent = address || 'Location';
                pmOwner.textContent = owner || 'Owner Name';
                pmInfo.textContent = info || 'No additional information available.';

                projectModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // prevent bg scrolling
            });
        });

        // Close Modal Function
        const closeProjectModal = () => {
            projectModal.classList.remove('active');
            document.body.style.overflow = ''; // restore bg scrolling
        };

        closeProjectBtn.addEventListener('click', closeProjectModal);

        // Close on clicking backdrop
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    // --- Booking Modal Dynamic Date Logic ---
    const dateSelect = document.getElementById('book-date-dynamic');
    if (dateSelect) {
        dateSelect.innerHTML = '<option value="" disabled selected>Pick a Day</option>';
        const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
        let currentDate = new Date();
        let daysAdded = 0;
        
        while (daysAdded < 8) { // Add next 8 weekend days
            currentDate.setDate(currentDate.getDate() + 1);
            if (currentDate.getDay() === 0 || currentDate.getDay() === 6) { // 0 is Sun, 6 is Sat
                const dateString = currentDate.toLocaleDateString('en-US', options);
                
                const option = document.createElement('option');
                option.value = dateString;
                option.textContent = dateString;
                dateSelect.appendChild(option);
                
                daysAdded++;
            }
        }
    }

});
