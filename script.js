const nav = document.getElementById('nav');
        const navWrap = document.getElementById('navWrap');
        window.addEventListener('scroll', () => {
            const s = window.scrollY > 40;
            nav.classList.toggle('scrolled', s);
            navWrap.classList.toggle('scrolled', s);
        });

       
        const navToggle = document.getElementById('navToggle');
        const navDrawer = document.getElementById('navDrawer');
        const drawerLinks = navDrawer.querySelectorAll('a');

        function closeDrawer() {
            navToggle.classList.remove('open');
            navDrawer.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
        function openDrawer() {
            navToggle.classList.add('open');
            navDrawer.classList.add('open');
            navToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
        navToggle.addEventListener('click', () => {
            if (navDrawer.classList.contains('open')) closeDrawer();
            else openDrawer();
        });
        drawerLinks.forEach(a => a.addEventListener('click', closeDrawer));
        window.addEventListener('resize', () => {
            if (window.innerWidth > 820) closeDrawer();
        });

        
        const hero = document.getElementById('heroSection');
        window.addEventListener('load', () => hero.classList.add('in'));

        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    observer.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        
        let count = 0, total = 0;
        const cartBtn = document.getElementById('cartBtn');
        const cartCount = document.getElementById('cartCount');
        const toast = document.getElementById('toast');
        let toastTimer;

        function showToast(msg) {
            toast.textContent = msg;
            toast.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
        }

        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const price = parseInt(btn.dataset.price);
                count++; total += price;

                cartCount.textContent = count;
                cartCount.classList.add('show');
                cartCount.classList.remove('bump');
                void cartCount.offsetWidth;
                cartCount.classList.add('bump');

                const span = btn.querySelector('span');
                const original = span.textContent;
                span.textContent = '✓ تمت';
                btn.classList.add('added');
                setTimeout(() => {
                    span.textContent = original;
                    btn.classList.remove('added');
                }, 1500);

                showToast(`تمت إضافة ${name} — الإجمالي ${total} EGP`);
            });
        });

        cartBtn.addEventListener('click', () => {
            if (!count) return showToast('لسسا ما ضفتش منتجات للطلب');
            showToast(`${count} منتج · الإجمالي ${total} EGP`);
        });
