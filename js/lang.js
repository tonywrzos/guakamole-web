// Language menu: closes on Escape or on a click elsewhere, and keeps the section (#anchor) when switching language.
const menu = document.querySelector(".lang");
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
for (const link of menu.querySelectorAll("a")) {
  link.addEventListener("click", () => { link.hash = location.hash; });
}
