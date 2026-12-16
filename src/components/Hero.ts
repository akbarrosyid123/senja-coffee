export function createHero(): HTMLElement {
  const template = document.createElement("template");
  template.innerHTML = `
    <section class="hero" id="beranda" aria-labelledby="hero-title">
      <img
        class="hero__image"
        src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=2200&q=85"
        alt="Suasana penyeduhan kopi dengan cahaya hangat di Senja Coffee"
        loading="lazy"
      />
      <div class="hero__shade"></div>
      <div class="hero__content container">
        <p class="eyebrow hero__eyebrow">Ruang hangat untuk cerita yang dekat</p>
        <h1 id="hero-title">Senja <span>Coffee</span></h1>
        <p class="hero__tagline">Temukan Cerita di Setiap Tegukan</p>
        <div class="hero__actions">
          <a class="button button--light" href="#menu">Lihat Menu</a>
          <a
            class="button button--outline"
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pesan via WhatsApp
          </a>
        </div>
      </div>
      <span class="hero__caption" aria-hidden="true">Diseduh dengan cerita</span>
    </section>
  `;

  const hero = template.content.firstElementChild;
  if (!(hero instanceof HTMLElement)) {
    throw new Error("Hero markup could not be created.");
  }

  return hero;
}
