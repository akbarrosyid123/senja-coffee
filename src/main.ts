import { createAbout } from "./components/About";
import { createFooter } from "./components/Footer";
import { createFloatingWhatsApp } from "./components/FloatingWhatsApp";
import { createGallery } from "./components/Gallery";
import { createHero } from "./components/Hero";
import { createLocation } from "./components/Location";
import { createMenuSection } from "./components/MenuSection";
import { createNavbar } from "./components/Navbar";
import "./styles/closing-sections.css";
import "./styles/global.css";
import "./styles/menu.css";
import "./styles/navbar.css";
import "./styles/sections.css";
import "./styles/tokens.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("App root element #app was not found.");
}

const page = document.createDocumentFragment();
const main = document.createElement("main");
main.append(
  createHero(),
  createMenuSection(),
  createGallery(),
  createAbout(),
  createLocation(),
);
page.append(createNavbar(), main, createFooter(), createFloatingWhatsApp());
app.replaceChildren(page);
