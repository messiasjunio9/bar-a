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

    // Código para a animação dos produtos ao rolar
    const produtoCards = document.querySelectorAll('.produto-card.fade-in');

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

    produtoCards.forEach(card => {
        observer.observe(card);
    });

    // Código para navegação suave entre as seções
    const lojaNavBotoes = document.querySelectorAll('.loja-nav-btn');
    lojaNavBotoes.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Lógica para simular a compra ao clicar no botão
    const comprarBotoes = document.querySelectorAll('.btn-comprar');
    comprarBotoes.forEach(btn => {
        btn.addEventListener('click', () => {
            const produtoNome = btn.closest('.produto-card').querySelector('.produto-nome').innerText;
            alert(`"${produtoNome}" foi adicionado ao carrinho! (Simulação)`);
        });
    });
});