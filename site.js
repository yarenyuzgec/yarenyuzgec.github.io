// drawings open full screen; click again to magnify, Esc or Close to leave
const d=document.createElement('dialog');d.className='view';d.innerHTML='<button type="button">Close</button><div class="pan"><img alt=""></div>';document.body.append(d);
const im=d.querySelector('img');
document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{const s=b.querySelector('img');im.src=s.src;im.alt=s.alt;d.style.background=b.dataset.bg||'#fff';d.classList.remove('big');d.setAttribute('aria-label',s.alt);d.showModal()}));
d.querySelector('button').addEventListener('click',()=>d.close());
d.querySelector('.pan').addEventListener('click',e=>{const r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,p=e.currentTarget;d.classList.toggle('big');if(d.classList.contains('big')){p.scrollLeft=im.offsetWidth*x-p.clientWidth/2;p.scrollTop=im.offsetHeight*y-p.clientHeight/2}});
