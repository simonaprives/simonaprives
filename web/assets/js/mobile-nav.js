const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuClose = document.querySelector(".mobile-menu__close");
const pageRoots = [
  document.querySelector("header"),
  document.querySelector("main"),
  document.querySelector("footer"),
].filter(Boolean);

if (mobileMenuToggle && mobileMenu) {
  mobileMenu.inert = true;

  function setPageInert(inert) {
    pageRoots.forEach((root) => {
      root.inert = inert;
    });
  }

  function openMenu() {
    mobileMenu.inert = false;
    mobileMenu.classList.add("is-open");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    setPageInert(true);
    if (mobileMenuClose) mobileMenuClose.focus();
  }

  function closeMenu(restoreFocus) {
    setPageInert(false);
    mobileMenu.classList.remove("is-open");
    mobileMenu.inert = true;
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus) mobileMenuToggle.focus();
  }

  mobileMenuToggle.addEventListener("click", openMenu);

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", () => closeMenu(true));
  }

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      closeMenu(true);
    }
  });
}
