// Simple front-end interactions for The Golden Guide
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Tabs
let selectedType = 'assisted_living';
const tabContainer = document.getElementById('categoryTabs');
if (tabContainer) {
  tabContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    [...tabContainer.querySelectorAll('.tab')].forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedType = btn.dataset.type;
  });
}

// Search -> redirect to results with params
const form = document.getElementById('searchForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('q').value.trim();
    if (!q) return;
    const url = new URL('results.html', window.location.href);
    url.searchParams.set('q', q);
    url.searchParams.set('type', selectedType);
    window.location.href = url.toString();
  });
}

// Demo trending cards (static placeholders)
const trending = [
  {
    title: "Oak Meadow Assisted Living",
    city: "Pelham, AL",
    price: "$3,250/mo",
    beds: "Studio–2BR",
    sqft: "Varies",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    tag: "Popular this week"
  },
  {
    title: "Riverbend Skilled Nursing",
    city: "Hoover, AL",
    price: "Medicare/Medicaid",
    beds: "120 beds",
    sqft: "SNF",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop",
    tag: "Quality care"
  },
  {
    title: "Cahaba Independent Living",
    city: "Birmingham, AL",
    price: "$2,150/mo",
    beds: "1–2BR",
    sqft: "55+",
    img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200&auto=format&fit=crop",
    tag: "Tour today"
  },
  {
    title: "Shades Creek Retirement",
    city: "Homewood, AL",
    price: "$3,100/mo",
    beds: "1–2BR",
    sqft: "55+",
    img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1200&auto=format&fit=crop",
    tag: "New listing"
  }
];

const grid = document.getElementById('trendingGrid');
if (grid){
  grid.innerHTML = trending.map(item => `
    <article class="card">
      <div style="position:relative">
        <span class="badge">${item.tag}</span>
        <img loading="lazy" src="${item.img}" alt="${item.title}" />
      </div>
      <div class="card-body">
        <div class="price">${item.price}</div>
        <div class="meta">${item.beds} • ${item.city}</div>
        <div>${item.title}</div>
      </div>
      <div class="card-footer">Open 7 days • Call to schedule a tour</div>
    </article>
  `).join('');
}
