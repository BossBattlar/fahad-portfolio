/* ============================================================
   mini-solar.js — Lab Module: Mini Three.js Solar System
   Mouse-interactive miniature solar system explorer
============================================================ */

(function () {
  const canvas = document.getElementById('mini-solar');
  if (!canvas || !window.THREE) return;

  const THREE = window.THREE;

  /* ── Renderer ──────────────────────────────────────────── */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 500);
  camera.position.set(0, 25, 55);
  camera.lookAt(0, 0, 0);

  /* ── Resize helper ─────────────────────────────────────── */
  function resize() {
    const w = canvas.parentElement.clientWidth || 400;
    const h = 250;
    renderer.setSize(w, h);
    canvas.style.height = h + 'px';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Stars ─────────────────────────────────────────────── */
  const sg = new THREE.BufferGeometry();
  const sp = new Float32Array(800 * 3);
  for (let i = 0; i < sp.length; i++) sp[i] = (Math.random() - 0.5) * 400;
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.4 })));

  /* ── Lighting ──────────────────────────────────────────── */
  scene.add(new THREE.AmbientLight(0x111122, 1));
  scene.add(new THREE.PointLight(0xfff5e0, 2.5, 200));

  /* ── Sun ───────────────────────────────────────────────── */
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(3, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd040 })
  );
  scene.add(sun);

  /* ── Planets ───────────────────────────────────────────── */
  const PLANET_DATA = [
    { r: 0.8, dist: 8,  speed: 2.0,  color: 0x9e8e7e },
    { r: 1.2, dist: 13, speed: 1.2,  color: 0x3a7bd5 },
    { r: 1.0, dist: 18, speed: 0.7,  color: 0xc1440e },
    { r: 2.5, dist: 27, speed: 0.3,  color: 0xc88b3a },
    { r: 2.0, dist: 37, speed: 0.15, color: 0xe4d191, ring: true },
  ];

  const planets = PLANET_DATA.map(pd => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(pd.r, 16, 16),
      new THREE.MeshLambertMaterial({ color: pd.color })
    );
    scene.add(mesh);

    if (pd.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(pd.r * 1.3, pd.r * 1.9, 32),
        new THREE.MeshBasicMaterial({ color: 0xd4b76a, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
      );
      ring.rotation.x = Math.PI / 2.5;
      mesh.add(ring);
    }

    return { mesh, ...pd, angle: Math.random() * Math.PI * 2 };
  });

  /* ── Mouse interaction ─────────────────────────────────── */
  let mouseX = 0, mouseY = 0;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width  - 0.5;
    mouseY = (e.clientY - rect.top)  / rect.height - 0.5;
  });

  /* ── Animate ───────────────────────────────────────────── */
  let t = 0;

  function animate() {
    requestAnimationFrame(animate);
    t += 0.005;

    planets.forEach(p => {
      p.angle += p.speed * 0.005;
      p.mesh.position.x = Math.cos(p.angle) * p.dist;
      p.mesh.position.z = Math.sin(p.angle) * p.dist;
      p.mesh.rotation.y += 0.01;
    });

    sun.scale.setScalar(1 + Math.sin(t * 3) * 0.02);

    camera.position.x = mouseX * 10;
    camera.position.y = 25 - mouseY * 8;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
})();
