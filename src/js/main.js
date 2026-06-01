document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('backdrop-blur-md', 'shadow-lg', 'border-gray-100');
            navbar.classList.remove('border-transparent');
        } else {
            navbar.classList.remove('backdrop-blur-md', 'shadow-lg', 'border-gray-100');
            navbar.classList.add('border-transparent');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    let isMenuOpen = false;

    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
        }
        lucide.createIcons();
    });

    // Menu Slider
    const menuTrack = document.getElementById('menu-track');
    const menuPrev = document.getElementById('menu-prev');
    const menuNext = document.getElementById('menu-next');
    
    if (menuTrack && menuPrev && menuNext) {
        let currentGroup = 0;
        const totalGroups = menuTrack.children.length;

        const updateMenuSlider = () => {
            menuTrack.style.transform = `translateX(-${currentGroup * 100}%)`;
            // Optional: Add opacity effect
            Array.from(menuTrack.children).forEach((group, index) => {
                group.style.opacity = index === currentGroup ? '1' : '0.3';
                group.style.transition = 'opacity 0.5s ease-in-out';
            });
        };

        menuNext.addEventListener('click', () => {
            currentGroup = (currentGroup + 1) % totalGroups;
            updateMenuSlider();
        });

        menuPrev.addEventListener('click', () => {
            currentGroup = (currentGroup - 1 + totalGroups) % totalGroups;
            updateMenuSlider();
        });

        // Initialize state
        updateMenuSlider();
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('#faq-accordion > div');
    faqItems.forEach(item => {
        const button = item.querySelector('button');
        const content = item.querySelector('div:not(.flex)');
        const icon = item.querySelector('i[data-lucide="chevron-down"]');

        button.addEventListener('click', () => {
            const isOpen = !content.classList.contains('hidden');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                const otherContent = otherItem.querySelector('div:not(.flex)');
                const otherIcon = otherItem.querySelector('i[data-lucide="chevron-down"]');
                
                otherContent.classList.add('hidden');
                if (otherIcon) otherIcon.classList.remove('rotate-180');
                otherItem.classList.remove('border-accent/30', 'bg-white/10');
            });

            // Toggle current item
            if (!isOpen) {
                content.classList.remove('hidden');
                if (icon) icon.classList.add('rotate-180');
                item.classList.add('border-accent/30', 'bg-white/10');
            }
        });
    });

    // Testimonial Slider
    const track = document.getElementById('testimonial-track');
    if (track) {
        const slides = Array.from(track.children);
        let currentIndex = 0;

        const updateSlider = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        // Add more testimonials if needed or just auto-play if there's more than one
        if (slides.length > 1) {
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
            }, 5000);
        }
    }

    // Process Cards Tilt Effect
    const processCards = document.querySelectorAll('.process-card');
    processCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });

    // Reveal on Scroll
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Counter Animation (simple version)
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const speed = 2000 / target;
                
                const updateCount = () => {
                    if (count < target) {
                        count += Math.ceil(target / 100);
                        if (count > target) count = target;
                        entry.target.innerText = count;
                        setTimeout(updateCount, 20);
                    }
                };
                updateCount();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
});
