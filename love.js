const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

let W, H, CX, CY, SCALE;

const DPR = Math.min(window.devicePixelRatio || 1, 2);

const text = "I love you";
const points = [];
const TOTAL = 95;

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;

  canvas.width = W * DPR;
  canvas.height = H * DPR;

  canvas.style.width = W + "px";
  canvas.style.height = H + "px";

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(DPR, DPR);

  CX = W / 2;
  CY = H / 2 + 20;

  SCALE = Math.min(W, H) * 0.014;

  buildPoints();
}

function heart(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);

  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  return {
    x: x * SCALE,
    y: -y * SCALE
  };
}

function buildPoints() {
  points.length = 0;

  for (let i = 0; i < TOTAL; i++) {
    const t = (i / TOTAL) * Math.PI * 2;

    points.push({
      baseT: t,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function glowText(txt, x, y, angle, size, alpha = 1) {
  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.font = `bold ${size}px Arial, sans-serif`;

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = `rgba(255,255,255,${alpha})`;

  ctx.shadowColor = "rgba(255, 120, 190, 0.95)";
  ctx.shadowBlur = 20;

  ctx.fillText(txt, 0, 0);

  ctx.restore();
}

function animate(time) {
  ctx.clearRect(0, 0, W, H);

  for (let i = 0; i < points.length; i++) {
    const p = points[i];

    const pos = heart(p.baseT);

    const pulse = Math.sin(time * 0.002 + p.phase) * 8;

    const x = CX + pos.x;
    const y = CY + pos.y + pulse;

    glowText(text, x, y, 0, 18, 1);
  }

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);

resize();

requestAnimationFrame(animate);