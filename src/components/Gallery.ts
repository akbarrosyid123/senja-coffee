const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85",
    alt: "Secangkir kopi hangat yang baru diseduh",
    caption: "Seduhan yang menenangkan",
    className: "gallery-card--drink",
  },
  {
    src: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=85",
    alt: "Matcha latte dengan latte art",
    caption: "Warna lembut, rasa istimewa",
    className: "gallery-card--drink",
  },
  {
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=85",
    alt: "Minuman kopi susu dengan foam",
    caption: "Teman untuk setiap cerita",
    className: "gallery-card--drink",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
    alt: "Interior kedai kopi yang hangat dan nyaman",
    caption: "Sudut hangat untuk berlama-lama",
    className: "gallery-card--interior",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85",
    alt: "Ruang duduk kedai dengan nuansa vintage",
    caption: "Ruang untuk pulang sejenak",
    className: "gallery-card--interior",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    alt: "Suasana kedai yang disinari cahaya sore",
    caption: "Menjelang senja",
    className: "gallery-card--golden-hour",
  },
];

export function createGallery(): HTMLElement {
  const photos = galleryPhotos
    .map(
      ({ src, alt, caption, className }) => `
        <figure class="gallery-card ${className}">
          <img src="${src}" alt="${alt}" loading="lazy" />
          <figcaption>${caption}</figcaption>
        </figure>
      `,
    )
    .join("");

  const template = document.createElement("template");
  template.innerHTML = `
    <section class="gallery section-space" id="galeri" aria-labelledby="gallery-title">
      <div class="container">
        <div class="gallery__heading">
          <p class="eyebrow">Sejenak di Senja</p>
          <h2 class="section-title" id="gallery-title">Suasana Senja</h2>
          <p class="gallery__intro">
            Setiap sudut menyimpan cerita, setiap tegukan punya suasana.
          </p>
        </div>
        <div class="gallery-grid">
          ${photos}
        </div>
      </div>
    </section>
  `;

  const gallery = template.content.firstElementChild;
  if (!(gallery instanceof HTMLElement)) {
    throw new Error("Gallery markup could not be created.");
  }

  return gallery;
}
