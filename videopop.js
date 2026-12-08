/* videopop.js — "영상 보러 가기"를 누르면 같은 화면에 팝업으로 재생. 바탕·닫기·Esc로 닫는다.
   JS가 꺼져 있으면 버튼은 영상 파일로 이동한다. */
(function () {
  var link = document.querySelector('a[href$="hero_16x9.mp4"]');
  if (!link) return;
  var box = document.createElement('div');
  box.className = 'lightbox videobox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', '작업 소개 영상 — 바탕을 누르면 닫힙니다');

  var inner = document.createElement('div');
  var closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = '닫기';
  var video = document.createElement('video');
  video.controls = true;
  video.loop = true;
  video.muted = true;
  video.setAttribute('playsinline', '');
  inner.appendChild(video);
  inner.appendChild(closeBtn);
  box.appendChild(inner);
  document.body.appendChild(box);

  function close() {
    video.pause();
    box.hidden = true;
    document.body.style.overflow = '';
    link.focus();
  }
  link.addEventListener('click', function (e) {
    e.preventDefault();
    if (!video.getAttribute('src')) video.src = link.getAttribute('href');
    video.currentTime = 0;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    video.play();
    closeBtn.focus();
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
