/* Navbar scroll */
        const navbar = document.getElementById('navbar');
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', onScroll, { passive: true });

        /* Mobile nav */
        const mobileNav = document.getElementById('mobileNav');
        const hamburger = document.getElementById('hamburger');

        function openMenu() {
            mobileNav.classList.add('open');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function closeMenu() {
            mobileNav.classList.remove('open');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }

        hamburger.addEventListener('click', openMenu);
        document.getElementById('mobileClose').addEventListener('click', closeMenu);
        mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

        /* Scroll reveal */
        const reveals = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver(
            entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); }),
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        reveals.forEach(el => revealObserver.observe(el));

        /* Counter animation */
        const counters = document.querySelectorAll('[data-count]');
        const countObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                const suffix = el.dataset.count > 1 ? '+' : '';
                let start = 0;
                const duration = 1400;
                const step = timestamp => {
                    if (!start) start = timestamp;
                    const progress = Math.min((timestamp - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target) + (progress === 1 ? '+' : '');
                    if (progress < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                countObserver.unobserve(el);
            });
        }, { threshold: 0.5 });
        counters.forEach(el => countObserver.observe(el));

        /* Smooth parallax on hero image */
        const heroImg = document.querySelector('.hero-img');
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroImg.style.transform = `scale(1) translateY(${scrolled * 0.25}px)`;
            }
        }, { passive: true });