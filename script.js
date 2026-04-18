/* ── Navigation ── */
function goToMemories() { window.location.href = "memories.html"; }
function goToWish()     { window.location.href = "wish.html"; }

/* ── Sparkles ── */
(function createSparkles() {
  const container = document.getElementById("sparkles");
  if (!container) return;
  const glyphs = ["✦", "✧", "⋆", "✺", "◈", "✦", "✧"];
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("span");
    s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    s.style.cssText = `
      left: ${Math.random() * 100}vw;
      top:  ${Math.random() * 100}vh;
      font-size: ${0.5 + Math.random() * 0.9}rem;
      color: var(--gold);
      animation-delay: ${(Math.random() * 4).toFixed(2)}s;
      animation-duration: ${(2.5 + Math.random() * 3).toFixed(2)}s;
    `;
    container.appendChild(s);
  }
})();

/* ── Reveal message ── */
function showMessage() {
  const btn    = document.getElementById("revealBtn");
  const msg1   = document.getElementById("message");
  const msg2   = document.getElementById("message2");
  const like   = document.getElementById("likeSection");

  if (btn)   btn.style.display = "none";
  if (msg1)  msg1.classList.add("visible");

  setTimeout(() => {
    if (msg2) msg2.classList.add("visible");
  }, 600);

  setTimeout(() => {
    if (like) like.classList.add("visible");
  }, 1200);
}

/* ── No button evasion ── */
let noClicks = 0;
const noResponses = [
  "Nice try 😏",
  "Still nope 😄",
  "Absolutely not allowed 😅"
];

document.addEventListener("mousemove", function(e) {
  const noBtn = document.getElementById("noBtn");
  if (!noBtn || noClicks >= 3) return;

  const rect = noBtn.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width  / 2);
  const dy = e.clientY - (rect.top  + rect.height / 2);
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < 100) {
    const angle = Math.atan2(dy, dx);
    const flee  = 120;
    const nx = rect.left - Math.cos(angle) * flee;
    const ny = rect.top  - Math.sin(angle) * flee;
    noBtn.style.position = "fixed";
    noBtn.style.left = Math.max(0, Math.min(window.innerWidth - 90, nx)) + "px";
    noBtn.style.top  = Math.max(0, Math.min(window.innerHeight - 48, ny)) + "px";
    noBtn.style.margin = "0";
  }
});

document.addEventListener("click", function(e) {
  if (e.target.id === "noBtn") {
    noClicks++;
    const msg = document.getElementById("reactionMsg");
    if (noClicks >= 3) {
      e.target.disabled = true;
      e.target.style.opacity = "0.3";
      e.target.textContent   = "😅 Not allowed";
      if (msg) msg.textContent = "There's no escaping love! 💙";
    } else {
      if (msg) msg.textContent = noResponses[noClicks - 1];
    }
  }

  if (e.target.id === "yesBtn") {
    const msg = document.getElementById("reactionMsg");
    if (msg) msg.textContent = "Knew it! 🎉 Happy Birthday Bhaiya! 💙";
    launchConfetti();
  }
});

/* ── Canvas Confetti ── */
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#c9a84c", "#e8c97a", "#f5e6c0", "#60a5fa", "#f472b6", "#fff"];
  const pieces = Array.from({ length: 140 }, () => ({
    x:  Math.random() * canvas.width,
    y:  -10 - Math.random() * 200,
    r:  3 + Math.random() * 5,
    d:  1 + Math.random() * 3,
    c:  colors[Math.floor(Math.random() * colors.length)],
    ro: Math.random() * Math.PI * 2,
    rv: (Math.random() - 0.5) * 0.15,
    dx: (Math.random() - 0.5) * 2.5,
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.ro);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
      p.y  += p.d;
      p.x  += p.dx;
      p.ro += p.rv;
    });
    frame++;
    if (frame < 200) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ── Image modal ── */
function openImage(img) {
  const modal    = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  if (!modal || !modalImg) return;
  modalImg.src = img.src;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeImage() {
  const modal = document.getElementById("imageModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

/* Close modal on Escape */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeImage();
});