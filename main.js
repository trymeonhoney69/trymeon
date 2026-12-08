/* ============================================================
   Shared site behavior: renders product cards from products.js,
   wires up the Cash-on-Delivery order flow, and handles the small
   interactive touches — mobile nav, scroll reveals, colorway
   swatches, toasts.
   ============================================================ */

function renderProductCard(p) {
  const media = p.image
    ? `<img src="${p.image}" alt="${p.name}">`
    : swatchSVG(p.swatchColor, p.category);

  const colorways = p.colorways && p.colorways.length > 1
    ? `<div class="colorways">${p.colorways.map((c, i) =>
        `<button type="button" aria-label="${c.name}" title="${c.name}" data-color="${c.hex}" data-name="${c.name}" class="${i === 0 ? "active" : ""}" style="background:${c.hex}"></button>`
      ).join("")}</div>`
    : "";

  return `
    <div class="card reveal">
      <a class="card-link" href="product.html?id=${encodeURIComponent(p.id)}">
        <div class="card-media" style="--swatch:${p.swatchColor}">
          ${media}
          <span class="card-tag">${p.category}</span>
        </div>
        <h3>${p.name}</h3>
        <div class="price">${formatPrice(p.price)}</div>
      </a>
      ${colorways}
    </div>`;
}

function renderGrid(targetSelector, products) {
  const el = document.querySelector(targetSelector);
  if (!el) return;
  el.innerHTML = products.map(renderProductCard).join("");
  wireCardColorways(el);
  observeReveals(el);
}

/* Clicking a colorway dot on a card previews that color on the
   product image, without navigating to the product page. */
function wireCardColorways(scope) {
  scope.querySelectorAll(".card").forEach((card) => {
    const media = card.querySelector(".card-media");
    card.querySelectorAll(".colorways button").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        card.querySelectorAll(".colorways button").forEach(b => b.classList.remove("active"));
        dot.classList.add("active");
        media.style.setProperty("--swatch", dot.dataset.color);
      });
    });
  });
}

/* Fade-up reveal on scroll for any .reveal element */
function observeReveals(scope) {
  const targets = (scope || document).querySelectorAll(".reveal:not(.in-view)");
  if (!("IntersectionObserver" in window) || targets.length === 0) {
    targets.forEach(t => t.classList.add("in-view"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(t => io.observe(t));
}

/* Mobile hamburger menu */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-mobile");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Opens Gmail's web compose window instead of relying on the
   visitor's system default mail app (which may not be set up,
   or may not be Gmail). Requires the visitor to be signed into
   Gmail in that browser tab. */
function buildGmailComposeUrl(to, subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
let toastTimer;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => toast.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* Cash on Delivery order flow: builds a plain-text order summary
   from the product + delivery details, then hands it off to
   WhatsApp (primary) or email (fallback) — see js/config.js for
   where the order actually goes. */
function buildOrderMessage(product, opts) {
  const lines = [
    `New order — Cash on Delivery`,
    ``,
    `Item: ${product.name}`,
    `Price: ${formatPrice(product.price)}`,
  ];
  if (opts.size) lines.push(`Size: ${opts.size}`);
  if (opts.color) lines.push(`Color: ${opts.color}`);
  lines.push(`Quantity: ${opts.qty || 1}`);
  lines.push(``);
  lines.push(`Name: ${opts.name}`);
  lines.push(`Phone: ${opts.phone}`);
  lines.push(`Delivery address: ${opts.address}`);
  if (opts.notes) lines.push(`Notes: ${opts.notes}`);
  return lines.join("\n");
}

function sendOrderWhatsApp(product, opts) {
  const message = buildOrderMessage(product, opts);
  const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function sendOrderEmail(product, opts) {
  const message = buildOrderMessage(product, opts);
  const subject = `COD order — ${product.name}`;
  const url = `mailto:${STORE_CONFIG.orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  window.location.href = url;
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  observeReveals(document);
});
