window.YT=(o)=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),L=window._l=[],vis=e=>e&&e.offsetParent!==null,q=s=>[...document.querySelectorAll(s)].filter(vis)[0];
const wait=async(f,t=120)=>{for(let i=0;i<t*2;i++){const x=f();if(x)return x;await W(500)}throw 'timeout '+f};
const txt=async(e,s)=>{e.focus();document.execCommand('selectAll');document.execCommand('insertText',false,s);await W(500)};
const rad=s=>[...document.querySelectorAll('ytcp-uploads-dialog tp-yt-paper-radio-button')].filter(e=>vis(e)&&s.test(e.innerText.trim()));
const base='https://raw.githubusercontent.com/the-steel-soul/the-steel-soul.github.io/video-upload-temp/';
const put=(i,b,n,t)=>{const d=new DataTransfer();d.items.add(new File([b],n,{type:t}));i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))};
(async()=>{try{
 const r=await fetch(base+o.f+'.mp4');const b=await r.blob();L.push(r.status+' '+b.size);
 put(await wait(()=>document.querySelector('input[type=file][name=Filedata]')),b,o.f+'.mp4','video/mp4');
 const t=await wait(()=>q('#title-textarea #textbox'));await W(6000);await txt(t,o.t);await txt(q('#description-textarea #textbox'),o.d);
 if(o.th){const j=await (await fetch(base+o.th)).blob();const fi=await wait(()=>document.querySelector('ytcp-uploads-dialog input#file-loader, ytcp-uploads-dialog ytcp-thumbnail-uploader input[type=file]'),20);put(fi,j,o.th,'image/jpeg');await W(4000);L.push('miniatura')}
 q('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click();await W(500);q('ytcp-uploads-dialog #toggle-button').click();await W(2500);
 L.push((document.querySelector('ytcp-video-info a')||{}).href);
 const p=rad(/^Não, meu vídeo não inclui/),a=rad(/^Não$/);p.concat(a).forEach(e=>e.click());L.push('radios '+p.length+a.length);await W(2000);
 q('#next-button').click();await W(2500);
 if(o.rel){[...document.querySelectorAll('ytcp-uploads-dialog button')].filter(e=>vis(e)&&/^Adicionar$/.test(e.innerText.trim())&&!e.disabled)[0].click();await W(4500);const c=[...document.querySelectorAll('ytcp-entity-card')].filter(e=>vis(e)&&e.innerText.includes(o.rel))[0];L.push('rel '+!!c);c.click();await W(2500)}
 q('#next-button').click();await W(2000);q('#next-button').click();await W(2500);
 if(o.day){q('#second-container-expand-button').click();await W(1500);q('#datepicker-trigger').click();await W(1500);
  const m=[...document.querySelectorAll('.calendar-month')].find(e=>e.innerText.trim().toUpperCase().startsWith(o.mon));[...m.querySelectorAll('.calendar-day')].find(e=>e.innerText.trim()===o.day).click();await W(1500);
  const ti=q('#time-of-day-container input');ti.focus();ti.select();document.execCommand('insertText',false,o.time||'15:00');ti.blur();await W(1200);L.push(q('#datepicker-trigger').innerText.trim()+' '+q('#time-of-day-container input').value)}
 else{q('tp-yt-paper-radio-button[name='+o.vis+']').click();await W(1000)}
 L.push('PRONTO '+q('#done-button').innerText);
 if(o.go){q('#done-button').click();await W(7000);L.push('FIM '+[...document.querySelectorAll('ytcp-video-share-dialog,ytcp-uploads-still-processing-dialog,ytcp-prechecks-warning-dialog,tp-yt-paper-dialog')].filter(vis).map(e=>e.innerText.slice(0,160)).join('|'))}
}catch(e){L.push('ERR '+e)}})();return 'ok'};
