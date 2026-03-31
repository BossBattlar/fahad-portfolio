/* ============================================================
   cursor.js — Custom Cursor with physics-based ring follow
============================================================ */

(function () {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');

  let mx = 0, my = 0;   // mouse position
  let rx = 0, ry = 0;   // ring position (lagged)
  let animId;

  /* Track mouse */
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  /* Expand on interactive elements */
  const onEnter = () => { cursor.classList.add('hovered'); ring.classList.add('hovered'); };
  const onLeave = () => { cursor.classList.remove('hovered'); ring.classList.remove('hovered'); };

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
  });

  /* Smooth ring follow (lerp) */
  function loop() {
    animId = requestAnimationFrame(loop);
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
  }
  loop();
})();
