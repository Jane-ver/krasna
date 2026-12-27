/* ==========================================================================
   КРАСНА — Final Curated 25:3161 Build
   Complex GSAP + Lenis Choreography, Live 2x Optical Loupe, Runway Catalog & Cart
========================================================================== */

const CATEGORY_LABELS = {
  outerwear: 'Верхняя одежда',
  dresses: 'Платья и сарафаны',
  shirts: 'Рубахи и корсеты',
  accessories: 'Кокошники и аксессуары'
};

const PRODUCTS = [
  {
    id: 'bomber-peresvet',
    title: 'Бомбер оверсайз «Пересвет»',
    category: 'outerwear',
    price: 34000,
    badge: 'Хит',
    featured: true,
    wide: true,
    image: 'assets/img/prod-peresvet.jpg',
    material: 'Сырой лён 320 г/м², хлопок',
    hours: '36 ч вышивки',
    stock: 'В наличии · 2 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Плотный городской бомбер со спущенным плечом и ручной геометрической вышивкой по рукавам и полочке. Утеплён тонким хлопковым ватином — идеален на весну и осень.'
  },
  {
    id: 'dushegreya-yar',
    title: 'Бархатная душегрея «Ярь»',
    category: 'outerwear',
    price: 28500,
    badge: 'Хит',
    featured: true,
    image: 'assets/img/prod-dushegreya.jpg',
    material: 'Хлопковый бархат, лён',
    hours: '28 ч вышивки',
    stock: 'В наличии · 1 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Современная версия северной душегреи из глубокого алого бархата с контрастной льняной окантовкой и мелким бисером. Носится поверх белой рубахи или водолазки.'
  },
  {
    id: 'sarafan-zarya',
    title: 'Алый сарафан «Заря»',
    category: 'dresses',
    price: 22400,
    badge: 'Хит',
    featured: true,
    image: 'assets/img/prod-zarya.jpg',
    material: '100% умягчённый лён',
    hours: '14 ч работы',
    stock: 'В наличии · 3 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Чёткий архитектурный силуэт из плотного алого льна. Широкая юбка красиво двигается при ходьбе и контрастирует с грубыми ботинками.'
  },
  {
    id: 'corset-zhar',
    title: 'Корсет «Жар-птица»',
    category: 'shirts',
    price: 18900,
    badge: 'Хит',
    featured: true,
    image: 'assets/img/prod-corset.jpg',
    material: 'Сырой лён, китовый ус, шёлк',
    hours: '24 ч вышивки',
    stock: 'В наличии · 2 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Жёсткий корсет с алой шнуровкой спереди и плотной вышивкой птиц. Собирает талию и превращает обычную белую рубаху в подиумный образ.'
  },
  {
    id: 'kokoshnik-ledenets',
    title: 'Парадный кокошник «Леденец»',
    category: 'accessories',
    price: 14500,
    badge: '1 шт.',
    featured: true,
    image: 'assets/img/prod-ledenets.jpg',
    material: 'Бархат, речной жемчуг, бисер',
    hours: '32 ч сборки',
    stock: 'В наличии · 1 шт.',
    sizes: ['Единый', 'По меркам'],
    desc: 'Высокий ажурный кокошник ручной расшивки на мягком скрытом ободке. Весит всего 180 граммов — не давит на виски даже через пять часов.'
  },
  {
    id: 'hoodie-sever',
    title: 'Зип-худи «Север»',
    category: 'outerwear',
    price: 26900,
    badge: 'Новинка',
    featured: true,
    image: 'assets/img/prod-sever.jpg',
    material: 'Футер 420 г/м², лён',
    hours: '22 ч вышивки',
    stock: 'В наличии · 2 шт.',
    sizes: ['S', 'M', 'L', 'XL', 'По меркам'],
    desc: 'Объёмный зип-худи с глубоким капюшоном и алым узорочьем по рукавам и полочке. Удобная городская база с ярким характером.'
  },
  {
    id: 'shirt-uzorochie',
    title: 'Рубаха «Узорочье»',
    category: 'shirts',
    price: 16400,
    badge: 'Хит',
    featured: true,
    image: 'assets/img/prod-uzorochie.jpg',
    material: 'Белый лён 210 г/м²',
    hours: '18 ч вышивки',
    stock: 'В наличии · 3 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Объёмная рубаха с плотной алой вышивкой по плечам и рукавам. Носится навыпуск с джинсами или под корсет.'
  },
  {
    id: 'dress-pole',
    title: 'Льняное платье «Поле»',
    category: 'dresses',
    price: 27800,
    badge: '2 шт.',
    featured: false,
    image: 'assets/img/prod-pole.jpg',
    material: '100% некрашеный лён',
    hours: '30 ч вышивки',
    stock: 'В наличии · 2 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Длинное платье прямого кроя с вышивкой крестом по груди и пышными манжетами. Дышит в жару и красиво держит складки.'
  },
  {
    id: 'blazer-nuar',
    title: 'Жакет-оверсайз «Деревня Нуар»',
    category: 'outerwear',
    price: 31500,
    badge: '1 шт.',
    featured: false,
    wide: true,
    image: 'assets/img/prod-nuar.jpg',
    material: 'Костюмная шерсть, алый подклад',
    hours: '20 ч пошива',
    stock: 'В наличии · 1 шт.',
    sizes: ['S', 'M', 'L', 'По меркам'],
    desc: 'Чёткие мужские плечи, глубокий матовый чёрный и скрытый алый подклад с вышитой монограммой на внутреннем кармане.'
  },
  {
    id: 'crown-bely-svet',
    title: 'Кокошник «Белый свет»',
    category: 'accessories',
    price: 11800,
    badge: 'Новинка',
    featured: false,
    image: 'assets/img/prod-bely-svet.jpg',
    material: 'Шёлк, чешский бисер',
    hours: '16 ч сборки',
    stock: 'В наличии · 2 шт.',
    sizes: ['Единый'],
    desc: 'Лаконичная молочная корона с тонкой вышивкой белым по белому. Подходит и к строгому жакету, и к свадебному образу.'
  },
  {
    id: 'dress-bereginya',
    title: 'Платье-макси «Берегиня»',
    category: 'dresses',
    price: 29500,
    badge: 'Предзаказ',
    featured: false,
    image: 'assets/img/prod-bereginya.jpg',
    material: 'Белорусский лён, шёлковая нить',
    hours: '38 ч вышивки',
    stock: 'Пошив 10 дней',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Макси-платье со свободным рукавом и крупным красным орнаментом. В комплекте — съёмный тканый пояс.'
  },
  {
    id: 'dress-petushok',
    title: 'Алое платье «Петушок»',
    category: 'dresses',
    price: 24900,
    badge: '1 шт.',
    featured: false,
    image: 'assets/img/prod-petushok.jpg',
    material: 'Плотный хлопок и лён',
    hours: '19 ч работы',
    stock: 'В наличии · 1 шт.',
    sizes: ['XS', 'S', 'M', 'По меркам'],
    desc: 'Насыщенное алое платье с высоким воротом-стойкой и ручной строчкой по манжетам.'
  },
  {
    id: 'shirt-kostroma',
    title: 'Рубаха-туника «Кострома»',
    category: 'shirts',
    price: 15900,
    badge: '2 шт.',
    featured: false,
    image: 'assets/img/prod-kostroma.jpg',
    material: '100% тонкий лён',
    hours: '15 ч вышивки',
    stock: 'В наличии · 2 шт.',
    sizes: ['S', 'M', 'L', 'По меркам'],
    desc: 'Лёгкая белая туника со сборкой у горловины и аккуратным алым кантом по рукавам.'
  },
  {
    id: 'kokoshnik-yagoda',
    title: 'Ободок-кокошник «Ягода»',
    category: 'accessories',
    price: 9900,
    badge: '2 шт.',
    featured: false,
    image: 'assets/img/prod-yagoda.jpg',
    material: 'Бархат, гранатовый бисер',
    hours: '12 ч сборки',
    stock: 'В наличии · 2 шт.',
    sizes: ['Единый'],
    desc: 'Невысокий повседневный ободок винного оттенка с плотной ручной расшивкой гранатовыми бусинами и жемчугом.'
  },
  {
    id: 'scarf-aly-kray',
    title: 'Льняной платок «Алый край»',
    category: 'accessories',
    price: 7400,
    badge: '3 шт.',
    featured: false,
    image: 'assets/img/prod-aly-kray.jpg',
    material: 'Умягчённый лён 170 г/м²',
    hours: '9 ч вышивки',
    stock: 'В наличии · 3 шт.',
    sizes: ['90 × 90 см'],
    desc: 'Мягкий платок с красным геометрическим орнаментом по кайме. Носится на голове, на шее или повязанным на сумку.'
  },
  {
    id: 'mittens-ogon',
    title: 'Вязаные митенки «Огонь»',
    category: 'accessories',
    price: 6800,
    badge: 'Новинка',
    featured: false,
    image: 'assets/img/prod-ogon.jpg',
    material: '100% мериносовая шерсть',
    hours: '8 ч вязания',
    stock: 'В наличии · 3 шт.',
    sizes: ['S/M', 'M/L'],
    desc: 'Фактурные алые митенки ручной вязки крупной резинкой. Моментальный цветовой акцент к чёрному пальто или льняной рубахе.'
  },
  {
    id: 'sarafan-klukva',
    title: 'Мини-сарафан «Клюква»',
    category: 'dresses',
    price: 19800,
    badge: 'Новинка',
    featured: false,
    image: 'assets/img/prod-klukva.jpg',
    material: 'Плотный лён 260 г/м²',
    hours: '12 ч пошива',
    stock: 'В наличии · 2 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Короткий дерзкий сарафан на широких лямках с глубокими боковыми карманами. Идеален в паре с вышитой рубахой.'
  },
  {
    id: 'blouse-sneg',
    title: 'Льняная блуза «Снег»',
    category: 'shirts',
    price: 17200,
    badge: '3 шт.',
    featured: false,
    image: 'assets/img/prod-sneg.jpg',
    material: 'Отбелённый лён, хлопок',
    hours: '16 ч работы',
    stock: 'В наличии · 3 шт.',
    sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
    desc: 'Свободная молочная блуза с объёмным рукавом-фонариком и деликатной красной строчкой по вороту.'
  }
];

const LOUPE_SPOTS = [
  { x: 0.36, y: 0.42, title: 'Ромб-репейник · 2×', sub: 'Двойной крест · шёлк киноварь' },
  { x: 0.50, y: 0.38, title: 'Речной жемчуг · 2×', sub: 'Сажение по бели · жемчуг 3 мм' },
  { x: 0.68, y: 0.50, title: 'Птица и ветвь · 2×', sub: 'Счётная гладь · вологодский мотив' },
  { x: 0.32, y: 0.64, title: 'Сырой лён 280 г/м² · 2×', sub: 'Энзимная стирка · костромской лён' }
];

/* ==========================================================================
   STATE & STORAGE
========================================================================== */
const STORAGE_KEY = 'krasna_cart_v1';
let currentFilter = 'all';
let currentSort = 'featured';
let activeProductId = null;
let activeSize = null;
let selectedBespokeItem = 'Бомбер / Душегрея';
let cart = [];

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) cart = JSON.parse(saved);
} catch {}

const saveCart = () => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
};

const fmtPrice = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';

/* ==========================================================================
   DOM ELEMENTS
========================================================================== */
const header = document.getElementById('header');
const preloader = document.getElementById('preloader');
const preloaderFill = document.getElementById('preloaderFill');
const cursor = document.getElementById('cursor');
const cursorLabel = document.getElementById('cursorLabel');
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

const catalogGrid = document.getElementById('catalogGrid');
const tabsTrack = document.getElementById('tabsTrack');
const tabsInk = document.getElementById('tabsInk');
const catalogSort = document.getElementById('catalogSort');

const productBackdrop = document.getElementById('productBackdrop');
const productDrawer = document.getElementById('productDrawer');
const closeProductBtn = document.getElementById('closeProductBtn');
const pdImg = document.getElementById('pdImg');
const pdBadge = document.getElementById('pdBadge');
const pdCat = document.getElementById('pdCat');
const pdTitle = document.getElementById('pdTitle');
const pdPrice = document.getElementById('pdPrice');
const pdDesc = document.getElementById('pdDesc');
const pdMaterial = document.getElementById('pdMaterial');
const pdHours = document.getElementById('pdHours');
const pdStock = document.getElementById('pdStock');
const pdSizeList = document.getElementById('pdSizeList');
const pdAddBtn = document.getElementById('pdAddBtn');
const pdFullLink = document.getElementById('pdFullLink');

const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartDrawer = document.getElementById('cartDrawer');
const cartCount = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const cartCheckoutForm = document.getElementById('cartCheckoutForm');
const cartContact = document.getElementById('cartContact');
const cartFeedback = document.getElementById('cartFeedback');
const toastEl = document.getElementById('toast');

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
}

/* ==========================================================================
   PRELOADER & KINETIC HERO ENTRANCE
========================================================================== */
function initPreloader() {
  if (!preloader) return;
  requestAnimationFrame(() => { preloaderFill.style.width = '100%'; });
  setTimeout(() => {
    preloader.classList.add('is-done');
    animateHeroEntrance();
  }, 560);
}

function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__char', {
    yPercent: 115,
    opacity: 0,
    duration: 0.95,
    stagger: 0.055
  })
  .from('.hero__subline', {
    y: 44,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1
  }, '-=0.55')
  .from('.hero__side', {
    y: 30,
    opacity: 0,
    duration: 0.8
  }, '-=0.55');
}

/* ==========================================================================
   LENIS + COMPLEX GSAP SCROLL CHOREOGRAPHY
========================================================================== */
let lenis = null;

function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof Lenis !== 'undefined' && !reduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', () => {
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
    });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      if (link.dataset.quickFilter) setFilter(link.dataset.quickFilter);
      if (lenis) lenis.scrollTo(target, { offset: -64 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || reduced) return;
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Depth Parallax
  gsap.to('#heroImg', {
    yPercent: 14,
    scale: 1.06,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // 2. Luxury Split-Curtain Reveal Helper (used on Block 2 #manifest AND Block 5.5 #editorialDuo)
  function initSplitCurtainSection(sectionSel, frameSel, imgSel, insetSel) {
    const frame = document.querySelector(frameSel);
    if (!frame) return;

    const curtainTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionSel,
        start: 'top 88%',
        end: 'top 20%',
        scrub: 0.7
      }
    });
    curtainTl
      .to(`${frameSel} .manifest__curtain--left`, { scaleX: 0, ease: 'power3.inOut' }, 0)
      .to(`${frameSel} .manifest__curtain--right`, { scaleX: 0, ease: 'power3.inOut' }, 0)
      .to(imgSel, { scale: 1, ease: 'power2.out' }, 0);

    gsap.fromTo(imgSel,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: sectionSel, start: 'top bottom', end: 'bottom top', scrub: true }
      }
    );

    gsap.from(`${sectionSel} .manifest__mask span`, {
      yPercent: 110,
      duration: 0.95,
      stagger: 0.12,
      ease: 'power4.out',
      scrollTrigger: { trigger: sectionSel, start: 'top 56%' }
    });

    gsap.from(`${sectionSel} .manifest__text, ${sectionSel} .manifest__actions`, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      delay: 0.18,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionSel, start: 'top 54%' }
    });

    if (insetSel) {
      gsap.fromTo(insetSel,
        { y: 64, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionSel,
            start: 'top 52%',
            onEnter: () => {
              setTimeout(() => document.querySelector(insetSel)?.classList.add('is-sheen'), 320);
            }
          }
        }
      );
    }

    if (window.matchMedia('(hover: hover)').matches) {
      frame.addEventListener('mousemove', (e) => {
        const r = frame.getBoundingClientRect();
        frame.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        frame.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    }
  }

  initSplitCurtainSection('#manifest', '#manifestFrame', '#manifestImg', '#manifestInset');
  initSplitCurtainSection('#editorialDuo', '#duoFrame', '#duoImg', null);

  // 3D Mouse Tilt on Block 2 Floating Inset
  const insetEl = document.getElementById('manifestInset');
  if (insetEl && window.matchMedia('(hover: hover)').matches) {
    insetEl.addEventListener('mousemove', (e) => {
      const r = insetEl.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
      insetEl.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    });
    insetEl.addEventListener('mouseleave', () => { insetEl.style.transform = ''; });
  }

  // 3. Catalog Grid uses smooth ScrollTrigger.batch cascade (no skew distortion)

  // 4. Sequential Craft Birth Choreography + Red Stitch Line + Opposing Vertical Parallax (#craft)
  const craftSteps = gsap.utils.toArray('.cstep');
  if (craftSteps.length) {
    const craftTl = gsap.timeline({
      scrollTrigger: { trigger: '#craft', start: 'top 76%', once: true }
    });

    craftSteps.forEach((step, idx) => {
      const media = step.querySelector('.cstep__media');
      const img = step.querySelector('.cstep__media img');
      const num = step.querySelector('.cstep__num');
      const title = step.querySelector('.cstep__title');
      const text = step.querySelector('.cstep__text');
      const at = idx * 0.16;

      craftTl
        .add(() => step.classList.add('is-stitched'), at)
        .from(num, { opacity: 0, duration: 0.55, ease: 'power2.out' }, at)
        .fromTo(media,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power4.out' },
          at + 0.05
        )
        .fromTo(img,
          { scale: 1.15 },
          { scale: 1, duration: 1.15, ease: 'power3.out', clearProps: 'transform' },
          at + 0.05
        )
        .from([title, text], { y: 18, opacity: 0, duration: 0.65, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }, at + 0.2);
    });
  }

  ScrollTrigger.matchMedia({
    '(min-width: 761px)': function () {
      gsap.to('[data-parallax-col="up"]', {
        y: -24,
        ease: 'none',
        scrollTrigger: { trigger: '#craft', start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.to('[data-parallax-col="down"]', {
        y: 24,
        ease: 'none',
        scrollTrigger: { trigger: '#craft', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  });

  // 5. Block 6 Tactile Crimson Embroidery Background Parallax
  gsap.to('#atelierBgImg', {
    yPercent: 14,
    scale: 1.08,
    ease: 'none',
    scrollTrigger: { trigger: '#atelier', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  gsap.from('.atelier__card', {
    y: 54,
    opacity: 0,
    duration: 0.95,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#atelier', start: 'top 76%' }
  });

  // 6. Footer Giant КРАСНА Mask-Rise Reveal
  gsap.fromTo('#footerWordmark',
    { yPercent: 48 },
    {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: '#footer', start: 'top 88%', end: 'bottom bottom', scrub: 0.6 }
    }
  );
}

let isInitialCatalogRender = true;

function animateCatalogCards() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const cards = gsap.utils.toArray('.pcard');
  if (!cards.length) return;

  if (!isInitialCatalogRender) {
    // Crisp staggered cascade when switching category filters / sort
    gsap.fromTo(cards,
      { y: 36, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform'
      }
    );
    gsap.fromTo('.pcard__img',
      { scale: 1.12 },
      { scale: 1, duration: 0.9, stagger: 0.055, ease: 'power3.out', clearProps: 'transform' }
    );
    return;
  }

  isInitialCatalogRender = false;

  // Row-by-row editorial wave lift + subtle 3D tilt settle + smooth camera zoom-out on photos
  gsap.set(cards, { y: 54, opacity: 0, rotateX: 5 });
  gsap.set('.pcard__img', { scale: 1.15 });
  gsap.set('.pcard__foot', { y: 14, opacity: 0 });

  ScrollTrigger.batch(cards, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform'
      });
      gsap.to(batch.map((c) => c.querySelector('.pcard__img')), {
        scale: 1,
        duration: 1.25,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform'
      });
      gsap.to(batch.map((c) => c.querySelector('.pcard__foot')), {
        y: 0,
        opacity: 1,
        duration: 0.7,
        delay: 0.14,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform'
      });
    }
  });
}

/* ==========================================================================
   BLOCK 4 · LIVE INTERACTIVE 2x OPTICAL LOUPE
========================================================================== */
function initOpticalLoupe() {
  const stage = document.getElementById('loupeStage');
  const loupe = document.getElementById('opticalLoupe');
  const lens = document.getElementById('loupeLens');
  const tag = document.getElementById('loupeTag');
  const tagTitle = document.getElementById('loupeTagTitle');
  const tagSub = document.getElementById('loupeTagSub');
  const tabs = document.querySelectorAll('#macroDock .m-tab');
  const dock = document.getElementById('macroDock');
  if (!stage || !loupe || !lens) return;

  const setLoupeAt = (nx, ny, smooth = true) => {
    const r = stage.getBoundingClientRect();
    const px = nx * r.width;
    const py = ny * r.height;
    const zoom = 2;
    const bgW = r.width * zoom;
    const bgH = r.height * zoom;
    const bgX = -(px * zoom - 123);
    const bgY = -(py * zoom - 123);

    const flipTag = nx > 0.68;
    const tagLeft = flipTag ? px - 380 : px + 132;

    if (smooth && typeof gsap !== 'undefined') {
      gsap.to(loupe, { left: px, top: py, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(tag, { left: tagLeft, top: py, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(lens, {
        backgroundSize: `${bgW}px ${bgH}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    } else {
      loupe.style.left = `${px}px`;
      loupe.style.top = `${py}px`;
      tag.style.left = `${tagLeft}px`;
      tag.style.top = `${py}px`;
      lens.style.backgroundSize = `${bgW}px ${bgH}px`;
      lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
    }
  };

  function activateSpot(index) {
    const spot = LOUPE_SPOTS[index];
    if (!spot) return;
    tabs.forEach((t, i) => {
      const active = i === index;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (window.innerWidth > 1024) {
      const cols = [0, 1, 2, 3].map((i) => (i === index ? '1.55fr' : '1fr')).join(' ');
      dock.style.gridTemplateColumns = cols;
    }
    tagTitle.textContent = spot.title;
    tagSub.textContent = spot.sub;
    setLoupeAt(spot.x, spot.y, true);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateSpot(Number(tab.dataset.spot)));
  });

  if (window.matchMedia('(hover: hover)').matches) {
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = Math.min(0.92, Math.max(0.08, (e.clientX - r.left) / r.width));
      const ny = Math.min(0.74, Math.max(0.18, (e.clientY - r.top) / r.height));
      setLoupeAt(nx, ny, true);
    });
  }

  window.addEventListener('resize', () => {
    const activeIdx = Array.from(tabs).findIndex((t) => t.classList.contains('is-active'));
    const spot = LOUPE_SPOTS[Math.max(0, activeIdx)];
    setLoupeAt(spot.x, spot.y, false);
  });

  // Initial position
  setTimeout(() => setLoupeAt(LOUPE_SPOTS[0].x, LOUPE_SPOTS[0].y, false), 60);
}

/* ==========================================================================
   HEADER ADAPTIVE THEME
========================================================================== */
function initHeaderTheme() {
  const darkIds = ['hero', 'macro', 'atelier', 'footer'];
  const onScroll = () => {
    const y = window.scrollY;
    if (y < 60) {
      header.classList.remove('is-light', 'is-dark');
      return;
    }
    const overDark = darkIds.some((id) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top <= 72 && r.bottom >= 72;
    });
    header.classList.toggle('is-dark', overDark);
    header.classList.toggle('is-light', !overDark);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   CATALOG + SLIDING INK INDICATOR
========================================================================== */
function moveTabsInk(activeBtn) {
  if (!tabsInk || !activeBtn) return;
  tabsInk.style.width = `${activeBtn.offsetWidth}px`;
  tabsInk.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

function setFilter(filter) {
  currentFilter = filter;
  let activeBtn = null;
  tabsTrack.querySelectorAll('.tab').forEach((btn) => {
    const isAct = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
    if (isAct) activeBtn = btn;
  });
  moveTabsInk(activeBtn);
  renderCatalog();
}

function renderCatalog() {
  let list = currentFilter === 'all'
    ? [...PRODUCTS]
    : PRODUCTS.filter((p) => p.category === currentFilter);

  if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));

  catalogGrid.innerHTML = list.map((p) => {
    const isWide = currentFilter === 'all' && currentSort === 'featured' && p.wide;
    const isCrimsonTag = p.badge === 'Хит' || p.badge === '1 шт.';
    return `
      <article class="pcard ${isWide ? 'pcard--wide' : ''}" data-open-product="${p.id}">
        <div class="pcard__media">
          <img src="${p.image}" alt="${p.title}" class="pcard__img" loading="lazy" />
          <div class="pcard__quick">
            <button type="button" class="pcard__open" data-open-product="${p.id}">Подробнее</button>
            <button type="button" class="pcard__add" data-quick-add="${p.id}">+ В корзину</button>
          </div>
        </div>
        <div class="pcard__foot">
          <div>
            <div class="pcard__kicker">
              <span class="pcard__tag ${isCrimsonTag ? 'pcard__tag--crimson' : ''}">${p.badge}</span>
              <span class="pcard__dot">·</span>
              <span>${CATEGORY_LABELS[p.category]}</span>
              <span class="pcard__dot">·</span>
              <span>${p.hours}</span>
            </div>
            <h3 class="pcard__title">${p.title}</h3>
          </div>
          <div class="pcard__price">${fmtPrice(p.price)}</div>
        </div>
      </article>
    `;
  }).join('');

  catalogGrid.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-quick-add]')) return;
      openProductDrawer(el.dataset.openProduct);
    });
  });

  catalogGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = PRODUCTS.find((x) => x.id === btn.dataset.quickAdd);
      if (p) addToCart(p, p.sizes[0]);
    });
  });

  animateCatalogCards();
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
}

tabsTrack.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});
catalogSort.addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderCatalog();
});

/* ==========================================================================
   PRODUCT QUICK-VIEW DRAWER & WORKING CART
========================================================================== */
function openProductDrawer(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  activeProductId = p.id;
  activeSize = p.sizes[0];

  pdImg.src = p.image;
  pdImg.alt = p.title;
  pdBadge.textContent = p.badge;
  pdCat.textContent = CATEGORY_LABELS[p.category];
  pdTitle.textContent = p.title;
  pdPrice.textContent = fmtPrice(p.price);
  pdDesc.textContent = p.desc;
  pdMaterial.textContent = p.material;
  pdHours.textContent = p.hours;
  pdStock.textContent = p.stock;
  pdFullLink.href = `product.html?id=${p.id}`;

  pdSizeList.innerHTML = p.sizes
    .map((s, i) => `<button type="button" class="size-btn ${i === 0 ? 'is-active' : ''}" data-size="${s}">${s}</button>`)
    .join('');

  pdSizeList.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSize = btn.dataset.size;
      pdSizeList.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  const pdScroll = productDrawer.querySelector('.pd__scroll');
  if (pdScroll) pdScroll.scrollTop = 0;

  productBackdrop.classList.add('is-open');
  productDrawer.classList.add('is-open');
  productDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  if (lenis) lenis.stop();
}

function closeProductDrawer() {
  productBackdrop.classList.remove('is-open');
  productDrawer.classList.remove('is-open');
  productDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lenis) lenis.start();
}

closeProductBtn.addEventListener('click', closeProductDrawer);
productBackdrop.addEventListener('click', closeProductDrawer);
pdAddBtn.addEventListener('click', () => {
  const p = PRODUCTS.find((x) => x.id === activeProductId);
  if (p) { addToCart(p, activeSize || p.sizes[0]); closeProductDrawer(); }
});

function addToCart(product, size) {
  const existing = cart.find((item) => item.id === product.id && item.size === size);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, size, qty: 1 });
  saveCart();
  updateCartUI();
  showToast(`Добавлено: ${product.title} (${size})`);
}

function updateCartUI() {
  const qty = cart.reduce((a, i) => a + i.qty, 0);
  const sum = cart.reduce((a, i) => a + i.price * i.qty, 0);
  cartCount.textContent = qty;
  cartTotalEl.textContent = fmtPrice(sum);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty">Корзина пока пуста.<br/>Выберите вещь в витрине — мы сошьём её по вашим меркам или отправим из наличия</div>`;
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartItemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item__img" />
      <div>
        <div class="cart-item__name">${item.title}</div>
        <div class="cart-item__size">Размер: ${item.size}</div>
        <div class="cart-item__qty">
          <button type="button" data-dec="${idx}" aria-label="Уменьшить">−</button>
          <span>${item.qty}</span>
          <button type="button" data-inc="${idx}" aria-label="Увеличить">+</button>
        </div>
      </div>
      <div class="cart-item__right">
        <span class="cart-item__price">${fmtPrice(item.price * item.qty)}</span>
        <button type="button" class="cart-item__del" data-del="${idx}">Убрать</button>
      </div>
    </div>
  `).join('');

  cartItemsEl.querySelectorAll('[data-dec]').forEach((b) => {
    b.addEventListener('click', () => {
      const i = Number(b.dataset.dec);
      if (cart[i].qty > 1) cart[i].qty -= 1;
      else cart.splice(i, 1);
      saveCart();
      updateCartUI();
    });
  });
  cartItemsEl.querySelectorAll('[data-inc]').forEach((b) => {
    b.addEventListener('click', () => {
      cart[Number(b.dataset.inc)].qty += 1;
      saveCart();
      updateCartUI();
    });
  });
  cartItemsEl.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      cart.splice(Number(b.dataset.del), 1);
      saveCart();
      updateCartUI();
    });
  });
}

function openCartDrawer() {
  cartBackdrop.classList.add('is-open');
  cartDrawer.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  if (lenis) lenis.stop();
}

function closeCartDrawer() {
  cartBackdrop.classList.remove('is-open');
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lenis) lenis.start();
}

openCartBtn.addEventListener('click', openCartDrawer);
closeCartBtn.addEventListener('click', closeCartDrawer);
cartBackdrop.addEventListener('click', closeCartDrawer);

cartCheckoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const contact = cartContact.value.trim();
  if (!contact) {
    cartFeedback.className = 'form-feedback is-err';
    cartFeedback.textContent = 'Укажите Telegram или телефон, чтобы мастер смог с вами связаться';
    return;
  }
  cartFeedback.className = 'form-feedback is-ok';
  cartFeedback.textContent = `Заказ принят! Напишем вам на ${contact} в течение дня`;
  cart = [];
  saveCart();
  cartContact.value = '';
  setTimeout(() => {
    updateCartUI();
    cartFeedback.textContent = '';
    closeCartDrawer();
    showToast('Заказ отправлен в мастерскую КРАСНА');
  }, 1800);
});

/* ==========================================================================
   BESPOKE FORM + PILLS
========================================================================== */
document.querySelectorAll('#bespokePills .pill-dark').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedBespokeItem = btn.dataset.item;
    document.querySelectorAll('#bespokePills .pill-dark').forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

document.getElementById('bespokeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('bfName').value.trim();
  const contact = document.getElementById('bfContact').value.trim();
  const fb = document.getElementById('bespokeFeedback');
  if (!name || !contact) {
    fb.className = 'form-feedback is-err';
    fb.textContent = 'Заполните имя и контакт — без них Алёна не сможет ответить';
    return;
  }
  fb.className = 'form-feedback is-ok';
  fb.textContent = `${name}, заявка на «${selectedBespokeItem}» у Алёны! Напишем на ${contact} в течение дня`;
  e.target.reset();
});

/* ==========================================================================
   CURSOR, MAGNETIC BUTTONS & MOBILE MENU
========================================================================== */
function closeMobileMenu() {
  mobileMenu.classList.remove('is-open');
  burgerBtn.classList.remove('is-open');
  burgerBtn.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
}

burgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  burgerBtn.classList.toggle('is-open', isOpen);
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('is-locked', isOpen);
});

function initCursorAndMagnetic() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  window.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    cursor.classList.add('is-visible');
  });
  document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
  document.querySelectorAll('a, button, select, input').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hidden'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hidden'));
  });
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductDrawer();
    closeCartDrawer();
    closeMobileMenu();
  }
});

/* ==========================================================================
   INIT
========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  updateCartUI();
  moveTabsInk(tabsTrack.querySelector('.tab.is-active'));
  window.addEventListener('resize', () => moveTabsInk(tabsTrack.querySelector('.tab.is-active')));
  initHeaderTheme();
  initCursorAndMagnetic();
  initOpticalLoupe();
  initMotion();
  initPreloader();
});
