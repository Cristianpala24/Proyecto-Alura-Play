'use strict';
const buscar = document.getElementById('mp-buscar');
const tema = document.getElementById('mp-tema');
const videos = [...document.querySelectorAll('.videos__item')];
const normal = (t) => t.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
function filtrar(texto) {
  let n = 0;
  videos.forEach((v) => { v.hidden = !normal(v.textContent).includes(normal(texto.trim())); if (!v.hidden) n++; });
  document.getElementById('mp-total').textContent = n ? `${n} video(s)` : 'Sin resultados';
}
buscar.addEventListener('input', () => filtrar(buscar.value));
const cabecera = document.getElementById('buscar');
if (cabecera) { cabecera.form?.addEventListener('submit', (e) => e.preventDefault()); cabecera.addEventListener('input', () => { buscar.value = cabecera.value; filtrar(cabecera.value); }); }
document.querySelectorAll('.superior__seccion__container button, .superior__item').forEach((b) => b.addEventListener('click', () => {
  const t = b.textContent.trim(); buscar.value = /^todo/i.test(t) ? '' : t; filtrar(buscar.value);
}));
function aplicar(oscuro) { document.body.classList.toggle('oscuro', oscuro); tema.setAttribute('aria-pressed', oscuro); tema.textContent = oscuro ? 'Modo claro' : 'Modo oscuro'; }
let inicial = false;
try { inicial = localStorage.getItem('ap-tema') === 'oscuro'; } catch { /* sin almacenamiento */ }
tema.addEventListener('click', () => { const o = !document.body.classList.contains('oscuro'); aplicar(o); try { localStorage.setItem('ap-tema', o ? 'oscuro' : 'claro'); } catch { /* sin almacenamiento */ } });
aplicar(inicial); filtrar('');
