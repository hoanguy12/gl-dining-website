const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#site-nav");
const mobileViewport = window.matchMedia("(max-width: 50rem)");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}

function updateNavigation() {
  menuButton.hidden = !mobileViewport.matches;
  closeMenu();
}

updateNavigation();
mobileViewport.addEventListener("change", updateNavigation);

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
