/* Versión navideña del sitio.
   Se enciende sola del 1 de diciembre al 6 de enero (hora de Chile) y se apaga sola después.
   Para probarla o forzarla: añade ?navidad=1 a la dirección (y ?navidad=0 para verla apagada). */
(function () {
  var root = document.documentElement;
  var on;

  var m = /[?&]navidad=(1|0)/.exec(location.search);
  if (m) {
    on = m[1] === '1';
    try { sessionStorage.setItem('lupita_navidad', m[1]); } catch (e) {}
  } else {
    try {
      var saved = sessionStorage.getItem('lupita_navidad');
      if (saved !== null) on = saved === '1';
    } catch (e) {}
  }
  if (on === undefined) {
    var month = 0, day = 0;
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santiago', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
      parts.forEach(function (p) { if (p.type === 'month') month = +p.value; if (p.type === 'day') day = +p.value; });
    } catch (e) {
      var d = new Date(); month = d.getMonth() + 1; day = d.getDate();
    }
    on = month === 12 || (month === 1 && day <= 6);
  }
  if (!on) return;

  root.classList.add('navidad');

  function textos() {
    // Saludo bajo el logo
    var tagline = document.querySelector('.hero__tagline');
    if (tagline && !document.querySelector('.nav-pill')) {
      var pill = document.createElement('p');
      pill.className = 'nav-pill';
      pill.innerHTML = '<span aria-hidden="true">✦</span> Felices Fiestas <span aria-hidden="true">✦</span>';
      tagline.parentNode.insertBefore(pill, tagline);
    }
    // Pantalla de bienvenida
    var sub = document.querySelector('.splash__sub');
    if (sub) sub.textContent = 'Felices Fiestas · by Mister Mechada';
    // Llamado final
    var title = document.querySelector('.final-cta .section-title');
    if (title) title.innerHTML = '¿Listo para una Navidad<br><span class="gold">con sabor?</span>';
    var lead = document.querySelector('.final-cta > p');
    if (lead) lead.textContent = 'Felices Fiestas de parte de todo el equipo. Arma tu pedido desde la carta o escríbenos directo por WhatsApp.';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', textos);
  else textos();
})();
