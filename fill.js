// Email and résumé pages: fill in the blanks of a message, copy text. Nothing typed here leaves the page.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var fill = document.querySelector('.fill');
    if (fill && fill.querySelector('input')) {
      fill.hidden = false;
      var blanks = document.querySelectorAll('.msg .blank[data-k]');
      blanks.forEach(function (b) { b.dataset.label = b.textContent; });
      fill.addEventListener('input', function (e) {
        blanks.forEach(function (b) {
          if (b.dataset.k !== e.target.dataset.k) return;
          var v = e.target.value.trim();
          b.textContent = v || b.dataset.label;
          b.classList.toggle('done', !!v);
        });
      });
    }
    if (!navigator.clipboard) return;
    document.querySelectorAll('.copy').forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        navigator.clipboard.writeText(document.getElementById(b.dataset.target).textContent).then(function () {
          var on = function (done) { b.querySelector('.c0').hidden = done; b.querySelector('.c1').hidden = !done; };
          on(true);
          setTimeout(function () { on(false); }, 1600);
        });
      });
    });
  });
})();
