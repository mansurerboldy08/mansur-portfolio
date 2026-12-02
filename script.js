/* ============ i18n dictionaries ============ */
const translations = {
  kk: {
    nav: { home: "Басты бет", gallery: "Галерея", services: "Қызметтер", contact: "Байланыс" },
    hero: {
      kicker: "Алматы, Қазақстан — Фотограф",
      title1: "Сәттерді",
      title2: "өнерге айналдырамын",
      lead:
        "Сәлем, мен Айбек Нұрланов — кәсіби фотограф. Портреттер, табиғат, іс-шаралар мен сәулет: әрқайсысыңызға жылдар өтсе де жылы естілетін кадрлар жасаймын.",
      cta1: "Галереяны көру",
      cta2: "Сессияға жазылу",
      stat1: "жыл тәжірибе",
      stat2: "қанағаттанған клиент",
      stat3: "халықаралық сыйлық",
    },
    gallery: {
      kicker: "Портфолио",
      title: "Таңдалған жұмыстар",
      sub: "Әр кадр — оқиға. Жарық, композиция мен шынайы эмоция — бәрі бір жерде.",
      items: {
        portrait: "Портрет",
        portraitCat: "Студиялық портрет",
        nature: "Табиғат",
        natureCat: "Таулар мен дала",
        events: "Іс-шаралар",
        eventsCat: "Тойлар мен мерекелер",
        street: "Көше фотосуреті",
        streetCat: "Қала өмірі",
        architecture: "Сәулет",
        architectureCat: "Формалар мен сызықтар",
      },
      lightbox: {
        portrait: "Портрет — жарық пен мінездің үндестігі",
        nature: "Табиғат — алтын сағаттағы тау ертеңі",
        events: "Іс-шаралар — шынайы эмоция сәті",
        street: "Көше — қала тынысы",
        architecture: "Сәулет — геометрия мен жарық",
      },
    },
    services: {
      kicker: "Қызметтер",
      title: "Мен не ұсынамын",
      sub: "Толық цикл: түсірілім, түсін түзету және суреттерді нақты уақытта дайындау.",
      list: {
        portrait: { name: "Портреттік түсірілім", desc: "Студияда немесе табиғи жарықта жеке сессия. Образ кеңесі, позалау және 20-ға жуық өңделген кадр." },
        nature: { name: "Табиғат түсірілімі", desc: "Таулар, дала мен көлдерге экспедициялар. Алтын сағатта түсірілген, үлкен форматқа дайын ландшафттар." },
        events: { name: "Іс-шаралар", desc: "Тойлар, мерекелер мен корпаративтер. Күннің басынан соңына дейін толық қамту және 300-ден астам сурет." },
        street: { name: "Көше фотосуреті", desc: "Қала қақтығыстары мен мольтары. Нақты эмоциялар, сергітілген композиция және қара-ақ сериялар." },
        architecture: { name: "Сәулет түсірілімі", desc: "Ғимараттар, интерьерлер мен кеңістіктер. Түзетілген перспектива және сәулетшілерге арналған портфолио сапасы." },
      },
    },
    contact: {
      kicker: "Байланыс",
      title: "Келешекте түсірілімге жазылайық",
      lead: "Форманы толтырыңыз — бір жұмыс күнінің ішінде жауап беремін. Дата мен уақытты бірге келісеміз.",
    },
    form: {
      name: "Толық аты-жөні",
      namePh: "Мысалы: Айгүл Серікқызы",
      email: "Электрондық пошта",
      emailPh: "aigul@example.kz",
      phone: "Телефон",
      phonePh: "+7 7XX XXX XX XX",
      type: "Фотосурет түрі",
      typePlaceholder: "Түрің таңдаңыз",
      types: { portrait: "Портреттік түсірілім", nature: "Табиғат түсірілімі", events: "Іс-шаралар", street: "Көше фотосуреті", architecture: "Сәулет түсірілімі" },
      date: "Қалаған дата",
      message: "Хабарлама",
      messagePh: "Түсірілім туралы бірнеше сөз...",
      submit: "Өтініш жіберу",
      success: "Рақмет! Өтінішіңіз қабылданды. Мен сізбен бір жұмыс күнінің ішінде байланысамын.",
      errors: {
        name: "Аты-жөніңізді енгізіңіз (кемінде 2 таңба).",
        email: "Дұрыс электрондық пошта енгізіңіз.",
        phone: "Дұрыс телефон нөмірін енгізіңіз (кемінде 6 сан).",
        type: "Фотосурет түрін таңдаңыз.",
        date: "Келешектегі датаны таңдаңыз.",
        message: "Хабарлама кемінде 10 таңба болуы керек.",
      },
    },
    footer: {
      tagline: "Кәсіби фотосурет студиясы — естеліктер мәңгі сақталады.",
      rights: "© 2026 Lens Studio. Барлық құқықтар қорғалған.",
    },
  },

  ru: {
    nav: { home: "Главная", gallery: "Галерея", services: "Услуги", contact: "Контакты" },
    hero: {
      kicker: "Алматы, Казахстан — Фотограф",
      title1: "Превращаю моменты",
      title2: "в искусство",
      lead:
        "Привет, я Айбек Нурланов — профессиональный фотограф. Портреты, природа, события и архитектура: я создаю кадры, которые будут вспоминаться с теплом даже спустя годы.",
      cta1: "Смотреть галерею",
      cta2: "Записаться на съёмку",
      stat1: "лет опыта",
      stat2: "довольных клиентов",
      stat3: "международных наград",
    },
    gallery: {
      kicker: "Портфолио",
      title: "Избранные работы",
      sub: "Каждый кадр — история. Свет, композиция и настоящие эмоции в одном месте.",
      items: {
        portrait: "Портрет",
        portraitCat: "Студийный портрет",
        nature: "Природа",
        natureCat: "Горы и степь",
        events: "События",
        eventsCat: "Свадьбы и праздники",
        street: "Уличная фотография",
        streetCat: "Жизнь города",
        architecture: "Архитектура",
        architectureCat: "Формы и линии",
      },
      lightbox: {
        portrait: "Портрет — гармония света и характера",
        nature: "Природа — горы в золотой час",
        events: "События — момент настоящей эмоции",
        street: "Улица — дыхание города",
        architecture: "Архитектура — геометрия и свет",
      },
    },
    services: {
      kicker: "Услуги",
      title: "Что я предлагаю",
      sub: "Полный цикл: съёмка, цветокоррекция и подготовка снимков в короткие сроки.",
      list: {
        portrait: { name: "Портретная съёмка", desc: "Индивидуальная сессия в студии или при естественном свете. Помощь с образом, позирование и около 20 обработанных кадров." },
        nature: { name: "Природа", desc: "Экспедиции в горы, степь и к озёрам. Ландшафты, снятые в золотой час, готовые к печати в большом формате." },
        events: { name: "События", desc: "Свадьбы, праздники и корпоративы. Полное покрытие дня от начала до конца и 300+ снимков." },
        street: { name: "Уличная фотография", desc: "Городские сцены и случайные встречи. Живые эмоции, выверенная композиция и чёрно-белые серии." },
        architecture: { name: "Архитектура", desc: "Здания, интерьеры и пространства. Исправленная перспектива и качество для портфолио архитекторов." },
      },
    },
    contact: {
      kicker: "Контакты",
      title: "Запишитесь на съёмку",
      lead: "Заполните форму — отвечу в течение одного рабочего дня. Дату и время обсудим вместе.",
    },
    form: {
      name: "Полное имя",
      namePh: "Например: Айгуль Сериковна",
      email: "Электронная почта",
      emailPh: "aigul@example.kz",
      phone: "Телефон",
      phonePh: "+7 7XX XXX XX XX",
      type: "Тип фотосессии",
      typePlaceholder: "Выберите тип",
      types: { portrait: "Портретная съёмка", nature: "Природа", events: "События", street: "Уличная фотография", architecture: "Архитектура" },
      date: "Желаемая дата",
      message: "Сообщение",
      messagePh: "Пара слов о съёмке...",
      submit: "Отправить заявку",
      success: "Спасибо! Ваша заявка принята. Я свяжусь с вами в течение одного рабочего дня.",
      errors: {
        name: "Введите имя и фамилию (минимум 2 символа).",
        email: "Введите корректный адрес электронной почты.",
        phone: "Введите корректный номер телефона (минимум 6 цифр).",
        type: "Выберите тип фотосессии.",
        date: "Выберите дату в будущем.",
        message: "Сообщение должно содержать минимум 10 символов.",
      },
    },
    footer: {
      tagline: "Профессиональная фотостудия — воспоминания, которые остаются навсегда.",
      rights: "© 2026 Lens Studio. Все права защищены.",
    },
  },

  en: {
    nav: { home: "Home", gallery: "Gallery", services: "Services", contact: "Contact" },
    hero: {
      kicker: "Almaty, Kazakhstan — Photographer",
      title1: "Turning moments",
      title2: "into art",
      lead:
        "Hi, I'm Aibek Nurlanov, a professional photographer. Portraits, nature, events and architecture — I craft frames you'll look back on warmly for years.",
      cta1: "View gallery",
      cta2: "Book a session",
      stat1: "years of experience",
      stat2: "happy clients",
      stat3: "international awards",
    },
    gallery: {
      kicker: "Portfolio",
      title: "Selected works",
      sub: "Every frame is a story. Light, composition and genuine emotion in one place.",
      items: {
        portrait: "Portrait",
        portraitCat: "Studio portraiture",
        nature: "Nature",
        natureCat: "Mountains and steppe",
        events: "Events",
        eventsCat: "Weddings and celebrations",
        street: "Street photography",
        streetCat: "City life",
        architecture: "Architecture",
        architectureCat: "Forms and lines",
      },
      lightbox: {
        portrait: "Portrait — the harmony of light and character",
        nature: "Nature — mountains in golden hour",
        events: "Events — a moment of genuine emotion",
        street: "Street — the breath of the city",
        architecture: "Architecture — geometry and light",
      },
    },
    services: {
      kicker: "Services",
      title: "What I offer",
      sub: "Full cycle: shoot, color grading and delivery of finished images on a short timeline.",
      list: {
        portrait: { name: "Portrait sessions", desc: "Individual session in studio or natural light. Styling advice, posing guidance and about 20 retouched frames." },
        nature: { name: "Nature", desc: "Expeditions to mountains, steppe and lakes. Landscapes shot in golden hour, ready for large-format print." },
        events: { name: "Events", desc: "Weddings, celebrations and corporate gatherings. Full-day coverage from start to finish and 300+ images." },
        street: { name: "Street photography", desc: "City scenes and chance encounters. Genuine emotion, deliberate composition and black-and-white series." },
        architecture: { name: "Architecture", desc: "Buildings, interiors and spaces. Corrected perspective and portfolio-grade quality for architects." },
      },
    },
    contact: {
      kicker: "Contact",
      title: "Book your shoot",
      lead: "Fill in the form and I'll reply within one business day. We'll agree on the date and time together.",
    },
    form: {
      name: "Full name",
      namePh: "e.g. Aigul Serikkyzy",
      email: "Email",
      emailPh: "aigul@example.kz",
      phone: "Phone",
      phonePh: "+7 7XX XXX XX XX",
      type: "Photography type",
      typePlaceholder: "Choose a type",
      types: { portrait: "Portrait session", nature: "Nature", events: "Events", street: "Street photography", architecture: "Architecture" },
      date: "Preferred date",
      message: "Message",
      messagePh: "A few words about the shoot...",
      submit: "Send request",
      success: "Thank you! Your request has been received. I'll get back to you within one business day.",
      errors: {
        name: "Please enter your full name (at least 2 characters).",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number (at least 6 digits).",
        type: "Please choose a photography type.",
        date: "Please choose a future date.",
        message: "The message must be at least 10 characters long.",
      },
    },
    footer: {
      tagline: "A professional photography studio — memories that last forever.",
      rights: "© 2026 Lens Studio. All rights reserved.",
    },
  },
};

/* ============ i18n engine ============ */
let currentLang = "kk";

function getDict() { return translations[currentLang]; }

function get(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function applyTranslations() {
  const dict = getDict();
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = get(dict, el.dataset.i18n);
    if (typeof value === "string") el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const value = get(dict, el.dataset.i18nPlaceholder);
    if (typeof value === "string") el.placeholder = value;
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const value = get(dict, el.dataset.i18nAlt);
    if (typeof value === "string") el.alt = value;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.title = currentLang === "kk" ? "Lens Studio — Фотограф Алматы"
    : currentLang === "ru" ? "Lens Studio — Фотограф Алматы"
    : "Lens Studio — Photographer Almaty";
}

function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  try { localStorage.setItem("lensStudioLang", lang); } catch (e) { /* storage unavailable */ }
  applyTranslations();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

/* ============ Initial language ============ */
let saved = null;
try { saved = localStorage.getItem("lensStudioLang"); } catch (e) { /* ignore */ }
currentLang = saved && translations[saved] ? saved : "kk";
applyTranslations();

/* ============ Header scroll + active link ============ */
const header = document.getElementById("siteHeader");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
  let current = "hero";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ============ Mobile navigation ============ */
const burger = document.getElementById("burger");
const navLinksEl = document.getElementById("navLinks");

function closeMenu() {
  burger.classList.remove("open");
  navLinksEl.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}

burger.addEventListener("click", () => {
  const isOpen = navLinksEl.classList.toggle("open");
  burger.classList.toggle("open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
});

navLinksEl.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

/* ============ Lightbox ============ */
const lightbox = document.getElementById("lightbox");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocused = null;

function openLightbox(item) {
  const key = item.dataset.imgKey;
  const img = item.querySelector(".gallery-img");
  const lightboxImg = document.getElementById("lightboxImg");
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = get(getDict(), "gallery.lightbox." + key) || "";
  lastFocused = document.activeElement;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(item);
    }
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

/* ============ Reveal on scroll ============ */
const revealables = document.querySelectorAll(
  ".section-head, .gallery-item, .service-card, .contact-intro, .contact-form"
);
revealables.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealables.forEach((el) => observer.observe(el));

/* ============ Form validation ============ */
const form = document.getElementById("contactForm");
const successEl = document.getElementById("formSuccess");

const validators = {
  fullName: (v) => v.trim().length >= 2,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  phone: (v) => (v.match(/\d/g) || []).length >= 6,
  shootType: (v) => v !== "",
  date: (v) => v !== "" && new Date(v) >= new Date(new Date().toDateString()),
  message: (v) => v.trim().length >= 10,
};

function setError(fieldId, messageKey) {
  const input = document.getElementById(fieldId);
  const errorEl = form.querySelector('[data-error="' + fieldId + '"]');
  if (messageKey) {
    input.classList.add("invalid");
    errorEl.textContent = get(getDict(), messageKey);
  } else {
    input.classList.remove("invalid");
    errorEl.textContent = "";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successEl.hidden = true;

  const values = {
    fullName: form.fullName.value,
    email: form.email.value,
    phone: form.phone.value,
    shootType: form.shootType.value,
    date: form.date.value,
    message: form.message.value,
  };

  let firstInvalid = null;
  Object.keys(validators).forEach((field) => {
    const ok = validators[field](values[field]);
    setError(field, ok ? null : "form.errors." + field);
    if (!ok && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    document.getElementById(firstInvalid).focus();
    return;
  }

  successEl.textContent = getDict().form.success;
  successEl.hidden = false;
  form.reset();
  successEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

/* Clear a field's error as the user fixes it */
Object.keys(validators).forEach((field) => {
  const input = document.getElementById(field);
  const handler = () => {
    if (input.classList.contains("invalid") && validators[field](input.value)) {
      setError(field, null);
    }
  };
  input.addEventListener("input", handler);
  input.addEventListener("change", handler);
});
