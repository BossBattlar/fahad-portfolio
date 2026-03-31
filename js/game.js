/* ============================================================
   game.js — Asteroid Dodge Mini Game
   Space shooter: dodge asteroids, survive as long as possible
============================================================ */

(function () {
  const canvas      = document.getElementById('game-canvas');
  const scoreEl     = document.getElementById('scoreDisplay');
  const livesEl     = document.getElementById('livesDisplay');
  const gameBtn     = document.getElementById('gameBtn');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ── State ─────────────────────────────────────────────── */
  let running   = false;
  let score     = 0;
  let lives     = 3;
  let frame     = 0;
  let animId;

  const asteroids = [];
  const particles = [];

  const ship = { x: 50, y: 100, vy: 0 };

  /* ── Resize canvas to container width ──────────────────── */
  function resize() {
    if (!running) {
      canvas.width  = canvas.parentElement.clientWidth || 400;
      canvas.height = 200;
      drawIdle();
    }
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Controls ──────────────────────────────────────────── */
  document.addEventListener('keydown', e => {
    if ((e.code === 'Space' || e.code === 'ArrowUp') && running) {
      ship.vy = -4.5;
      e.preventDefault();
    }
  });
  canvas.addEventListener('click', () => { if (running) ship.vy = -4.5; });

  /* ── Spawn asteroid ─────────────────────────────────────── */
  function spawnAsteroid() {
    asteroids.push({
      x:        canvas.width + 20,
      y:        20 + Math.random() * (canvas.height - 40),
      r:        6 + Math.random() * 14,
      vx:       -(2.5 + score * 0.018 + Math.random() * 2),
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.1,
    });
  }

  /* ── Draw ship ──────────────────────────────────────────── */
  function drawShip(x, y) {
    ctx.save();
    ctx.translate(x, y);

    // Engine flame
    ctx.shadowBlur  = 12;
    ctx.shadowColor = '#f4b400';
    ctx.fillStyle   = '#f4b400';
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(-10, 2);
    ctx.lineTo(-8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Body
    ctx.fillStyle = '#e8eef8';
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-8, -5);
    ctx.lineTo(-8, 5);
    ctx.closePath();
    ctx.fill();

    // Cockpit window
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(4, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /* ── Draw asteroid ──────────────────────────────────────── */
  function drawAsteroid(a) {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(a.rotation);

    ctx.fillStyle   = '#6a6a8a';
    ctx.strokeStyle = '#8a8aaa';
    ctx.lineWidth   = 1;

    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const dist  = a.r * (0.8 + Math.sin(i * 1.7 + 0.5) * 0.2);
      i === 0
        ? ctx.moveTo(Math.cos(angle) * dist, Math.sin(angle) * dist)
        : ctx.lineTo(Math.cos(angle) * dist, Math.sin(angle) * dist);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /* ── Starfield background ───────────────────────────────── */
  function drawBackground() {
    ctx.fillStyle = '#050810';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 60; i++) {
      const sx    = ((i * 137 + frame * 0.3) % canvas.width);
      const sy    = (i * 97) % canvas.height;
      const alpha = 0.15 + (i % 5) * 0.1;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(sx, sy, 1, 1);
    }
  }

  /* ── Main game loop ─────────────────────────────────────── */
  function gameLoop() {
    if (!running) return;
    animId = requestAnimationFrame(gameLoop);
    frame++;

    drawBackground();

    /* Ship physics */
    ship.vy  += 0.15;                                    // gravity
    ship.y   += ship.vy;
    ship.y    = Math.max(12, Math.min(canvas.height - 12, ship.y));

    /* Spawn */
    const spawnRate = Math.max(35, 80 - Math.floor(score / 10));
    if (frame % spawnRate === 0) spawnAsteroid();

    /* Update & check asteroids */
    for (let i = asteroids.length - 1; i >= 0; i--) {
      const a = asteroids[i];
      a.x        += a.vx;
      a.rotation += a.rotSpeed;

      // Collision with ship
      const dx = ship.x - a.x;
      const dy = ship.y - a.y;
      if (Math.sqrt(dx * dx + dy * dy) < a.r + 7) {
        lives--;
        livesEl.textContent = 'LIVES: ' + '♥'.repeat(Math.max(0, lives));

        // Explosion particles
        for (let p = 0; p < 14; p++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.5 + Math.random() * 3;
          particles.push({
            x: ship.x, y: ship.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: p % 2 === 0 ? '#f4b400' : '#ff3b6e',
          });
        }

        asteroids.splice(i, 1);

        if (lives <= 0) { endGame(); return; }

        // Reset ship position
        ship.y  = canvas.height / 2;
        ship.vy = 0;
        continue;
      }

      // Off-screen
      if (a.x < -40) asteroids.splice(i, 1);
      else drawAsteroid(a);
    }

    /* Particles */
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x    += p.vx;
      p.y    += p.vy;
      p.life -= 0.05;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle   = p.color;
      ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      ctx.globalAlpha = 1;
      if (p.life <= 0) particles.splice(i, 1);
    }

    /* Draw ship */
    drawShip(ship.x, ship.y);

    /* Score tick */
    if (frame % 5 === 0) {
      score++;
      scoreEl.textContent = 'SCORE: ' + score;
    }

    /* Level badge */
    const level = Math.floor(score / 60) + 1;
    ctx.fillStyle = 'rgba(244,180,0,0.15)';
    ctx.fillRect(canvas.width - 88, 6, 82, 18);
    ctx.fillStyle = '#f4b400';
    ctx.font      = '9px "JetBrains Mono", monospace';
    ctx.fillText('LVL ' + level, canvas.width - 78, 19);
  }

  /* ── Start ──────────────────────────────────────────────── */
  function startGame() {
    cancelAnimationFrame(animId);
    running = true;
    score   = 0;
    lives   = 3;
    frame   = 0;
    asteroids.length = 0;
    particles.length = 0;
    ship.y  = canvas.height / 2;
    ship.vy = 0;

    scoreEl.textContent = 'SCORE: 0';
    livesEl.textContent = 'LIVES: ♥♥♥';
    gameBtn.textContent = 'RESTART';
    gameLoop();
  }

  /* ── End ────────────────────────────────────────────────── */
  function endGame() {
    running = false;
    cancelAnimationFrame(animId);

    ctx.fillStyle = 'rgba(5,8,16,0.88)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle    = '#f4b400';
    ctx.font         = 'bold 18px "Syne", sans-serif';
    ctx.textAlign    = 'center';
    ctx.fillText('MISSION OVER', canvas.width / 2, canvas.height / 2 - 12);

    ctx.font      = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#8896b0';
    ctx.fillText('FINAL SCORE: ' + score, canvas.width / 2, canvas.height / 2 + 12);
    ctx.textAlign = 'left';

    gameBtn.textContent = 'RETRY MISSION';
  }

  /* ── Idle screen ────────────────────────────────────────── */
  function drawIdle() {
    canvas.width  = canvas.parentElement.clientWidth || 400;
    canvas.height = 200;
    drawBackground();
    drawShip(50, canvas.height / 2);

    ctx.fillStyle = 'rgba(5,8,16,0.55)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#f4b400';
    ctx.font      = 'bold 13px "Syne", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PRESS START MISSION', canvas.width / 2, canvas.height / 2 + 5);
    ctx.textAlign = 'left';
  }

  /* ── Button wiring ──────────────────────────────────────── */
  gameBtn.addEventListener('click', startGame);
})();
