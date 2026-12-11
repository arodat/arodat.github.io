// BiAyKo Digital Solutions — shared site script

// Close the Mobile Projects menu when clicking elsewhere or choosing an item.
document.addEventListener('click', function (e) {
  document.querySelectorAll('.nav details[open]').forEach(function (d) {
    if (!d.contains(e.target) || e.target.closest('.dropdown a')) d.removeAttribute('open');
  });
  if (e.target.closest('.nav a')) document.getElementById('menu').checked = false;
});

// Quiet visitor counter in the footer (Abacus, no cookies).
// Each browser is counted once; later visits only read the total.
(function () {
  var el = document.getElementById('visits');
  if (!el || !window.fetch) return;
  var api = 'https://abacus.jasoncameron.dev/';
  var key = 'arodat-github-io/visitors';
  var seen = false;
  try { seen = localStorage.getItem('ba_visited') === '1'; } catch (e) {}
  fetch(api + (seen ? 'get/' : 'hit/') + key)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || typeof d.value !== 'number') return;
      if (!seen) { try { localStorage.setItem('ba_visited', '1'); } catch (e) {} }
      el.textContent = ' · ' + d.value.toLocaleString('en-US') + ' visitors';
      el.hidden = false;
    })
    .catch(function () {});
})();
