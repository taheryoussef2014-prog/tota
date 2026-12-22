const pages = ['home','controls','settings','activities','design'];
const navButtons = document.querySelectorAll('.nav-link');
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
}
navButtons.forEach(btn=>btn.addEventListener('click',()=>showPage(btn.dataset.page)));

const speedSliders = [document.getElementById('speedSlider'),document.getElementById('speedSliderLarge')].filter(Boolean);
function setSpeed(value){
  speedSliders.forEach(s=>s.value=value);
  ['speedValue','speedValueLarge'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=value+'%';});
}
speedSliders.forEach(s=>s.addEventListener('input',()=>setSpeed(s.value)));

const moodFaces={Happy:'🤖',Sad:'😞',Surprised:'😮'};
document.querySelectorAll('.mood').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.mood').forEach(b=>b.classList.toggle('selected',b.dataset.mood===btn.dataset.mood));
  const face=moodFaces[btn.dataset.mood]||'🤖';
  ['robotFace','robotFaceLarge'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=face;});
  notify(`TOTA mood: ${btn.dataset.mood}`);
}));

function setTheme(theme){
  document.body.classList.toggle('light',theme==='light');
  document.querySelectorAll('.theme-choice').forEach(b=>b.classList.toggle('chosen',b.dataset.theme===theme));
}
document.querySelectorAll('.theme-choice').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.theme)));
document.getElementById('topTheme').addEventListener('click',()=>setTheme(document.body.classList.contains('light')?'dark':'light'));

const colorMap={purple:['#9b32ff','#5e16c9'],orange:['#ff941f','#bd5a08'],blue:['#3988ff','#174bb8'],pink:['#f23b9a','#a51c65']};
document.querySelectorAll('.swatch').forEach(b=>b.addEventListener('click',()=>{
  const colors=colorMap[b.dataset.color];
  document.documentElement.style.setProperty('--accent',colors[0]);
  document.documentElement.style.setProperty('--accent2',colors[1]);
  document.querySelectorAll('.swatch').forEach(s=>s.classList.toggle('chosen',s.dataset.color===b.dataset.color));
}));

let toastTimer;
function notify(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2100);
}
document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>{
  notify(btn.dataset.action==='Dance'?'TOTA dance mode activated!':`TOTA command: ${btn.dataset.action}`);
}));
