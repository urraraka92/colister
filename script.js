"use strict";

// =============================================
// COLIVRER — CATALOGUE
// Prix indicatifs pour une maquette de démonstration
// =============================================

const products = [
  // MANGAS
  {id:1,name:"One Piece — tome manga",category:"Manga",price:7.2,emoji:"🏴‍☠️",tag:"CULTE",tagType:"popular",rating:4.9,reviews:1204,description:"L'aventure de Luffy et son équipage"},
  {id:2,name:"Dragon Ball — tome manga",category:"Manga",price:7.2,emoji:"🐉",tag:"",rating:4.8,reviews:834,description:"Retrouvez Goku et ses amis"},
  {id:3,name:"Demon Slayer — tome manga",category:"Manga",price:7.3,emoji:"⚔️",tag:"POPULAIRE",tagType:"popular",rating:4.8,reviews:712,description:"Une saga intense et captivante"},
  {id:4,name:"Naruto — tome manga",category:"Manga",price:7.2,emoji:"🍥",tag:"",rating:4.8,reviews:936,description:"Le parcours d'un ninja légendaire"},
  {id:5,name:"Jujutsu Kaisen — tome",category:"Manga",price:7.3,emoji:"👹",tag:"TENDANCE",tagType:"new",rating:4.7,reviews:483,description:"Action et surnaturel"},
  {id:6,name:"Fairy Tail — tome manga",category:"Manga",price:7.2,emoji:"🔥",tag:"COUP DE CŒUR",tagType:"new",rating:4.8,reviews:624,description:"Natsu, Lucy et la guilde Fairy Tail"},
  {id:7,name:"Fairy Tail — coffret collection",category:"Manga",price:39.9,emoji:"📚",tag:"COLLECTION",tagType:"popular",rating:4.7,reviews:186,description:"Un coffret pour les fans de la série"},
  {id:8,name:"Bleach — tome manga",category:"Manga",price:7.2,emoji:"⚔️",tag:"",rating:4.8,reviews:480,description:"Ichigo et les Shinigami"},
  {id:9,name:"Attack on Titan — tome",category:"Manga",price:7.5,emoji:"🧱",tag:"CULTE",tagType:"popular",rating:4.8,reviews:690,description:"Une aventure pleine de mystères"},
  {id:10,name:"My Hero Academia — tome",category:"Manga",price:7.2,emoji:"💥",tag:"",rating:4.7,reviews:375,description:"L'histoire de jeunes héros"},
  {id:11,name:"Hunter x Hunter — tome",category:"Manga",price:7.2,emoji:"🃏",tag:"",rating:4.8,reviews:352,description:"Une quête pleine de surprises"},
  {id:12,name:"Death Note — tome manga",category:"Manga",price:7.5,emoji:"📓",tag:"CULTE",tagType:"popular",rating:4.9,reviews:811,description:"Un thriller psychologique célèbre"},
  {id:13,name:"Spy x Family — tome",category:"Manga",price:7.2,emoji:"🕵️",tag:"",rating:4.7,reviews:298,description:"Espionnage, humour et famille"},
  {id:14,name:"Tokyo Revengers — tome",category:"Manga",price:7.3,emoji:"🏍️",tag:"",rating:4.6,reviews:264,description:"Voyages dans le temps et gangs"},
  {id:15,name:"Chainsaw Man — tome",category:"Manga",price:7.3,emoji:"🪚",tag:"",rating:4.7,reviews:422,description:"Un manga d'action déjanté"},
  {id:16,name:"Black Clover — tome",category:"Manga",price:7.2,emoji:"🍀",tag:"",rating:4.6,reviews:237,description:"Un jeune héros rêve de magie"},
  {id:17,name:"Blue Lock — tome manga",category:"Manga",price:7.3,emoji:"⚽",tag:"TENDANCE",tagType:"new",rating:4.7,reviews:318,description:"Le football version compétition"},
  {id:18,name:"Haikyu!! — tome manga",category:"Manga",price:7.2,emoji:"🏐",tag:"",rating:4.8,reviews:305,description:"Le volley-ball et l'esprit d'équipe"},
  {id:19,name:"Dr. Stone — tome manga",category:"Manga",price:7.2,emoji:"🧪",tag:"",rating:4.6,reviews:183,description:"La science au cœur de l'aventure"},
  {id:20,name:"Fullmetal Alchemist — tome",category:"Manga",price:7.5,emoji:"⚗️",tag:"CLASSIQUE",tagType:"popular",rating:4.9,reviews:537,description:"Alchimie et fraternité"},
  {id:21,name:"Boruto — tome manga",category:"Manga",price:7.2,emoji:"🍃",tag:"",rating:4.5,reviews:209,description:"La nouvelle génération de ninjas"},
  {id:22,name:"The Promised Neverland — tome",category:"Manga",price:7.2,emoji:"🌙",tag:"",rating:4.7,reviews:319,description:"Un mystère au cœur d'un orphelinat"},
  {id:23,name:"Sakamoto Days — tome",category:"Manga",price:7.3,emoji:"🥷",tag:"NOUVEAUTÉ",tagType:"new",rating:4.7,reviews:215,description:"Action et humour explosifs"},
  {id:24,name:"Frieren — tome manga",category:"Manga",price:7.5,emoji:"🪄",tag:"",rating:4.8,reviews:198,description:"Un voyage fantastique et émouvant"},
  {id:25,name:"Solo Leveling — tome",category:"Manga",price:9.9,emoji:"👾",tag:"POPULAIRE",tagType:"popular",rating:4.8,reviews:560,description:"Un héros qui devient plus puissant"},
  {id:26,name:"Berserk — tome manga",category:"Manga",price:7.9,emoji:"🗡️",tag:"CLASSIQUE",tagType:"popular",rating:4.8,reviews:472,description:"Une épopée de dark fantasy"},
  {id:27,name:"Les Carnets de l'Apothicaire",category:"Manga",price:7.5,emoji:"🌿",tag:"",rating:4.7,reviews:252,description:"Mystères et intrigues au palais"},
  {id:28,name:"Vinland Saga — tome",category:"Manga",price:7.9,emoji:"🛡️",tag:"",rating:4.8,reviews:284,description:"Une grande aventure historique"},
  {id:29,name:"Figurine anime de collection",category:"Jouets",price:34.9,emoji:"🧙",tag:"COLLECTION",tagType:"new",rating:4.6,reviews:178,description:"Une pièce décorative pour les fans"},

  // MAISON ET MÉNAGE
  {id:30,name:"Aspirateur balai sans fil",category:"Maison",price:89.9,oldPrice:119.9,emoji:"🧹",tag:"BON PLAN",tagType:"popular",rating:4.6,reviews:328,description:"Léger et pratique pour les sols"},
  {id:31,name:"Robot aspirateur compact",category:"Maison",price:129.9,oldPrice:159.9,emoji:"🤖",tag:"POPULAIRE",tagType:"popular",rating:4.7,reviews:512,description:"Pour le nettoyage quotidien"},
  {id:32,name:"Aspirateur traîneau compact",category:"Maison",price:69.9,emoji:"🌀",tag:"",rating:4.5,reviews:197,description:"Pour l'entretien régulier des sols"},
  {id:33,name:"Nettoyeur vapeur multifonction",category:"Maison",price:79.9,oldPrice:99.9,emoji:"💨",tag:"BON PLAN",tagType:"popular",rating:4.4,reviews:162,description:"Un appareil pratique pour la maison"},
  {id:34,name:"Balai spray avec réservoir",category:"Maison",price:19.9,emoji:"🧽",tag:"",rating:4.4,reviews:86,description:"Nettoyez sans vous encombrer"},
  {id:35,name:"Balai microfibre avec seau",category:"Maison",price:24.9,emoji:"🪣",tag:"",rating:4.3,reviews:146,description:"Pour laver les sols facilement"},
  {id:36,name:"Kit de chiffons microfibres",category:"Maison",price:9.9,emoji:"🧽",tag:"PETIT PRIX",rating:4.5,reviews:392,description:"Pour les surfaces et les vitres"},
  {id:37,name:"Brosse électrique de nettoyage",category:"Maison",price:29.9,emoji:"🪥",tag:"",rating:4.4,reviews:128,description:"Pour les joints et les recoins"},
  {id:38,name:"Organisateurs de tiroirs",category:"Maison",price:14.5,emoji:"🗄️",tag:"",rating:4.5,reviews:174,description:"Des rangements bien ordonnés"},
  {id:39,name:"Boîtes de rangement empilables",category:"Maison",price:24.9,oldPrice:29.9,emoji:"📦",tag:"BON PLAN",tagType:"popular",rating:4.5,reviews:209,description:"Gagnez de la place chez vous"},
  {id:40,name:"Diffuseur d'huiles essentielles",category:"Maison",price:27.9,emoji:"🌿",tag:"",rating:4.3,reviews:143,description:"Une ambiance douce et parfumée"},
  {id:41,name:"Lampe de bureau LED",category:"Maison",price:29.9,emoji:"💡",tag:"",rating:4.4,reviews:246,description:"Éclairage réglable et moderne"},
  {id:42,name:"Cafetière à piston",category:"Maison",price:24.9,emoji:"☕",tag:"",rating:4.6,reviews:311,description:"Le café simplement préparé"},
  {id:43,name:"Égouttoir à vaisselle compact",category:"Maison",price:22.9,emoji:"🍽️",tag:"",rating:4.4,reviews:175,description:"Organisez l'espace près de l'évier"},
  {id:44,name:"Poubelle à ouverture pédale",category:"Maison",price:34.9,emoji:"🗑️",tag:"",rating:4.3,reviews:203,description:"Un accessoire pratique pour la cuisine"},
  {id:45,name:"Boîtes de conservation alimentaire",category:"Maison",price:19.9,emoji:"🥣",tag:"",rating:4.6,reviews:427,description:"Rangez vos aliments proprement"},
  {id:46,name:"Organisateur sous évier",category:"Maison",price:18.9,emoji:"🧴",tag:"",rating:4.5,reviews:248,description:"Optimisez l'espace de rangement"},
  {id:47,name:"Séchoir à linge pliable",category:"Maison",price:39.9,emoji:"👕",tag:"",rating:4.4,reviews:321,description:"Un séchoir pratique et peu encombrant"},
  {id:48,name:"Fer à repasser vapeur",category:"Maison",price:32.9,emoji:"👔",tag:"",rating:4.5,reviews:274,description:"Pour un linge soigné au quotidien"},
  {id:49,name:"Aspirateur à main sans fil",category:"Maison",price:39.9,emoji:"🌀",tag:"",rating:4.3,reviews:191,description:"Pour les miettes et les petits espaces"},
  {id:50,name:"Balai à vitres télescopique",category:"Maison",price:16.9,emoji:"🪟",tag:"",rating:4.3,reviews:152,description:"Pour nettoyer les vitres"},
  {id:51,name:"Plumeau dépoussiérant",category:"Maison",price:8.9,emoji:"🪶",tag:"PETIT PRIX",rating:4.4,reviews:187,description:"Pour atteindre les surfaces difficiles"},
  {id:52,name:"Panier à linge pliable",category:"Maison",price:17.9,emoji:"🧺",tag:"",rating:4.4,reviews:219,description:"Pratique pour organiser le linge"},
  {id:53,name:"Tapis d'entrée absorbant",category:"Maison",price:14.9,emoji:"🚪",tag:"",rating:4.4,reviews:164,description:"Gardez l'entrée plus propre"},
  {id:54,name:"Raclette de douche",category:"Maison",price:9.9,emoji:"🚿",tag:"PETIT PRIX",rating:4.5,reviews:193,description:"Pour les parois et les vitres"},
  {id:55,name:"Étagère de salle de bain",category:"Maison",price:26.9,emoji:"🧴",tag:"",rating:4.4,reviews:172,description:"Rangez vos produits de toilette"},
  {id:56,name:"Set de brosses de nettoyage",category:"Maison",price:12.9,emoji:"🧹",tag:"",rating:4.4,reviews:205,description:"Plusieurs brosses pour le ménage"},
  {id:57,name:"Paniers de rangement maison",category:"Maison",price:21.9,emoji:"🧺",tag:"",rating:4.5,reviews:288,description:"Pour organiser chaque pièce"},
  {id:58,name:"Boîte à outils domestique",category:"Maison",price:29.9,emoji:"🧰",tag:"",rating:4.6,reviews:248,description:"Les outils utiles pour la maison"},

  // APPLE ET INFORMATIQUE
  {id:59,name:"Apple MacBook Air",category:"Informatique",price:1099,emoji:"💻",tag:"APPLE",tagType:"new",rating:4.8,reviews:540,description:"Ordinateur portable fin et léger"},
  {id:60,name:"Apple MacBook Pro",category:"Informatique",price:1999,emoji:"💻",tag:"APPLE",tagType:"new",rating:4.9,reviews:428,description:"Pour les tâches informatiques exigeantes"},
  {id:61,name:"Apple iMac",category:"Informatique",price:1499,emoji:"🖥️",tag:"APPLE",tagType:"new",rating:4.8,reviews:315,description:"Ordinateur de bureau tout-en-un"},
  {id:62,name:"Apple Mac mini",category:"Informatique",price:699,emoji:"🖥️",tag:"APPLE",tagType:"new",rating:4.7,reviews:286,description:"Un ordinateur de bureau compact"},
  {id:63,name:"Apple Magic Keyboard",category:"Informatique",price:119,emoji:"⌨️",tag:"APPLE",tagType:"popular",rating:4.6,reviews:394,description:"Clavier sans fil au design épuré"},
  {id:64,name:"Apple Magic Keyboard avec Touch ID",category:"Informatique",price:169,emoji:"⌨️",tag:"APPLE",tagType:"new",rating:4.7,reviews:267,description:"Touch ID sur les Mac compatibles"},
  {id:65,name:"Apple Magic Mouse",category:"Informatique",price:85,emoji:"🖱️",tag:"APPLE",tagType:"popular",rating:4.4,reviews:362,description:"Souris sans fil au design minimaliste"},
  {id:66,name:"Apple Magic Trackpad",category:"Informatique",price:149,emoji:"🖲️",tag:"APPLE",tagType:"new",rating:4.6,reviews:184,description:"Surface tactile avec gestes multipoints"},
  {id:67,name:"Apple Studio Display",category:"Informatique",price:1799,emoji:"🖥️",tag:"APPLE",tagType:"new",rating:4.7,reviews:149,description:"Un écran pour un espace de travail haut de gamme"},
  {id:68,name:"Hub USB-C pour MacBook",category:"Informatique",price:39.9,emoji:"🔌",tag:"ACCESSOIRE",rating:4.4,reviews:386,description:"Connectez vos périphériques compatibles"},
  {id:69,name:"Ordinateur portable polyvalent",category:"Informatique",price:599,emoji:"💻",tag:"BON PLAN",tagType:"popular",rating:4.5,reviews:416,description:"Pour le travail, les études et le web"},
  {id:70,name:"Clavier et souris sans fil",category:"Informatique",price:34.9,emoji:"⌨️",tag:"",rating:4.4,reviews:533,description:"Un ensemble pratique pour le bureau"},
  {id:71,name:"Clavier mécanique RGB",category:"Informatique",price:69.9,emoji:"🌈",tag:"GAMING",tagType:"new",rating:4.6,reviews:372,description:"Un clavier lumineux pour jouer et travailler"},
  {id:72,name:"Écran PC 27 pouces",category:"Informatique",price:189,emoji:"🖥️",tag:"",rating:4.5,reviews:291,description:"Un grand écran pour votre bureau"},
  {id:73,name:"Webcam Full HD",category:"Informatique",price:49.9,emoji:"📷",tag:"",rating:4.4,reviews:264,description:"Pour les appels vidéo et les réunions"},
  {id:74,name:"Support réglable pour ordinateur",category:"Informatique",price:29.9,emoji:"💻",tag:"",rating:4.5,reviews:341,description:"Rehaussez votre ordinateur portable"},

  // HIGH-TECH
  {id:75,name:"Écouteurs sans fil",category:"Tech",price:49.9,emoji:"🎧",tag:"",rating:4.6,reviews:1284,description:"Écoutez votre musique partout"},
  {id:76,name:"Casque à réduction de bruit",category:"Tech",price:129.9,emoji:"🎧",tag:"POPULAIRE",tagType:"popular",rating:4.8,reviews:842,description:"Pour écouter votre musique"},
  {id:77,name:"Liseuse électronique",category:"Tech",price:159.9,emoji:"📖",tag:"",rating:4.7,reviews:652,description:"Vos lectures partout avec vous"},
  {id:78,name:"Enceinte Bluetooth portable",category:"Tech",price:59.9,emoji:"🔊",tag:"",rating:4.7,reviews:734,description:"Votre musique à la maison ou dehors"},
  {id:79,name:"Chargeur USB-C",category:"Tech",price:19.9,emoji:"🔌",tag:"",rating:4.4,reviews:321,description:"Un accessoire de recharge compatible"},
  {id:80,name:"Batterie externe",category:"Tech",price:29.9,emoji:"🔋",tag:"",rating:4.5,reviews:416,description:"Une réserve d'énergie en déplacement"},

  // MUSIQUE
  {id:81,name:"Guitare acoustique débutant",category:"Musique",price:89.9,emoji:"🎸",tag:"BON PLAN",tagType:"popular",rating:4.5,reviews:203,description:"Pour apprendre et jouer à la maison"},
  {id:82,name:"Clavier électronique 61 touches",category:"Musique",price:119.9,emoji:"🎹",tag:"",rating:4.4,reviews:167,description:"Un clavier polyvalent pour débuter"},
  {id:83,name:"Ukulélé soprano",category:"Musique",price:34.9,emoji:"🪕",tag:"PETIT PRIX",rating:4.5,reviews:292,description:"Compact, léger et facile à emporter"},
  {id:84,name:"Casque audio de studio",category:"Musique",price:79.9,emoji:"🎧",tag:"",rating:4.6,reviews:221,description:"Pour écouter et travailler le son"},

  // JEUX ET CONSTRUCTION
  {id:85,name:"Boîte de briques LEGO créatives",category:"Jouets",price:29.99,emoji:"🧱",tag:"",rating:4.8,reviews:781,description:"Des briques pour construire à l'infini"},
  {id:86,name:"Kapla — boîte de planchettes",category:"Jouets",price:39.9,emoji:"🪵",tag:"JEU CRÉATIF",tagType:"popular",rating:4.7,reviews:328,description:"Construisez sans colle ni fixation"},
  {id:87,name:"Puzzle 1000 pièces",category:"Jouets",price:18.9,emoji:"🧩",tag:"",rating:4.5,reviews:203,description:"Un défi relaxant pour les amateurs de puzzles"},
  {id:88,name:"Jeu de construction créatif",category:"Jouets",price:24.9,emoji:"🏗️",tag:"",rating:4.6,reviews:218,description:"Imaginez et construisez vos créations"},

  // MOBILIER
  {id:89,name:"Armoire de rangement 2 portes",category:"Mobilier",price:149.9,emoji:"🚪",tag:"MAISON",tagType:"popular",rating:4.3,reviews:145,description:"Un rangement pratique pour la maison"},
  {id:90,name:"Étagère de rangement modulable",category:"Mobilier",price:49.9,emoji:"🗄️",tag:"",rating:4.5,reviews:274,description:"Organisez livres, accessoires et objets"},
  {id:91,name:"Bureau compact",category:"Mobilier",price:89.9,emoji:"🪑",tag:"",rating:4.4,reviews:192,description:"Un espace de travail à la maison"},
  {id:92,name:"Lampe de chevet moderne",category:"Mobilier",price:24.9,emoji:"💡",tag:"",rating:4.5,reviews:238,description:"Un éclairage doux pour votre chambre"},

  // ACCESSOIRES
  {id:93,name:"Sac à dos pour tous les jours",category:"Accessoires",price:54.95,emoji:"🎒",tag:"",rating:4.6,reviews:915,description:"Un classique pratique au quotidien"},
  {id:94,name:"Gourde réutilisable",category:"Accessoires",price:16.9,emoji:"🥤",tag:"",rating:4.5,reviews:382,description:"Emportez votre boisson partout"}
];

// =============================================
// ÉTAT DE LA BOUTIQUE
// =============================================

let activeCategory = "Tous";
let searchQuery = "";
let sortMode = "featured";
let cart = {};
let favorites = new Set();
let toastTimer;

const euro = value => value.toLocaleString("fr-FR", {
  style: "currency",
  currency: "EUR"
});

const $ = selector => document.querySelector(selector);

const grid = $("#productGrid");
const cartItems = $("#cartItems");
const drawer = $("#drawer");
const overlay = $("#overlay");

// =============================================
// CATÉGORIES ET RECHERCHE
// =============================================

function categoryLabel(category) {
  const labels = {
    Manga: "Mangas & culture",
    Maison: "Maison & ménage",
    Informatique: "Apple & informatique",
    Tech: "High-tech",
    Musique: "Instruments de musique",
    Jouets: "Jeux & construction",
    Mobilier: "Mobilier",
    Accessoires: "Accessoires"
  };

  return labels[category] || category;
}

function getFilteredProducts() {
  let result = products.filter(product => {
    const matchesCategory =
      activeCategory === "Tous" ||
      product.category === activeCategory;

    const searchable = [
      product.name,
      product.category,
      product.description,
      product.tag || ""
    ].join(" ").toLocaleLowerCase("fr");

    return matchesCategory &&
      searchable.includes(searchQuery.toLocaleLowerCase("fr"));
  });

  if (sortMode === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortMode === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }

  return result;
}

// =============================================
// PHOTOGRAPHIES DES PRODUITS
// Images d'illustration par catégorie
// =============================================

const productImages = {
  Manga: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=700&q=82",
  Maison: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=82",
  Informatique: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=82",
  Tech: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=82",
  Musique: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=700&q=82",
  Jouets: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=82",
  Mobilier: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=82",
  Accessoires: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=82"
};

function getProductImage(product) {
  return productImages[product.category] || "";
}

// =============================================
// AFFICHAGE DES PRODUITS
// =============================================

function renderProducts() {
  const shown = getFilteredProducts();

  $("#resultCount").textContent =
    `${shown.length} produit${shown.length !== 1 ? "s" : ""} trouvé${shown.length !== 1 ? "s" : ""}`;

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === activeCategory
    );
  });

  if (shown.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div style="font-size:38px">🔎</div>
        <strong>Aucun produit trouvé</strong>
        Essayez un autre mot-clé ou une autre catégorie.
      </div>`;
    return;
  }

  grid.innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-visual">
        <img
          class="product-image"
          src="${getProductImage(product)}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.hidden=true;this.nextElementSibling.hidden=false">

        <span class="product-emoji-fallback" hidden aria-hidden="true">
          ${product.emoji}
        </span>

        ${product.tag ? `
          <span class="product-tag ${product.tagType ? `tag-${product.tagType}` : ""}">
            ${product.tag}
          </span>` : ""}

        <button
          class="favorite-button ${favorites.has(product.id) ? "active" : ""}"
          data-favorite="${product.id}"
          aria-label="${favorites.has(product.id) ? "Retirer des favoris" : "Ajouter aux favoris"}"
          aria-pressed="${favorites.has(product.id)}">
          ${favorites.has(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <div class="product-category">${categoryLabel(product.category)}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-price-line">
          <strong class="product-price">${euro(product.price)}</strong>
          ${product.oldPrice ? `<span class="product-old-price">${euro(product.oldPrice)}</span>` : ""}
        </div>

        <button class="add-button" data-add="${product.id}">
          <span>＋</span> Ajouter au panier
        </button>
      </div>
    </article>
  `).join("");
}// =============================================
// FAVORIS
// =============================================

function toggleFavorite(productId) {
  if (favorites.has(productId)) {
    favorites.delete(productId);
    showToast("Produit retiré des favoris");
  } else {
    favorites.add(productId);
    showToast("Produit ajouté aux favoris ♥");
  }

  saveLocalData();
  renderProducts();
}

// =============================================
// PANIER
// =============================================

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  if (!cart[productId]) {
    cart[productId] = 0;
  }

  cart[productId] += 1;

  saveLocalData();
  renderCart();
  showToast(`${product.name} ajouté au panier`);
}

function changeQuantity(productId, change) {
  if (!cart[productId]) return;

  cart[productId] += change;

  if (cart[productId] <= 0) {
    delete cart[productId];
  }

  saveLocalData();
  renderCart();
}

function removeFromCart(productId) {
  if (!cart[productId]) return;

  delete cart[productId];

  saveLocalData();
  renderCart();
  showToast("Produit retiré du panier");
}

function getCartProducts() {
  return Object.entries(cart)
    .map(([id, quantity]) => {
      const product = products.find(item => item.id === Number(id));

      if (!product) return null;

      return {
        ...product,
        quantity
      };
    })
    .filter(Boolean);
}

function getCartCount() {
  return Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );
}

function getCartTotal() {
  return getCartProducts().reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
}

// =============================================
// AFFICHAGE DU PANIER
// =============================================

function renderCart() {
  const items = getCartProducts();
  const count = getCartCount();
  const total = getCartTotal();

  $("#cartCount").textContent = count;
  $("#cartTitleCount").textContent = `(${count})`;
  $("#subtotal").textContent = euro(total);

  if (items.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <strong>Votre panier est vide</strong>
        <p>Ajoutez vos produits préférés pour les retrouver ici.</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = items.map(product => `
      <article class="cart-row">
        <div class="cart-thumb">
          <span>${product.emoji}</span>
        </div>

        <div>
          <strong>${product.name}</strong>
          <small>${euro(product.price)} l'unité</small>

          <div class="quantity-controls">
            <button
              type="button"
              data-quantity="${product.id}"
              data-change="-1"
              aria-label="Retirer une unité">−</button>

            <span>${product.quantity}</span>

            <button
              type="button"
              data-quantity="${product.id}"
              data-change="1"
              aria-label="Ajouter une unité">+</button>
          </div>
        </div>

        <div>
          <div class="cart-row-price">
            ${euro(product.price * product.quantity)}
          </div>

          <button
            class="remove-item"
            type="button"
            data-remove="${product.id}"
            aria-label="Supprimer ${product.name}">
            ×
          </button>
        </div>
      </article>
    `).join("");
  }

  // Barre de progression de livraison indicative
  const progress = Math.min((total / 50) * 100, 100);

  $("#shippingProgress").style.width = `${progress}%`;

  if (total === 0) {
    $("#shippingText").textContent =
      "Ajoutez un produit pour commencer.";
  } else if (total >= 50) {
    $("#shippingText").textContent =
      "Bravo ! Le seuil indicatif de livraison offerte est atteint.";
  } else {
    $("#shippingText").textContent =
      `Plus que ${euro(50 - total)} pour atteindre le seuil indicatif de 50 €.`;
  }
}

// =============================================
// OUVERTURE ET FERMETURE DU PANIER
// =============================================

function openCart() {
  drawer.classList.add("open");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

// =============================================
// NOTIFICATIONS
// =============================================

function showToast(message) {
  const toast = $("#toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// =============================================
// FENÊTRE MODALE D'INFORMATION
// =============================================

function showModal(title, message) {
  $("#modalTitle").textContent = title;
  $("#modalMessage").textContent = message;

  $("#modalBackdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("#modalBackdrop").classList.remove("open");

  if (!drawer.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

// =============================================
// SAUVEGARDE LOCALE
// =============================================

function saveLocalData() {
  try {
    localStorage.setItem(
      "colivrer_cart",
      JSON.stringify(cart)
    );

    localStorage.setItem(
      "colivrer_favorites",
      JSON.stringify([...favorites])
    );
  } catch (error) {
    console.warn("La sauvegarde locale est indisponible.", error);
  }
}

function loadLocalData() {
  try {
    const savedCart = localStorage.getItem("colivrer_cart");
    const savedFavorites = localStorage.getItem("colivrer_favorites");

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);

      if (parsedCart && typeof parsedCart === "object") {
        cart = {};

        for (const [id, quantity] of Object.entries(parsedCart)) {
          const productExists = products.some(
            product => product.id === Number(id)
          );

          if (
            productExists &&
            Number.isInteger(quantity) &&
            quantity > 0
          ) {
            cart[id] = quantity;
          }
        }
      }
    }

    if (savedFavorites) {
      const parsedFavorites = JSON.parse(savedFavorites);

      if (Array.isArray(parsedFavorites)) {
        favorites = new Set(
          parsedFavorites.filter(id =>
            products.some(product => product.id === Number(id))
          )
        );
      }
    }
  } catch (error) {
    console.warn("Impossible de charger les données locales.", error);
    cart = {};
    favorites = new Set();
  }
}// =============================================
// ÉVÉNEMENTS DU CATALOGUE
// =============================================

function setupProductEvents() {
  // Ajouter au panier
  grid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
      addToCart(Number(addButton.dataset.add));
      return;
    }

    // Ajouter ou retirer des favoris
    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
      toggleFavorite(Number(favoriteButton.dataset.favorite));
    }
  });

  // Filtres de catégories
  $("#filters").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;
    renderProducts();

    $("#catalogue").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // Tri des produits
  $("#sortSelect").addEventListener("change", event => {
    sortMode = event.target.value;
    renderProducts();
  });
}

// =============================================
// ÉVÉNEMENTS DU PANIER
// =============================================

function setupCartEvents() {
  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);

  cartItems.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-quantity]");

    if (quantityButton) {
      changeQuantity(
        Number(quantityButton.dataset.quantity),
        Number(quantityButton.dataset.change)
      );

      return;
    }

    const removeButton = event.target.closest("[data-remove]");

    if (removeButton) {
      removeFromCart(Number(removeButton.dataset.remove));
    }
  });

  $("#checkout").addEventListener("click", () => {
    if (getCartCount() === 0) {
      showModal(
        "Votre panier est vide",
        "Ajoutez des produits avant de continuer."
      );
      return;
    }

    showModal(
      "Commande de démonstration",
      "Colivrer est actuellement une maquette. Aucun paiement réel et aucune commande ne peuvent être effectués."
    );
  });
}

// =============================================
// ÉVÉNEMENTS DES FENÊTRES MODALES
// =============================================

function setupModalEvents() {
  $("#closeModal").addEventListener("click", closeModal);
  $("#modalOk").addEventListener("click", closeModal);

  $("#modalBackdrop").addEventListener("click", event => {
    if (event.target === $("#modalBackdrop")) {
      closeModal();
    }
  });

  // Fermer avec la touche Échap
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
      closeModal();
    }
  });
}

// =============================================
// RECHERCHE
// =============================================

function setupSearchEvents() {
  const searchForm = $("#searchForm");
  const searchInput = $("#searchInput");

  searchForm.addEventListener("submit", event => {
    event.preventDefault();

    searchQuery = searchInput.value.trim();
    activeCategory = "Tous";

    renderProducts();

    $("#catalogue").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // Recherche instantanée pendant la saisie
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    activeCategory = "Tous";
    renderProducts();
  });
}

// =============================================
// NAVIGATION PAR CATÉGORIE
// =============================================

function selectCategory(category) {
  activeCategory = category;
  searchQuery = "";

  const searchInput = $("#searchInput");

  if (searchInput) {
    searchInput.value = "";
  }

  renderProducts();

  $("#catalogue").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function setupNavigationEvents() {
  // Liens du menu principal et du pied de page
  document.querySelectorAll("[data-nav]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      selectCategory(link.dataset.nav);
    });
  });

  // Cartes de catégories
  document.querySelectorAll("[data-jump]").forEach(card => {
    card.addEventListener("click", () => {
      selectCategory(card.dataset.jump);
    });
  });

  // Bouton principal de la bannière
  $("#heroShop").addEventListener("click", () => {
    selectCategory("Tous");
  });
}

// =============================================
// BOUTON COMPTE
// =============================================

function setupAccountButton() {
  const accountButton = $("#accountButton");

  accountButton.addEventListener("click", () => {
    showModal(
      "Espace client Colivrer",
      "L'espace client est une fonctionnalité de démonstration. La connexion et la création de compte ne sont pas activées dans cette version."
    );
  });
}

// =============================================
// INITIALISATION DES ÉVÉNEMENTS
// =============================================

function setupEvents() {
  setupProductEvents();
  setupCartEvents();
  setupModalEvents();
  setupSearchEvents();
  setupNavigationEvents();
  setupAccountButton();
}// =============================================
// INITIALISATION DE COLIVRER
// =============================================

function initColivrer() {
  // Récupérer le panier et les favoris sauvegardés
  loadLocalData();

  // Afficher les produits
  renderProducts();

  // Afficher le panier
  renderCart();

  // Activer les événements des boutons
  setupEvents();

  // Afficher l'année actuelle si un élément correspondant existe
  const yearElement = $("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  console.log("Colivrer est prêt !");
}

// Lancer le site une fois le HTML chargé
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initColivrer);
} else {
  initColivrer();
}
