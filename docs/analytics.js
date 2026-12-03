/*
 * Four funnel events, and nothing else:
 *   scenario_started          { scenario, edition: '3d' | 'conversation' }
 *   room_completed            { room: 1–6 in the order visited, office: 1–6 on the floor plan, result }
 *   boardroom_completed       { outcome, title }
 *   replay_or_share_clicked   { action }
 *
 * No analytics service is included. An event is passed on only if the page has
 * already loaded one of the services below; otherwise nothing leaves the browser.
 * To switch tracking on, add your provider's own snippet to index.html and
 * classic.html (see the README). No names, answers or free text are ever sent.
 */
(function (root) {
'use strict';
const log = [];
function track(name, props) {
  const data = Object.assign({}, props);
  log.push({ name, data, at: Date.now() });
  if (log.length > 200) log.shift();
  try { root.dispatchEvent(new CustomEvent('halden:track', { detail: { name, data } })); } catch {}
  try { if (typeof root.plausible === 'function') root.plausible(name, { props: data }); } catch {}
  try { if (root.umami && typeof root.umami.track === 'function') root.umami.track(name, data); } catch {}
  try { if (root.posthog && typeof root.posthog.capture === 'function') root.posthog.capture(name, data); } catch {}
  try { if (typeof root.gtag === 'function') root.gtag('event', name, data); } catch {}
}
root.track = track;
root.trackLog = log;
if (typeof module !== 'undefined' && module.exports) module.exports = { track, log };
})(typeof window !== 'undefined' ? window : globalThis);
