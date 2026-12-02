/* Gracia común de los orientadores de la demo: barra con pétalo que avanza, sello al marcar, tarjetas que entran una a una,
   sello rojo en la primera y pétalos al salir el resultado. Solo decoración; respeta «reducir movimiento». */
export function gracia(raiz) {
  const sin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('or-gracia-css')) {
    const st = document.createElement('style'); st.id = 'or-gracia-css';
    st.textContent = `
.or-pg{position:relative;height:4px;margin:6px 0 18px;background:#eadfd0;border-radius:4px}.or-pg b{position:absolute;inset:0;border-radius:4px;background:var(--accion,#A83A2A);transform-origin:left;transform:scaleX(0);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.or-pg i{position:absolute;top:-6px;left:0;width:14px;height:14px;margin-left:-7px;background:#f4b6c2;border-radius:100% 0 100% 0;transform:rotate(25deg);transition:left .5s cubic-bezier(.2,.8,.2,1)}
.or-pgt{font:700 12px Outfit,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#5E524C;margin:14px 0 0}
.or-op{position:relative;transition:transform .2s,box-shadow .2s}.or-op:hover{transform:translateY(-2px)}
.or-op input:checked+span::after{content:"";display:inline-block;width:18px;height:18px;margin-left:10px;vertical-align:-3px;background:var(--accion,#A83A2A);border-radius:4px;transform:rotate(-8deg);animation:or-sello .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes or-sello{0%{transform:rotate(-30deg) scale(2);opacity:0}100%{transform:rotate(-8deg) scale(1);opacity:1}}
.or-card.or-in{animation:or-rise .6s cubic-bezier(.2,.8,.2,1) both}.or-card.or-in:nth-child(2){animation-delay:.12s}.or-card.or-in:nth-child(3){animation-delay:.24s}
@keyframes or-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.or-top{position:relative}.or-top::after{content:"選";position:absolute;right:14px;top:12px;width:38px;height:38px;display:grid;place-items:center;border-radius:5px;background:var(--accion,#A83A2A);color:#fff;font:700 20px "Noto Serif JP",serif;transform:rotate(-8deg);animation:or-sello .7s .35s cubic-bezier(.3,1.6,.5,1) both}
.or-pet{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:50}.or-pet i{position:absolute;top:-20px;left:var(--x);width:12px;height:12px;background:#f7c3cf;border-radius:100% 0 100% 0;animation:or-cae 3.2s var(--d) ease-in forwards}
@keyframes or-cae{to{transform:translate(60px,105vh) rotate(420deg);opacity:.2}}
@media(prefers-reduced-motion:reduce){.or-card.or-in,.or-op input:checked+span::after,.or-top::after{animation:none}.or-pg b,.or-pg i{transition:none}}`;
    document.head.appendChild(st);
  }
  const ps = [...raiz.querySelectorAll('.or-p')]; const form = raiz.querySelector('.or-form'); if (!form || !ps.length) return;
  form.insertAdjacentHTML('beforebegin', '<p class="or-pgt" aria-hidden="true"></p><div class="or-pg" aria-hidden="true"><b></b><i></i></div>');
  const t = raiz.querySelector('.or-pgt'), b = raiz.querySelector('.or-pg b'), i = raiz.querySelector('.or-pg i');
  let antes = -1, lanzado = false;
  const act = () => {
    const n = ps.filter((p) => p.querySelector('input:checked')).length; const f = n / ps.length;
    const tx = n === ps.length ? 'Listo: esto te encaja' : `Pregunta ${Math.min(n + 1, ps.length)} de ${ps.length}`; if (t.textContent !== tx) t.textContent = tx;
    b.style.transform = `scaleX(${f})`; i.style.left = (f * 100) + '%';
    raiz.querySelectorAll('.or-card').forEach((c) => c.classList.add('or-in'));
    if (n === ps.length && antes !== n && !sin && !lanzado) { lanzado = true; const d = document.createElement('div'); d.className = 'or-pet'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = Array.from({ length: 14 }, (_, k) => `<i style="--x:${5 + k * 7}%;--d:${(k % 5) * .25}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 4200); }
    antes = n; if (n < ps.length) lanzado = false;
  };
  raiz.addEventListener('change', () => setTimeout(act, 30)); const res = raiz.querySelector('#or-res') || raiz.querySelector('.or-res'); act();
}
