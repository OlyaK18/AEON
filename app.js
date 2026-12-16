const modes = {
  still: {
    image:'still-preview.webp', label:'STILL TIME', alt:'Застывшая волна',
    title:'Как ощущается пауза?',
    copy:'Выберите одну деталь неподвижной волны и побудьте с ней. Заметьте, что происходит с вниманием.',
    stories:[
      ['На гребне волны','Волна поднимается прямо перед вами. Вода замирает в воздухе.','В самой высокой точке видна одна капля. В ней отражается берег.','Переведите взгляд на всю волну. Как изменилось ощущение её высоты?'],
      ['В тишине','Представьте гул прибоя. Вдруг он стихает, и вода останавливается.','В тишине вы слышите собственное дыхание. Побудьте здесь несколько секунд.','Представьте первый тихий всплеск у ваших ног. Что вы чувствуете?']
    ]
  },
  expansion: {
    image:'ocean-planet.webp', label:'TIME EXPANSION', alt:'Океан и светлая планета',
    title:'Что можно заметить за один вдох?',
    copy:'Растяните короткое мгновение в воображении. Проследите за светом или движением воды.',
    stories:[
      ['Первый луч','Над водой появляется полоска света. Представьте, что рассвет идёт в десять раз медленнее.','Луч медленно пересекает океан. Вы различаете каждую складку на воде.','Свет касается ваших век. Почувствуйте, как постепенно теплеет лицо.'],
      ['Один шаг','Вы ступаете в воду. Мгновение растягивается, и ступня едва касается поверхности.','Прохлада медленно поднимается к щиколотке. Песок под ногой поддаётся.','От вашего шага расходятся круги. Провожайте взглядом самый дальний.']
    ]
  },
  compression: {
    image:'compression.png', label:'TIME COMPRESSION', alt:'Разные фазы дня над морем',
    title:'Какой ритм дня вам подходит?',
    copy:'Проживите целый день за три короткие сцены. Сравните, сколько сил у вас утром, днём и вечером.',
    stories:[
      ['День в пути','На рассвете вы садитесь на паром. На палубе пахнет солью и кофе.','Уже полдень. Вы сходите на незнакомом острове и ищете дорогу к маяку.','На закате вы наверху. Внизу загораются огни обратного парома.'],
      ['День без планов','Утреннее солнце будит вас. На сегодня в календаре пусто.','К обеду вы всё ещё у воды. Телефон лежит в сумке. Чем хочется заняться?','Солнце садится. Вы вспоминаете этот день. Как вам было без расписания?']
    ]
  },
  rewind: {
    image:'rewind.png', label:'TIME REWIND', alt:'Качели в летнем саду',
    title:'Куда хочется вернуться?',
    copy:'Представьте знакомое место из прошлого. Выберите приятный эпизод и вспомните его в деталях.',
    stories:[
      ['Летний сад','Вы открываете знакомую калитку. Вспомните запах травы после дождя.','Под деревом всё те же качели. Вы садитесь и отталкиваетесь от земли.','Вы останавливаетесь и оглядываетесь. Какую деталь сада хочется запомнить?'],
      ['Встреча у дома','Вспомните человека, с которым вам было легко. Вы видите его у ворот.','Вы идёте рядом по саду. Как звучит его голос?','Пора прощаться. Представьте, что успеваете сказать то, что для вас важно.']
    ]
  },
  forward: {
    image:'forward.png', label:'TIME FORWARD', alt:'Дом с террасой на побережье',
    title:'Какую жизнь вы хотите примерить?',
    copy:'Представьте обычный день через пять лет. Где вы просыпаетесь, чем занимаетесь и с кем проводите вечер?',
    stories:[
      ['Жизнь у моря','Вы просыпаетесь от шума волн. До первого рабочего звонка целый час. Вы идёте купаться.','Из окна виден пляж. Команда в другом часовом поясе только начала работу. Вас просят остаться на связи до позднего вечера.','Ноутбук закрыт. Вы выходите на пустую набережную и звоните друзьям в родной город. Хочется ли вам повторить такой день?'],
      ['Своя студия','У вас в руках ключи от собственной студии. Сегодня команда впервые покажет заказчику ваш проект.','Заказчик просит всё переделать за неделю. Коллеги смотрят на вас. Какое решение вы примете?','Вы выключаете свет в студии. В витрине напротив видите первую работу вашей команды. Каково вам в роли руководителя?'],
      ['Дом за городом','Вы завтракаете с близкими на веранде. За садом начинается лес. Сегодня нужно ехать в город.','Вы уже час в дороге. На телефоне напоминание о семейном ужине. Успеете ли вы вернуться?','Вы дома. Близкие накрывают стол, и вы приносите зелень из сада. Как вам такой ритм жизни?']
    ]
  }
};
let activeMode='still';
const tabs=[...document.querySelectorAll('[data-mode]')];
const $=id=>document.getElementById(id);
function setMode(key,focus=false){
  if(!modes[key])return;activeMode=key;const m=modes[key];
  tabs.forEach(b=>{const selected=b.dataset.mode===key;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;if(selected&&focus)b.focus()});
  $('mode-panel').setAttribute('aria-labelledby','tab-'+key);
  setAmbience('panel', key === 'forward' ? 'coast' : '');
  $('mode-image').src='assets/'+m.image;$('mode-image').alt=m.alt;
  $('mode-indicator').textContent=m.label;$('mode-title').textContent=m.title;$('mode-copy').textContent=m.copy;
  if($('immersion').open)updateImmersion(key);
}
tabs.forEach((b,index)=>{b.addEventListener('click',()=>setMode(b.dataset.mode));b.addEventListener('keydown',e=>{let next=index;if(['ArrowDown','ArrowRight'].includes(e.key))next=(index+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();setMode(tabs[next].dataset.mode,true)})});
const product = $('product-image');
const capsuleViews = {
  closed: {src: product.src, alt: product.alt, caption: $('product-caption').textContent},
  open: {src: $('hero-image').src, alt: $('hero-image').alt, caption: 'ПАНОРАМНЫЙ ЭКРАН'}
};
const viewButtons = document.querySelectorAll('[data-view]');
const dialog = $('immersion');
const closeImmersion = $('close-immersion');
const immersiveImage = $('immersive-image');
const immersionInner = document.querySelector('.immersion-inner');
const immersionContent = $('immersion-content');
const entrance = $('sphere-entrance');
const skipEntrance = $('skip-entrance');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// The light follows the oval entrance in the original 1672 × 941 artwork.
// Match the crop of each responsive image, including the tablet layout.
function addContour(image) {
  const layer = document.createElement('div');
  layer.className = 'contour';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `<svg viewBox="0 0 1672 941" fill="none">
    <path pathLength="100" d="M1150 159 C1265 159 1350 326 1347 494
      C1344 650 1262 800 1145 795 C1031 790 945 665 946 478
      C947 306 1040 159 1150 159Z"/>
  </svg>`;
  image.after(layer);
  const svg = layer.firstElementChild;
  function fit() {
    const style = getComputedStyle(image);
    const [x,y] = style.objectPosition.split(' ').map(value => parseFloat(value)/100);
    const w = image.clientWidth, h = image.clientHeight;
    const scale = (style.objectFit === 'contain' ? Math.min : Math.max)(w/1672,h/941);
    const width = 1672*scale, height = 941*scale;
    Object.assign(layer.style, {left:image.offsetLeft+'px', top:image.offsetTop+'px',
      width:w+'px', height:h+'px'});
    Object.assign(svg.style, {width:width+'px', height:height+'px',
      left:(w-width)*x+'px', top:(h-height)*y+'px'});
  }
  new ResizeObserver(fit).observe(image);
  window.addEventListener('resize', fit);
  function illuminate() {
    if (reducedMotion.matches) return;
    layer.classList.remove('lit');
    void layer.offsetWidth;
    layer.classList.add('lit');
  }
  const visible = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      visible.disconnect();
      image.decode().then(illuminate).catch(() => {});
    }
  }, {threshold:0.35});
  visible.observe(image);
  return illuminate;
}

addContour($('hero-image'));
const lightDoor = addContour(product);
const glass = product.cloneNode(false);
glass.removeAttribute('id');
glass.alt = '';
glass.className = 'glass-layer';
glass.loading = 'eager';
product.after(glass);
const interiorView = glass.cloneNode(false);
interiorView.src = capsuleViews.open.src;
interiorView.className = 'open-layer';
product.after(interiorView);

// Keep both surfaces registered so a second click reverses the glass transition.
function switchView(state) {
  const view = capsuleViews[state];
  if (product.src === view.src) return;
  product.src = view.src;
  product.alt = view.alt;
  product.parentElement.classList.toggle('is-open', state === 'open');
  lightDoor();
  $('product-caption').textContent = view.caption;
  viewButtons.forEach(item => item.setAttribute('aria-pressed', item.dataset.view === state));
}
viewButtons.forEach(button => button.addEventListener('click', () => switchView(button.dataset.view)));

let previousFocus = null;
let entranceRun = 0;
let entranceTimer;

function updateImmersion(key) {
  const mode = modes[key];
  setAmbience('inside', key === 'forward' ? 'coast' : '');
  immersiveImage.src = 'assets/' + mode.image;
  immersiveImage.alt = mode.alt;
  $('immersion-mode').textContent = mode.label;
  showChoices(mode);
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
  closed.src = capsuleViews.closed.src;
  open.src = capsuleViews.open.src;
  interior.src = 'assets/luna-inside.webp';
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
  if (playIntro) setMode('forward');
  updateImmersion(activeMode);
  stopSound();
  dialog.showModal();
  refreshScenes();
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
  stopSound();
  finishEntrance();
  document.body.classList.remove('dialog-open');
  previousFocus?.focus();
});
document.querySelectorAll('[data-immersive-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.immersiveMode)));
$('depth').addEventListener('input',e=>{const value=Number(e.target.value);immersionInner.style.setProperty('--depth',value/100);$('depth-value').textContent=value+'%'});
if('IntersectionObserver' in window&&!reducedMotion.matches){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}

const metrics = ['Стресс', 'Энергия', 'Внимание', 'Радость', 'Интерес', 'Уверенность'];
const requiredCount = 3;

function describeChanges(entries) {
  const first = entries[0].scores;
  const last = entries.at(-1).scores;
  const changes = metrics.flatMap((metric, i) => {
    if (first[i] == null || last[i] == null || first[i] === last[i]) return [];
    return [{metric, start:first[i], end:last[i], delta:Math.abs(last[i]-first[i])}];
  });
  if (!changes.length) return 'В первой и последней сценах сопоставимые оценки совпали. Посмотрите, что менялось в середине.';
  const biggest = Math.max(...changes.map(change => change.delta));
  const summary = changes.filter(change => change.delta === biggest)
    .map(({metric,start,end}) => metric.toLowerCase() + ' с ' + start + ' до ' + end).join(', ');
  return 'Самые заметные изменения от первой сцены к последней — ' + summary + '.';
}
const session = $('session');

function showStep(title, description) {
  $('immersion-title').textContent = title;
  $('immersion-description').textContent = description;
  immersiveImage.classList.remove("panorama-drift");
  session.replaceChildren();
  session.classList.remove("auto-scene");
  immersionInner.scrollTop = 0;
  if (dialog.open) $('immersion-title').focus({preventScroll:true});
}

function addAction(label, action, style='story') {
  const button = document.createElement('button');
  button.className = style;
  button.textContent = label;
  button.onclick = action;
  session.append(button);
}

// Fictional examples authored per story. No sensor input or inference from heart rate.
// Each row holds bpm, RMSSD (ms), breaths/min, then the six ratings in metrics order.
const samples = {
  still: [
    [[76,38,16,3,3,3,3,4,3],[70,48,14,2,3,5,4,5,4],[65,56,12,1,4,4,4,4,4]],
    [[73,43,15,3,3,3,3,3,3],[64,58,12,1,3,4,4,4,4],[68,50,13,2,4,4,4,5,4]]
  ],
  expansion: [
    [[70,44,15,2,3,3,3,3,4],[68,52,14,2,4,4,4,4,4],[64,57,12,1,4,5,5,4,4]],
    [[78,35,17,3,4,4,3,4,3],[74,42,16,2,4,5,4,5,4],[67,54,13,1,4,4,4,4,5]]
  ],
  compression: [
    [[76,41,16,2,5,4,4,5,4],[87,32,19,4,4,5,4,5,3],[72,45,14,2,3,4,5,4,5]],
    [[68,52,14,2,3,3,3,3,3],[65,57,12,1,4,4,5,4,4],[70,49,14,2,4,3,4,4,4]]
  ],
  rewind: [
    [[72,44,15,2,3,3,4,4,3],[79,39,16,2,5,5,5,5,4],[69,51,13,1,4,4,4,4,4]],
    [[80,36,17,3,4,4,4,5,3],[71,46,15,2,4,5,5,4,4],[75,41,16,3,3,4,3,4,5]]
  ],
  forward: [
    [[68,54,13,1,5,4,5,5,4],[86,31,19,4,3,5,2,3,3],[72,47,15,2,3,3,4,4,4]],
    [[82,38,17,3,5,5,4,5,4],[94,26,21,5,4,5,2,4,3],[74,45,15,2,3,4,5,5,5]],
    [[66,56,12,1,4,4,5,4,4],[85,32,18,4,3,4,2,2,3],[69,52,14,1,4,4,5,4,5]]
  ]
};
const vitals = [
  ['Пульс','уд/мин'],
  ['ВСР','мс'],
  ['Дыхание','вдохов/мин']
];
const demoLabel = 'Демо · Вымышленные данные';
const legend = 'ВСР — вариабельность сердечного ритма (RMSSD). Ощущения показаны по шкале от 1 до 5.';

function showSample(row) {
  const panel = document.createElement('section');
  panel.className = 'readings';
  panel.innerHTML = `
    <p class="sample-label">${demoLabel}</p>
    <div class="vitals">${vitals.map(([label,unit], i) => `
      <div>${label}<strong>${row[i]}</strong><small>${unit}</small></div>`).join('')}
    </div>
    <div class="feelings">${metrics.map((metric, i) => `
      <div>${metric}<b>${row[i+3]}/5</b>
      <span style="--level:${row[i+3]*20}%"></span></div>`).join('')}
    </div>
    <p class="scale-note">${legend}</p>`;
  session.append(panel);
}

function showSampleReport(entries) {
  const peak = entries.reduce((a,b) => a.values[0] > b.values[0] ? a : b);
  showStep('Итог сеанса', `В этом примере самый высокий пульс в сцене «${peak.stage}» — ${peak.values[0]} уд/мин. Сравните его с остальными показателями.`);
  const table = document.createElement('table');
  table.className = 'sample-report';
  table.innerHTML = `<caption class="sample-label">${demoLabel}</caption>
    <thead><tr><th>Показатель</th>${entries.map(e => `<th>${e.stage}</th>`).join('')}</tr></thead>`;
  const body = table.createTBody();
  const labels = [...vitals.map(([label,unit]) => label + ' <small>' + unit + '</small>'), ...metrics];
  labels.forEach((label,i) => {
    body.insertRow().innerHTML = `<th scope="row">${label}</th>` + entries.map(({values}) =>
      `<td data-score="${i < 3 ? '' : values[i]}">${values[i]}</td>`).join('');
  });
  const note = document.createElement('p');
  note.className = 'scale-note';
  note.textContent = legend + ' Все значения заданы сценарием. Датчики не использовались.';
  session.append(table, note);
}

function showChoices(mode) {
  showStep(mode.title, mode.copy);
  const picker = document.createElement('div');
  picker.className = 'source-picker';
  picker.innerHTML = `<div role="group" aria-label="Источник показателей">
    <button aria-pressed="true">Автодемо</button>
    <button aria-pressed="false">Самооценка</button>
    </div><p aria-live="polite"></p>`;
  const buttons = picker.querySelectorAll('button');
  let automatic = true;
  function select(index) {
    automatic = index === 0;
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', i === index));
    picker.querySelector('p').textContent = automatic
      ? '9 показателей заполняются автоматически. Данные вымышлены, датчики не подключены.'
      : 'Оцените свои ощущения вручную. Пульс, ВСР и дыхание в этом режиме не измеряются.';
  }
  buttons.forEach((button,i) => button.onclick = () => select(i));
  select(0);
  session.append(picker);
  mode.stories.forEach(([name, ...scenes], index) => {
    addAction(name, () => playStory(name, scenes, index, automatic));
  });
}

function playStory(name, scenes, storyIndex, automatic) {
  const futureViews = [
    ['forward', 'luna-inside', 'compression'],
    ['luna-inside', 'forward', 'luna-inside'],
    ['rewind', 'forward', 'rewind']
  ];
  const entries = [];
  let expanded = false;
  function nextScene(index = 0) {
    if (activeMode === 'forward') {
      const view = futureViews[storyIndex][index];
      setAmbience('inside', view === 'forward' ? 'coast' : view === 'luna-inside' ? 'evening' : '');
      immersiveImage.src = 'assets/' + view + (view === 'luna-inside' ? '.webp' : '.png');
      immersiveImage.alt = modes[view]?.alt ?? 'Кресло и панорамный экран';
    }
    const stage = activeMode === 'forward' || activeMode === 'compression'
      ? ['Утро','День','Вечер'][index] : 'Сцена ' + (index + 1);
    $('immersion-mode').textContent = name + ' · ' + (index + 1) + ' / ' + scenes.length;
    showStep(stage, scenes[index]);
    immersiveImage.classList.remove('panorama-drift');
    void immersiveImage.offsetWidth;
    immersiveImage.classList.add('panorama-drift');
    if (automatic) {
      session.classList.add('auto-scene');
      const values = samples[activeMode][storyIndex][index];
      entries[index] = {stage, values};
      showSample(values);
      const last = index === scenes.length - 1;
      addAction(last ? 'Сравнить три сцены' : 'Следующая сцена →', () => {
        if (!last) return nextScene(index + 1);
        $('immersion-mode').textContent = name + ' · Автодемо';
        showSampleReport(entries);
        addAction('Выбрать другую историю', () => updateImmersion(activeMode), 'button light');
        addAction('Повторить сеанс', () => nextScene(), 'text-action');
      }, 'button light');
      addAction(index ? '← Назад' : '← К историям', () => {
        if (index) nextScene(index - 1);
        else updateImmersion(activeMode);
      }, 'text-action');
      return;
    }
    const form = document.createElement('form');
    form.innerHTML = '<p>Оцените свои ощущения от 1 (слабо) до 5 (сильно).</p>';
    const extra = document.createElement('details');
    extra.innerHTML = '<summary>Ещё 3 показателя · по желанию</summary>';
    extra.open = expanded || !!entries[index]?.scores.slice(requiredCount).some(Boolean);
    metrics.forEach((metric, i) => {
      const row = document.createElement('div');
      row.setAttribute('role','radiogroup');
      row.setAttribute('aria-label',metric);
      row.innerHTML = '<span>' + metric + '</span>';
      for (let score = 1; score <= 5; score++) {
        row.insertAdjacentHTML('beforeend', `<label><input ${i < requiredCount ? "required" : ""} ${entries[index]?.scores[i] === score ? "checked" : ""} type="radio" name="m${i}" value="${score}"><span>${score}</span></label>`);
      }
      (i < requiredCount ? form : extra).append(row);
    });
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'text-action';
    clear.textContent = 'Сбросить дополнительные оценки';
    clear.onclick = () => extra.querySelectorAll('input').forEach(input => input.checked = false);
    extra.append(clear);
    form.append(extra);
    const submit = document.createElement('button');
    submit.className = 'button light';
    submit.textContent = index === scenes.length - 1 ? 'Посмотреть итог' : 'Записать и продолжить';
    form.append(submit);
    function remember() {
      expanded = extra.open;
      const data = new FormData(form);
      entries[index] = {stage, scores: metrics.map((_, i) => Number(data.get('m'+i)) || null)};
    }
    form.onsubmit = event => {
      event.preventDefault();
      remember();
      if (index + 1 < scenes.length) return nextScene(index + 1);
      $('immersion-mode').textContent = name + ' · Итог сеанса';
      showStep('Ваши оценки', describeChanges(entries));
      const table = document.createElement('table');
      table.innerHTML = '<thead><tr><th>Показатель</th>' + entries.map(e => `<th>${e.stage}</th>`).join('') + '</tr></thead>';
      const body = table.createTBody();
      metrics.forEach((metric, i) => {
        if (entries.every(e => e.scores[i] == null)) return;
        body.insertRow().innerHTML = `<th scope="row">${metric}</th>` + entries.map(e => `<td data-score="${e.scores[i] ?? ''}">${e.scores[i] ?? '—'}</td>`).join('');
      });
      const note = document.createElement('p');
      note.className = 'scale-note';
      note.textContent = 'Шкала от 1 до 5. Прочерк означает, что оценка пропущена.';
      session.append(table, note);
      addAction('Выбрать другую историю', () => updateImmersion(activeMode), 'button light');
      addAction('Изменить оценки', () => nextScene(), 'text-action');
    };
    session.append(form);
    addAction(index ? '← К предыдущей сцене' : '← К выбору истории', () => {
      if (!index) return updateImmersion(activeMode);
      remember();
      nextScene(index - 1);
    }, 'text-action');
  }
  nextScene();
}

dialog.addEventListener('close', () => session.replaceChildren());

// A small flock crosses the sunlit gap between the olive tree and the roof.
function drawFlock(canvas, seconds) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio, 2);
  if (!w || !h) return;
  if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
    canvas.width = Math.round(w*ratio);
    canvas.height = Math.round(h*ratio);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.clearRect(0,0,w,h);
  const birds = [[0,0,1],[.85,-.055,.79],[1.45,.025,.66],[2.12,-.023,.58]];
  birds.forEach(([lag,offset,size],i) => {
    const time = seconds + 4.1 - lag;
    const pass = Math.floor(time/8);
    const u = time/8 - pass;
    const x = pass%2 ? .77-u*.83 : u*.83-.06;
    const y = .50 - x*.59 + offset + .026*Math.sin(time*1.9+i);
    const beat = time*(21+i*1.4);
    const flutter = Math.min(1,Math.max(0,1.2+1.6*Math.sin(time*3+i)));
    const scale = Math.max(12,Math.min(w*.032,32))*size;
    ctx.save();
    ctx.translate(x*w,y*h);
    ctx.scale(pass%2 ? -scale : scale,scale);
    ctx.rotate((pass%2 ? .18 : -.18)+.12*Math.cos(time*1.9+i));
    ctx.fillStyle = '#302822';
    ctx.globalAlpha = (.68 + .27*size) * Math.max(0,Math.min(1,(.74-x)*10));
    for (const side of [-1,1]) {
      const lift = -.32 + flutter*(.28+.5*Math.sin(beat+side*.22));
      const tip = lift + .16*Math.sin(beat-.8)*flutter;
      ctx.beginPath();
      ctx.moveTo(.12,0);
      ctx.quadraticCurveTo(.04+side*.22,lift*.8,side*.37-.17,tip);
      ctx.quadraticCurveTo(side*.19-.05,lift*.22,-.1,.07);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(.33,0);
    ctx.quadraticCurveTo(.17,-.14,-.17,0);
    ctx.lineTo(-.45,-.08);
    ctx.lineTo(-.27,.045);
    ctx.lineTo(-.46,.17);
    ctx.lineTo(-.14,.085);
    ctx.quadraticCurveTo(.17,.13,.33,0);
    ctx.fill();
    ctx.restore();
  });
}

let playing = null;
let fade;
function stopSound(immediate = false) {
  if (!playing) return;
  const {audio, button} = playing;
  playing = null;
  button.setAttribute('aria-pressed','false');
  clearInterval(fade);
  function finish() {
    clearInterval(fade);
    audio.pause();
    audio.currentTime = 0;
  }
  if (immediate) return finish();
  fade = setInterval(() => {
    if (audio.volume <= .12) finish();
    else audio.volume -= .12;
  }, 35);
}

async function toggleSound(scene) {
  const same = playing === scene;
  stopSound();
  if (same) return;
  clearInterval(fade);
  for (const id of ['coast','evening']) $(id).pause();
  const audio = $(scene.track);
  audio.volume = 1;
  scene.audio = audio;
  playing = scene;
  scene.button.setAttribute('aria-pressed','true');
  try {
    await audio.play();
  } catch (error) {
    if (playing !== scene || error.name === 'AbortError') return;
    stopSound(true);
    scene.button.textContent = 'Повторить запуск звука';
  }
}

const soundScenes = {};
function setAmbience(name, track) {
  const scene = soundScenes[name];
  if (scene.track === track) return;
  if (playing === scene) stopSound();
  scene.track = track;
  scene.host.dataset.ambience = track;
  scene.button.hidden = !track;
  scene.button.textContent = track === 'coast' ? 'Пение птиц' : 'Тихая мелодия';
  scene.canvas.hidden = track !== 'coast';
  scene.refresh();
}

function addAmbience(name, host, track, controls = host) {
  const button = document.createElement('button');
  button.className = 'sound-toggle';
  button.type = 'button';
  button.setAttribute('aria-pressed','false');
  if (name === 'inside') controls.insertBefore(button,closeImmersion);
  else controls.append(button);
  const canvas = document.createElement('canvas');
  canvas.className = 'flock';
  canvas.setAttribute('aria-hidden','true');
  host.append(canvas);
  let frame, visible = false, started;
  function paint(now) {
    if (started == null) started = now;
    drawFlock(canvas, reducedMotion.matches ? 0 : (now-started)/1000);
    if (!reducedMotion.matches) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    started = null;
    if (visible && !document.hidden && !canvas.hidden && (name === 'inside') === dialog.open) {
      frame = requestAnimationFrame(paint);
    }
  }
  const scene = {button,canvas,host,refresh};
  soundScenes[name] = scene;
  button.onclick = () => toggleSound(scene);
  setAmbience(name,track);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && playing === scene) stopSound();
    refresh();
  }).observe(host);
  new ResizeObserver(refresh).observe(host);
  reducedMotion.addEventListener('change',refresh);
}
addAmbience('card', document.querySelector('.capsule-steps .coastal-photo'),'coast');
addAmbience('home', document.querySelector('.residence .coastal-photo'),'coast');
addAmbience('panel', document.querySelector('.mode-image-wrap'),'');
addAmbience('sunset', document.querySelector('.sanctuary'),'evening',document.querySelector('.sanctuary-copy'));
addAmbience('inside', immersionInner,'',document.querySelector('.immersion-top'));
function refreshScenes() {
  Object.values(soundScenes).forEach(scene => scene.refresh());
}
dialog.addEventListener('close', refreshScenes);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSound(true);
  refreshScenes();
});
setMode(activeMode);
