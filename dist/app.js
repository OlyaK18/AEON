const modes={
  still:{image:'still-preview.webp',label:'STILL TIME',title:'Мир замирает. Вы — присутствуете.',copy:'Волна остаётся на пике, свет — на границе движения. Внимание раскрывает детали одного момента, создавая ощущение неподвижного времени.',alt:'Неподвижная волна внутри тёмной панорамной сферы',immersive:'Останьтесь<br><em>в этом мгновении.</em>',whisper:'Ничего не нужно успевать.'},
  expansion:{image:'expansion.png',label:'TIME EXPANSION',title:'Один момент. Безграничный горизонт.',copy:'Знакомое пространство раскрывается в невозможную даль. Последовательность ощущений становится богаче, а мгновение кажется просторнее.',alt:'Вход в сферу открывает бескрайний океан и светлую планету',immersive:'Позвольте моменту<br><em>стать бескрайним.</em>',whisper:'Внутренний горизонт всегда дальше.'},
  compression:{image:'compression.png',label:'TIME COMPRESSION',title:'Целая последовательность — в одном ощущении.',copy:'Рассвет, день и закат сходятся в единую панораму. Переживания складываются в цельный образ, создавая метафору сжатого времени.',alt:'Совмещённые фазы суток на морском горизонте',immersive:'Почувствуйте целое<br><em>в одном мгновении.</em>',whisper:'Между первым светом и последним лучом.'},
  rewind:{image:'rewind.png',label:'TIME REWIND',title:'Некоторые места остаются внутри нас.',copy:'Свет в саду, знакомое движение воздуха, давно забытая деталь. Иммерсивная реконструкция возвращает эмоциональное ощущение воспоминания.',alt:'Сад с пустыми качелями в мягком летнем свете',immersive:'Вспомните свет.<br><em>Не дату.</em>',whisper:'То, что вы однажды почувствовали.'},
  forward:{image:'forward.png',label:'TIME FORWARD',title:'Будущее может быть не единственным.',copy:'Один горизонт раскрывает несколько возможных миров. Это путешествие по смоделированным сценариям — пространство воображения и выбора.',alt:'Прибрежный город будущего среди садов и леса',immersive:'Представьте жизнь,<br><em>которую ещё не прожили.</em>',whisper:'Возможность начинается с воображения.'}
};
let activeMode='still';
const tabs=[...document.querySelectorAll('[data-mode]')];
const $=id=>document.getElementById(id);
function setMode(key,focus=false){
  if(!modes[key])return;activeMode=key;const m=modes[key];
  tabs.forEach(b=>{const selected=b.dataset.mode===key;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;if(selected&&focus)b.focus()});
  $('mode-panel').setAttribute('aria-labelledby','tab-'+key);
  $('mode-image').src='assets/'+m.image;$('mode-image').alt=m.alt;
  $('mode-indicator').textContent=m.label;$('mode-title').textContent=m.title;$('mode-copy').textContent=m.copy;
  if($('immersion').open)updateImmersion(key);
}
tabs.forEach((b,index)=>{b.addEventListener('click',()=>setMode(b.dataset.mode));b.addEventListener('keydown',e=>{let next=index;if(['ArrowDown','ArrowRight'].includes(e.key))next=(index+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();setMode(tabs[next].dataset.mode,true)})});
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{const open=button.dataset.view==='open';$('product-image').src='assets/sphere-'+(open?'open':'closed')+'.png';$('product-image').alt=open?'Раскрытая AEON SPHERE с человеком у входа':'Закрытая форма AEON SPHERE';$('product-caption').textContent=open?'ПЕРСОНАЛЬНАЯ АРХИТЕКТУРА · РИТУАЛ ВХОДА':'ЖЕМЧУЖНЫЙ ТИТАН · ОПТИЧЕСКИЙ ГОРИЗОНТ';document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b===button))}));
const dialog = $('immersion');
const closeImmersion = $('close-immersion');
const immersiveImage = $('immersive-image');
const immersionInner = document.querySelector('.immersion-inner');
const immersionContent = $('immersion-content');
const entrance = $('sphere-entrance');
const skipEntrance = $('skip-entrance');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let previousFocus = null;
let entranceRun = 0;
let entranceTimer;

function updateImmersion(key) {
  const mode = modes[key];
  immersiveImage.src = 'assets/' + mode.image;
  immersiveImage.alt = mode.alt;
  $('immersion-mode').textContent = mode.label;
  $('immersion-title').innerHTML = mode.immersive;
  $('immersion-description').textContent = mode.whisper;
  document.querySelectorAll('[data-immersive-mode]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.immersiveMode === key);
  });
}

function finishEntrance() {
  entranceRun++;
  window.clearTimeout(entranceTimer);
  entrance.classList.remove('is-playing');
  entrance.hidden = true;
  immersionContent.inert = false;
  if (dialog.open && document.activeElement === skipEntrance) closeImmersion.focus();
}

async function playEntrance() {
  const run = ++entranceRun;
  const closed = $('entrance-closed');
  const open = $('entrance-open');
  const interior = $('entrance-interior');
  closed.src = window.matchMedia('(max-width: 700px)').matches
    ? 'assets/sphere-closed-mobile.webp'
    : 'assets/sphere-closed-hero.webp';
  open.src = 'assets/sphere-entrance-open.webp';
  interior.src = 'assets/sphere-entrance-interior.webp';
  immersionContent.inert = true;
  entrance.hidden = false;

  // Keep the entry optional even if the image requests stall or fail.
  entranceTimer = window.setTimeout(finishEntrance, 1700);
  try {
    await Promise.all([closed, open, interior, immersiveImage].map(frame => frame.decode()));
  } catch {
    if (run === entranceRun) finishEntrance();
    return;
  }
  if (run !== entranceRun) return;

  window.clearTimeout(entranceTimer);
  entrance.classList.add('is-playing');
  entranceTimer = window.setTimeout(finishEntrance, 3500);
}

function openImmersion(button, playIntro = false) {
  if (dialog.open) return;
  previousFocus = button;
  if (playIntro) setMode('still');
  updateImmersion(activeMode);
  dialog.showModal();
  immersionInner.scrollTop = 0;
  document.body.classList.add('dialog-open');
  if (playIntro && !reducedMotion.matches) void playEntrance();
  closeImmersion.focus();
}

const enterSphere = $('enter-sphere');
enterSphere.addEventListener('click', () => openImmersion(enterSphere, true));
document.querySelectorAll('[data-enter]').forEach(button => {
  button.addEventListener('click', () => openImmersion(button));
});
skipEntrance.addEventListener('click', finishEntrance);
entrance.addEventListener('animationend', event => {
  if (event.target === entrance && event.animationName === 'entrance-reveal') finishEntrance();
});
reducedMotion.addEventListener('change', event => {
  if (event.matches && !entrance.hidden) finishEntrance();
});
closeImmersion.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  finishEntrance();
  document.body.classList.remove('dialog-open');
  previousFocus?.focus();
});
document.querySelectorAll('[data-immersive-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.immersiveMode)));
$('depth').addEventListener('input',e=>{const value=Number(e.target.value);immersionInner.style.setProperty('--depth',value/100);$('depth-value').textContent=value+'%'});
if('IntersectionObserver' in window&&!reducedMotion.matches){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
