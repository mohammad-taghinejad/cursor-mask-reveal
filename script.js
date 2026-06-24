const root = document.documentElement;
const cursor = document.querySelector(".cursor");
const title = document.querySelector(".title");

let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;

let currentX = mouseX;
let currentY = mouseY;

let radius = 0;

title.addEventListener("mouseenter", () => {
  cursor.classList.add("active");

  radius = 180;
});

title.addEventListener("mouseleave", () => {
  cursor.classList.remove("active");

  radius = 0;
});

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  currentX += (mouseX - currentX) * 0.12;
  currentY += (mouseY - currentY) * 0.12;

  cursor.style.left = currentX + "px";
  cursor.style.top = currentY + "px";

  const rect = title.getBoundingClientRect();

  const localX = currentX - rect.left;
  const localY = currentY - rect.top;

  root.style.setProperty("--x", `${localX}px`);
  root.style.setProperty("--y", `${localY}px`);
  root.style.setProperty("--radius", `${radius}px`);

  requestAnimationFrame(animate);
}

animate();
