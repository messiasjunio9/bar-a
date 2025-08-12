document.addEventListener('DOMContentLoaded', function() {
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

    // Código para a animação dos itens da galeria ao rolar
    const galeriaItems = document.querySelectorAll('.galeria-item.fade-in');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    galeriaItems.forEach(item => {
        observer.observe(item);
    });

    // Código para o botão "Voltar ao Topo"
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Código para o Lightbox da galeria
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const galeriaLinks = document.querySelectorAll('.galeria-link');

    let currentIndex = 0;

    function showImage(src) {
        lightboxModal.style.display = 'flex';
        lightboxImg.src = src;
    }

    function showNextImage() {
        currentIndex = (currentIndex + 1) % galeriaLinks.length;
        showImage(galeriaLinks[currentIndex].href);
    }

    function showPrevImage() {
        currentIndex = (currentIndex - 1 + galeriaLinks.length) % galeriaLinks.length;
        showImage(galeriaLinks[currentIndex].href);
    }

    galeriaLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            currentIndex = index;
            showImage(this.href);
        });
    });

    closeBtn.addEventListener('click', () => {
        lightboxModal.style.display = 'none';
    });
    
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target === lightboxImg) {
            lightboxModal.style.display = 'none';
        }
    });

    // Navegação com teclado para o lightbox
    document.addEventListener('keydown', (e) => {
        if (lightboxModal.style.display === 'flex') {
            if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'Escape') {
                lightboxModal.style.display = 'none';
            }
        }
    });
});