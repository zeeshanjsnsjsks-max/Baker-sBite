
const galleryItems = [
  {
    name: "Red Velvet Cake",
    category: "cakes",
    label: "Signature Cakes",
    description: "A classic red velvet creation.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Chocolate Celebration Cake",
    category: "cakes",
    label: "Signature Cakes",
    description: "Rich chocolate cake inspiration.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Strawberry Cake",
    category: "cakes",
    label: "Signature Cakes",
    description: "A beautiful fruit-topped cake.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "French Croissants",
    category: "pastries",
    label: "Fresh Pastries",
    description: "Golden, flaky pastry inspiration.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Macarons",
    category: "pastries",
    label: "Fresh Pastries",
    description: "Colorful French-style macarons.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Cream Pastries",
    category: "pastries",
    label: "Fresh Pastries",
    description: "Delicate cream pastry inspiration.",
    image: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Chocolate Dessert",
    category: "desserts",
    label: "Sweet Desserts",
    description: "A rich chocolate dessert.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Mini Dessert Collection",
    category: "desserts",
    label: "Sweet Desserts",
    description: "A selection of petite sweet treats.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Fresh White Bread",
    category: "bread",
    label: "Daily Fresh",
    description: "Freshly baked bread inspiration.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Artisan Bread",
    category: "bread",
    label: "Daily Fresh",
    description: "Rustic artisan bread.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Garlic Bread",
    category: "bread",
    label: "Daily Fresh",
    description: "Golden garlic bread inspiration.",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Luxury Gift Box",
    category: "special",
    label: "Special Collection",
    description: "A beautifully presented bakery gift.",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"
  }
];

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");

let visibleItems = [...galleryItems];
let currentIndex = 0;

function displayGallery(items) {
  visibleItems = items;

  galleryGrid.innerHTML = items.map((item, index) => `
    <article class="gallery-card" data-index="${index}">
      <img
        src="${item.image}"
        alt="${item.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/800x600/f5ecdf/49352c?text=Maison+Sucree';"
      >
      <div class="gallery-info">
        <small>${item.label}</small>
        <h3>${item.name}</h3>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".gallery-card").forEach(card => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.index));
    });
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    const filteredItems = filter === "all"
      ? galleryItems
      : galleryItems.filter(item => item.category === filter);

    displayGallery(filteredItems);
  });
});

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("show");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const item = visibleItems[currentIndex];

  lightboxImage.src = item.image;
  lightboxImage.alt = item.name;
  lightboxTitle.textContent = item.name;
  lightboxDescription.textContent = item.description;
}

function closeLightbox() {
  lightbox.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

document.getElementById("nextImage").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  updateLightbox();
});

document.getElementById("prevImage").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  updateLightbox();
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("show")) return;

  if (event.key === "Escape") closeLightbox();

  if (event.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightbox();
  }

  if (event.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  }
});

displayGallery(galleryItems);
