// Profile photo protection: no right-click menu and no drag. These used to be
// inline on* attributes; they live here so the Content-Security-Policy can
// forbid inline event handlers. The draggable="false" attribute stays on the <img>.
(function () {
  var photos = document.querySelectorAll('.profile-photo');
  function block(e) { e.preventDefault(); }
  for (var i = 0; i < photos.length; i++) {
    photos[i].addEventListener('contextmenu', block);
    photos[i].addEventListener('dragstart', block);
  }
})();
