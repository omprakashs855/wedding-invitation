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
  const link = document.createElement('a');
  link.href = 'invitation.pdf'; // since it's in root
  link.download = 'invitation.pdf'; // forces download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Initialize the audio file
const backgroundMusic = new Audio('ganesh_mantra.mp3');
backgroundMusic.loop = true;

// Force loop reset at exactly 20.0 seconds
backgroundMusic.addEventListener('timeupdate', () => {
    if (backgroundMusic.currentTime >= 20) {
        backgroundMusic.currentTime = 0.3;
        backgroundMusic.play().catch(err => console.log("Loop play blocked:", err));
    }
});

// Function to handle the Play/Mute toggle
function toggleAudio() {
    const btn = document.getElementById('audioToggle');
    
    if (backgroundMusic.paused) {
        // If audio is paused, play it
        backgroundMusic.play()
            .then(() => {
                btn.innerHTML = "🔇 Mute Audio";
                btn.style.backgroundColor = "#666"; // Visual change when playing
            })
            .catch(error => {
                console.error("Audio playback failed:", error);
                alert("Please click anywhere on the page first to allow audio.");
            });
    } else {
        // If audio is playing, pause it
        backgroundMusic.pause();
        btn.innerHTML = "🎵 Play Audio";
        btn.style.backgroundColor = "#ff9933";
    }
}
