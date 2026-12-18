(() => {

const DEFAULT_HERO_IMAGES = [
            'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1600&q=80',
            'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80',
            'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1600&q=80',
            'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80'
        ];
const PRODUCTS = [
    {
        "id": 2,
        "name": "Fried Rice",
        "price": 65,
        "category": "rice",
        "desc": "Rice fried with dark sauce spring onions sweet corn and veggies",
        "img": "images/Fried-rice.jpg",
        "alt": "Fried Rice"
    },
    {
        "id": 9,
        "name": "Jollof and Chicken",
        "price": 75,
        "category": "rice",
        "desc": "Jollof served with grilled chicken",
        "img": "images/Jollof and chicken.jpg",
        "alt": "Jollof served with grilled chicken"
    },
    {
        "id": 11,
        "name": "Plain Rice with Stew & Chicken",
        "price": 70,
        "category": "rice",
        "desc": "Plain rice served with tomato stew and chicken",
        "img": "images/plain rice with stew and chicken.jpg",
        "alt": "Serving of plain rice with stew and chicken"
    },
    {
        "id": 12,
        "name": "Assorted Fried Rice Extra",
        "price": 85,
        "category": "rice",
        "desc": "Rice fried with dark sauce spring onions sweet corn,veggies, chicken chunks , sausage and gizzard",
        "img": "images/assorted fried rice.jpg"
    },
    {
        "id": 14,
        "name": "Stir Fry Noodles",
        "price": 55,
        "category": "local",
        "desc": "noodles stir fried with veggies and protein",
        "img": "images/stir fry noodles.jpg",
        "alt": "noodles"
    },
    {
        "id": 3,
        "name": "Traditional Fufu Bowl",
        "price": 75,
        "category": "local",
        "desc": "Freshly pounded soft plantain and cassava fufu served in a traditional bowl with rich soup.",
        "img": "images/fufu bowl.jpg"
    },
    {
        "id": 4,
        "name": "Boiled Yam & Garden Egg Stew",
        "price": 55,
        "category": "local",
        "desc": "Soft boiled yam served with stew",
        "img": "images/Boiled yam.jpg"
    },
    {
        "id": 5,
        "name": "Waakye",
        "price": 60,
        "category": "local",
        "desc": "waakye served with Gari, egg fish stew and black pepper",
        "img": "images/waakye.jpg",
        "alt": "waakye served with Gari, egg fish stew and black pepper"
    },
    {
        "id": 8,
        "name": "Traditional Ga Kenkey",
        "price": 50,
        "category": "local",
        "desc": "Ga kenkey served with pepper and fish of choosing",
        "alt": "Kenkey, fish and pepper",
        "img": "images/Ga kenkey.jpg"
    },
    {
        "id": 6,
        "name": "Kelewele",
        "price": 25,
        "category": "salads",
        "desc": "ripe plantain seasoned with kelewele spices",
        "img": "images/kelewelw.jpg",
        "alt": "kelewele"
    },
    {
        "id": 18,
        "name": "Classic Tuna Salad Base",
        "price": 45,
        "category": "salads",
        "desc": "Tuna salad with salad dressing",
        "alt": "Tuna salad with salad dressing",
        "img": "images/tuna salad.jpg"
    },
    {
        "id": 20,
        "name": "Standalone Grilled Tilapia Fish",
        "price": 65,
        "category": "proteins",
        "desc": "Whole fresh catch local tilapia heavily scored, rubbed with ginger garlic pepper paste, and open-flame charcoal grilled.",
        "img": "images/grilled tilapia.jpg"
    }
];

    function setupDishes() {
        const grid = document.getElementById('featured-grid');
        if (!grid) return;
        const filters = document.querySelectorAll('[data-category]');
        let category = 'all';

        function renderDishes() {
            const dishes = PRODUCTS.filter(product => category === 'all' || product.category === category);
            filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
            grid.replaceChildren();
            dishes.forEach(product => {
                const card = document.createElement('article');
                card.className = 'dish-card';
                card.innerHTML = '<div class="dish-image"><img alt="" loading="lazy" decoding="async" width="600" height="380"></div><div class="dish-copy"><h3></h3><p class="dish-description"></p><div class="dish-actions"><span class="dish-price"></span><a class="dish-order">Contact to Order</a></div></div>';
                const image = card.querySelector('img');
                image.src = product.img;
                image.alt = product.alt || product.name;
                image.addEventListener('error', () => {
                    image.removeAttribute('srcset');
                    image.hidden = true;
                    const fallback = document.createElement('span');
                    fallback.className = 'dish-image-fallback';
                    fallback.textContent = product.name;
                    image.parentElement.appendChild(fallback);
                }, { once: true });
                card.querySelector('h3').textContent = product.name;
                card.querySelector('p').textContent = product.desc;
                const price = Number(product.price);
                card.querySelector('span').textContent = Number.isFinite(price) ? 'GH₵ ' + price.toFixed(2) : 'Contact for price';
                const orderLink = card.querySelector('a');
                orderLink.href = 'contact.html?dish=' + encodeURIComponent(product.name);
                orderLink.setAttribute('aria-label', 'Contact to order ' + product.name);
                grid.appendChild(card);
            });
            revealCards();
            document.getElementById('dish-status').textContent = dishes.length + ' dishes shown';
            if (!dishes.length) {
                const message = document.createElement('p');
                message.className = 'dish-empty';
                message.textContent = 'No dishes are currently available in this category. Please contact us for more options.';
                grid.appendChild(message);
            }
        }

        const requestedCategory = new URLSearchParams(location.search).get('filter');
        if ([...filters].some(button => button.dataset.category === requestedCategory)) category = requestedCategory;
        filters.forEach(button => button.addEventListener('click', () => {
            category = button.dataset.category;
            renderDishes();
        }));
        renderDishes();
        }

    const themeKey = 'food2suit_theme';
    const contactDetails = {
        email: 'food2suit.gh@gmail.com',
        phone: '0597528788',
        address: 'Black Satellite Street, Accra, Ghana'
    };
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    function applyTheme() {
        let dark = false;
        try { dark = localStorage.getItem(themeKey) === 'dark'; } catch (_) {}
        document.documentElement.classList.toggle('dark', dark);
        document.body.classList.toggle('sf-dark', dark);
    }

    function addNavigation() {
        const header = document.querySelector('header > div');
        if (!document.querySelector('[data-theme-toggle]')) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'public-theme-toggle';
            button.dataset.themeToggle = '';
            button.setAttribute('aria-label', 'Switch color theme');
            button.textContent = '◐';
            header.appendChild(button);
        }
        document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
            const dark = !document.documentElement.classList.contains('dark');
            document.documentElement.classList.toggle('dark', dark);
            document.body.classList.toggle('sf-dark', dark);
            try { localStorage.setItem(themeKey, dark ? 'dark' : 'light'); } catch (_) {}
        });
        const currentPage = location.pathname.split('/').pop() || 'index.html';
        const links = [['index.html', 'Home', '⌂'], ['index.html#featured-dishes', 'Menu', '☰'], ['contact.html', 'Contact', '✉']];
        const nav = document.createElement('nav');
        nav.id = 'public-mobile-nav';
        nav.setAttribute('aria-label', 'Mobile navigation');
        nav.innerHTML = links.map(([href, label, icon]) => '<a href="' + href + '"' + (currentPage === href ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + icon + '</span>' + label + '</a>').join('');
        document.body.appendChild(nav);
    }

    function addFooter() {
        document.body.insertAdjacentHTML('beforeend', '<footer class="public-footer"><section><h2>Food2Suit</h2><a href="index.html#featured-dishes">Our Menu</a><a href="index.html#sf-guarantee">Our Taste Guarantee</a><a href="index.html#sf-about">About Food2Suit</a></section><section><h2>Contact Food2Suit</h2><a href="contact.html">Contact Us</a><address><a href="mailto:' + contactDetails.email + '">' + contactDetails.email + '</a><a href="tel:' + contactDetails.phone.replace(/\s/g, '') + '">' + contactDetails.phone + '</a><p>' + contactDetails.address + '</p></address></section><p>© ' + new Date().getFullYear() + ' Food2Suit. Everything Food.</p></footer>');
    }

    function addGuaranteeSection() {
        const home = document.getElementById('view-home');
        if (!home) return;
        home.insertAdjacentHTML('beforeend', '<section id="sf-guarantee" class="public-about" aria-labelledby="guarantee-title"><p class="public-kicker">Our Taste Guarantee</p><h2 id="guarantee-title">Good food, handled with care.</h2><p>We prepare every Food2Suit meal with the care we would expect for our own table.</p></section>');
    }

    function setupContact() {
        const form = document.getElementById('contact-form');
        if (!form) return;
        const email = document.getElementById('email');
        email.textContent = contactDetails.email;
        email.href = 'mailto:' + contactDetails.email;
        const phone = document.getElementById('phone');
        phone.textContent = contactDetails.phone;
        phone.href = 'tel:' + contactDetails.phone.replace(/\s/g, '');
        document.getElementById('address').textContent = contactDetails.address;
        const dish = new URLSearchParams(location.search).get('dish');
        if (dish) document.getElementById('contact-message').value = 'Hello Food2Suit, I would like to order ' + dish + '.\nQuantity: \nPreferred delivery or pickup time: ';
        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const senderEmail = document.getElementById('contact-email').value.trim();
            const senderPhone = document.getElementById('contact-phone').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const subject = dish ? 'Order enquiry — ' + dish : 'Food2Suit enquiry';
            const body = 'Name: ' + name + '\nEmail: ' + senderEmail + '\nPhone: ' + senderPhone + '\n\n' + message;
            location.href = 'mailto:' + contactDetails.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
            document.getElementById('contact-status').textContent = 'Your email app will open with your enquiry. Send the email there, or contact us using the details alongside.';
        });
    }

    async function setupHero() {
        const container = document.getElementById('hero-slider-container');
        if (!container) return;
        const urls = DEFAULT_HERO_IMAGES;
        const firstSlide = document.createElement('img');
        firstSlide.alt = '';
        firstSlide.setAttribute('aria-hidden', 'true');
        firstSlide.className = 'hero-slide';
        firstSlide.src = urls[0];
        container.appendChild(firstSlide);
        if (reducedMotion.matches) return;
        // Decode each image before it enters the crossfade.
        const nextSlide = document.createElement('img');
        nextSlide.alt = '';
        nextSlide.setAttribute('aria-hidden', 'true');
        nextSlide.className = 'hero-slide';
        nextSlide.style.opacity = '0';
        container.appendChild(nextSlide);
        let visibleSlide = firstSlide;
        let hiddenSlide = nextSlide;
        let current = 0;
        const changeSlide = async () => {
            if (document.hidden || reducedMotion.matches) return;
            const next = (current + 1) % urls.length;
            const image = new Image();
            image.alt = '';
            image.src = urls[next];
            try { await image.decode(); } catch (_) { return; }
            hiddenSlide.src = image.src;
            hiddenSlide.style.opacity = '1';
            visibleSlide.style.opacity = '0';
            [visibleSlide, hiddenSlide] = [hiddenSlide, visibleSlide];
            current = next;
        };
        let changing = false;
        setInterval(async () => {
            if (changing) return;
            changing = true;
            try { await changeSlide(); } finally { changing = false; }
        }, 6500);
    }

    const observer = !reducedMotion.matches && 'IntersectionObserver' in window
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.05, rootMargin: '0px 0px 24px 0px' })
        : null;

    function revealCards() {
        document.querySelectorAll('.dish-card:not(.reveal-ready)').forEach((card, index) => {
            if (!observer) return;
            card.style.setProperty('--reveal-delay', Math.min(index % 4 * 35, 105) + 'ms');
            card.classList.add('reveal-ready');
            observer.observe(card);
        });
    }

    applyTheme();
    addNavigation();
    addGuaranteeSection();
    addFooter();
    setupDishes();
    setupContact();
    setupHero();
    revealCards();
})();
