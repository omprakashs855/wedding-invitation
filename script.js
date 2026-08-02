const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

const io = new IntersectionObserver((entries)=>{
entries.forEach(e=>{
    if(e.isIntersecting && e.intersectionRatio > 0.5){
    e.target.classList.add('in-view');
    const idx = Array.from(slides).indexOf(e.target);
    dots.forEach(d=>d.classList.remove('active'));
    if(dots[idx]) dots[idx].classList.add('active');
    } else if(!e.isIntersecting || e.intersectionRatio <= 0.5){
    e.target.classList.remove('in-view');
    }
});
}, {
threshold:[0,0.5,1],
root:document.querySelector('.slides')
});

slides.forEach(s=>io.observe(s));

dots.forEach(d=>{
d.addEventListener('click', ()=>{
    const idx = +d.dataset.idx;
    slides[idx].scrollIntoView({behavior:'smooth'});
});
});

function copyPhone(id, btn){
  const text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text).then(()=>{
    const old = btn.innerText;
    btn.innerText = '✓';
    btn.classList.add('copied');
    setTimeout(()=>{
      btn.innerText = old;
      btn.classList.remove('copied');
    }, 1200);
  });
}

// --

document.getElementById('downloadPdfBtn').addEventListener('click', () => {
  // Force all animations to finished state before printing
  document.querySelectorAll('.slide').forEach(s => s.classList.add('in-view'));
  setTimeout(() => window.print(), 300);
});