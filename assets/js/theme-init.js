// Runs in <head>, before first paint, so the stored theme is applied with no
// flash. Kept as its own file (not inline) so the Content-Security-Policy can
// forbid inline scripts. Must stay a plain blocking <script src> — no
// async/defer.
(function () {
  try {
    var t = localStorage.getItem('theme');
    // Only the two known values are ever written to the DOM; anything else means auto.
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  } catch (e) {}
})();
