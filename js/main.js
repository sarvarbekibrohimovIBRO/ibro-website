/* ============================================
   I & BRO — Multi-language Support & Interactivity
   ============================================ */

// --- Translations ---
const translations = {
  uz: {
    // Navbar
    nav_home: "Bosh sahifa",
    nav_about: "Biz haqimizda",
    nav_products: "Maxsulotlar",
    nav_why: "Nega biz?",
    nav_brands: "Brendlar",
    nav_branches: "Filiallar",
    nav_contact: "Aloqa",
    nav_cta: "Bog'lanish",

    // Hero
    hero_badge: "Premium eshik-deraza furniturasi",
    hero_title_1: "Sifatli",
    hero_title_2: "Profil va Furnitura",
    hero_title_3: "Yagona Manzil",
    hero_desc: "I&BRO do'konlar tarmog'i profissional ustalar uchun barcha turdagi profil va ehtiyot qismlarni yuqori sifatda va adolatli narxlarda qulay shaklda yetkazib beradi.",
    hero_btn_products: "Maxsulotlarni ko'rish",
    hero_btn_contact: "Bog'lanish",
    stat_products: "Maxsulotlar",
    stat_brands: "Brendlar",
    stat_branches: "Filiallar",
    stat_experience: "Yillik tajriba",

    // About
    about_label: "Biz haqimizda",
    about_title: "I&BRO — Ishonchli hamkor",
    about_p1: "I&BRO do'konlar tarmog'i profissional ustalar uchun barcha turdagi profil va ehtiyot qismlarni yuqori sifatda va adolatli narxlarda qulay shaklda yetkazib berish bilan shug'ullanib keladi.",
    about_p2: "Maxsulotlarimiz asosan Turkiya, Xitoy va O'zbekistonning eng ilg'or ishlab chiqarish zavodlari bilan hamkorlik qilib keladi.",
    about_f1: "Turkiya maxsulotlari",
    about_f2: "Xitoy texnologiyalari",
    about_f3: "O'zbekiston ishlab chiqarish",
    about_f4: "Tez yetkazib berish",

    // Products
    products_label: "Maxsulotlar",
    products_title: "Bizning Maxsulot Kategoriyalarimiz",
    products_subtitle: "PVX, Alyumin va Termo profillar hamda aksessuarlarning eng keng assortimenti",
    cat1_title: "Alyumin Profillar",
    cat1_desc: "Yuqori sifatli alyumin profillar va aksessuarlar — eshik, deraza va fasad tizimlari uchun",
    cat2_title: "PVX Profillar",
    cat2_desc: "PVX profillar va aksessuarlar — issiqlik va ovoz izolyatsiyasi uchun mukammal yechim",
    cat3_title: "Termo Profillar",
    cat3_desc: "Termo profil va aksessuarlar — energiya tejamkor va yuqori samarali tizimlar",
    cat4_title: "Oyna Aksessuarlari",
    cat4_desc: "Barcha turdagi oyna aksessuarlari — qulf, dastaklar, ilgaklar va boshqalar",
    cat5_title: "Sliding Tizimlar",
    cat5_desc: "Zamonaviy surma tizimlar — funktsional va estetik yechimlar",
    cat6_title: "Dekorativ Profillar",
    cat6_desc: "Dekorativ bezak profillar — ichki va tashqi pardozlash uchun",
    cat7_title: "Uskunalar",
    cat7_desc: "Professional stanoklar va jihozlar — profil kesish, yig'ish va ishlov berish uchun",
    cat8_title: "Podokonniklar",
    cat8_desc: "Yuqori sifatli deraza tokchalar — turli o'lcham va ranglar assortimentida",
    cat9_title: "I&BRO Maxsulotlari",
    cat9_desc: "O'z brendimiz ostida ishlab chiqarilgan sifatli va hamyonbop maxsulotlar",
    card_link: "Batafsil →",

    // Why Us
    why_label: "Nega aynan biz?",
    why_title: "Bizni Tanlash Uchun Sabablar",
    why_subtitle: "Sifatli maxsulotlarni arzon narxlarda va keng assortimentda yetkazib berish",
    why1_title: "Sifatli Maxsulotlar",
    why1_desc: "Turkiya, Xitoy va O'zbekistonning eng yaxshi zavodlaridan maxsulotlar",
    why2_title: "Arzon Narxlar",
    why2_desc: "To'g'ridan-to'g'ri zavodlardan import — o'rtadagi qo'shimcha xarajatlarsiz",
    why3_title: "Keng Assortiment",
    why3_desc: "9 dan ortiq kategoriyada 1000+ turdagi maxsulotlar mavjud",
    why4_title: "3 ta Filial",
    why4_desc: "Farg'ona, Quva va Toshloq tumanlarida qulay joylashgan do'konlar",

    // Brands
    brands_label: "Hamkor Brendlar",
    brands_title: "Biz Bilan Ishlaydi",

    // Branches
    branches_label: "Filiallar",
    branches_title: "Bizning Do'konlarimiz",
    branches_subtitle: "Sizga eng yaqin filialni tanlang",
    branch1_badge: "Markaziy do'kon",
    branch1_name: "Farg'ona shahri",
    branch1_address: "Farg'ona sh., Gagarin ko'chasi, 56-uy",
    branch2_badge: "2-filial",
    branch2_name: "Quva tumani",
    branch2_address: "Quva tumani, Boston ko'chasi",
    branch3_badge: "3-filial",
    branch3_name: "Toshloq tumani",
    branch3_address: "Toshloq tumani",
    branch_hours: "Ish vaqti: 08:00 — 18:00",
    view_on_map: "Xaritada ko'rish",

    // Contact
    contact_label: "Aloqa",
    contact_title: "Biz Bilan Bog'laning",
    contact_desc: "Savollaringiz bormi? Biz bilan bog'laning — tez va qulay!",
    contact_phone: "Telefon",
    contact_address_label: "Manzil",
    contact_address_val: "Farg'ona sh., Gagarin 56",
    contact_hours_label: "Ish vaqti",
    contact_hours_val: "Dushanba — Shanba, 08:00 — 18:00",
    form_name: "Ismingiz",
    form_phone: "Telefon raqam",
    form_subject: "Mavzu",
    form_message: "Xabaringiz",
    form_name_ph: "Ismingizni kiriting",
    form_phone_ph: "+998 XX XXX XX XX",
    form_subject_ph: "Maxsulot haqida / Hamkorlik",
    form_message_ph: "Xabaringizni yozing...",
    form_submit: "Xabar yuborish",

    // Footer
    footer_desc: "Profissional ustalar uchun barcha turdagi profil va ehtiyot qismlarni yuqori sifatda yetkazib berish.",
    footer_nav: "Navigatsiya",
    footer_products: "Maxsulotlar",
    footer_contact: "Aloqa",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_made: "Farg'ona shahri, O'zbekiston"
  },

  ru: {
    nav_home: "Главная",
    nav_about: "О нас",
    nav_products: "Продукция",
    nav_why: "Почему мы?",
    nav_brands: "Бренды",
    nav_branches: "Филиалы",
    nav_contact: "Контакты",
    nav_cta: "Связаться",

    hero_badge: "Премиум фурнитура для окон и дверей",
    hero_title_1: "Качественные",
    hero_title_2: "Профили и Фурнитура",
    hero_title_3: "В одном месте",
    hero_desc: "Сеть магазинов I&BRO обеспечивает профессиональных мастеров всеми видами профилей и комплектующих высокого качества по справедливым ценам.",
    hero_btn_products: "Смотреть продукцию",
    hero_btn_contact: "Связаться",
    stat_products: "Продуктов",
    stat_brands: "Брендов",
    stat_branches: "Филиала",
    stat_experience: "Лет опыта",

    about_label: "О нас",
    about_title: "I&BRO — Надёжный партнёр",
    about_p1: "Сеть магазинов I&BRO обеспечивает профессиональных мастеров всеми видами профилей и комплектующих высокого качества по справедливым ценам в удобной форме.",
    about_p2: "Наша продукция производится в сотрудничестве с ведущими заводами Турции, Китая и Узбекистана.",
    about_f1: "Продукция Турции",
    about_f2: "Технологии Китая",
    about_f3: "Производство Узбекистана",
    about_f4: "Быстрая доставка",

    products_label: "Продукция",
    products_title: "Наши Категории Продукции",
    products_subtitle: "Самый широкий ассортимент ПВХ, алюминиевых и термо профилей и аксессуаров",
    cat1_title: "Алюминиевые Профили",
    cat1_desc: "Высококачественные алюминиевые профили и аксессуары для дверей, окон и фасадных систем",
    cat2_title: "ПВХ Профили",
    cat2_desc: "ПВХ профили и аксессуары — идеальное решение для тепло- и звукоизоляции",
    cat3_title: "Термо Профили",
    cat3_desc: "Термопрофили и аксессуары — энергоэффективные и высокопроизводительные системы",
    cat4_title: "Аксессуары для Стёкол",
    cat4_desc: "Все виды аксессуаров для стёкол — замки, ручки, петли и другое",
    cat5_title: "Раздвижные Системы",
    cat5_desc: "Современные раздвижные системы — функциональные и эстетичные решения",
    cat6_title: "Декоративные Профили",
    cat6_desc: "Декоративные профили — для внутренней и наружной отделки",
    cat7_title: "Оборудование",
    cat7_desc: "Профессиональные станки и оборудование для резки, сборки и обработки профилей",
    cat8_title: "Подоконники",
    cat8_desc: "Высококачественные подоконники — в широком ассортименте размеров и цветов",
    cat9_title: "Продукция I&BRO",
    cat9_desc: "Качественная и доступная продукция под нашим собственным брендом",
    card_link: "Подробнее →",

    why_label: "Почему мы?",
    why_title: "Причины Выбрать Нас",
    why_subtitle: "Поставляем качественную продукцию по доступным ценам в широком ассортименте",
    why1_title: "Качественная Продукция",
    why1_desc: "Продукция от лучших заводов Турции, Китая и Узбекистана",
    why2_title: "Доступные Цены",
    why2_desc: "Прямой импорт с заводов — без лишних наценок посредников",
    why3_title: "Широкий Ассортимент",
    why3_desc: "Более 1000 видов продукции в 9+ категориях",
    why4_title: "3 Филиала",
    why4_desc: "Удобно расположенные магазины в Фергане, Куве и Ташлаке",

    brands_label: "Партнёрские Бренды",
    brands_title: "Работают С Нами",

    branches_label: "Филиалы",
    branches_title: "Наши Магазины",
    branches_subtitle: "Выберите ближайший к вам филиал",
    branch1_badge: "Центральный магазин",
    branch1_name: "Город Фергана",
    branch1_address: "г. Фергана, ул. Гагарина, дом 56",
    branch2_badge: "2-й филиал",
    branch2_name: "Кувинский район",
    branch2_address: "Кувинский район, ул. Бостон",
    branch3_badge: "3-й филиал",
    branch3_name: "Ташлакский район",
    branch3_address: "Ташлакский район",
    branch_hours: "Режим работы: 08:00 — 18:00",
    view_on_map: "Посмотреть на карте",

    contact_label: "Контакты",
    contact_title: "Свяжитесь С Нами",
    contact_desc: "Есть вопросы? Свяжитесь с нами — быстро и удобно!",
    contact_phone: "Телефон",
    contact_address_label: "Адрес",
    contact_address_val: "г. Фергана, Гагарина 56",
    contact_hours_label: "Режим работы",
    contact_hours_val: "Понедельник — Суббота, 08:00 — 18:00",
    form_name: "Ваше имя",
    form_phone: "Номер телефона",
    form_subject: "Тема",
    form_message: "Сообщение",
    form_name_ph: "Введите ваше имя",
    form_phone_ph: "+998 XX XXX XX XX",
    form_subject_ph: "О продукции / Сотрудничество",
    form_message_ph: "Напишите ваше сообщение...",
    form_submit: "Отправить сообщение",

    footer_desc: "Поставляем профессиональным мастерам все виды профилей и комплектующих высокого качества.",
    footer_nav: "Навигация",
    footer_products: "Продукция",
    footer_contact: "Контакты",
    footer_rights: "Все права защищены.",
    footer_made: "г. Фергана, Узбекистан"
  },

  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_products: "Products",
    nav_why: "Why Us?",
    nav_brands: "Brands",
    nav_branches: "Branches",
    nav_contact: "Contact",
    nav_cta: "Get in Touch",

    hero_badge: "Premium Door & Window Hardware",
    hero_title_1: "Quality",
    hero_title_2: "Profiles & Hardware",
    hero_title_3: "One Destination",
    hero_desc: "I&BRO store chain provides professional craftsmen with all types of profiles and spare parts in high quality at fair prices in a convenient format.",
    hero_btn_products: "View Products",
    hero_btn_contact: "Contact Us",
    stat_products: "Products",
    stat_brands: "Brands",
    stat_branches: "Branches",
    stat_experience: "Years of Experience",

    about_label: "About Us",
    about_title: "I&BRO — Reliable Partner",
    about_p1: "I&BRO store chain provides professional craftsmen with all types of profiles and spare parts in high quality at fair prices in a convenient format.",
    about_p2: "Our products are manufactured in cooperation with the most advanced factories in Turkey, China and Uzbekistan.",
    about_f1: "Turkish Products",
    about_f2: "Chinese Technologies",
    about_f3: "Uzbek Manufacturing",
    about_f4: "Fast Delivery",

    products_label: "Products",
    products_title: "Our Product Categories",
    products_subtitle: "The widest assortment of PVC, Aluminum and Thermo profiles and accessories",
    cat1_title: "Aluminum Profiles",
    cat1_desc: "High quality aluminum profiles and accessories for doors, windows and facade systems",
    cat2_title: "PVC Profiles",
    cat2_desc: "PVC profiles and accessories — perfect solution for thermal and sound insulation",
    cat3_title: "Thermo Profiles",
    cat3_desc: "Thermo profiles and accessories — energy efficient and high performance systems",
    cat4_title: "Glass Accessories",
    cat4_desc: "All types of glass accessories — locks, handles, hinges and more",
    cat5_title: "Sliding Systems",
    cat5_desc: "Modern sliding systems — functional and aesthetic solutions",
    cat6_title: "Decorative Profiles",
    cat6_desc: "Decorative profiles — for interior and exterior finishing",
    cat7_title: "Equipment",
    cat7_desc: "Professional machines and equipment for cutting, assembling and processing profiles",
    cat8_title: "Window Sills",
    cat8_desc: "High quality window sills — in a wide range of sizes and colors",
    cat9_title: "I&BRO Products",
    cat9_desc: "Quality and affordable products manufactured under our own brand",
    card_link: "Learn More →",

    why_label: "Why Us?",
    why_title: "Reasons To Choose Us",
    why_subtitle: "Supplying quality products at affordable prices with a wide assortment",
    why1_title: "Quality Products",
    why1_desc: "Products from the best factories in Turkey, China and Uzbekistan",
    why2_title: "Affordable Prices",
    why2_desc: "Direct import from factories — without extra middleman charges",
    why3_title: "Wide Assortment",
    why3_desc: "Over 1000 types of products in 9+ categories",
    why4_title: "3 Branches",
    why4_desc: "Conveniently located stores in Fergana, Kuva and Tashlak",

    brands_label: "Partner Brands",
    brands_title: "Working With Us",

    branches_label: "Branches",
    branches_title: "Our Stores",
    branches_subtitle: "Choose the nearest branch to you",
    branch1_badge: "Central Store",
    branch1_name: "Fergana City",
    branch1_address: "Fergana city, Gagarin street, house 56",
    branch2_badge: "Branch 2",
    branch2_name: "Kuva District",
    branch2_address: "Kuva district, Boston street",
    branch3_badge: "Branch 3",
    branch3_name: "Tashlak District",
    branch3_address: "Tashlak district",
    branch_hours: "Working hours: 08:00 — 18:00",
    view_on_map: "View on map",

    contact_label: "Contact",
    contact_title: "Get In Touch",
    contact_desc: "Have questions? Contact us — quick and easy!",
    contact_phone: "Phone",
    contact_address_label: "Address",
    contact_address_val: "Fergana city, Gagarin 56",
    contact_hours_label: "Working Hours",
    contact_hours_val: "Monday — Saturday, 08:00 — 18:00",
    form_name: "Your Name",
    form_phone: "Phone Number",
    form_subject: "Subject",
    form_message: "Message",
    form_name_ph: "Enter your name",
    form_phone_ph: "+998 XX XXX XX XX",
    form_subject_ph: "About products / Partnership",
    form_message_ph: "Write your message...",
    form_submit: "Send Message",

    footer_desc: "Supplying professional craftsmen with all types of high-quality profiles and spare parts.",
    footer_nav: "Navigation",
    footer_products: "Products",
    footer_contact: "Contact",
    footer_rights: "All rights reserved.",
    footer_made: "Fergana city, Uzbekistan"
  }
};

// --- Current language ---
let currentLang = localStorage.getItem('ibro-lang') || 'uz';

// --- Apply translations ---
function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem('ibro-lang', lang);
  const t = translations[lang];
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update HTML lang attribute
  document.documentElement.lang = lang === 'uz' ? 'uz' : lang === 'ru' ? 'ru' : 'en';
}

// --- Navbar scroll effect ---
function handleNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// --- Mobile menu ---
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const navCenter = document.querySelector('.nav-center');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navCenter.classList.toggle('mobile-open');
    document.body.style.overflow = navCenter.classList.contains('mobile-open') ? 'hidden' : '';
  });

  // Close on link click
  navCenter.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navCenter.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });
}

// --- Smooth scroll navigation ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// --- Active nav link on scroll ---
function updateActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// --- Scroll reveal (Intersection Observer) ---
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// --- Scroll to top button ---
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- Counter animation ---
function animateCounters() {
  const counters = document.querySelectorAll('.hero-stat-value[data-count]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 20);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// --- Contact form ---
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#formName').value.trim();
    const phone = form.querySelector('#formPhone').value.trim();
    const subject = form.querySelector('#formSubject').value.trim();
    const message = form.querySelector('#formMessage').value.trim();

    if (!name || !phone) {
      showNotification(currentLang === 'uz' ? 'Iltimos, ismingiz va telefon raqamingizni kiriting' :
        currentLang === 'ru' ? 'Пожалуйста, введите ваше имя и номер телефона' :
        'Please enter your name and phone number', 'error');
      return;
    }

    // Build Telegram / WhatsApp message
    const text = `🏢 I&BRO — Yangi so'rov\n\n👤 Ism: ${name}\n📱 Tel: ${phone}\n📋 Mavzu: ${subject || '-'}\n💬 Xabar: ${message || '-'}`;
    
    // Open Telegram with pre-filled message
    const telegramUrl = `https://t.me/+998558085898?text=${encodeURIComponent(text)}`;
    window.open(telegramUrl, '_blank');

    showNotification(currentLang === 'uz' ? 'Xabaringiz yuborildi! Tez orada bog\'lanamiz.' :
      currentLang === 'ru' ? 'Сообщение отправлено! Мы скоро свяжемся с вами.' :
      'Message sent! We will contact you soon.', 'success');

    form.reset();
  });
}

// --- Notification toast ---
function showNotification(message, type = 'success') {
  const existing = document.querySelector('.notification-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `notification-toast notification-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : '⚠️'}</span>
    <p>${message}</p>
  `;
  
  Object.assign(toast.style, {
    position: 'fixed',
    top: '100px',
    right: '24px',
    padding: '16px 24px',
    background: type === 'success' ? 'rgba(10, 186, 181, 0.95)' : 'rgba(255, 107, 53, 0.95)',
    color: '#0B1426',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '0.92rem',
    fontWeight: '600',
    fontFamily: 'Inter, sans-serif',
    zIndex: '9999',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    animation: 'slideInRight 0.4s ease',
    maxWidth: '400px'
  });

  document.body.appendChild(toast);

  // Add animation keyframes if not present
  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      @keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// --- Initialize everything ---
document.addEventListener('DOMContentLoaded', () => {
  // Language
  applyTranslations(currentLang);

  // Lang switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTranslations(btn.dataset.lang);
    });
  });

  // Navbar
  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    updateActiveNav();
  });

  // Mobile menu
  initMobileMenu();

  // Smooth scroll
  initSmoothScroll();

  // Scroll reveal
  initScrollReveal();

  // Scroll to top
  initScrollTop();

  // Counter animation
  animateCounters();

  // Contact form
  initContactForm();
});
