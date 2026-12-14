document.addEventListener('DOMContentLoaded', () => {

    // Meniu mobil

    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // Filtru evenimente pe Homepage

    const homeFilterBtns = document.querySelectorAll('#homeEventFilters .pill-btn');
    const homeCards = document.querySelectorAll('#homeEventsContainer .ascut-card');
    if (homeFilterBtns.length && homeCards.length) {
        homeFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                homeFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                homeCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Filtru categorii pe pagina Proiecte

    const projectFilterBtns = document.querySelectorAll('#projectFilters .pill-btn');
    const projectGroups = document.querySelectorAll('.category-group');
    if (projectFilterBtns.length && projectGroups.length) {
        projectFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                projectFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                projectGroups.forEach(group => {
                    if (filter === 'all' || group.dataset.group === filter) {
                        group.style.display = 'block';
                    } else {
                        group.style.display = 'none';
                    }
                });
            });
        });
    }

    // Filtru Foto / Video pe pagina Galerie

    const galleryFilterBtns = document.querySelectorAll('#galleryFilters .pill-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryFilterBtns.length && galleryItems.length) {
        galleryFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                galleryFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.media === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Formular Contact (Web3Forms)

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const numeInput = document.getElementById('nume');
        const nume = numeInput ? numeInput.value.trim() : '';

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.dataset.originalText = submitBtn.textContent;
            submitBtn.textContent = 'Se trimite...';
        }

        formStatus.style.display = 'none';
        formStatus.textContent = '';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                formStatus.textContent = `Mulțumim${nume ? `, ${nume}` : ''}! Mesajul tău a fost trimis.`;
                formStatus.style.display = 'block';
                contactForm.reset();
            } else {
                formStatus.textContent = data.message || 'A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou.';
                formStatus.style.display = 'block';
            }
        } catch (error) {
            formStatus.textContent = 'Nu s-a putut realiza conexiunea. Verifică internetul sau scrie-ne direct la ascut.org@gmail.com.';
            formStatus.style.display = 'block';
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = submitBtn.dataset.originalText || 'Trimite Mesajul';
            }
        }
    });
}

    // Hero Slideshow

    const heroSlideshow = document.getElementById('heroSlideshow');
    if (heroSlideshow) {
        const slides = heroSlideshow.querySelectorAll('.hero-slide');
        const dots = heroSlideshow.querySelectorAll('.hero-dot');
        const prevBtn = document.getElementById('heroPrev');
        const nextBtn = document.getElementById('heroNext');
        let currentSlide = 0;
        let slideInterval;

        const showSlide = (index) => {
            currentSlide = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === currentSlide);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        };

        const startAutoplay = () => {
            stopAutoplay();
            slideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        };

        const stopAutoplay = () => {
            if (slideInterval) clearInterval(slideInterval);
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
                startAutoplay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
                startAutoplay();
            });
        }

        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.slide, 10);
                showSlide(idx);
                startAutoplay();
            });
        });

        heroSlideshow.addEventListener('mouseenter', stopAutoplay);
        heroSlideshow.addEventListener('mouseleave', startAutoplay);

        startAutoplay();
    }
});

/* Traducere pagini script*/

function setLanguage(lang) {
    const value = `/ro/${lang}`;
    document.cookie = `googtrans=${value}; path=/`;
    document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`;
    window.location.reload();
}

function getCurrentLang() {
    const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
    if (!match) return 'ro';
    const parts = match[1].split('/');
    return parts[2] || 'ro';
}

document.addEventListener('DOMContentLoaded', () => {
    const currentLang = getCurrentLang();
    const buttons = document.querySelectorAll('#langSwitcher .lang-btn');

    buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });
});

function googleTranslateElementInit() {
    if (window.google && google.translate && google.translate.TranslateElement) {
        new google.translate.TranslateElement(
            {
                pageLanguage: 'ro',
                includedLanguages: 'ro,en,fr,de,it,hu',
                autoDisplay: false
            }
        );
    }
}

(function loadGoogleTranslate() {
    if (document.getElementById('google-translate-script')) return;
    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(script);
})();
