const body = document.body;
const preloader = document.getElementById('preloader');
const langToggle = document.getElementById('langToggle');
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
const siteHeader = document.querySelector('.site-header');
const reveals = document.querySelectorAll('.reveal');
const reviewCarousel = document.getElementById('reviewCarousel');
const reviews = reviewCarousel ? Array.from(reviewCarousel.querySelectorAll('.review')) : [];
const dishModal = document.getElementById('dishModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalClose = document.getElementById('modalClose');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

const translations = {
  ro: {
    nav_about: 'Despre',
    nav_menu: 'Meniu',
    nav_gallery: 'Galerie',
    nav_reviews: 'Recenzii',
    nav_location: 'Locație',
    nav_contact: 'Contact',
    hero_eyebrow: 'Trattoria modernă. Pasta artizanală.',
    hero_title: 'Fresh Pasta. Made Daily in Bucharest.',
    hero_subtitle: 'Pasta fresca, ingrediente italiene, eleganță urbană.',
    hero_cta_menu: 'Vezi Meniu',
    hero_cta_visit: 'Rezervă / Vizitează',
    stat_years: 'Ani de măiestrie',
    stat_reviews: 'Recenzii',
    stat_fresh: 'Pastă proaspătă',
    about_tag: 'Povestea noastră',
    about_title: 'Pasta fresca, făcută zilnic în București',
    about_text: 'Într-un spațiu modern cu suflet italian, Gattini Pasta aduce magia aluatului frământat manual. Folosim făină premium, ouă proaspete și tehnici tradiționale pentru a crea texturi fine, sosuri ample și o experiență autentică de trattoria.',
    about_text_2: 'Atmosfera este caldă, luminosă și rafinată. Fiecare porție este pregătită la comandă, cu respect pentru gust, simplitate și ingredient.',
    menu_tag: 'Meniu',
    menu_title: 'Selecții semnătură',
    menu_fresh: 'Fresh Pasta',
    menu_fresh_desc: 'Tagliatelle cu ragu lent, ravioli cu ricotta, gnocchi aurii.',
    menu_fresh_meta: 'Pastă făcută zilnic',
    menu_seafood: 'Seafood Pasta',
    menu_seafood_desc: 'Linguine cu fructe de mare, calamar, creveți, vin alb.',
    menu_seafood_meta: 'Coastă mediteraneană',
    menu_truffle: 'Truffle Specials',
    menu_truffle_desc: 'Pappardelle cu trufe negre, unt brun, parmezan maturat.',
    menu_truffle_meta: 'Ediții de sezon',
    menu_veg: 'Vegetarian Options',
    menu_veg_desc: 'Pesto de busuioc, roșii coapte, zucchini, burrata.',
    menu_veg_meta: 'Plant-forward',
    gallery_tag: 'Galerie',
    gallery_title: 'Texturi, arome, detalii',
    reviews_tag: 'Recenzii',
    reviews_title: 'Ce spun oaspeții',
    location_tag: 'Locație',
    location_title: 'Splaiul Unirii 165, București',
    location_subtitle: 'Direcții și program',
    location_text: 'Vizitează-ne pentru o experiență italiană completă, într-un cadru sofisticat și relaxant.',
    location_cta: 'Direcții',
    contact_tag: 'Contact',
    contact_title: 'Rezervă o masă sau scrie-ne',
    contact_call: 'Sună direct',
    contact_reserve: 'Rezervări prompte în locație.',
    contact_cta: 'Sună acum',
    contact_social: 'Social & Delivery',
    contact_visit: 'Vizitează-ne',
    contact_note: 'Experiență premium, handmade, autentică.',
    contact_cta_visit: 'Direcții'
  },
  en: {
    nav_about: 'About',
    nav_menu: 'Menu',
    nav_gallery: 'Gallery',
    nav_reviews: 'Reviews',
    nav_location: 'Location',
    nav_contact: 'Contact',
    hero_eyebrow: 'Modern trattoria. Artisan pasta.',
    hero_title: 'Fresh Pasta. Made Daily in Bucharest.',
    hero_subtitle: 'Pasta fresca, Italian ingredients, urban elegance.',
    hero_cta_menu: 'View Menu',
    hero_cta_visit: 'Book / Visit',
    stat_years: 'Years of craft',
    stat_reviews: 'Reviews',
    stat_fresh: 'Fresh Pasta',
    about_tag: 'Our Story',
    about_title: 'Fresh pasta, made daily in Bucharest',
    about_text: 'In a modern space with an Italian soul, Gattini Pasta brings the magic of handmade dough. We use premium flour, fresh eggs, and traditional techniques to create fine textures and rich sauces.',
    about_text_2: 'The atmosphere is warm and refined. Each portion is prepared to order with respect for authenticity.',
    menu_tag: 'Menu',
    menu_title: 'Signature Selections',
    menu_fresh: 'Fresh Pasta',
    menu_fresh_desc: 'Slow-cooked ragu, ricotta ravioli, golden gnocchi.',
    menu_fresh_meta: 'Made daily',
    menu_seafood: 'Seafood Pasta',
    menu_seafood_desc: 'Linguine with seafood, calamari, shrimp, white wine.',
    menu_seafood_meta: 'Mediterranean coast',
    menu_truffle: 'Truffle Specials',
    menu_truffle_desc: 'Black truffle pappardelle, brown butter, aged parmesan.',
    menu_truffle_meta: 'Seasonal editions',
    menu_veg: 'Vegetarian Options',
    menu_veg_desc: 'Basil pesto, roasted tomatoes, zucchini, burrata.',
    menu_veg_meta: 'Plant-forward',
    gallery_tag: 'Gallery',
    gallery_title: 'Textures, Flavors, Details',
    reviews_tag: 'Reviews',
    reviews_title: 'What Our Guests Say',
    location_tag: 'Location',
    location_title: 'Splaiul Unirii 165, Bucharest',
    location_subtitle: 'Directions and Experience',
    location_text: 'Visit us for a complete Italian experience in a sophisticated setting.',
    location_cta: 'Directions',
    contact_tag: 'Contact',
    contact_title: 'Visit or Message Us',
    contact_call: 'Call Directly',
    contact_reserve: 'On-site reservations available.',
    contact_cta: 'Call now',
    contact_social: 'Social & Delivery',
    contact_visit: 'Find Us',
    contact_note: 'Premium, handmade, authentic experience.',
    contact_cta_visit: 'Directions'
  }
};

let currentLang = 'ro';

function applyTranslations(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.documentElement.lang = lang;
}

function toggleLang() {
  currentLang = currentLang === 'ro' ? 'en' : 'ro';
  applyTranslations(currentLang);
}

function setupNav() {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  reveals.forEach((el) => observer.observe(el));
}

function setupCarousel() {
  if (!reviews.length) return;
  let idx = 0;
  setInterval(() => {
    reviews[idx].classList.remove('active');
    idx = (idx + 1) % reviews.length;
    reviews[idx].classList.add('active');
  }, 4000);
}

function getDishData(lang) {
  return {
    fresh: {
      title: lang === 'ro' ? 'Fresh Pasta' : 'Fresh Pasta',
      text: lang === 'ro'
        ? 'Tagliatelle, ravioli, gnocchi, aluat făcut zilnic. Sosuri lente, texturi fine.'
        : 'Tagliatelle, ravioli, gnocchi, dough made daily. Slow sauces, fine textures.'
    },
    seafood: {
      title: lang === 'ro' ? 'Seafood Pasta' : 'Seafood Pasta',
      text: lang === 'ro'
        ? 'Fructe de mare, vin alb, ierburi italiene. Gusturi curate și elegante.'
        : 'Seafood, white wine, Italian herbs. Clean, elegant flavors.'
    },
    truffle: {
      title: lang === 'ro' ? 'Truffle Specials' : 'Truffle Specials',
      text: lang === 'ro'
        ? 'Trufe negre și unt brun, parmezan maturat, note profunde.'
        : 'Black truffles and brown butter, aged parmesan, deep notes.'
    },
    veg: {
      title: lang === 'ro' ? 'Vegetarian Options' : 'Vegetarian Options',
      text: lang === 'ro'
        ? 'Pesto vibrant, legume coapte, burrata. Proaspăt și aromat.'
        : 'Vibrant pesto, roasted vegetables, burrata. Fresh and aromatic.'
    }
  };
}

function setupModal() {
  const cards = document.querySelectorAll('.menu-card');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const dishData = getDishData(currentLang);
      const key = card.dataset.dish;
      const dish = dishData[key];
      modalTitle.textContent = dish.title;
      modalText.textContent = dish.text;
      dishModal.classList.add('open');
      dishModal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose.addEventListener('click', () => {
    dishModal.classList.remove('open');
    dishModal.setAttribute('aria-hidden', 'true');
  });

  dishModal.addEventListener('click', (e) => {
    if (e.target === dishModal) {
      dishModal.classList.remove('open');
      dishModal.setAttribute('aria-hidden', 'true');
    }
  });
}

function setupLightbox() {
  const items = document.querySelectorAll('[data-lightbox="true"]');
  items.forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

function setupCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = Number(el.dataset.count);
          let current = 0;
          const step = Math.max(1, Math.floor(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current;
          }, 30);
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

function setupParallax() {
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.3;
    hero.style.backgroundPosition = `center ${offset}px`;
  });
}

function handleHeader() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });
}

function handlePreloader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      body.classList.add('loaded');
    }, 1500);
  });
}

function init() {
  handlePreloader();
  handleHeader();
  applyTranslations(currentLang);
  langToggle.addEventListener('click', toggleLang);
  setupNav();
  setupReveal();
  setupCarousel();
  setupModal();
  setupLightbox();
  setupCounters();
  setupParallax();
}

document.addEventListener('DOMContentLoaded', init);
