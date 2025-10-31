
/* Countdown */
(function(){
  const el = document.getElementById('countdown');
  const target = new Date('2025-11-08T13:00:00+08:00').getTime();
  function update(){
    const now = new Date().getTime();
    const diff = target - now;
    if(diff <= 0){ el.textContent = "🎉 It's Party Time! 🎉"; clearInterval(timer); return; }
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
    const secs = Math.floor((diff % (1000*60)) / 1000);
    el.textContent = `${days}d ${hours}h ${mins}m ${secs}s left`;
  }
  update();
  const timer = setInterval(update,1000);
})();

/* Music toggle */
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  if(!btn || !audio) return;
  btn.addEventListener('click', function(){
    if(audio.paused){ audio.play(); btn.textContent = 'Pause music ⏸️'; btn.setAttribute('aria-pressed','true'); }
    else{ audio.pause(); btn.textContent = 'Play music 🎵'; btn.setAttribute('aria-pressed','false'); }
  });
});

/* Simple confetti effect for RSVP page when iframe is focused (visual only) */
function confettiBurst(){
  for(let i=0;i<40;i++){
    const el=document.createElement('div');
    el.style.position='fixed';
    el.style.left=(Math.random()*100)+'%';
    el.style.top='0%';
    el.style.width='8px';el.style.height='14px';
    el.style.background=['#ff6aa6','#ffd1e6','#f7b7c9','#ffd88a'][Math.floor(Math.random()*4)];
    el.style.opacity=0.95;el.style.borderRadius='2px';
    el.style.transform='translateY(0)';
    el.style.transition='transform 2s linear, opacity 2s linear';
    document.body.appendChild(el);
    setTimeout(()=>{ el.style.transform='translateY(120vh) rotate('+ (Math.random()*360) +'deg)'; el.style.opacity=0; }, 50);
    setTimeout(()=>{ document.body.removeChild(el); }, 2200);
  }
}
window.confettiBurst = confettiBurst;
