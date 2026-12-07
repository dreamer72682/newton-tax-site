// Mobile menu toggle + dismissible alert banner. No external libraries.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
