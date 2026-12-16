import { menu } from "../../data/menu";

const formatPrice = (price: number): string =>
  `Rp${price.toLocaleString("id-ID")}`;

export function createMenuSection(): HTMLElement {
  const cards = menu
    .map((item) => {
      const price = formatPrice(item.price);
      const message = `Halo Senja Coffee, saya mau pesan ${item.name} (${price}).`;
      const orderUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;

      return `
        <article class="menu-card" data-category="${item.category}">
          <div class="menu-card__image-wrap">
            <img
              class="menu-card__image"
              src="${item.imageUrl}"
              alt="${item.name} dari menu Senja Coffee"
              loading="lazy"
            />
            <span class="menu-card__category">${item.category}</span>
          </div>
          <div class="menu-card__content">
            <div>
              <h3 class="menu-card__name">${item.name}</h3>
              <p class="menu-card__price">${price}</p>
            </div>
            <a
              class="menu-card__order"
              href="${orderUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pesan ${item.name} via WhatsApp"
            >
              Pesan <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  const template = document.createElement("template");
  template.innerHTML = `
    <section class="menu-section section-space" id="menu" aria-labelledby="menu-title">
      <div class="container">
        <div class="menu-section__heading">
          <p class="eyebrow">Dari bar kopi kami</p>
          <h2 class="section-title" id="menu-title">Menu Senja</h2>
          <p class="menu-section__intro">
            Temukan teman yang pas untuk jeda dan cerita hari ini.
          </p>
        </div>
        <div class="menu-filters" role="group" aria-label="Filter kategori menu">
          <button class="menu-filter is-active" type="button" data-filter="all" aria-pressed="true">
            Semua
          </button>
          <button class="menu-filter" type="button" data-filter="Coffee" aria-pressed="false">
            Coffee
          </button>
          <button class="menu-filter" type="button" data-filter="Non-Coffee" aria-pressed="false">
            Non-Coffee
          </button>
        </div>
        <div class="menu-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;

  const section = template.content.firstElementChild;
  if (!(section instanceof HTMLElement)) {
    throw new Error("Menu section markup could not be created.");
  }

  const filters = section.querySelectorAll<HTMLButtonElement>(".menu-filter");
  const cardsInGrid = section.querySelectorAll<HTMLElement>(".menu-card");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      if (filter !== "all" && filter !== "Coffee" && filter !== "Non-Coffee") {
        return;
      }

      filters.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      cardsInGrid.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  return section;
}
