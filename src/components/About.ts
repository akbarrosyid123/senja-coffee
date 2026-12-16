export function createAbout(): HTMLElement {
  const template = document.createElement("template");
  template.innerHTML = `
    <section class="about section-space" id="tentang" aria-labelledby="about-title">
      <div class="about__inner container">
        <div class="about__copy">
          <p class="eyebrow">Cerita kami</p>
          <h2 class="section-title" id="about-title">Tentang Kedai</h2>
          <span class="about__rule" aria-hidden="true"></span>
          <p class="about__text">
            Senja Coffee adalah tempat menikmati kopi dan menghabiskan waktu bersama orang-orang terdekat. Kami menghadirkan berbagai pilihan minuman dengan cita rasa berkualitas dalam suasana nyaman dan hangat.
          </p>
          <a class="text-link" href="#menu">Kenali pilihan kami <span aria-hidden="true">↗</span></a>
        </div>
        <figure class="about__photo">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
            alt="Suasana hangat di dalam kedai kopi"
            loading="lazy"
          />
          <figcaption>Tempat kecil, cerita yang panjang.</figcaption>
        </figure>
      </div>
    </section>
  `;

  const about = template.content.firstElementChild;
  if (!(about instanceof HTMLElement)) {
    throw new Error("About markup could not be created.");
  }

  return about;
}
