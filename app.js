/* ==========================================================================
   El Camarón Dormido — Carta real en MXN + Interacción fluida
   ========================================================================== */

const MENU_DATA = [
  {
    id: 'entradas',
    title: 'Entradas',
    accent: 'fresh',
    note: 'Para abrir apetito y compartir al centro.',
    items: [
      { name: 'Tortilla al mojo de ajo', desc: 'Tortilla dorada al mojo de ajo de la casa.', price: 90, tags: [] },
      { name: 'Tortilla de arrachera y queso', desc: 'Arrachera a la parrilla con queso fundido.', price: 190, tags: [] },
      { name: 'Tortilla de camarón, queso y ajo', desc: 'Camarón salteado al ajo con queso gratinado.', price: 240, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Tortilla de camarón y queso', desc: 'Camarón fresco con queso fundido.', price: 225, tags: [] },
      { name: 'Tortilla de queso', desc: 'Clásica tortilla dorada con queso derretido.', price: 130, tags: [] },
      { name: 'Tortilla de queso con ajo', desc: 'Queso fundido con toque aromático de ajo.', price: 140, tags: [] },
      { name: 'Empanadas de jaiba', weight: '4 pzas', desc: 'Rellenas de guisado casero de jaiba.', price: 140, tags: [] },
      { name: 'Empanadas de pejelagarto', weight: '4 pzas', desc: 'Especialidad tabasqueña por temporada.', price: 150, tags: [{ label: 'Por temporada', type: 'season' }] },
      { name: 'Empanadas de camarón', weight: '4 pzas', desc: 'Crujientes empanadas rellenas de camarón.', price: 140, tags: [] },
      { name: 'Empanadas de camarón y queso', weight: '4 pzas', desc: 'Camarón guisado con queso fundido.', price: 160, tags: [] },
      { name: 'Empanadas de queso', weight: '4 pzas', desc: 'Rellenas de queso derretido.', price: 130, tags: [] },
      { name: 'Empanadas mixtas', weight: '4 pzas', desc: 'Combinación especial de la casa.', price: 150, tags: [] },
      { name: 'Minilla de pejelagarto', desc: 'Receta tradicional de la región.', price: 200, tags: [{ label: 'Por temporada', type: 'season' }] },
      { name: 'Minilla de jaiba', desc: 'Guiso suave y sazonado de jaiba fresca.', price: 190, tags: [] },
      { name: 'Tostadas de pulpo', desc: 'Servidas sobre tostada crujiente con aguacate.', price: 220, tags: [] },
      { name: 'Tostadas de camarón', desc: 'Camarón fresco con verdura y limón.', price: 210, tags: [] },
      { name: 'Tostadas mixtas', desc: 'Combinación de pulpo y camarón.', price: 220, tags: [{ label: 'Sugerencia', type: 'suggestion' }] }
    ]
  },
  {
    id: 'cocteles',
    title: 'Cocteles',
    accent: 'fresh',
    note: 'Servidos en copa globo bien fríos.',
    items: [
      { name: 'Coctel de camarón grande', desc: 'Copa globo con camarón cocido y salsa coctelera.', price: 230, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Coctel de camarón mediano', desc: 'Copa mediana con camarón cocido y aguacate.', price: 205, tags: [] },
      { name: 'Coctel de pulpo grande', desc: 'Copa globo con pulpo suave y salsa de la casa.', price: 235, tags: [] },
      { name: 'Coctel de pulpo mediano', desc: 'Copa mediana de pulpo fresco.', price: 220, tags: [] },
      { name: 'Coctel campechano grande', desc: 'Camarón y pulpo en copa globo.', price: 230, tags: [] },
      { name: 'Coctel campechano mediano', desc: 'Camarón y pulpo en porción mediana.', price: 200, tags: [] },
      { name: 'Vuelve a la vida', desc: 'Mezcla especial de mariscos en copa globo.', price: 240, tags: [{ label: 'Sugerencia', type: 'suggestion' }] }
    ]
  },
  {
    id: 'camarones',
    title: 'Camarones',
    accent: 'default',
    note: 'Porción de 220g en crudo.',
    items: [
      { name: 'Camarones empanizados', weight: '220g', desc: 'Dorados y crujientes.', price: 260, tags: [] },
      { name: 'Camarones al ajillo', weight: '220g', desc: 'Con chile guajillo y ajo dorado.', price: 260, tags: [] },
      { name: 'Camarones a la mantequilla', weight: '220g', desc: 'Salteados en mantequilla fina.', price: 260, tags: [] },
      { name: 'Camarones a la plancha', weight: '220g', desc: 'Sazonados y sellados a la plancha.', price: 250, tags: [] },
      { name: 'Camarones para pelar', weight: '220g', desc: 'Cocidos al punto con limón y salsa.', price: 250, tags: [] },
      { name: 'Camarones al mojo de ajo', weight: '220g', desc: 'Clásico mojo de ajo de la casa.', price: 260, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Camarones a la diabla', weight: '220g', desc: 'En salsa roja picosita.', price: 270, tags: [] },
      { name: 'Camarones a la philadelphia', weight: '220g', desc: 'En cremosa salsa de queso philadelphia.', price: 320, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Camarones al chiltepín', weight: '220g', desc: 'Salseados con el toque de chiltepín.', price: 260, tags: [] },
      { name: 'Camarones al coco', weight: '220g', desc: 'Crujientes con cobertura de coco.', price: 270, tags: [] }
    ]
  },
  {
    id: 'caldos',
    title: 'Caldos',
    accent: 'default',
    note: 'Servidos bien calientes con limón y guarnición.',
    items: [
      { name: 'Sopa de mariscos', desc: 'Fondo rojo con mariscos mixtos.', price: 265, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Caldo de camarón', desc: 'Caldo casero con camarón fresco.', price: 240, tags: [] },
      { name: 'Caldo de robalo', desc: 'Preparado con posta de robalo.', price: 240, tags: [] },
      { name: 'Caldo de robalo con camarón', desc: 'Combinación sustanciosa de robalo y camarón.', price: 250, tags: [] },
      { name: 'Chilpachole de camarón', desc: 'Tradicional caldo espeso con toque de chile.', price: 260, tags: [] },
      { name: 'Chilpachole camarón-robalo', desc: 'Especialidad de la casa con camarón y robalo.', price: 260, tags: [] }
    ]
  },
  {
    id: 'mojarras-y-postas',
    title: 'Mojarras y Postas',
    accent: 'default',
    note: 'Mojarras de 800-900g (+30 min). En postas elige el gramaje en crudo.',
    items: [
      { name: 'Mojarra a la diabla', weight: '800-900g', desc: 'Bañada en salsa roja picante.', price: 280, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Mojarra a la mantequilla', weight: '800-900g', desc: 'Suave y aromática en mantequilla.', price: 280, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Mojarra al ajillo', weight: '800-900g', desc: 'Con ajo dorado y chile guajillo.', price: 280, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Mojarra al mojo de ajo', weight: '800-900g', desc: 'Receta tradicional de la casa.', price: 280, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Mojarra frita', weight: '800-900g', desc: 'Entera y bien doradita.', price: 260, tags: [{ label: 'Sugerencia', type: 'suggestion' }, { label: '30 min', type: 'time' }] },
      { name: 'Mojarra al chiltepín (salseada)', weight: '800-900g', desc: 'Salseada al momento con chiltepín.', price: 270, tags: [{ label: '30 min', type: 'time' }] },
      {
        name: 'Posta a la diabla o al chiltepín (salseada)',
        desc: 'Precio por gramo en crudo. Elige tu tamaño abajo.',
        sizes: [
          { label: '300-399g', price: 260 },
          { label: '400-499g', price: 330 },
          { label: '500-600g', price: 395 }
        ],
        tags: [{ label: 'Sugerencia', type: 'suggestion' }, { label: '30 min', type: 'time' }]
      },
      {
        name: 'Posta mantequilla, ajillo o mojo de ajo',
        desc: 'Precio por gramo en crudo.',
        sizes: [
          { label: '300-399g', price: 250 },
          { label: '400-499g', price: 320 },
          { label: '500-600g', price: 385 }
        ],
        tags: [{ label: '30 min', type: 'time' }]
      },
      {
        name: 'Posta frita',
        desc: 'Corte dorado y crujiente. Precio por gramo en crudo.',
        sizes: [
          { label: '300-399g', price: 240 },
          { label: '400-499g', price: 310 },
          { label: '500-600g', price: 375 }
        ],
        tags: [{ label: '30 min', type: 'time' }]
      }
    ]
  },
  {
    id: 'especialidades',
    title: 'Especialidades',
    accent: 'default',
    note: 'Platillos emblemáticos y sugeridos de El Camarón Dormido.',
    items: [
      { name: 'Molcajete de mariscos', desc: 'Abundante combinación servida en molcajete caliente.', price: 280, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Aguachile "Al Camarón Dormido"', desc: 'Alimento crudo en receta especial de la casa.', price: 240, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Aguachile Sinaloense', desc: 'Alimento crudo estilo Sinaloa.', price: 240, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Corte Mar y Tierra', desc: 'Combinación de corte a la parrilla y camarones.', price: 385, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Ceviche de camarón', desc: 'Alimento crudo curtido al momento.', price: 250, tags: [{ label: '30 min', type: 'time' }] },
      { name: 'Arroz a la tumbada', desc: 'Arroz caldoso tradicional con mariscos.', price: 255, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Tacos de camarón tempura', weight: '3 pzas', desc: 'Crujiente camarón tempura en tortilla.', price: 230, tags: [] },
      { name: 'Torre de mariscos', desc: 'Presentación especial para compartir.', price: 290, tags: [] }
    ]
  },
  {
    id: 'a-la-parrilla',
    title: 'A la Parrilla',
    accent: 'grill',
    note: 'Cortes de 350g, mojarras a la parrilla (800-900g) y pulpo por gramo.',
    items: [
      { name: 'Rib Eye', weight: '350g', desc: 'Corte jugoso asado a las brasas.', price: 320, tags: [] },
      { name: 'New York', weight: '350g', desc: 'Corte clásico a la parrilla.', price: 300, tags: [] },
      { name: 'Arrachera', weight: '350g', desc: 'Corte marinado suave al carbón.', price: 260, tags: [] },
      { name: 'Picaña', weight: '350g', desc: 'Corte brasileño sellado a las brasas.', price: 350, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Cecina de res', weight: '350g', desc: 'Servida con guarnición de la parrilla.', price: 260, tags: [] },
      { name: 'Mar y Tierra salsa amashito', weight: '350g', desc: 'Con toque picante tradicional de amashito.', price: 380, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Tiradito de Rib Eye salsa maracuyá', weight: '350g', desc: 'Nuestro platillo estrella con camarones y salsa de maracuyá.', price: 360, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Tiradito de New York salsa maracuyá', weight: '350g', desc: 'Corte New York bañado en salsa de maracuyá.', price: 360, tags: [] },
      { name: 'Mojarra zarandeada', weight: '800-900g', desc: 'Asada a la parrilla con adobo costeño.', price: 320, tags: [{ label: '35 min', type: 'time' }] },
      { name: 'Mojarra asada', weight: '800-900g', desc: 'A las brasas con sazón tradicional.', price: 230, tags: [{ label: '35 min', type: 'time' }] },
      {
        name: 'Pulpo a la parrilla (A la gallega)',
        desc: 'Costo por gramo en crudo. Elige tu porción.',
        sizes: [
          { label: '300-399g', price: 320 },
          { label: '400-499g', price: 395 },
          { label: '500-600g', price: 470 }
        ],
        tags: [{ label: 'Sugerencia', type: 'suggestion' }, { label: '35 min', type: 'time' }]
      },
      {
        name: 'Pulpo a la parrilla (Al chiltepín)',
        desc: 'Costo por gramo en crudo con toque de chiltepín.',
        sizes: [
          { label: '300-399g', price: 330 },
          { label: '400-499g', price: 405 },
          { label: '500-600g', price: 480 }
        ],
        tags: [{ label: '35 min', type: 'time' }]
      }
    ]
  },
  {
    id: 'menu-infantil',
    title: 'Menú Infantil',
    accent: 'default',
    note: 'Paquete Barquito incluye: barquito de cartón, bebida infantil, libro para colorear y crayolas.',
    items: [
      { name: 'Barquito nuggets de pollo', desc: 'Incluye barquito, bebida infantil, libro y crayolas.', price: 210, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Barquito Camarón', desc: 'Incluye barquito, bebida infantil, libro y crayolas.', price: 220, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Barquito Mini Burger', desc: 'Incluye barquito, bebida infantil, libro y crayolas.', price: 220, tags: [] },
      { name: 'Mini Hamburguesa', desc: 'Clásica mini burger infantil.', price: 210, tags: [] },
      { name: 'Papas a la francesa', desc: 'Crujientes papas doradas.', price: 85, tags: [] }
    ]
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    accent: 'fresh',
    note: 'Cervezas (355 ml), aguas naturales en copa (500 ml) o jarra (1.5 L) y refrescos.',
    items: [
      { name: 'Cervezas (Modelo, Victoria, Corona, Pacífico, Michelob Ultra, Negra Modelo)', weight: '355ml', desc: 'Modelo lata $45 · Todas las demás en botella $46.', price: 46, tags: [] },
      { name: 'Vaso preparado Michelada / Clamato', weight: 'Concentrado', desc: 'No incluye cerveza. Chelada $25 · Michelada $30 · Clamato $30.', price: 30, tags: [] },
      { name: 'Ojo rojo / Miche-clamato', weight: 'Concentrado', desc: 'No incluye cerveza. Miche-clamato $40 · Ojo rojo $65.', price: 40, tags: [] },
      { name: 'Jarra Especial (Maracuyá-fresa, Maracuyá-naranja o Naranja-fresa)', weight: '1.5L', desc: 'Combinación frutal fresca para la mesa.', price: 135, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Copa de Agua Natural o Especial', weight: '500ml', desc: 'Horchata, jamaica, naranja, limón, fresa-limón, maracuyá, naranjada o limonada.', price: 45, tags: [{ label: 'Fresco', type: 'fresh' }] },
      { name: 'Jarra de Agua Natural', weight: '1.5L', desc: 'Jamaica $110 · Horchata/Limón $120 · Fresa-limón/Maracuyá/Naranjada $130 · Naranja/Limonada $135.', price: 120, tags: [] },
      { name: 'Refrescos', weight: '355ml', desc: 'Sangría, Manzana, Orange Crush, Coca-Cola Light, Agua Mineral, Squirt $36 · Coca-Cola $38.', price: 36, tags: [] },
      { name: 'Agua Natural', weight: '500ml', desc: 'Botella bien fría.', price: 25, tags: [] }
    ]
  },
  {
    id: 'postres',
    title: 'Postres',
    accent: 'default',
    note: '¡Te cantamos las mañanitas y postre gratis para el cumpleañero!',
    items: [
      { name: 'Flan Napolitano', weight: 'Rebanada', desc: 'Cremoso flan casero con caramelo.', price: 59, tags: [{ label: 'Sugerencia', type: 'suggestion' }] },
      { name: 'Sundae', weight: '3 pzas helado', desc: 'Tres bolas de helado con jarabe.', price: 60, tags: [] },
      { name: 'Cheesecake', weight: 'Rebanada', desc: 'Rebanada suave y cremosa.', price: 70, tags: [] }
    ]
  }
];

let activeCategoryId = 'todas';
let searchQuery = '';
const selectedSizes = {};

const categoryTabsEl = document.getElementById('categoryTabs');
const menuContainerEl = document.getElementById('menuContainer');
const searchInputEl = document.getElementById('searchInput');
const clearSearchBtnEl = document.getElementById('clearSearchBtn');
const searchSummaryEl = document.getElementById('searchSummary');
const featuredBarquitoEl = document.getElementById('featuredBarquito');
const emptyStateEl = document.getElementById('emptyState');
const resetSearchBtnEl = document.getElementById('resetSearchBtn');

const dishSheetEl = document.getElementById('dishSheet');
const sheetCategoryEl = document.getElementById('sheetCategory');
const sheetTitleEl = document.getElementById('sheetTitle');
const sheetPriceEl = document.getElementById('sheetPrice');
const sheetWeightEl = document.getElementById('sheetWeight');
const sheetDescEl = document.getElementById('sheetDesc');
const sheetTagsEl = document.getElementById('sheetTags');
const sheetSizeBoxEl = document.getElementById('sheetSizeBox');
const sheetSizeButtonsEl = document.getElementById('sheetSizeButtons');
const closeDishSheetBtnEl = document.getElementById('closeDishSheetBtn');
const closeDishDoneBtnEl = document.getElementById('closeDishDoneBtn');
const tabPillIndicatorEl = document.getElementById('tabPillIndicator');
const scrollProgressBarEl = document.getElementById('scrollProgressBar');
const siteHeaderEl = document.querySelector('.site-header');
const heroPhotoEl = document.querySelector('.hero-photo');
const heroVisualEl = document.querySelector('.hero-visual-3d');

let lastTabIndex = 0;

const reviewsSheetEl = document.getElementById('reviewsSheet');
const openReviewsBtnEl = document.getElementById('openReviewsBtn');
const closeReviewsBtnEl = document.getElementById('closeReviewsBtn');
const cancelReviewsBtnEl = document.getElementById('cancelReviewsBtn');

function formatMXN(amount) {
  return `$${Number(amount).toLocaleString('es-MX')}`;
}

function normalizeText(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function getItemKey(categoryId, itemName) {
  return `${categoryId}:${itemName}`;
}

function renderTagsHtml(tags = []) {
  return tags
    .map((tag) => {
      const cls =
        tag.type === 'suggestion'
          ? 'tag-suggestion'
          : tag.type === 'season'
            ? 'tag-season'
            : tag.type === 'fresh'
              ? 'tag-fresh'
              : 'tag-time';
      return `<span class="tag ${cls}">${tag.label}</span>`;
    })
    .join('');
}

function moveTabIndicator(activeBtn) {
  if (!activeBtn || !tabPillIndicatorEl) return;
  const x = activeBtn.offsetLeft;
  const w = activeBtn.offsetWidth;
  tabPillIndicatorEl.style.width = `${w}px`;
  tabPillIndicatorEl.style.transform = `translateX(${x}px)`;
}

function renderTabs() {
  const tabs = [
    { id: 'todas', title: 'Toda la carta' },
    ...MENU_DATA.map((cat) => ({ id: cat.id, title: cat.title }))
  ];

  // Conserva la píldora deslizante
  categoryTabsEl.innerHTML = `<span class="tab-pill-indicator" id="tabPillIndicator" aria-hidden="true"></span>` +
    tabs
      .map(
        (tab) => `
      <button
        type="button"
        class="tab-btn ${activeCategoryId === tab.id ? 'is-active' : ''}"
        data-category="${tab.id}"
        aria-pressed="${activeCategoryId === tab.id}"
      >
        ${tab.title}
      </button>
    `
      )
      .join('');

  const pillEl = document.getElementById('tabPillIndicator');
  const syncPill = (btn) => {
    if (!pillEl || !btn) return;
    pillEl.style.width = `${btn.offsetWidth}px`;
    pillEl.style.transform = `translateX(${btn.offsetLeft}px)`;
  };

  const activeBtn = categoryTabsEl.querySelector('.tab-btn.is-active');
  requestAnimationFrame(() => syncPill(activeBtn));

  const buttons = Array.from(categoryTabsEl.querySelectorAll('.tab-btn'));
  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const directionClass = idx >= lastTabIndex ? 'slide-right' : 'slide-left';
      lastTabIndex = idx;
      activeCategoryId = btn.dataset.category;

      buttons.forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      syncPill(btn);
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

      menuContainerEl.classList.remove('slide-right', 'slide-left');
      void menuContainerEl.offsetWidth;
      menuContainerEl.classList.add(directionClass);
      renderMenu(true);

      if (activeCategoryId !== 'todas' && !searchQuery) {
        const target = document.getElementById(activeCategoryId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function openDishSheet(category, item) {
  const itemKey = getItemKey(category.id, item.name);
  const hasSizes = Array.isArray(item.sizes) && item.sizes.length > 0;
  const activeIdx = hasSizes ? selectedSizes[itemKey] ?? 0 : 0;

  sheetCategoryEl.textContent = category.title;
  sheetTitleEl.textContent = item.name;
  sheetDescEl.textContent = item.desc;
  sheetTagsEl.innerHTML = renderTagsHtml(item.tags || []);

  if (hasSizes) {
    const selected = item.sizes[activeIdx];
    currentSheetSelection = {
      key: `${itemKey}:${selected.label}`,
      name: item.name,
      variant: selected.label,
      price: selected.price
    };
    sheetPriceEl.textContent = formatMXN(selected.price);
    sheetWeightEl.textContent = `Peso en crudo: ${selected.label}`;
    sheetSizeBoxEl.hidden = false;

    sheetSizeButtonsEl.innerHTML = item.sizes
      .map(
        (size, idx) => `
        <button
          type="button"
          class="size-btn ${idx === activeIdx ? 'is-active' : ''}"
          data-sheet-size="${idx}"
        >
          ${size.label} · ${formatMXN(size.price)}
        </button>
      `
      )
      .join('');

    sheetSizeButtonsEl.querySelectorAll('[data-sheet-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sheetSize);
        selectedSizes[itemKey] = idx;
        const sizeObj = item.sizes[idx];
        currentSheetSelection = {
          key: `${itemKey}:${sizeObj.label}`,
          name: item.name,
          variant: sizeObj.label,
          price: sizeObj.price
        };
        sheetPriceEl.textContent = formatMXN(sizeObj.price);
        sheetWeightEl.textContent = `Peso en crudo: ${sizeObj.label}`;
        sheetSizeButtonsEl.querySelectorAll('[data-sheet-size]').forEach((b) => {
          b.classList.toggle('is-active', Number(b.dataset.sheetSize) === idx);
        });
        renderMenu(false);
      });
    });
  } else {
    currentSheetSelection = {
      key: itemKey,
      name: item.name,
      variant: item.weight || '',
      price: item.price
    };
    sheetPriceEl.textContent = formatMXN(item.price);
    sheetWeightEl.textContent = item.weight ? `Porción: ${item.weight}` : '';
    sheetSizeBoxEl.hidden = true;
    sheetSizeButtonsEl.innerHTML = '';
  }

  dishSheetEl.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDishSheet() {
  dishSheetEl.hidden = true;
  document.body.style.overflow = '';
}

function renderDishCard(category, item, cardIndex = 0, animate = true) {
  const itemKey = getItemKey(category.id, item.name);
  const hasSizes = Array.isArray(item.sizes) && item.sizes.length > 0;
  const activeIdx = hasSizes ? selectedSizes[itemKey] ?? 0 : 0;
  const displayPrice = hasSizes ? item.sizes[activeIdx].price : item.price;

  const weightMarkup = !hasSizes && item.weight ? `<span class="dish-weight">(${item.weight})</span>` : '';
  const tagsMarkup = item.tags?.length ? `<div class="dish-tags">${renderTagsHtml(item.tags)}</div>` : '';
  const revealClass = animate ? 'is-revealing' : '';
  const revealStyle = animate ? `style="--reveal-delay:${Math.min(cardIndex * 32, 320)}ms"` : '';

  const sizeMarkup = hasSizes
    ? `
      <div class="size-selector">
        ${item.sizes
      .map(
        (size, idx) => `
            <button
              type="button"
              class="size-btn ${idx === activeIdx ? 'is-active' : ''}"
              data-inline-size="${idx}"
              data-item-key="${itemKey}"
              data-price="${size.price}"
            >
              ${size.label}
            </button>
          `
      )
      .join('')}
      </div>
    `
    : '';

  return `
    <li class="dish-card ${revealClass}" ${revealStyle} data-open-sheet="${itemKey}" role="button" tabindex="0">
      <div class="dish-row">
        <div class="dish-info">
          <h3 class="dish-name">${item.name}${weightMarkup}</h3>
          <p class="dish-desc">${item.desc}</p>
          ${sizeMarkup}
          ${tagsMarkup}
        </div>
        <div class="dish-price-col">
          <div class="dish-price" data-price-display="${itemKey}">${formatMXN(displayPrice)}</div>
          <span class="dish-chevron">Ver ›</span>
        </div>
      </div>
    </li>
  `;
}

function renderMenu(animate = true) {
  const normalizedQuery = normalizeText(searchQuery.trim());
  const isSearching = normalizedQuery.length > 0;

  clearSearchBtnEl.hidden = !isSearching;
  featuredBarquitoEl.hidden =
    isSearching || (activeCategoryId !== 'todas' && activeCategoryId !== 'menu-infantil');

  let totalMatches = 0;
  let globalIdx = 0;

  const sectionsHtml = MENU_DATA.filter((category) => {
    if (isSearching) return true;
    return activeCategoryId === 'todas' || category.id === activeCategoryId;
  })
    .map((category) => {
      const filteredItems = isSearching
        ? category.items.filter((item) =>
          normalizeText(`${category.title} ${item.name} ${item.desc} ${item.weight || ''}`).includes(
            normalizedQuery
          )
        )
        : category.items;

      if (!filteredItems.length) return '';
      totalMatches += filteredItems.length;

      const accentClass =
        category.accent === 'grill' ? 'is-grill' : category.accent === 'fresh' ? 'is-fresh' : '';

      return `
        <section id="${category.id}" class="menu-section">
          <div class="section-header">
            <div class="section-title-group">
              <span class="section-accent-bar ${accentClass}" aria-hidden="true"></span>
              <h2 class="section-title">${category.title}</h2>
            </div>
            <span class="section-count">${filteredItems.length}</span>
          </div>
          ${category.note ? `<p class="section-note">${category.note}</p>` : ''}
          <ul class="dish-list">
            ${filteredItems.map((item) => renderDishCard(category, item, globalIdx++, animate)).join('')}
          </ul>
        </section>
      `;
    })
    .join('');

  menuContainerEl.innerHTML = sectionsHtml;

  if (isSearching) {
    searchSummaryEl.hidden = false;
    searchSummaryEl.textContent =
      totalMatches === 1
        ? `1 resultado para "${searchQuery.trim()}".`
        : `${totalMatches} resultados para "${searchQuery.trim()}".`;
  } else {
    searchSummaryEl.hidden = true;
  }

  emptyStateEl.hidden = totalMatches > 0;

  menuContainerEl.querySelectorAll('[data-inline-size]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const itemKey = btn.dataset.itemKey;
      const idx = Number(btn.dataset.inlineSize);
      const newPrice = Number(btn.dataset.price);
      selectedSizes[itemKey] = idx;
      const card = btn.closest('.dish-card');
      card.querySelectorAll('[data-inline-size]').forEach((sibling) => {
        sibling.classList.toggle('is-active', Number(sibling.dataset.inlineSize) === idx);
      });
      const priceEl = card.querySelector(`[data-price-display="${itemKey}"]`);
      if (priceEl) priceEl.textContent = formatMXN(newPrice);
    });
  });

  menuContainerEl.querySelectorAll('[data-open-sheet]').forEach((card) => {
    const triggerOpen = () => {
      const key = card.dataset.openSheet;
      const [categoryId, ...nameParts] = key.split(':');
      const itemName = nameParts.join(':');
      const category = MENU_DATA.find((c) => c.id === categoryId);
      const item = category?.items.find((i) => i.name === itemName);
      if (category && item) openDishSheet(category, item);
    };
    card.addEventListener('click', triggerOpen);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpen();
      }
    });
  });
}

searchInputEl.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

clearSearchBtnEl.addEventListener('click', () => {
  searchQuery = '';
  searchInputEl.value = '';
  searchInputEl.focus();
  renderMenu();
});

resetSearchBtnEl.addEventListener('click', () => {
  searchQuery = '';
  searchInputEl.value = '';
  activeCategoryId = 'todas';
  renderTabs();
  renderMenu();
});

document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategoryId = btn.dataset.jump;
    renderTabs();
    renderMenu();
    const target = document.getElementById(activeCategoryId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

closeDishSheetBtnEl.addEventListener('click', closeDishSheet);
closeDishDoneBtnEl.addEventListener('click', closeDishSheet);
dishSheetEl.addEventListener('click', (e) => {
  if (e.target === dishSheetEl) closeDishSheet();
});

/* Arrastre hacia abajo para cerrar cualquier Bottom Sheet */
function enableDragToDismiss(sheetEl, closeFn) {
  const panel = sheetEl.querySelector('.sheet-panel');
  if (!panel) return;
  let startY = 0;
  let currentY = 0;
  let dragging = false;

  panel.addEventListener('touchstart', (e) => {
    if (panel.scrollTop > 0) return;
    startY = e.touches[0].clientY;
    dragging = true;
    panel.style.transition = 'none';
  }, { passive: true });

  panel.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    currentY = Math.max(0, e.touches[0].clientY - startY);
    panel.style.transform = `translateY(${currentY}px)`;
  }, { passive: true });

  panel.addEventListener('touchend', () => {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = 'transform 0.22s ease';
    if (currentY > 90) {
      closeFn();
    }
    panel.style.transform = '';
    currentY = 0;
  });
}

enableDragToDismiss(dishSheetEl, closeDishSheet);
enableDragToDismiss(reviewsSheetEl, closeReviewsSheet);

/* Progreso de scroll + Header colapsable + Parallax sutil */
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
  if (scrollProgressBarEl) scrollProgressBarEl.style.width = `${pct}%`;

  if (siteHeaderEl) {
    siteHeaderEl.classList.toggle('is-scrolled', scrollTop > 40);
  }

  if (heroPhotoEl && scrollTop < 420) {
    heroPhotoEl.style.transform = `translateY(${scrollTop * 0.12}px) scale(1.04)`;
  }
}, { passive: true });

/* Quitar Skeleton Shimmer cuando carga la foto hero */
if (heroPhotoEl && heroVisualEl) {
  if (!heroPhotoEl.complete) {
    heroVisualEl.classList.add('is-loading');
    heroPhotoEl.addEventListener('load', () => heroVisualEl.classList.remove('is-loading'));
  }
}

openReviewsBtnEl.addEventListener('click', () => {
  reviewsSheetEl.hidden = false;
  document.body.style.overflow = 'hidden';
});

function closeReviewsSheet() {
  reviewsSheetEl.hidden = true;
  document.body.style.overflow = '';
}

closeReviewsBtnEl.addEventListener('click', closeReviewsSheet);
cancelReviewsBtnEl.addEventListener('click', closeReviewsSheet);
reviewsSheetEl.addEventListener('click', (e) => {
  if (e.target === reviewsSheetEl) closeReviewsSheet();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!dishSheetEl.hidden) closeDishSheet();
    if (!reviewsSheetEl.hidden) closeReviewsSheet();
  }
});

/* Splash intro con Ola Marina (solo 1 vez por sesión) */
(function runSplashIntro() {
  const splashEl = document.getElementById('splashIntro');
  if (!splashEl) return;

  const seenKey = 'camaron_intro_seen';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || sessionStorage.getItem(seenKey) === '1') {
    splashEl.classList.add('is-hidden');
    return;
  }

  sessionStorage.setItem(seenKey, '1');

  setTimeout(() => {
    splashEl.classList.add('is-leaving');
  }, 560);

  setTimeout(() => {
    splashEl.classList.add('is-hidden');
  }, 1220);
})();

renderTabs();
renderMenu();
