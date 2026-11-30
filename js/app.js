
const K='vr_found';const get=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}};const set=a=>{try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}};
const $=(s,r=document)=>[...r.querySelectorAll(s)];
const found=get();
$('.card[data-id]').forEach(c=>c.classList.toggle('hall',found.includes(c.dataset.id)));
const bt=document.getElementById('marcar');
if(bt){const id=bt.dataset.id;const pt=()=>{const f=get().includes(id);bt.setAttribute('aria-pressed',f);bt.textContent=f?'✓ Encontrada. Quitar marca':'Marcar como encontrada'};pt();
bt.onclick=()=>{let a=get();a=a.includes(id)?a.filter(x=>x!==id):[...a,id];set(a);pt()}}
const fi=document.getElementById('buscar');
if(fi){const ps=document.getElementById('fpais'),rs=document.getElementById('frar'),n=document.getElementById('cuenta');
const run=()=>{const q=fi.value.toLowerCase().trim();let v=0;$('.card[data-id]').forEach(c=>{const ok=(!q||c.dataset.txt.includes(q))&&(!ps.value||c.dataset.pais==ps.value)&&(!rs.value||c.dataset.r==rs.value);c.parentElement.hidden=!ok;if(ok)v++});n.textContent=v?v+' máquinas':'No hay máquinas que coincidan'};
[fi,ps,rs].forEach(e=>e.addEventListener('input',run));run()}
const pr=document.getElementById('prog');
if(pr){const f=get();$('.ins').forEach(e=>e.classList.toggle('on',f.includes(e.dataset.id)));
const t=$('.ins').length;pr.querySelector('i').style.width=(f.length/t*100)+'%';document.getElementById('pn').textContent=f.length+' de '+t+' máquinas encontradas';
const ret=(id,ok)=>{const e=document.getElementById(id);e.textContent=ok?'Conseguido':'Pendiente';e.style.fontWeight=ok?800:400};
const info=window.INFO;const sel=info.filter(m=>f.includes(m.id));
ret('r1',sel.filter(m=>m.r>=3).length>=3);ret('r2',new Set(sel.map(m=>m.cont)).size>=3);ret('r3',f.length>=t);
const rs=document.getElementById('reset');rs.onclick=()=>{set([]);location.reload()}}
const fm=document.getElementById('f');
if(fm){const ms={nombre:{v:'Escribe el nombre de la máquina.',s:'El nombre debe tener al menos 3 caracteres.'},pais:{v:'Elige un país de la lista.'},rareza:{v:'Elige un nivel de rareza.'},fecha:{v:'Indica la fecha en que la viste.',o:'La fecha no puede ser futura.'},precio:{u:'El precio no puede ser negativo.'},correo:{v:'Escribe tu correo.',t:'El correo no es válido. Ejemplo: usuario@ejemplo.com'},acepto:{v:'Debes aceptar la política de privacidad.'}};
const h=new Date(),p=n=>String(n).padStart(2,'0');document.getElementById('fecha').max=`${h.getFullYear()}-${p(h.getMonth()+1)}-${p(h.getDate())}`;
const rev=n=>{const es=[...fm.elements].filter(e=>e.name===n),e=es[0],er=document.getElementById(n+'-er'),vl=e.validity;let k=null;
if(e.type=='radio'){if(!es.some(x=>x.checked))k='v'}else if(e.minLength>0&&e.value&&e.value.length<e.minLength)k='s';else if(vl.valueMissing)k='v';else if(vl.typeMismatch)k='t';else if(vl.rangeOverflow)k='o';else if(vl.rangeUnderflow)k='u';else if(vl.badInput)k='v';
er.textContent=k?(ms[n][k]||'Revisa este campo.'):'';es.forEach(x=>k?x.setAttribute('aria-invalid','true'):x.removeAttribute('aria-invalid'));return k?e:null};
const cs=Object.keys(ms),rr=document.getElementById('res');
fm.addEventListener('submit',ev=>{ev.preventDefault();const m=cs.map(rev).filter(Boolean);if(m.length){rr.className='mal';rr.textContent='Hay '+m.length+(m.length==1?' campo':' campos')+' por corregir. Revisa los mensajes en rojo.';m[0].focus()}else{rr.className='bien';rr.textContent='¡Gracias! Tu sugerencia ha pasado la validación. (En esta versión estática el envío es simulado y no se guarda.)';rr.focus()}});
fm.addEventListener('input',e=>{if(cs.includes(e.target.name)&&e.target.getAttribute('aria-invalid'))rev(e.target.name)})}
