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
  el.append(lead + (rest ? ' - ' : ''));
  if (rest) { const s = document.createElement('span'); s.textContent = rest; el.append(s); }
}
for (const el of document.querySelectorAll('[data-brand="tagline-text"]')) el.textContent = BRAND.tagline;
for (const el of document.querySelectorAll('[data-brand="name"]')) el.textContent = BRAND.name;
document.title = `${BRAND.name} - ${BRAND.tagline}`;
