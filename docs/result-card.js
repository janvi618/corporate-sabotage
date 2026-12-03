/*
 * The picture a player saves or posts at the end: a title, a line, two numbers
 * and six small results. Drawn on a canvas so both editions can offer it as a
 * PNG without any server. Call ResultCard.draw({...}) for a 1200 × 630 canvas.
 */
(function (root) {
'use strict';
const TONE = { strong: '#bbd4ad', mixed: '#e4c791', weak: '#8f9c87', forced: '#edb49e' };
const LEGEND = [['strong', 'moved'], ['mixed', 'partly'], ['weak', 'stuck'], ['forced', 'ordered']];
const BACK = '#131b15';

// One office result: a full dot, a half dot, a ring, or a triangle for an order.
function mark(g, quality, x, y, r) {
  const tone = TONE[quality] || '#55604f';
  g.fillStyle = tone; g.strokeStyle = tone; g.lineWidth = Math.max(2, r / 4);
  g.beginPath();
  if (quality === 'forced') { g.moveTo(x, y - r); g.lineTo(x + r * 1.05, y + r * .9); g.lineTo(x - r * 1.05, y + r * .9); g.closePath(); g.fill(); return; }
  g.arc(x, y, r, 0, Math.PI * 2);
  if (quality === 'weak') { g.stroke(); return; }
  g.fill();
  if (quality === 'mixed') { g.fillStyle = BACK; g.beginPath(); g.arc(x, y, r - 1, -Math.PI / 2, Math.PI / 2); g.fill(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); }
}

function draw(o) {
  const W = 1200, H = 630, c = root.document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const serif = `${o.serif || 'P052'}, "Palatino Linotype", Georgia, serif`, sans = '"Open Sans", Arial, sans-serif';
  const spaced = (text, x, y, gap) => { for (const ch of text) { g.fillText(ch, x, y); x += g.measureText(ch).width + gap; } };
  g.fillStyle = BACK; g.fillRect(0, 0, W, H);
  const glow = g.createRadialGradient(W * .78, H * .2, 40, W * .78, H * .2, 620);
  glow.addColorStop(0, 'rgba(201,170,116,.20)'); glow.addColorStop(1, 'rgba(201,170,116,0)');
  g.fillStyle = glow; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#c9aa74'; g.lineWidth = 3; g.strokeRect(26, 26, W - 52, H - 52);
  g.strokeStyle = 'rgba(201,170,116,.35)'; g.lineWidth = 1; g.strokeRect(38, 38, W - 76, H - 76);
  // A fan of brass lines, the motif on the office walls.
  g.save(); g.translate(W - 150, H + 40); g.strokeStyle = 'rgba(201,170,116,.15)'; g.lineWidth = 2;
  for (let k = 0; k < 13; k++) { const a = Math.PI + k * Math.PI / 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 420, Math.sin(a) * 420); g.stroke(); }
  g.restore();
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#c9aa74'; g.font = `600 22px ${sans}`; spaced('HALDEN WORKS  ·  CORPORATE SABOTAGE', 76, 104, 3.2);
  g.fillStyle = '#bec4b5'; g.font = `400 22px ${sans}`; g.fillText(`${o.scenario}  ·  my result`, 76, 140);
  g.fillStyle = '#f3e8d3'; let size = 96; g.font = `400 ${size}px ${serif}`;
  while (g.measureText(o.title).width > W - 160 && size > 52) { size -= 4; g.font = `400 ${size}px ${serif}`; }
  g.fillText(o.title, 74, 262);
  g.fillStyle = '#e4c791'; g.font = `italic 400 34px ${serif}`;
  let line = '', y = 322;
  for (const word of String(o.line).split(' ')) { if (line && g.measureText(line + word).width > W - 190) { g.fillText(line.trim(), 76, y); y += 46; line = ''; } line += word + ' '; }
  g.fillText(line.trim(), 76, y);
  const bar = (label, value, x, by, color) => {
    g.fillStyle = '#bec4b5'; g.font = `600 19px ${sans}`; spaced(label.toUpperCase(), x, by, 2);
    g.fillStyle = '#f3e8d3'; g.font = `400 62px ${serif}`; g.fillText(value + '%', x, by + 66);
    g.fillStyle = 'rgba(243,232,211,.2)'; g.fillRect(x, by + 84, 330, 6);
    g.fillStyle = color; g.fillRect(x, by + 84, 330 * value / 100, 6);
  };
  bar('Useful work that held', o.progress, 76, 430, '#c9aa74');
  bar('Team trust', o.trust, 470, 430, '#b3c8a5');
  const gx = 880, gy = 432;
  g.fillStyle = '#bec4b5'; g.font = `600 19px ${sans}`; spaced('SIX OFFICES', gx, gy, 2);
  o.rooms.forEach((quality, i) => mark(g, quality, gx + 13 + i * 42, gy + 52, 14));
  g.font = `400 15px ${sans}`; let lx = gx;
  for (const [quality, word] of LEGEND) { mark(g, quality, lx + 5, gy + 92, 5); g.fillStyle = '#a3ad9a'; g.fillText(word, lx + 15, gy + 97); lx += 15 + g.measureText(word).width + 14; }
  g.fillStyle = '#a3ad9a'; g.font = `400 19px ${sans}`; g.fillText(String(o.url || '').replace(/^https?:\/\//, ''), 76, H - 62);
  return c;
}
// Resolves once the faces the card uses are ready, so the first drawing is not in a fallback font.
function ready(serifName) {
  const fonts = root.document.fonts, name = serifName || 'P052';
  if (!fonts || !fonts.load) return Promise.resolve();
  return Promise.all([fonts.load(`96px ${name}`), fonts.load(`italic 34px ${name}`), fonts.load('600 22px "Open Sans"')]).catch(() => {});
}
root.ResultCard = { draw, ready };
})(typeof window !== 'undefined' ? window : globalThis);
