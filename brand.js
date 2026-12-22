// SPDX-License-Identifier: AGPL-3.0-or-later
// Rushdun landing page - Copyright (C) 2026 Abdul, Hashim. See LICENSE.
// Name and tagline live here only; the page fills them in.
export const BRAND = {
  name: 'Rushdun',
  tagline: "Autonomous driving simulator - Don't rush, deliver standards.",
  descriptor: 'Advanced Drive Anywhere Simulator (ADAS/AD)',
};

const [lead, rest] = BRAND.tagline.split(' - ');
for (const el of document.querySelectorAll('[data-brand="tagline"]')) {
  el.textContent = '';
  el.append(lead);
  if (rest) { const s = document.createElement('span'); s.textContent = rest; el.append(s); }
}
for (const el of document.querySelectorAll('[data-brand="tagline-text"]')) el.textContent = BRAND.tagline;
for (const el of document.querySelectorAll('[data-brand="name"]')) el.textContent = BRAND.name;
document.title = `${BRAND.name} - ${BRAND.tagline}`;

// Hero entrance: one spring on transform and opacity, started in a frame; skipped for reduced motion.
const scene = document.getElementById('scene');
if (scene && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  scene.style.opacity = '0';
  scene.style.transform = 'translateY(28px) scale(.97)';
  requestAnimationFrame((t0) => {
    const k = 170, c = 22; // stiffness, damping (slightly under-damped)
    let x = 0, v = 0, last = t0;
    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
      v += (-k * (x - 1) - c * v) * dt; x += v * dt;
      const p = Math.min(Math.max(x, 0), 1.04);
      scene.style.opacity = String(Math.min(1, p * 1.4));
      scene.style.transform = `translateY(${(1 - x) * 28}px) scale(${.97 + .03 * x})`;
      if (Math.abs(x - 1) > .001 || Math.abs(v) > .01) requestAnimationFrame(step);
      else { scene.style.opacity = ''; scene.style.transform = ''; }
    };
    requestAnimationFrame(step);
  });
}
