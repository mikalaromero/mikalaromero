document.addEventListener('DOMContentLoaded', () => {
  /* ─── SPARKLE CURSOR TRAIL ─── */
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -100, y: -100 };
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Throttle mousemove for performance
  let lastSparkle = 0;
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    const now = Date.now();
    if (now - lastSparkle > 60) {
      lastSparkle = now;
      for (let i = 0; i < 2; i++) {
        particles.push(createParticle(e.clientX, e.clientY));
      }
    }
  });

  // Click anywhere for a little burst of sparkles! ✨
  document.addEventListener('click', (e) => {
    for (let i = 0; i < 14; i++) {
      const p = createParticle(e.clientX, e.clientY);
      const angle = (Math.PI * 2 * i) / 14;
      const speed = 2 + Math.random() * 2;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.decay = 0.02 + Math.random() * 0.015;
      particles.push(p);
    }
  });

  function createParticle(x, y) {
    const symbols = ['✦', '✧', '⋆', '♡', '✿', '·'];
    const colors = ['#F3A9C8', '#E6DDF5', '#754494', '#FFD6E8', '#FFF8FA'];
    return {
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 8,
      life: 1,
      decay: Math.random() * 0.025 + 0.015,
      vx: (Math.random() - 0.5) * 1.5,
      vy: Math.random() * -1.5 - 0.5
    };
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        return;
      }

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.font = `${p.size}px serif`;
      ctx.fillStyle = p.color;
      ctx.fillText(p.symbol, p.x, p.y);
      ctx.restore();
    });

    // Cap particles for performance
    if (particles.length > 80) {
      particles = particles.slice(-80);
    }

    animFrame = requestAnimationFrame(animateParticles);
  }
  animateParticles();});