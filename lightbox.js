/* lightbox.js — 광고 포스터를 누르면 작게 띄우고, 바탕(또는 Esc)을 누르면 닫는다 */
(function () {
  var links = document.querySelectorAll('.ad-grid a.photo');
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', '포스터 크게 보기 — 바탕을 누르면 닫힙니다');
  box.tabIndex = -1;
  var img = document.createElement('img');
  box.appendChild(img);
  document.body.appendChild(box);
  var opener = null;

  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (opener) opener.focus();
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      opener = a;
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      box.focus();
    });
  });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
