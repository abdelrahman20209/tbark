//-----------------------فئات----------------------
const CATEGORIES = [
  { label: 'الكل',      value: 'all'       },
  { label: 'مشروبات',  value: 'مشروبات'   },
  { label: 'حلوى',     value: 'حلوى'      },
  { label: 'تسالي',    value: 'تسالي'     },
  { label: 'ألبان',    value: 'ألبان'     },
  { label: 'جبن',      value: 'جبن'       },
  { label: 'غيرها',    value: 'غيرها'     },
];
//---------------------انتهت الفئات----------------------

//-----------------عناصر----------------
const PRODUCTS = [
  {
    name:     'عصير برتقال طازج',
    image:    '../img/products/juice.jpg',
    price:    '25.00 جنيه',
    oldPrice: '35.00 جنيه',
    save:     18,
    category: 'مشروبات',
  },
  {
    name:     'مياه معدنية 1.5 لتر',
    image:    '../img/products/water.jpg',
    price:    '8.00 جنيه',
    oldPrice: '',
    save:     '',
    category: 'مشروبات',
  },
  {
    name:     'شيكولاتة بالحليب',
    image:    '../img/products/choco.jpg',
    price:    '18.00 جنيه',
    oldPrice: '22.00 جنيه',
    save:     '',
    category: 'حلوى',
  },
  {
    name:     'شيبسي مشكّل',
    image:    '../img/products/chips.jpg',
    price:    '12.00 جنيه',
    oldPrice: '',
    save:     '50',
    category: 'تسالي',
  },
  {
    name:     'جبن أبيض 500 جم',
    image:    '../img/products/cheese.jpg',
    price:    '45.00 جنيه',
    oldPrice: '55.00 جنيه',
    save:     20,
    category: 'جبن',
  },
];
//----------------------------------انتهت العناصر-----------------------------------


let activeCategory = 'all';

function buildFilters() {
  const bar = document.getElementById('filterBar');
  CATEGORIES.forEach((cat, i) => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat.value === 'all' ? ' active' : '');
    btn.textContent = cat.label;
    btn.style.animationDelay = (i * 0.06) + 's';
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = cat.value;
      renderProducts();
    });
    bar.appendChild(btn);
  });
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const noRes = document.getElementById('noResults');
  grid.innerHTML = '';

  const filtered = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  if (filtered.length === 0) {
    noRes.classList.remove('hidden');
    return;
  }
  noRes.classList.add('hidden');

  filtered.forEach((product, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.08) + 's';

    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%231a1710%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22%23c9a84c%22 font-size=%2228%22 text-anchor=%22middle%22 x=%22100%22 y=%22108%22%3E%u25C8%3C/text%3E%3C/svg%3E'" />
        <span class="card-badge">${product.category}</span>
      </div>
      <div class="card-body">
        <div class="card-name">${product.name}</div>
        <div class="card-pricing">
          <span class="price-new">${product.price}</span>
          ${product.oldPrice ? `<span class="price-old">${product.oldPrice}</span>` : ''}
          ${product.save ? `<span class="price-save">وفّر ${product.save}%</span>` : ''}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

buildFilters();
renderProducts();