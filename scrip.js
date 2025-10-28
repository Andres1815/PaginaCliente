// Product Data
      const PRODUCTS = [
        {
          id: 1,
          title: "Tarta de fresa (porción)",
          category: "Repostería",
          price: 7.5,
          desc: "Porción de tarta con crema y fresas frescas de temporada",
          img: "https://th.bing.com/th/id/OIP.GKWvbsfRvoTGCWYFO9FK7wHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
          featured: true,
        },
        {
          id: 2,
          title: "Helado artesano (500ml)",
          category: "Heladería",
          price: 6.0,
          desc: "Helado de vainilla premium elaborado con ingredientes naturales",
          img: "https://th.bing.com/th/id/OIP.rFc1KpEQyuB5eLQQtkycRwHaE7?w=246&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
          featured: true,
        },
        {
          id: 3,
          title: "Pan campesino (unidad)",
          category: "Panadería",
          price: 2.25,
          desc: "Pan recién horneado con masa madre y harina integral",
          img: "https://th.bing.com/th/id/OIP.TrdecwYPbp3jSQtflsMq7QHaE8?w=276&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
          featured: false,
        },
        {
          id: 4,
          title: "Box ejecutivo (almuerzo)",
          category: "Ejecutivos",
          price: 12.0,
          desc: "Plato gourmet para llevar con ensalada, proteína y guarnición",
          img: "https://sapiencia.gov.co/wp-content/uploads/2020/08/almuerzos-ejecutivo.jpg",
          featured: true,
        },
        {
          id: 5,
          title: "Macarons (6 unidades)",
          category: "Repostería",
          price: 9.0,
          desc: "Surtido de macarons con sabores variados: fresa, chocolate, vainilla y limón",
          img: "https://lovefoodfeed.com/wp-content/uploads/2023/01/Macarons-px-1200-01-1.jpg",
          featured: false,
        },
        {
          id: 6,
          title: "Tarta de queso pequeña",
          category: "Gourmet",
          price: 18.0,
          desc: "Cheesecake estilo New York con base de galleta y coulis de frutos rojos",
          img: "https://www.hola.com/horizon/original_aspect_ratio/91ead5f5ccb6-interior-tartas-age-z.jpg",
          featured: true,
        },
      ];

      // App State
      let cart = JSON.parse(localStorage.getItem("gratitude_cart")) || [];
      let favorites =
        JSON.parse(localStorage.getItem("gratitude_favorites")) || [];
      let filteredProducts = [...PRODUCTS];
      let currentProduct = null;

      // Utility Functions
      const formatCurrency = (value) => `$${value.toFixed(2)}`;

      const saveCart = () => {
        localStorage.setItem("gratitude_cart", JSON.stringify(cart));
      };

      const saveFavorites = () => {
        localStorage.setItem("gratitude_favorites", JSON.stringify(favorites));
        document.getElementById("favoritesCount").textContent =
          favorites.length;
      };

      const updateCartCount = () => {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        document.getElementById("cartCount").textContent = count;
        document.getElementById("cartBadge").textContent = count;
      };

      // Render Products
      const renderProducts = () => {
        const grid = document.getElementById("productsGrid");
        grid.innerHTML = "";

        if (filteredProducts.length === 0) {
          grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="fas fa-search fa-3x text-muted mb-3"></i>
            <h4 class="text-muted">No se encontraron productos</h4>
            <p class="text-muted">Intenta con otros términos de búsqueda o categorías</p>
          </div>
        `;
          return;
        }

        filteredProducts.forEach((product) => {
          const isFavorite = favorites.some((fav) => fav.id === product.id);
          const col = document.createElement("div");
          col.className = "col-lg-4 col-md-6";
          col.innerHTML = `
          <div class="product-card">
            <img src="${product.img}" alt="${
            product.title
          }" onclick="showProductModal(${product.id})" style="cursor: pointer;">
            <span class="category">${product.category}</span>
            <h6>${product.title}</h6>
            <p class="text-muted small">${product.desc}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="price">${formatCurrency(product.price)}</span>
              <div>
                <button class="btn btn-sm btn-outline-${
                  isFavorite ? "danger" : "secondary"
                } favorite-btn ${
            isFavorite ? "active" : ""
          } me-1" onclick="toggleFavorite(${product.id})">
                  <i class="fas fa-heart"></i>
                </button>
                <button class="btn btn-sm btn-primary" onclick="addToCart(${
                  product.id
                })">
                  <i class="fas fa-cart-plus"></i>
                </button>
              </div>
            </div>
          </div>
        `;
          grid.appendChild(col);
        });
      };

      // Render Favorites
      const renderFavorites = () => {
        const grid = document.getElementById("favoritesGrid");
        grid.innerHTML = "";

        if (favorites.length === 0) {
          grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="fas fa-heart fa-3x text-muted mb-3"></i>
            <h4 class="text-muted">No tienes favoritos</h4>
            <p class="text-muted">Agrega productos a tus favoritos para verlos aquí</p>
          </div>
        `;
          return;
        }

        favorites.forEach((product) => {
          const col = document.createElement("div");
          col.className = "col-lg-4 col-md-6";
          col.innerHTML = `
          <div class="product-card">
            <img src="${product.img}" alt="${
            product.title
          }" onclick="showProductModal(${product.id})" style="cursor: pointer;">
            <span class="category">${product.category}</span>
            <h6>${product.title}</h6>
            <p class="text-muted small">${product.desc}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="price">${formatCurrency(product.price)}</span>
              <div>
                <button class="btn btn-sm btn-outline-danger favorite-btn active me-1" onclick="toggleFavorite(${
                  product.id
                })">
                  <i class="fas fa-heart-broken"></i>
                </button>
                <button class="btn btn-sm btn-primary" onclick="addToCart(${
                  product.id
                })">
                  <i class="fas fa-cart-plus"></i>
                </button>
              </div>
            </div>
          </div>
        `;
          grid.appendChild(col);
        });
      };

      // Show Product Modal
      const showProductModal = (productId) => {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;

        currentProduct = product;
        document.getElementById("productModalTitle").textContent =
          product.title;
        document.getElementById("productModalCategory").textContent =
          product.category;
        document.getElementById("productModalName").textContent = product.title;
        document.getElementById("productModalDescription").textContent =
          product.desc;
        document.getElementById("productModalPrice").textContent =
          formatCurrency(product.price);
        document.getElementById("productModalImage").src = product.img;
        document.getElementById("productQty").value = 1;

        const addToFavoritesBtn = document.getElementById("addToFavorites");
        const isFavorite = favorites.some((fav) => fav.id === productId);
        addToFavoritesBtn.innerHTML = `<i class="fas fa-heart me-2"></i>${
          isFavorite ? "Eliminar de Favoritos" : "Añadir a Favoritos"
        }`;
        addToFavoritesBtn.className = `btn btn-outline-${
          isFavorite ? "danger" : "primary"
        } w-100`;

        const modal = new bootstrap.Modal(
          document.getElementById("productModal")
        );
        modal.show();
      };

      // Filter Products
      const filterByCategory = (category) => {
        if (category === "all") {
          filteredProducts = [...PRODUCTS];
        } else {
          filteredProducts = PRODUCTS.filter(
            (product) => product.category === category
          );
        }
        sortProducts(document.getElementById("sortSelect").value);
      };

      // Search Products
      const searchProducts = (query) => {
        query = query.toLowerCase().trim();
        if (query === "") {
          filteredProducts = [...PRODUCTS];
        } else {
          filteredProducts = PRODUCTS.filter(
            (product) =>
              product.title.toLowerCase().includes(query) ||
              product.desc.toLowerCase().includes(query) ||
              product.category.toLowerCase().includes(query)
          );
        }
        sortProducts(document.getElementById("sortSelect").value);
      };

      // Sort Products
      const sortProducts = (sortType) => {
        if (sortType === "price-asc") {
          filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortType === "price-desc") {
          filteredProducts.sort((a, b) => b.price - a.price);
        } else {
          filteredProducts.sort((a, b) => b.featured - a.featured);
        }
        renderProducts();
      };

      // Add to Cart
      const addToCart = (productId, quantity = 1) => {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;

        const existingItem = cart.find((item) => item.id === productId);
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: quantity,
            img: product.img,
          });
        }

        saveCart();
        updateCartCount();
        showToast(`${product.title} añadido al carrito`);
      };

      // Show Toast
      const showToast = (message, type = "success") => {
        const toast = document.createElement("div");
        toast.className = `toast align-items-center text-white bg-${type} border-0`;
        toast.setAttribute("role", "alert");
        toast.setAttribute("aria-live", "assertive");
        toast.setAttribute("aria-atomic", "true");
        toast.innerHTML = `
        <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      `;
        const container = document.createElement("div");
        container.className = "toast-container position-fixed top-0 end-0 p-3";
        container.appendChild(toast);
        document.body.appendChild(container);
        const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
        bsToast.show();
        toast.addEventListener("hidden.bs.toast", () => {
          container.remove();
        });
      };

      // Navigation
      // En la función setupNavigation(), modifica esta parte:
const setupNavigation = () => {
    const sectionContents = document.querySelectorAll(".section-content");
    const sectionTitle = document.getElementById("sectionTitle");

    const navigateToSection = (sectionId, sectionName) => {
        sectionContents.forEach((section) =>
            section.classList.remove("active")
        );
        document.getElementById(sectionId).classList.add("active");
        sectionTitle.textContent = sectionName;
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Agrega este event listener específico para el botón de la casita
   document.getElementById("backToDashboard").addEventListener("click", function(e) {
    console.log("Botón de dashboard clickeado");
    e.preventDefault();
    navigateToSection("dashboardSection", "Mi Dashboard");
    document.getElementById("userDropdown").classList.remove("show");
});

    document
  .querySelectorAll(
    "button[data-section], .user-dropdown a[data-section]"
  )
  .forEach((element) => {
    element.addEventListener("click", function (e) {
      e.preventDefault();
      const sectionId = this.getAttribute("data-section") + "Section";
      // Intentar obtener el título desde data-section-title, si no, usar textContent
      const sectionName = this.getAttribute("data-section-title") || this.textContent.trim();
      navigateToSection(sectionId, sectionName);
      document.getElementById("userDropdown").classList.remove("show");
    });
  });
};

      // Initialization
      document.addEventListener("DOMContentLoaded", () => {
        renderProducts();
        renderFavorites();
        updateCartCount();
        saveFavorites(); // Update favorites count on load
        setupNavigation();

        
        // Search Input
        document
          .getElementById("searchInput")
          .addEventListener("input", (e) => {
            searchProducts(e.target.value);
          });

        // Category Filter
        document
          .getElementById("categoryFilter")
          .addEventListener("change", (e) => {
            filterByCategory(e.target.value);
          });

        // Sort Select
        document
          .getElementById("sortSelect")
          .addEventListener("change", (e) => {
            sortProducts(e.target.value);
          });

        // Quantity Controls
        document.getElementById("decreaseQty").addEventListener("click", () => {
          const qtyInput = document.getElementById("productQty");
          if (qtyInput.value > 1) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
          }
        });

        document.getElementById("increaseQty").addEventListener("click", () => {
          const qtyInput = document.getElementById("productQty");
          qtyInput.value = parseInt(qtyInput.value) + 1;
        });

        // Add to Cart from Modal
        document
          .getElementById("addToCartModal")
          .addEventListener("click", () => {
            if (currentProduct) {
              const quantity = parseInt(
                document.getElementById("productQty").value
              );
              addToCart(currentProduct.id, quantity);
              const modal = bootstrap.Modal.getInstance(
                document.getElementById("productModal")
              );
              modal.hide();
            }
          });

        // Add/Remove Favorite from Modal
        document
          .getElementById("addToFavorites")
          .addEventListener("click", () => {
            if (currentProduct) {
              toggleFavorite(currentProduct.id);
            }
          });

        // Reserve Form
        document
          .getElementById("reserveForm")
          .addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Reserva enviada correctamente", "success");
            const modal = bootstrap.Modal.getInstance(
              document.getElementById("reserveModal")
            );
            modal.hide();
          });

        // User Dropdown
        document.getElementById("userProfile").addEventListener("click", () => {
          document.getElementById("userDropdown").classList.toggle("show");
        });

        document.addEventListener("click", (event) => {
          const userProfile = document.getElementById("userProfile");
          const dropdown = document.getElementById("userDropdown");
          if (!userProfile.contains(event.target)) {
            dropdown.classList.remove("show");
          }
        });
      });

      // Global Functions
      window.addToCart = addToCart;
      window.toggleFavorite = toggleFavorite;
      window.showProductModal = showProductModal;