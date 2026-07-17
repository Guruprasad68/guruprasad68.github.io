// Scroll-spy for the sticky section tabs: highlights the tab of the section
// currently in view. Progressive enhancement — tabs work fine without it.
(function () {
  var tabs = document.querySelectorAll('.section-tabs a[href^="#"]');
  if (!tabs.length) return;

  var heads = [];
  for (var i = 0; i < tabs.length; i++) {
    var el = document.getElementById(tabs[i].getAttribute('href').slice(1));
    if (el) heads.push({ el: el, tab: tabs[i] });
  }
  if (!heads.length) return;

  var ticking = false;

  function update() {
    ticking = false;
    var offset = 96; // just below the sticky tab bar
    var current = heads[0];
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].el.getBoundingClientRect().top <= offset) current = heads[i];
    }
    // Pinned to the bottom → last section wins even if its heading sits low.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = heads[heads.length - 1];
    }
    for (var j = 0; j < heads.length; j++) {
      heads[j].tab.classList.toggle('is-active', heads[j] === current);
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
