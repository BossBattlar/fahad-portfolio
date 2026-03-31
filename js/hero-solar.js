/* ============================================================
   hero-solar.js — Three.js Hero Solar System
   Full-screen interactive starfield with orbiting planets
   and mouse-driven camera parallax
============================================================ */

(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;

  const THREE = window.THREE;

  /* ── Renderer ──────────────────────────────────────────── */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(0, 40, 120);
  camera.lookAt(0, 0, 0);

  /* ── Stars ─────────────────────────────────────────────── */
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(3000 * 3);
  for (let i = 0; i < starPos.length; i++) starPos[i] = (Math.random() - 0.5) * 1500;
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.5 })));

  /* ── Nebula Particles ──────────────────────────────────── */
  const nebGeo = new THREE.BufferGeometry();
  const nebPos = new Float32Array(600 * 3);
  for (let i = 0; i < 600 * 3; i += 3) {
    const r     = 80 + Math.random() * 200;
    const theta = Math.random() * Math.PI * 2;
    const phi   = (Math.random() - 0.5) * Math.PI * 0.6;
    nebPos[i]   = r * Math.cos(theta) * Math.cos(phi);
    nebPos[i+1] = r * Math.sin(phi) * 0.3;
    nebPos[i+2] = r * Math.sin(theta) * Math.cos(phi);
  }
  nebGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
  scene.add(new THREE.Points(nebGeo, new THREE.PointsMaterial({
    color: 0x4a1fa8, size: 1.5, transparent: true, opacity: 0.4
  })));

  /* ── Lighting ──────────────────────────────────────────── */
  scene.add(new THREE.AmbientLight(0x111122, 0.8));
  scene.add(new THREE.PointLight(0xfff5e0, 3, 300));

  /* ── Sun ───────────────────────────────────────────────── */
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(6, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd040 })
  );
  scene.add(sun);

  // Glow shell
  sun.add(new THREE.Mesh(
    new THREE.SphereGeometry(8, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xf4b400, transparent: true, opacity: 0.12, side: THREE.BackSide })
  ));

  /* ── Planets ───────────────────────────────────────────── */
  const PLANET_DATA = [
    { r: 1.2, dist: 15,  speed: 1.6,  color: 0x9e8e7e },
    { r: 2.1, dist: 22,  speed: 1.1,  color: 0xe8c97a },
    { r: 2.3, dist: 32,  speed: 0.8,  color: 0x3a7bd5 },
    { r: 1.7, dist: 42,  speed: 0.6,  color: 0xc1440e },
    { r: 4.8, dist: 60,  speed: 0.3,  color: 0xc88b3a },
    { r: 4.0, dist: 80,  speed: 0.2,  color: 0xe4d191, ring: true },
    { r: 3.0, dist: 97,  speed: 0.12, color: 0x7de8e8 },
    { r: 2.8, dist: 110, speed: 0.08, color: 0x4b70dd },
  ];

  const planets = PLANET_DATA.map(pd => {
    // Orbit ring
    const orbitMesh = new THREE.Mesh(
      new THREE.RingGeometry(pd.dist - 0.1, pd.dist + 0.1, 128),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.06 })
    );
    orbitMesh.rotation.x = Math.PI / 2;
    scene.add(orbitMesh);

    // Planet mesh
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(pd.r, 24, 24),
      new THREE.MeshLambertMaterial({ color: pd.color })
    );
    scene.add(mesh);

    // Saturn ring
    if (pd.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(pd.r * 1.4, pd.r * 2.2, 64),
        new THREE.MeshBasicMaterial({ color: 0xd4b76a, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
      );
      ring.rotation.x = Math.PI / 2.5;
      mesh.add(ring);
    }

    return { mesh, ...pd, angle: Math.random() * Math.PI * 2 };
  });

  /* ── Mouse Parallax ────────────────────────────────────── */
  let targetRotX = 0, targetRotY = 0;
  let currentRotX = 0, currentRotY = 0;

  window.addEventListener('mousemove', e => {
    targetRotY = (e.clientX / window.innerWidth  - 0.5) * 0.15;
    targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.08;
  });

  /* ── Resize ────────────────────────────────────────────── */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* ── Animate ───────────────────────────────────────────── */
  let t = 0;

  function animate() {
    requestAnimationFrame(animate);
    t += 0.004;

    // Orbit planets
    planets.forEach(p => {
      p.angle += p.speed * 0.004;
      p.mesh.position.x = Math.cos(p.angle) * p.dist;
      p.mesh.position.z = Math.sin(p.angle) * p.dist;
      p.mesh.rotation.y += 0.01;
    });

    // Sun pulse
    sun.scale.setScalar(1 + Math.sin(t * 2) * 0.015);

    // Camera parallax
    currentRotX += (targetRotX - currentRotX) * 0.04;
    currentRotY += (targetRotY - currentRotY) * 0.04;
    camera.position.x = Math.sin(currentRotY) * 120;
    camera.position.y = 40 + currentRotX * 20;
    camera.position.z = Math.cos(currentRotY) * 120;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
})();
