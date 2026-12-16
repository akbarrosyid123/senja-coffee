export function createLocation(): HTMLElement {
  const template = document.createElement("template");
  template.innerHTML = `
    <section class="location section-space" id="lokasi" aria-labelledby="location-title">
      <div class="location__inner container">
        <div class="location__details">
          <p class="eyebrow">Mampir, kami tunggu</p>
          <h2 class="section-title" id="location-title">Temukan Kami</h2>
          <p class="location__intro">
            Singgah sejenak dan nikmati suasana hangat Senja Coffee.
          </p>
          <dl class="location__info">
            <div class="location__item">
              <dt>Alamat</dt>
              <dd>Jl. Pandanaran No. 25, Semarang, Jawa Tengah</dd>
            </div>
            <div class="location__item">
              <dt>Kontak WhatsApp</dt>
              <dd>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  6281234567890
                </a>
              </dd>
            </div>
            <div class="location__item">
              <dt>Jam Buka</dt>
              <dd>Setiap Hari, 10.00 - 22.00 WIB</dd>
            </div>
          </dl>
        </div>
        <div class="location__map-wrap">
          <iframe
            class="location__map"
            src="https://maps.google.com/maps?q=Jl.%20Pandanaran%20No.%2025%2C%20Semarang%2C%20Jawa%20Tengah&output=embed"
            title="Peta lokasi simulasi Senja Coffee di Jalan Pandanaran, Semarang"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </section>
  `;

  const location = template.content.firstElementChild;
  if (!(location instanceof HTMLElement)) {
    throw new Error("Location markup could not be created.");
  }

  return location;
}
