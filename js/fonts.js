/* Carga las Google Fonts sin bloquear el primer pintado (la CSP no permite onload en línea). */
(function () {
  var l = document.querySelector('link[data-fonts-async]');
  if (!l) return;
  function on() { l.media = 'all'; }
  l.addEventListener('load', on);
  if (l.sheet) on();
  setTimeout(on, 4000); // red de seguridad
})();
