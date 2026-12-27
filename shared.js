/* ==========================================================================
   КРАСНА — Shared Photorealistic Catalog, Persistent Cart & Inner Motion
========================================================================== */

window.KRASNA = (function () {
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
      inStock: true,
      image: 'assets/img/prod-peresvet.jpg',
      gallery: ['assets/img/prod-peresvet.jpg', 'assets/img/prod-peresvet-angle.jpg', 'assets/img/prod-peresvet-macro.jpg'],
      material: 'Сырой лён 320 г/м², хлопок',
      hours: '36 ч вышивки',
      stock: 'В наличии · 2 шт.',
      sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
      desc: 'Плотный городской бомбер со спущенным плечом и ручной геометрической вышивкой по рукавам и полочке. Утеплён тонким хлопковым ватином — идеален на весну и осень.',
      care: 'Деликатная стирка при 30 °C в мешке или химчистка. Не отбеливать, гладить с изнанки через пар.',
      symbol: 'Ромб-репейник и крест-оберег по рукавам — северный мотив XIX века, увеличенный до смелой городской графики.'
    },
    {
      id: 'dushegreya-yar',
      title: 'Бархатная душегрея «Ярь»',
      category: 'outerwear',
      price: 28500,
      badge: 'Хит',
      featured: true,
      inStock: true,
      image: 'assets/img/prod-dushegreya.jpg',
      gallery: ['assets/img/prod-dushegreya.jpg', 'assets/img/prod-dushegreya-angle.jpg', 'assets/img/prod-dushegreya-macro.jpg'],
      material: 'Хлопковый бархат, лён',
      hours: '28 ч вышивки',
      stock: 'В наличии · 1 шт.',
      sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
      desc: 'Современная версия северной душегреи из глубокого алого бархата с контрастной льняной окантовкой и мелким бисером. Носится поверх белой рубахи или водолазки.',
      care: 'Сухая чистка. Хранить на широких плечиках.',
      symbol: 'Алый бархат и ромбовидная сетка — символ весенней силы и обновления.'
    },
    {
      id: 'sarafan-zarya',
      title: 'Алый сарафан «Заря»',
      category: 'dresses',
      price: 22400,
      badge: 'Хит',
      featured: true,
      inStock: true,
      image: 'assets/img/prod-zarya.jpg',
      gallery: ['assets/img/prod-zarya.jpg', 'assets/img/prod-zarya-angle.jpg', 'assets/img/prod-zarya-macro.jpg'],
      material: '100% умягчённый лён',
      hours: '14 ч работы',
      stock: 'В наличии · 3 шт.',
      sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
      desc: 'Чёткий архитектурный силуэт из плотного алого льна. Широкая юбка красиво двигается при ходьбе и контрастирует с грубыми ботинками.',
      care: 'Стирка при 30 °C, естественная сушка.',
      symbol: 'Глубокий цвет киновари — главный акцент русского народного костюма.'
    },
    {
      id: 'corset-zhar',
      title: 'Корсет «Жар-птица»',
      category: 'shirts',
      price: 18900,
      badge: 'Хит',
      featured: true,
      inStock: true,
      image: 'assets/img/prod-corset.jpg',
      gallery: ['assets/img/prod-corset.jpg', 'assets/img/prod-corset-angle.jpg', 'assets/img/prod-corset-macro.jpg'],
      material: 'Сырой лён, китовый ус, шёлк',
      hours: '24 ч вышивки',
      stock: 'В наличии · 2 шт.',
      sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
      desc: 'Жёсткий корсет с алой шнуровкой спереди и плотной вышивкой птиц. Собирает талию и превращает обычную белую рубаху в подиумный образ.',
      care: 'Ручная чистка или деликатная химчистка.',
      symbol: 'Парные птицы у древа — знак защиты и внутренней опоры.'
    },
    {
      id: 'kokoshnik-ledenets',
      title: 'Парадный кокошник «Леденец»',
      category: 'accessories',
      price: 14500,
      badge: '1 шт.',
      featured: true,
      inStock: true,
      image: 'assets/img/prod-ledenets.jpg',
      gallery: ['assets/img/prod-ledenets.jpg', 'assets/img/prod-ledenets-angle.jpg', 'assets/img/prod-ledenets-macro.jpg'],
      material: 'Бархат, речной жемчуг, бисер',
      hours: '32 ч сборки',
      stock: 'В наличии · 1 шт.',
      sizes: ['Единый', 'По меркам'],
      desc: 'Высокий ажурный кокошник ручной расшивки на мягком скрытом ободке. Весит всего 180 граммов — не давит на виски даже через пять часов.',
      care: 'Хранить в фирменной коробке, беречь от влаги.',
      symbol: 'Сажение по бели — старинная техника расшивки жемчугом.'
    },
    {
      id: 'hoodie-sever',
      title: 'Зип-худи «Север»',
      category: 'outerwear',
      price: 26900,
      badge: 'Новинка',
      featured: true,
      inStock: true,
      image: 'assets/img/prod-sever.jpg',
      gallery: ['assets/img/prod-sever.jpg', 'assets/img/prod-sever-angle.jpg', 'assets/img/prod-sever-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-uzorochie.jpg',
      gallery: ['assets/img/prod-uzorochie.jpg', 'assets/img/prod-uzorochie-angle.jpg', 'assets/img/prod-uzorochie-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-pole.jpg',
      gallery: ['assets/img/prod-pole.jpg', 'assets/img/prod-pole-angle.jpg', 'assets/img/prod-pole-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-nuar.jpg',
      gallery: ['assets/img/prod-nuar.jpg', 'assets/img/prod-nuar-angle.jpg', 'assets/img/prod-nuar-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-bely-svet.jpg',
      gallery: ['assets/img/prod-bely-svet.jpg', 'assets/img/prod-bely-svet-angle.jpg', 'assets/img/prod-bely-svet-macro.jpg'],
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
      inStock: false,
      image: 'assets/img/prod-bereginya.jpg',
      gallery: ['assets/img/prod-bereginya.jpg', 'assets/img/prod-bereginya-angle.jpg', 'assets/img/prod-bereginya-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-petushok.jpg',
      gallery: ['assets/img/prod-petushok.jpg', 'assets/img/prod-petushok-angle.jpg', 'assets/img/prod-petushok-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-kostroma.jpg',
      gallery: ['assets/img/prod-kostroma.jpg', 'assets/img/prod-kostroma-angle.jpg', 'assets/img/prod-kostroma-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-yagoda.jpg',
      gallery: ['assets/img/prod-yagoda.jpg', 'assets/img/prod-yagoda-angle.jpg', 'assets/img/prod-yagoda-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-aly-kray.jpg',
      gallery: ['assets/img/prod-aly-kray.jpg', 'assets/img/prod-aly-kray-angle.jpg', 'assets/img/prod-aly-kray-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-ogon.jpg',
      gallery: ['assets/img/prod-ogon.jpg', 'assets/img/prod-ogon-angle.jpg', 'assets/img/prod-ogon-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-klukva.jpg',
      gallery: ['assets/img/prod-klukva.jpg', 'assets/img/prod-klukva-angle.jpg', 'assets/img/prod-klukva-macro.jpg'],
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
      inStock: true,
      image: 'assets/img/prod-sneg.jpg',
      gallery: ['assets/img/prod-sneg.jpg', 'assets/img/prod-sneg-angle.jpg', 'assets/img/prod-sneg-macro.jpg'],
      material: 'Отбелённый лён, хлопок',
      hours: '16 ч работы',
      stock: 'В наличии · 3 шт.',
      sizes: ['XS', 'S', 'M', 'L', 'По меркам'],
      desc: 'Свободная молочная блуза с объёмным рукавом-фонариком и деликатной красной строчкой по вороту.'
    }
  ];

  const STORAGE_KEY = 'krasna_cart_v1';
  const fmtPrice = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';

  function loadCart() {
    try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : []; } catch { return []; }
  }
  function saveCart(c) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch {}
  }

  let cart = loadCart();
  let toastTimer;

  function showToast(msg) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  function addToCart(product, size) {
    const existing = cart.find((item) => item.id === product.id && item.size === size);
    if (existing) existing.qty += 1;
    else cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, size, qty: 1 });
    saveCart(cart);
    updateCartUI();
    showToast(`Добавлено: ${product.title} (${size})`);
  }

  function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartFooter = document.getElementById('cartFooter');
    if (!cartCount) return;

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalSum = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    cartCount.textContent = totalQty;
    if (cartTotalEl) cartTotalEl.textContent = fmtPrice(totalSum);
    if (!cartItemsEl || !cartFooter) return;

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
            <button type="button" data-qty-dec="${idx}" aria-label="Уменьшить">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-inc="${idx}" aria-label="Увеличить">+</button>
          </div>
        </div>
        <div class="cart-item__right">
          <span class="cart-item__price">${fmtPrice(item.price * item.qty)}</span>
          <button type="button" class="cart-item__del" data-del="${idx}">Убрать</button>
        </div>
      </div>
    `).join('');

    cartItemsEl.querySelectorAll('[data-qty-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.qtyDec);
        if (cart[i].qty > 1) cart[i].qty -= 1;
        else cart.splice(i, 1);
        saveCart(cart);
        updateCartUI();
      });
    });
    cartItemsEl.querySelectorAll('[data-qty-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        cart[Number(b.dataset.qtyInc)].qty += 1;
        saveCart(cart);
        updateCartUI();
      });
    });
    cartItemsEl.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        cart.splice(Number(b.dataset.del), 1);
        saveCart(cart);
        updateCartUI();
      });
    });
  }

  function initCommonUI() {
    updateCartUI();

    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartCheckoutForm = document.getElementById('cartCheckoutForm');
    const cartContact = document.getElementById('cartContact');
    const cartFeedback = document.getElementById('cartFeedback');
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    const openCart = () => {
      cartBackdrop?.classList.add('is-open');
      cartDrawer?.classList.add('is-open');
      cartDrawer?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
    };
    const closeCart = () => {
      cartBackdrop?.classList.remove('is-open');
      cartDrawer?.classList.remove('is-open');
      cartDrawer?.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
    };

    openCartBtn?.addEventListener('click', openCart);
    closeCartBtn?.addEventListener('click', closeCart);
    cartBackdrop?.addEventListener('click', closeCart);

    cartCheckoutForm?.addEventListener('submit', (e) => {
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
      saveCart(cart);
      cartContact.value = '';
      setTimeout(() => {
        updateCartUI();
        cartFeedback.textContent = '';
        closeCart();
        showToast('Заказ отправлен в мастерскую КРАСНА');
      }, 1800);
    });

    burgerBtn?.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      burgerBtn.classList.toggle('is-open', isOpen);
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('is-locked', isOpen);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        mobileMenu?.classList.remove('is-open');
        burgerBtn?.classList.remove('is-open');
        document.body.classList.remove('is-locked');
      }
    });

    document.querySelectorAll('.acc__trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc__item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Smooth velvet glow on crimson editorial panels
    document.querySelectorAll('.manifest__frame').forEach((frame) => {
      frame.addEventListener('mousemove', (e) => {
        const r = frame.getBoundingClientRect();
        frame.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        frame.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });

    // Split-curtain reveal for inner-page crimson blocks (matching Homepage Block 2)
    const curtainSections = document.querySelectorAll('.manifest--curtain');
    if (curtainSections.length) {
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.22 });
        curtainSections.forEach((sec) => io.observe(sec));
      } else {
        curtainSections.forEach((sec) => sec.classList.add('is-revealed'));
      }
    }
  }

  return { CATEGORY_LABELS, PRODUCTS, fmtPrice, addToCart, updateCartUI, showToast, initCommonUI };
})();
