const navigationItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Menu", href: "#menu" },
  { label: "Galeri", href: "#galeri" },
  { label: "Tentang", href: "#tentang" },
  { label: "Lokasi", href: "#lokasi" },
];

export function createNavbar(): HTMLElement {
  const template = document.createElement("template");
  template.innerHTML = `
    <header class="site-header">
      <nav class="navbar container" aria-label="Navigasi utama">
        <a class="wordmark" href="#beranda" aria-label="Senja Coffee, beranda">
          Senja <span>Coffee</span>
        </a>
        <button
          class="navbar__toggle"
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded="false"
          aria-controls="primary-navigation"
        >
          <span></span><span></span><span></span>
        </button>
        <ul class="navbar__links" id="primary-navigation">
          ${navigationItems
            .map(
              ({ label, href }) =>
                `<li><a href="${href}">${label}</a></li>`,
            )
            .join("")}
        </ul>
      </nav>
    </header>
  `;

  const header = template.content.firstElementChild;
  if (!(header instanceof HTMLElement)) {
    throw new Error("Navbar markup could not be created.");
  }

  const toggle = header.querySelector<HTMLButtonElement>(".navbar__toggle");
  const links = header.querySelector<HTMLUListElement>(".navbar__links");
  if (!toggle || !links) {
    throw new Error("Navbar controls are missing.");
  }

  const setMenuOpen = (isOpen: boolean): void => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
    links.classList.toggle("is-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.addEventListener("click", (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) {
      setMenuOpen(false);
    }
  });

  header.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  return header;
}
