document.addEventListener('DOMContentLoaded', function() {
    // Código do Carrossel
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const carouselContainer = document.querySelector('.carousel-container');
    const destaqueCards = document.querySelectorAll('.destaque-card');
    const prevButton = document.getElementById('carousel-prev');
    const nextButton = document.getElementById('carousel-next');
    const indicators = document.querySelectorAll('.carousel-indicators .indicator');
    let currentIndex = 0;
    let autoSlideInterval;
    const numCards = destaqueCards.length;

    if (numCards > 0) {
        function updateCarousel() {
            if (destaqueCards.length === 0) return;
            const cardWidth = destaqueCards[0].offsetWidth;
            const offset = -currentIndex * cardWidth;
            carouselContainer.style.transform = `translateX(${offset}px)`;

            indicators.forEach(indicator => indicator.classList.remove('active'));
            indicators[currentIndex].classList.add('active');
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % numCards;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + numCards) % numCards;
            updateCarousel();
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        prevButton.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        nextButton.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                autoSlideInterval = setInterval(nextSlide, 5000);
            });
        });

        autoSlideInterval = setInterval(nextSlide, 5000);

        window.addEventListener('resize', updateCarousel);
        updateCarousel();
    }
    
    // --- NOVO CÓDIGO DO MENU HAMBURGUER ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const overlay = document.querySelector('.overlay');
    const navLinks = mainNav.querySelectorAll('a');

    function toggleMenu() {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    function closeMenu() {
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && mainNav.classList.contains('active')) {
            closeMenu();
        }
    });
});