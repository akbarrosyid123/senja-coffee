export function createFooter(): HTMLElement {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="site-footer__inner container">
      <a class="site-footer__wordmark" href="#beranda">Senja <span>Coffee</span></a>
      <p class="site-footer__address">Jl. Pandanaran No. 25, Semarang</p>
      <p class="site-footer__copyright">
        &copy; ${new Date().getFullYear()} Senja Coffee. Hak cipta dilindungi.
      </p>
    </div>
  `;

  return footer;
}
