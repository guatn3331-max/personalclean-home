(function () {
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var isOpen = item.classList.toggle('open');
      var plus = btn.querySelector('.faq-plus');
      if (plus) plus.textContent = isOpen ? '−' : '+';
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
})();
