import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const base=process.cwd();await mkdir('.qa-output',{recursive:true});
const edge=spawn(process.platform==='linux'?'/usr/bin/chromium':'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-sandbox','--no-first-run','--no-default-browser-check','--remote-debugging-port=9335','--user-data-dir='+path.join(base,'.qa-edge-test-'+process.pid),'http://127.0.0.1:8087'],{windowsHide:true,stdio:'ignore'});
let ws;let sequence=0;const pending=new Map();const errors=[];
try{
 let pages;for(let i=0;i<100;i++){try{pages=await(await fetch('http://127.0.0.1:9335/json/list')).json();if(pages.some(p=>p.type==='page'&&p.url.includes('8087')))break}catch{}await sleep(100)}if(!pages)throw Error('Headless browser unavailable');await sleep(300);
 const target=pages.find(p=>p.type==='page');ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',no,{once:true})});
 ws.addEventListener('message',e=>{const data=JSON.parse(e.data);if(data.id){const p=pending.get(data.id);if(p){clearTimeout(p.timer);pending.delete(data.id);data.error?p.reject(Error(data.error.message)):p.resolve(data.result)}}if(data.method==='Runtime.exceptionThrown')errors.push(data.params.exceptionDetails.text)});
 ws.addEventListener('close',()=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('Browser connection closed'))}pending.clear()});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++sequence;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method+' '+(params.expression||'').slice(0,100)))},10000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}))});
 const evaluate=async(expression)=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
 const assert=(condition,message)=>{if(!condition)throw Error(message)};
 await send('Page.enable');await send('Runtime.enable');await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:'http://127.0.0.1:8087'});
 for(let i=0;i<100;i++){if(await evaluate("document.readyState==='complete'&&typeof setMode==='function'"))break;await sleep(100)}
 assert(await evaluate("document.querySelector('h1').textContent.includes('капсула')"),'Hero missing');
 assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Desktop overflow');
 await evaluate("[...document.images].forEach(i=>i.loading='eager');document.getElementById('experiences').scrollIntoView()");await sleep(700);
 for(const key of ['still','expansion','compression','rewind','forward']){await evaluate(`document.querySelector('[data-mode="${key}"]').click()`);assert(await evaluate(`document.querySelector('[data-mode="${key}"]').getAttribute('aria-selected')==='true'`),'Mode selection failed: '+key);await sleep(300);assert(await evaluate("document.getElementById('mode-image').naturalWidth>0"),'Mode image failed: '+key);}
 await evaluate("document.querySelector('[data-view=\"open\"]').click()");assert(await evaluate("document.getElementById('product-image').src.endsWith('luna-open.webp')"),'Open sphere switch failed');await evaluate("document.querySelector('[data-view=\"closed\"]').click()");
 await evaluate("document.querySelector('[data-enter]').click()");assert(await evaluate("document.getElementById('immersion').open"),'Immersion did not open');
 await evaluate("document.querySelector('[data-immersive-mode=\"rewind\"]').click();document.getElementById('depth').value='80';document.getElementById('depth').dispatchEvent(new Event('input'))");assert(await evaluate("document.getElementById('depth-value').textContent==='80%'&&document.getElementById('immersion-mode').textContent==='TIME REWIND'"),'Immersion controls failed');
 const checkedStories = await evaluate(`(() => {
   let count = 0;
   for (const mode of document.querySelectorAll('[data-immersive-mode]')) {
     mode.click();
     const total = document.querySelectorAll('.story').length;
     for (let i = 0; i < total; i++) {
       document.querySelectorAll('.story')[i].click();
       const snapshots = [];
       for (let stage = 0; stage < 3; stage++) {
         snapshots.push([...document.querySelectorAll('.vitals strong, .feelings b')].map(el => parseInt(el.textContent)));
         if (snapshots[stage].length !== 9 || !document.querySelector('.sample-label').textContent.includes('Вымышленные')) throw Error('Demo data missing');
         document.querySelector('#session .light').click();
       }
       const rows = [...document.querySelectorAll('.sample-report tbody tr')];
       if (rows.length !== 9 || rows.some((row,i) => snapshots.some((scene,j) => scene[i] !== Number(row.cells[j+1].textContent)))) throw Error('Demo report mismatch');
       document.querySelector('#session .light').click();
       document.querySelector('.source-picker button:last-child').click();
       document.querySelectorAll('.story')[i].click();
       for (let stage = 0; stage < 3; stage++) {
         const form = document.querySelector('#session form');
         if (form.checkValidity()) throw Error('Empty ratings accepted');
         [...form.querySelectorAll('[role=radiogroup]')].forEach((group, metric) => {
           group.querySelectorAll('input')[(stage + metric) % 5].click();
         });
         form.requestSubmit();
       }
       const values = [...document.querySelectorAll('#session td')].map(cell => cell.textContent);
       if (values.join('') !== '123234345451512123') throw Error('Wrong ratings');
       document.querySelector('#session button').click();
       count++;
     }
   }
   return count;
 })()`);
 assert(checkedStories === 11, 'Missing stories');
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await sleep(100);assert(await evaluate("!document.getElementById('immersion').open&&!document.body.classList.contains('dialog-open')"),'Escape close failed');
 await evaluate("setMode('still');scrollTo(0,0)");await sleep(150);let shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('.qa-output/desktop.png',Buffer.from(shot.data,'base64'));
 await evaluate("document.getElementById('experiences').scrollIntoView()");await sleep(150);shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('.qa-output/modes.png',Buffer.from(shot.data,'base64'));
 for(const width of [390,320,768]){await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:true});await evaluate('scrollTo(0,0)');await sleep(150);assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Overflow at '+width);if(width===390){shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('.qa-output/mobile.png',Buffer.from(shot.data,'base64'))}}
 assert(errors.length===0,'Browser errors: '+errors.join('; '));
 const report={desktop:'1440px passed',responsive:['320px','390px','768px'],modes:5,checkedStories,productSwitch:'passed',immersiveDialog:'passed',depthControl:'passed',escapeClose:'passed',javascriptErrors:errors};await writeFile('.qa-output/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 await send('Browser.close').catch(()=>{});
}finally{ws?.close();edge.kill()}
