const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = [];
const numStars = 600;
let mouseX = 0, mouseY = 0;

class Star {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width - canvas.width / 2;
    this.y = Math.random() * canvas.height - canvas.height / 2;
    this.z = Math.random() * canvas.width;
  }

  update() {
    this.z -= 5;
    if (this.z <= 0) this.reset();
  }

  draw() {
    const scale = 200 / this.z;
    const x = this.x * scale + canvas.width / 2 + mouseX * 0.5;
    const y = this.y * scale + canvas.height / 2 + mouseY * 0.5;
    const size = Math.max(0, 2 - this.z / 200);

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  }
}

for (let i = 0; i < numStars; i++) {
  stars.push(new Star());
}

function animate() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let star of stars) {
    star.update();
    star.draw();
  }

  requestAnimationFrame(animate);
}

animate();

// Handle resizing
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Mouse movement tilts the starfield
document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX - canvas.width / 2;
  mouseY = e.clientY - canvas.height / 2;
});
