{
  const NS = "http://www.w3.org/2000/svg";
  const grille = document.getElementById("grille"), speaker = document.getElementById("speaker");
  const dot = (to, x, y, r) => { const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", r); to.append(c); return c; };

  // Speaker grille: dots grow where the sound wave passes.
  const dots = [], step = 25;
  for (let y = 62; y <= 462; y += step) for (let x = 55; x <= 505; x += step) dots.push({ x, y, c: dot(grille, x, y, 3) });
  const draw = (t) => { for (const { x, y, c } of dots) {
    const u = (x - 55) / 450, wave = 262 + Math.sin(u * 7.5 - t) * (54 + 62 * Math.sin(u * Math.PI)) ;
    c.setAttribute("r", (3 + 7.6 * Math.exp(-(((y - wave) / 44) ** 2))).toFixed(2));
  } };
  draw(0.6);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let seen = true;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(speaker);
  const frame = (now) => { if (seen && !still.matches) draw(0.6 + now / 900); requestAnimationFrame(frame); };
  requestAnimationFrame(frame);

  // Volume of each scene, drawn with the same dots.
  const level = { morning: (u) => 1 + 6 * Math.min(1, u * 1.12), home: () => 6, bed: (u) => u < 0.8 ? 4 : 4 * (1 - (u - 0.8) / 0.2) };
  for (const svg of document.querySelectorAll("[data-curve]")) for (let i = 0; i < 20; i++) for (let j = 0; j < 7; j++) {
    const on = j < Math.round(level[svg.dataset.curve](i / 19));
    const c = dot(svg, 10 + i * 20, 140 - j * 20, on ? 8 : 2.6);
    c.setAttribute("fill", "currentColor"); if (!on) c.setAttribute("opacity", ".45");
  }
}
