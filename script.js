// ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

// drawer mobile
const burger = document.getElementById("burger");
const drawer = document.getElementById("drawer");
const closeDrawer = document.getElementById("closeDrawer");
const overlay = document.getElementById("drawerOverlay");

function openDrawer() {
  drawer.classList.add("open");
  overlay.classList.add("show");
  burger?.setAttribute("aria-expanded", "true");
}
function hideDrawer() {
  drawer.classList.remove("open");
  overlay.classList.remove("show");
  burger?.setAttribute("aria-expanded", "false");
}

burger?.addEventListener("click", openDrawer);
closeDrawer?.addEventListener("click", hideDrawer);
overlay?.addEventListener("click", hideDrawer);

// fecha drawer ao clicar em um link
drawer?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", hideDrawer);
});

// FAQ accordion
document.querySelectorAll(".faq-item").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const ico = btn.querySelector(".faq-ico");
    if (ico) ico.textContent = btn.classList.contains("active") ? "–" : "+";
  });
});
