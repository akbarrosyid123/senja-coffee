export function createFloatingWhatsApp(): HTMLAnchorElement {
  const link = document.createElement("a");
  link.className = "whatsapp-float";
  link.href = "https://wa.me/6281234567890";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Pesan umum via WhatsApp");
  link.innerHTML = `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.3-1.7A12.6 12.6 0 1 0 16 3.2Z" />
      <path d="M12.1 10.1c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.5 4 6.1 5.4 3 .1 3.6-.8 4.2-1.4.5-.6.7-1.2.7-1.7-.1-.3-.3-.5-.7-.7l-2.4-1.2c-.3-.1-.6-.2-.9.2-.3.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-1.2-.6-2.3-1.4-3.1-2.5-.2-.4-.4-.6 0-.9.3-.3.7-.9.9-1.2.1-.3.1-.5 0-.7l-1.1-2.7Z" />
    </svg>
  `;

  return link;
}
