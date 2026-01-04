// Données des produits
const products = [
  {
    id: 1,
    name: "Smartphone Pro",
    category: "electronique",
    description: "Smartphone haut de gamme avec écran AMOLED 6.7 pouces, processeur octa-core et triple caméra 108MP. Autonomie exceptionnelle et charge rapide.",
    price: 899,
    oldPrice: 1099,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    badge: "new"
  },
  {
    id: 2,
    name: "Casque Audio Premium",
    category: "electronique",
    description: "Casque sans fil avec réduction de bruit active, autonomie de 30h et qualité audio Hi-Fi. Confort optimal pour les longues sessions.",
    price: 249,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    badge: "hot"
  },
  {
    id: 3,
    name: "Veste Design Moderne",
    category: "mode",
    description: "Veste élégante en coton bio avec coupe moderne et couleurs tendance. Parfaite pour toutes les saisons et occasions.",
    price: 129,
    oldPrice: 179,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
    badge: null
  },
  {
    id: 4,
    name: "Lampadaire Design",
    category: "maison",
    description: "Lampadaire moderne avec éclairage LED réglable et design minimaliste. S'intègre parfaitement dans tout intérieur contemporain.",
    price: 159,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
    badge: "new"
  },
  {
    id: 5,
    name: "Montre Sport Connectée",
    category: "sport",
    description: "Montre intelligente avec suivi GPS, moniteur cardiaque et résistance à l'eau. Idéale pour le sport et le quotidien.",
    price: 199,
    oldPrice: 249,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    badge: "hot"
  },
  {
    id: 6,
    name: "Sac à Dos Élégant",
    category: "mode",
    description: "Sac à dos premium en cuir véritable avec compartiments organisés. Style professionnel et fonctionnel pour tous les jours.",
    price: 179,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    badge: null
  }
];

let currentFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let searchTerm = '';

// Initialisation
function init() {
  renderProducts();
  updateStats();
  setupEventListeners();
  loadTheme();
}

// Rendu des produits
function renderProducts() {
  const gallery = document.getElementById('gallery');
  const filteredProducts = getFilteredProducts();
  
  gallery.innerHTML = '';

  if (filteredProducts.length === 0) {
    document.getElementById('emptyState').classList.add('active');
    return;
  }

  document.getElementById('emptyState').classList.remove('active');

  filteredProducts.forEach((product, index) => {
    const card = createProductCard(product);
    card.style.animationDelay = `${index * 0.1}s`;
    gallery.appendChild(card);
  });

  updateVisibleCount();
}

// Création d'une carte produit
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.category = product.category;
  card.dataset.name = product.name.toLowerCase();

  const isFavorite = favorites.includes(product.id);
  const badgeHTML = product.badge 
    ? `<div class="card-badge ${product.badge}">${product.badge === 'new' ? 'Nouveau' : 'Populaire'}</div>`
    : '';

  const oldPriceHTML = product.oldPrice 
    ? `<span class="old-price">${product.oldPrice}€</span>`
    : '';

  card.innerHTML = `
    <div class="card-image-wrapper">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      ${badgeHTML}
      <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
              onclick="toggleFavorite(${product.id})" 
              aria-label="Ajouter aux favoris">
        <svg viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </div>
    <div class="card-content">
      <div class="category">${getCategoryName(product.category)}</div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="card-footer">
        <div class="price">
          ${product.price}€
          ${oldPriceHTML}
        </div>
        <button onclick="openModal(${product.id})">Voir plus</button>
      </div>
    </div>
  `;

  return card;
}

// Obtenir le nom de la catégorie
function getCategoryName(category) {
  const names = {
    'electronique': 'Électronique',
    'mode': 'Mode',
    'maison': 'Maison',
    'sport': 'Sport'
  };
  return names[category] || category;
}

// Filtrer les produits
function getFilteredProducts() {
  return products.filter(product => {
    const matchesCategory = currentFilter === 'all' || product.category === currentFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

// Fonction de filtre
function filterProducts(category) {
  currentFilter = category;
  
  // Mise à jour des boutons actifs
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });

  renderProducts();
}

// Recherche
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProducts();
  });
}

// Toggle favoris
function toggleFavorite(productId) {
  const index = favorites.indexOf(productId);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(productId);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateStats();
  renderProducts();
}

// Ouvrir modal
function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  
  const oldPriceHTML = product.oldPrice 
    ? `<p style="text-decoration: line-through; color: var(--text-secondary); margin-bottom: 10px;">Ancien prix: ${product.oldPrice}€</p>`
    : '';

  modalBody.innerHTML = `
    <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 15px; margin-bottom: 20px;">
    <div class="category" style="margin-bottom: 10px;">${getCategoryName(product.category)}</div>
    <h2 style="font-size: 2rem; margin-bottom: 15px;">${product.name}</h2>
    <div class="price" style="font-size: 2rem; margin-bottom: 20px;">
      ${product.price}€
      ${product.oldPrice ? `<span class="old-price">${product.oldPrice}€</span>` : ''}
    </div>
    <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 30px;">
      ${product.description}
    </p>
    <button onclick="closeModal()" style="padding: 15px 30px; border: none; border-radius: 25px; background: var(--accent); color: white; cursor: pointer; font-weight: 600; font-size: 1rem;">
      Fermer
    </button>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Fermer modal
function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Fermer modal en cliquant à l'extérieur
document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') {
    closeModal();
  }
});

// Toggle thème
function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  document.getElementById('themeIcon').textContent = isDark ? '☀️' : '🌙';
}

// Charger le thème sauvegardé
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('themeIcon').textContent = '☀️';
  }
}

// Mise à jour des statistiques
function updateStats() {
  document.getElementById('totalProducts').textContent = products.length;
  document.getElementById('favoritesCount').textContent = favorites.length;
}

function updateVisibleCount() {
  const visible = document.querySelectorAll('.card:not(.hidden)').length;
  document.getElementById('visibleProducts').textContent = visible;
}

// Initialisation au chargement
init();

