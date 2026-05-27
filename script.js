const products = [
  {
    name: "Commercial Plywood",
    sizes: ["8ft x 4ft", "7ft x 4ft","6ft x 4ft","8ft x 3ft","7ft x 3ft","6ft x 3ft"],
    thickness: ["6mm", "9mm", "12mm","15mm", "18mm"],
    grade: "MR Grade",
    priceRange: "Contact for price",
    description: "Cost-effective and durable boards ideal for interior furniture and partitions.",
    applications: ["Furniture", "Office Interiors", "Partitions"]
  },


  {
    name: "Block Boards",
    sizes: ["8ft x 4ft", "7ft x 4ft","6ft x 4ft","8ft x 3ft","7ft x 3ft","6ft x 3ft"],
    thickness: ["19mm", "22mm"],
    grade: "Premium Core",
    priceRange: "Contact for price",
    description: "Dimensionally stable boards suitable for long shelves, doors, and furniture.",
    applications: ["Doors", "Shelving", "Panel Frames"]
  },
  {
    name: "MDF/HDR Boards",
    sizes: ["8ft x 4ft"],
    thickness: ["6mm", "9mm", "12mm","15mm", "18mm"],
    grade: "Interior / Exterior",
    priceRange: "Contact for price",
    description: "Smooth-surface engineered boards preferred for paint and CNC detailing.",
    applications: ["Router Work", "Painted Furniture", "Wall Panels"]
  },

  {
    name: "Veneers",
    sizes: ["8ft x 4ft"],
    thickness: ["4mm"],
    grade: "Natural / Engineered",
    priceRange: "Contact for price",
    description: "Premium natural-look surfaces to elevate furniture and designer interiors.",
    applications: ["Luxury Furniture", "Feature Walls", "Cabinet Fronts"]
  },
  {
    name: "Flush Doors-Arrabit & Ripsabit",
    sizes: ["All sizes available"],
    thickness: ["30mm", "32mm", "35mm"],
    grade: "Decorative / Waterproof",
    priceRange: "Contact for price",
    description: "Ready-to-install doors with stable core and clean modern finishing.",
    applications: ["Residential Doors", "Office Doors", "Project Installations"]
  }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const applicationFilter = document.getElementById("applicationFilter");
const productsGrid = document.getElementById("productsGrid");
const productResultCount = document.getElementById("productResultCount");
const priceTableBody = document.getElementById("priceTableBody");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");

const populateFilters = () => {
  const categories = [...new Set(products.map((item) => item.name))].sort();
  const applications = [...new Set(products.flatMap((item) => item.applications))].sort();

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });

  applications.forEach((application) => {
    const option = document.createElement("option");
    option.value = application;
    option.textContent = application;
    applicationFilter.append(option);
  });
};

const renderProducts = (items) => {
  if (!items.length) {
    productsGrid.innerHTML = `
      <div class="no-results">
        No products matched your search/filter criteria. Try a broader keyword.
      </div>
    `;
    productResultCount.textContent = "0 products shown";
    return;
  }

  productsGrid.innerHTML = items
    .map(
      (product) => `
      <article class="product-card reveal">
        <div class="product-head">
          <h3>${escapeHtml(product.name)}</h3>
          <span class="pill">${escapeHtml(product.grade)}</span>
        </div>
        <p>${escapeHtml(product.description)}</p>
        <ul class="spec-list">
          <li><strong>Available Sizes:</strong> ${escapeHtml(product.sizes.join(", "))}</li>
          <li><strong>Thickness Options:</strong> ${escapeHtml(product.thickness.join(", "))}</li>
          <li><strong>Grade / Type:</strong> ${escapeHtml(product.grade)}</li>
          <li><strong>Price Range:</strong> ${escapeHtml(product.priceRange)}</li>
        </ul>
        <div class="chip-row">
          ${product.applications.map((app) => `<span class="chip">${escapeHtml(app)}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  productResultCount.textContent = `${items.length} product${items.length > 1 ? "s" : ""} shown`;
  observeRevealElements();
};

const renderPriceTable = () => {
  priceTableBody.innerHTML = products
    .map(
      (product) => `
      <tr>
        <td>${escapeHtml(product.name)}</td>
        <td>${escapeHtml(product.sizes.join(", "))}</td>
        <td>${escapeHtml(product.thickness.join(", "))}</td>
        <td>${escapeHtml(product.grade)}</td>
        <td class="editable-cell" contenteditable="true" spellcheck="false">${escapeHtml(product.priceRange)}</td>
        <td>${escapeHtml(product.applications.slice(0, 2).join(", "))}</td>
      </tr>
    `
    )
    .join("");
};

const applyFilters = () => {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedApplication = applicationFilter.value;

  const filtered = products.filter((product) => {
    const matchesSearch =
      query.length === 0 ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.grade.toLowerCase().includes(query) ||
      product.applications.some((app) => app.toLowerCase().includes(query));

    const matchesCategory = selectedCategory === "all" || product.name === selectedCategory;
    const matchesApplication =
      selectedApplication === "all" || product.applications.includes(selectedApplication);

    return matchesSearch && matchesCategory && matchesApplication;
  });

  renderProducts(filtered);
};

const initFaq = () => {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-question");
    const content = item.querySelector(".faq-answer");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      items.forEach((element) => {
        element.classList.remove("active");
        const question = element.querySelector(".faq-question");
        const answer = element.querySelector(".faq-answer");
        if (question) {
          question.setAttribute("aria-expanded", "false");
        }
        if (answer) {
          answer.style.maxHeight = "0px";
        }
      });

      if (!isOpen) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        if (content) {
          content.style.maxHeight = `${content.scrollHeight}px`;
        }
      }
    });
  });
};

const initForms = () => {
  const setupForm = (formId, statusId) => {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please complete the required fields.";
        return;
      }
      status.textContent = "Thanks! Your inquiry has been received. Our team will contact you shortly.";
      form.reset();
    });
  };

  setupForm("quoteForm", "quoteFormStatus");
  setupForm("contactForm", "contactFormStatus");
};

const initMobileNav = () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!navToggle || !nav) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
};

const initStickyHeader = () => {
  const header = document.querySelector(".site-header");
  if (!header) {
    return;
  }
  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 14);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function observeRevealElements() {
  document.querySelectorAll(".reveal:not([data-observed='true'])").forEach((element) => {
    element.dataset.observed = "true";
    revealObserver.observe(element);
  });
}

const init = () => {
  populateFilters();
  renderProducts(products);
  renderPriceTable();
  initFaq();
  initForms();
  initMobileNav();
  initStickyHeader();
  observeRevealElements();

  document.getElementById("year").textContent = String(new Date().getFullYear());

  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  applicationFilter.addEventListener("change", applyFilters);
};

init();
