(function () {
  var KEY = 'theme';
  var root = document.documentElement;

  // Anything other than the two explicit themes (missing, stale, or tampered
  // storage) is treated as 'auto', so only known values ever reach the DOM.
  function normalize(mode) {
    return mode === 'light' || mode === 'dark' ? mode : 'auto';
  }

  function current() {
    try { return normalize(localStorage.getItem(KEY)); } catch (e) { return 'auto'; }
  }

  function apply(mode) {
    mode = normalize(mode);
    if (mode === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', mode);
    }
    var group = document.querySelector('.theme-toggle');
    if (group) group.setAttribute('data-mode', mode); // drives the sliding thumb (CSS)
    var btns = document.querySelectorAll('.theme-toggle button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].dataset.theme === mode ? 'true' : 'false');
    }
  }

  apply(current());

  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    var btns = document.querySelectorAll('.theme-toggle button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        var mode = normalize(e.currentTarget.dataset.theme);
        try { localStorage.setItem(KEY, mode); } catch (err) {}
        apply(mode);
      });
    }
  });
})();
