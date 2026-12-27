(() => {
"use strict";
const $ = s => document.querySelector(s);
const app = $("#app"), modal = $("dialog");
const types = window.TYPE64_TYPES || [], questions = window.TYPE64_QUESTIONS || [], clues = window.TYPE64_GUESS || [];
const lookup = new Map(types.map(t=>[t.code,t]));
const axes = ["EI","SN","TF","JP","AO","HC"];
const labels = ["外向內向","實感直覺","理性情感","計畫彈性","果斷糾結","溫暖內斂"];
const rarity = ["傳說級","超稀有","稀有款","低調少見","偶爾撞型","經常遇到","滿街都有","超常見"];
const colors = ["#ffda86","#c79aff","#5af3db","#75b6ff","#66e79e","#cde77a","#e4ad89","#b3bfd1"];
const notice = '<footer>64 型是 16 型再加 A/O（果斷／糾結）、H/C（溫暖／內斂）兩軸的延伸分類，非官方分類，結果僅供娛樂與自我探索。</footer>';
const esc = x => String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const theme = t => 'style="--c:'+colors[t.tier]+'"';
function shuffle(list) {
  const a = [...list];
  for(let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function read(key,fallback) {
  try {return JSON.parse(localStorage.getItem("type64-"+key)) ?? fallback} catch {return fallback}
}
function save(key,value) {
  try {localStorage.setItem("type64-"+key,JSON.stringify(value))} catch {toast("目前無法儲存，進度只保留到離開本頁")}
}
function storedCodes() {
  const value=read("dex",[]);
  return Array.isArray(value)?value:[];
}
const stored = storedCodes();
const dex = new Set(stored.filter(c=>lookup.has(c)));
function collect(code) {
  for(const c of storedCodes()) if(lookup.has(c)) dex.add(c);
  dex.add(code);
  save("dex",[...dex]);
}
window.addEventListener("storage",e=>{
  if(e.key==="type64-dex") for(const c of storedCodes()) if(lookup.has(c)) dex.add(c);
});
let muted=read("mute",false), audio, timer, delay, toastTimer, quiz, game, result, locked;
function toast(msg) {
  clearTimeout(toastTimer);
  $("#toast").textContent=msg;
  toastTimer=setTimeout(()=>$("#toast").textContent="",2400);
}
function soundLabel() {
  $("#sound").textContent=muted?"音效 關":"音效 開";
  $("#sound").setAttribute("aria-pressed",String(!muted));
}
function activate() {
  if(muted) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if(audio.state==="suspended") audio.resume();
  } catch {}
}
function tone(freq=540,length=.07,wait=0) {
  if(!audio || muted) return;
  const o=audio.createOscillator(), g=audio.createGain(), at=audio.currentTime+wait;
  o.frequency.setValueAtTime(freq,at);
  o.frequency.exponentialRampToValueAtTime(freq*1.15,at+length);
  g.gain.setValueAtTime(.065,at);
  g.gain.exponentialRampToValueAtTime(.0001,at+length);
  o.connect(g).connect(audio.destination);
  o.start(at);o.stop(at+length);
}
document.addEventListener("pointerdown",activate);
document.addEventListener("keydown",activate);
soundLabel();

// App 內建瀏覽器容易誤滑關閉，提示改用瀏覽器開啟。
// 部分 App（如 Muse）的內建瀏覽器與 Safari 無法從網頁端區分，
// 因此手機首次開啟一律提示一次，文案用條件句；按「知道了」後永久不再顯示。
(function webviewTip() {
  const mobile = matchMedia("(pointer:coarse)").matches && innerWidth < 900;
  const standalone = matchMedia("(display-mode:standalone)").matches || navigator.standalone;
  if (!mobile || standalone) return;
  try { if (localStorage.getItem("type64-tip")) return; } catch {}
  const bar = document.createElement("div");
  bar.className = "webview-tip";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "建議用瀏覽器開啟");
  bar.innerHTML = `<div class="tip-card">
    <div class="tip-icon">✦</div>
    <h2>用瀏覽器開啟更順暢</h2>
    <p>如果是在 App 裡開啟，滑一滑很容易不小心關掉；<br>換到瀏覽器玩，進度也會保存下來。</p>
    <a class="tip-open" data-do="open-browser" href="${location.origin + location.pathname}" target="_blank" rel="noopener">用瀏覽器開啟 →</a>
    <button class="tip-stay" data-do="dismiss-tip">先這樣玩就好</button>
  </div>`;
  document.body.append(bar);
})();

function avatar(code) {
  const [e,s,t,j,a,h]=code.replaceAll("-","");
  const [hair,light,coat]=t==="T"?["#354979","#8ab9fc","#43bebe"]:["#87476e","#ffb8ca","#f19778"];
  const eye=a==="A"?'<ellipse rx="4" ry="7"/><circle cx="1" cy="-3" r="1.6" fill="white"/>':'<path d="M-5 1Q0 -6 5 1" fill="none"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
  <g stroke="#172039" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="${hair}">
  <path d="M24 107Q11 25 79 23Q145 18 136 112L148 124Q80 148 14 123Z"/>
  <path fill="${coat}" d="M25 157Q31 116 80 116T135 157Z"/>
  <path fill="#fff6df" d="M53 125L80 151L107 125Z"/>
  <path fill="#ffdc76" d="M80 127l8 9-8 9-8-9Z"/>
  <g fill="#ffdfc2"><circle cx="32" cy="92" r="11"/><circle cx="128" cy="92" r="11"/>
  <rect x="32" y="42" width="96" height="86" rx="39"/></g>
  <path d="${j==="J"?"M24 90Q9 16 82 18Q146 18 136 95L116 65L87 66L78 47L74 67L43 69Z":"M22 94Q6 63 28 46L15 44Q30 24 59 23L53 10L82 20Q128 7 140 56L150 51L135 96L108 54Q89 78 51 73L65 53Z"}"/>
  <path d="M40 45Q52 33 67 33M76 32l6 -1" stroke="${light}" stroke-width="6"/>
  <g fill="#222338"><g transform="translate(59 87)">${eye}</g><g transform="translate(101 87)">${eye}</g></g>
  ${h==="H"?'<path d="M45 99h10m50 0h10" stroke="#f88b8a" stroke-width="7"/>':""}
  ${e==="E"?'<path d="M70 101H90Q80 122 70 101Z" fill="#ed8183"/>':'<path d="M74 104q6 5 12 0" fill="none"/>'}
  <g fill="#ffdc76">${s==="N"?'<path d="M119 23l5 14 14 5-14 5-5 14-5-14-14-5 14-5Z"/>':'<path d="M104 37l6-6 20 17-6 6ZM99 47l6-6 17 16-6 6Z"/>'}</g></g></svg>`;
}
window.type64Avatar=avatar;
function reset() {
  clearInterval(timer);clearTimeout(delay);
  modal.close();locked=false;quiz=game=result=null;
  window.scrollTo(0,0);
}
function go(hash) {
  if(location.hash===hash) route();
  else location.hash=hash;
}
function route() {
  reset();
  $("#brand").textContent=location.hash?"‹ 回首頁":"✧ 64 人格";
  const hash=location.hash;
  if(hash==="#dex") return showDex();
  if(hash==="#quiz") return startQuiz();
  if(hash==="#guess") return startGame();
  if(hash.startsWith("#r=") && lookup.has(hash.slice(3))) return showResult(lookup.get(hash.slice(3)));
  home();
}
function progress() {
  return `<div class="row"><span>圖鑑收集進度</span><b>${dex.size} / 64</b></div><progress max="64" value="${dex.size}"></progress>`;
}
function home() {
  const fan=["ESTJ-O-H","INFJ-A-C","ENTP-O-H"].map((c,i)=>{
    const t=lookup.get(c) || {tier:[2,0,1][i],code:c};
    return `<div ${theme(t)}><b>✦ T${t.tier} ${rarity[t.tier]} ✦</b>${avatar(t.code)}<strong>${esc(t.name||"")}</strong><small>${t.code}</small></div>`;
  }).join("");
  app.innerHTML=`<section class="home"><div><small>✦　18 道日常情境 × 64 種可能　✦</small>
    <h1>64 人格稀有度圖鑑</h1></div><div class="fan">${fan}</div>
    <div class="menu"><button class="primary" data-do="quiz">測出你的人格　→<small>左右滑卡，約 90 秒揭曉</small></button>
    <div class="pair"><button data-do="dex">稀有度圖鑑<small>探索 8 階人格卡</small></button>
    <button data-do="guess">猜人格挑戰<small>60 秒連擊搶分</small></button></div></div>
    <div>${progress()}</div>${notice}</section>`;
}
function missing() {
  app.innerHTML='<h2>卡片資料還沒備齊</h2><p>請稍後再試一次。</p><button data-do="home">回首頁</button>';
}
function meters() {
  return '<div class="meters">'+axes.map((axis,i)=>`<div><span>${axis[0]} ${labels[i].slice(0,2)}</span><i><u></u></i><span>${labels[i].slice(2)} ${axis[1]}</span></div>`).join("")+'</div>';
}
function updateMeters(votes) {
  document.querySelectorAll(".meters>div").forEach((el,i)=>{
    const v=votes[i], p=v.length?Math.round(100*v.filter(x=>x===axes[i][0]).length/v.length):50;
    el.querySelector("u").style.width=p+"%";
    el.firstChild.textContent=axes[i][0]+" "+labels[i].slice(0,2)+" "+(v.length?p+"%":"—");
    el.lastChild.textContent=(v.length?100-p+"%":"—")+" "+labels[i].slice(2)+" "+axes[i][1];
  });
}
function startQuiz() {
  const groups=axes.map(axis=>shuffle(questions.filter(q=>q.axis===axis)).slice(0,3));
  if(types.length!==64 || groups.some(g=>g.length!==3)) return missing();
  quiz={deck:shuffle(groups.flat()),votes:axes.map(()=>[]),n:0};
  app.innerHTML=`<section class="quiz"><div><div class="row">人格測驗<b id="step"></b></div><progress max="18"></progress></div>
  <div id="scene"></div><div class="pair" id="choices"></div><div><small>✦　即時人格傾向　✦</small>${meters()}</div></section>`;
  updateMeters(quiz.votes);next();
}
function next() {
  locked=false;
  const {deck,n}=quiz,q=deck[n];
  $("#step").textContent=(n+1)+" / 18";
  $("progress").value=n;
  $("#scene").innerHTML=`<div class="scene"><small>✧　情境 ${String(n+1).padStart(2,"0")}　✧</small><h2>${esc(q.scene)}</h2><small>←　左右滑動或點選下方答案　→</small></div>`;
  $("#choices").innerHTML=["a","b"].map((k,i)=>`<button data-do="${k}"><b>${i?"→":"←"}</b>${esc(q[k].text)}</button>`).join("");
  const card=$(".scene");
  let start;
  card.onpointerdown=e=>{
    if(!e.isPrimary || locked) return;
    start=e.clientX;card.setPointerCapture(e.pointerId);card.style.transition="none";
  };
  card.onpointermove=e=>{
    if(start==null || !e.isPrimary) return;
    const dx=e.clientX-start;
    card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;
  };
  card.onpointerup=card.onpointercancel=e=>{
    if(start==null || !e.isPrimary) return;
    const dx=e.clientX-start;start=null;
    card.style.transition="";
    if(e.type==="pointerup" && Math.abs(dx)>card.offsetWidth*.18) answer(dx<0?"a":"b");
    else card.style.transform="";
  };
}
function answer(k) {
  if(locked || !quiz) return;
  locked=true;
  const q=quiz.deck[quiz.n++];
  quiz.votes[axes.indexOf(q.axis)].push(q[k].side);
  updateMeters(quiz.votes);
  $(".meters").children[axes.indexOf(q.axis)].animate([{transform:"scale(1.05)"}, {transform:"scale(1)"}],300);
  $("progress").value=quiz.n;
  $(".scene").style.cssText="transform:translateX("+(k==="a"?-125:125)+"%) rotate("+(k==="a"?-15:15)+"deg)";
  tone(240,.16);
  delay=setTimeout(()=>{
    if(quiz.n<18) return next();
    const votes=quiz.votes;
    const letters=votes.map((v,i)=>{
      const d=v.filter(x=>x===axes[i][0]).length*2-v.length;
      return d===0?v.at(-1):axes[i][d>0?0:1];
    });
    const code=letters.slice(0,4).join("")+"-"+letters.slice(4).join("-");
    if(!lookup.has(code)) return missing();
    collect(code);
    const url=new URL(location.href);url.searchParams.delete("votes");url.hash="r="+code;
    history.replaceState({code,votes},"",url);
    reset();showResult(lookup.get(code),votes);
  },220);
}
function details(t) {
  return `<div class="portrait"><b>✦　T${t.tier} ${rarity[t.tier]}　✦</b>${avatar(t.code)}<h2>${esc(t.name)}</h2><strong>${t.code}</strong><p>${esc(t.tag)}</p></div>
    <blockquote>「${esc(t.quote)}」</blockquote><dl><dt>超能力</dt><dd>${esc(t.power)}</dd><dt>盲點</dt><dd>${esc(t.blind)}</dd>
    <dt>最佳拍檔</dt><dd>${esc(lookup.get(t.match)?.name || "")} ${t.match}</dd></dl>`;
}
function shareVotes(code) {
  const counts=new URLSearchParams(location.search).get("votes");
  if(!/^[0-3]{6}$/.test(counts)) return;
  const letters=code.replaceAll("-","");
  if(axes.some((axis,i)=>axis[counts[i]>=2?0:1]!==letters[i])) return;
  return axes.map(([x,y],i)=>[...x.repeat(+counts[i])+y.repeat(3-counts[i])]);
}
function showResult(t,votes) {
  const reveal=!!votes;
  votes ||= history.state?.code===t.code ? history.state.votes : shareVotes(t.code);
  result={t,votes};
  const rare=t.tier<2;
  app.innerHTML=`<section ${theme(t)} class="result ${reveal?"reveal":""} ${rare?"rare":""}">
  <div class="flip"><div class="back">✧<strong>64</strong>✧</div><div class="front">${details(t)}</div></div>
  <div class="extra"><small>${reveal?"已收進圖鑑 · ":""}${votes?"六軸答題比例":"六軸傾向（連結未附答題比例）"}</small>
  ${votes?meters():'<p>'+[...t.code.replaceAll("-","")].map((x,i)=>labels[i].slice(axes[i][0]===x?0:2,axes[i][0]===x?2:4)).join(" · ")+'</p>'}
  <div class="pair"><button class="primary" data-do="share">分享結果</button><button data-do="png">下載卡片</button>
  <button data-do="dex">看圖鑑</button><button data-do="quiz">再測一次</button></div>${notice}</div></section>`;
  if(votes) updateMeters(votes);
  if(!reveal) return;
  tone(160,.45);
  delay=setTimeout(()=>{
    tone(730,.55);tone(1460,.65,.06);
    const burst=document.createElement("div");burst.className="burst";
    for(let i=0;i<(rare?85:36);i++) {
      const p=document.createElement("i");
      p.style.cssText=`--angle:${Math.random()*360}deg;--r:${80+Math.random()*270}px;animation-delay:${Math.random()*.35}s`;
      burst.append(p);
    }
    $(".result").append(burst);
    delay=setTimeout(()=>burst.remove(),2200);
  },760);
}
function showDex() {
  if(!types.length) return missing();
  app.innerHTML=`<h2>稀有度圖鑑</h2>${progress()}<div class="filters"><input type="search" placeholder="搜尋代碼或稱號" aria-label="搜尋代碼或稱號"><select aria-label="收集狀態"><option>全部</option><option>已收集</option><option>未收集</option></select></div><div id="pyramid"></div><div id="tiers"></div>`;
  $("input").oninput=$("select").onchange=filterDex;
  filterDex();
}
function filterDex() {
  const term=$("input").value.trim().toUpperCase().replaceAll("-","");
  const f=$("select").selectedIndex;
  const list=types.filter(t=>(!f || dex.has(t.code)===(f===1)) && (t.code.replaceAll("-","").includes(term)||t.name.toUpperCase().includes(term)));
  $("#pyramid").innerHTML=colors.map((c,i)=>`<button data-do="jump" data-id="${i}" style="--c:${c};width:${24+i*10}%" ${list.some(t=>t.tier===i)?"":"disabled"}>T${i} · ${list.filter(t=>t.tier===i).length}</button>`).join("");
  $("#tiers").innerHTML=colors.map((c,i)=>{
    const group=list.filter(t=>t.tier===i);
    if(!group.length) return "";
    return `<section id="tier${i}" style="--c:${c}"><h3>✦ T${i} ${rarity[i]}　<small>${group.filter(t=>dex.has(t.code)).length} / ${group.length}</small></h3><div class="grid">${group.map(t=>{
      const owned=dex.has(t.code);
      return `<button class="${owned?"":"hidden"}" data-do="detail" data-id="${t.code}">${avatar(t.code)}<b>${owned?esc(t.name):"？？？"}</b><small>${t.code}</small></button>`;
    }).join("")}</div></section>`;
  }).join("")||"<p>找不到符合的人格卡</p>";
}
function detail(t) {
  $("article").innerHTML=dex.has(t.code)?details(t):`<div class="hidden portrait">T${t.tier}${avatar(t.code)}<h2>？？？</h2>${t.code}</div><p>測出或猜中這一型，就能解鎖完整資料。</p><button data-do="guess">去猜人格</button>`;
  modal.style.setProperty("--c",colors[t.tier]);modal.showModal();modal.scrollTop=0;
}
function startGame() {
  if(!clues.length || types.length<4) return missing();
  game={end:Date.now()+60000,score:0,combo:0,hits:0,max:0,deck:[]};
  app.innerHTML=`<section class="challenge"><div class="row"><b id="time">60 秒</b><span id="score">0 分</span><span id="combo">連擊 0</span></div><progress max="60000" value="60000"></progress>
  <div class="clue"><small>✦　猜猜我是誰　✦</small><h2></h2></div><div class="pair" id="options"></div><p id="feedback" role="status"></p></section>`;
  timer=setInterval(tick,100);round();
}
function tick() {
  const left=game.end-Date.now();
  if(left<=0) return finish();
  $("#time").textContent=Math.ceil(left/1000)+" 秒";$("progress").value=left;
}
function round() {
  if(Date.now()>=game.end) return finish();
  locked=false;
  if(!game.deck.length) game.deck=shuffle(clues);
  const q=game.deck.pop(), t=lookup.get(q.code);
  game.correct=t;
  const distance=x=>Math.abs(x.tier-t.tier)*2+[...x.code].filter((l,i)=>l!==t.code[i]).length;
  const pool=shuffle(types.filter(x=>x!==t)).sort((x,y)=>distance(x)-distance(y)).slice(0,8);
  $(".clue h2").textContent=q.clue;$("#feedback").textContent="";
  $("#options").innerHTML=shuffle([t,...shuffle(pool).slice(0,3)]).map(x=>`<button data-do="pick" data-id="${x.code}">${avatar(x.code)}${esc(x.name)}<small>${x.code}</small></button>`).join("");
}
function pick(btn) {
  if(!game || locked) return;
  if(Date.now()>=game.end) return finish();
  locked=true;
  const t=game.correct, ok=t.code===btn.dataset.id;
  const gain=100+game.combo*20;
  if(ok) {
    collect(t.code);game.score+=gain;game.hits++;game.combo++;game.max=Math.max(game.max,game.combo);
  } else {game.combo=0;btn.classList.add("wrong")}
  $('#options [data-id="'+t.code+'"]').classList.add("correct");
  $("#feedback").textContent=ok?"答對了！ +"+gain+" 分":"答案是 "+t.name;
  $("#score").textContent=game.score+" 分";$("#combo").textContent="連擊 "+game.combo;
  $("#score").animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],250);
  tone(ok?900:120,.2);delay=setTimeout(round,720);
}
function finish() {
  clearInterval(timer);clearTimeout(delay);
  const {score,hits,max}=game;
  const best=Math.max(score,Number(read("best",0)));
  save("best",best);
  game.title=score>=2000?"讀心傳說":score>=1000?"人格鑑定師":score>=400?"觀察高手":"直覺新秀";
  app.innerHTML=`<section class="summary"><small>✦　60 秒挑戰結束　✦</small><h1>${game.title}</h1><h2>${score} 分</h2><p>答對 ${hits} 題　最高連擊 ${max}</p><p>個人最佳　${best} 分</p>
  <button class="primary" data-do="share">分享挑戰</button><div class="pair"><button data-do="guess">再玩一次</button><button data-do="dex">看圖鑑</button></div></section>`;
}
async function share() {
  const url=new URL(location.href);url.searchParams.delete("votes");
  if(result?.votes) url.searchParams.set("votes",result.votes.map((v,i)=>v.filter(x=>x===axes[i][0]).length).join(""));
  const text=result?`我抽到 T${result.t.tier}「${result.t.name}」${result.t.code}！你是哪一型？`:`猜人格拿到 ${game.score} 分，稱號「${game.title}」！換你挑戰 60 秒！`;
  if(navigator.share) {
    try {await navigator.share({title:document.title,text,url:url.href});return}
    catch(e){if(e.name==="AbortError") return}
  }
  const content=text+" "+url.href;
  try {await navigator.clipboard.writeText(content);toast("已複製文字和連結")}
  catch {window.prompt("請複製文字和連結",content)}
}
async function download(t) {
  const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
  const ctx=canvas.getContext("2d"),c=colors[t.tier];
  const bg=ctx.createRadialGradient(540,418,10,540,418,750);
  bg.addColorStop(0,c);bg.addColorStop(.52,"#1c3148");bg.addColorStop(1,"#081223");
  ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);
  ctx.strokeStyle=c;ctx.lineWidth=3;
  for(const d of [36,49]) ctx.strokeRect(d,d,1080-2*d,1350-2*d);
  ctx.textAlign="center";
  function line(str,y,size,color=c,width=880) {
    ctx.fillStyle=color;ctx.font="bold "+size+"px system-ui, sans-serif";ctx.fillText(str,540,y,width);
  }
  for(let i=0;i<44;i++) {
    ctx.save();ctx.translate((i%2?1:-1)*(250+i*73%166),190+i*131%540);
    line("✦",0,12+i%5*6);ctx.restore();
  }
  line("64 人格稀有度圖鑑",132,42);
  line("✦   T"+t.tier+" "+rarity[t.tier]+"   ✦",235,62);
  const img=new Image();
  img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(avatar(t.code));
  await img.decode();ctx.drawImage(img,300,252,480,480);
  line(t.name,850,94,"white");line(t.code,936,56);line(t.tag,1038,44,"white");
  line("「"+t.quote+"」",1130,38,"#dde7ff");line("最佳拍檔　"+t.match,1240,36);
  const a=document.createElement("a");a.download=t.code+".png";a.href=canvas.toDataURL();a.click();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button, a[data-do]");
  if(!b) return;
  const {do:action,id}=b.dataset;
  if(action==="sound") {
    muted=!muted;save("mute",muted);soundLabel();activate();
    if(muted) audio?.suspend();
  }
  tone();
  switch(action) {
    case "home":go("");break;
    case "quiz":case "guess":case "dex":modal.close();go("#"+action);break;
    case "a":case "b":answer(action);break;
    case "detail":detail(lookup.get(id));break;
    case "close":modal.close();break;
    case "jump":$("#tier"+id).scrollIntoView({behavior:"smooth"});break;
    case "pick":pick(b);break;
    case "open-browser": {
      const url = location.origin + location.pathname;
      const ua = navigator.userAgent || "";
      if (/Line\//i.test(ua)) {
        location.href = url + "?openExternalBrowser=1"; // LINE 官方參數：強制外部瀏覽器
      } else if (/Android/.test(ua)) {
        location.href = "intent://" + location.host + location.pathname
          + "#Intent;scheme=https;action=android.intent.action.VIEW;end"; // 交給系統預設瀏覽器
      } else {
        // iOS：<a target="_blank"> 本身先試跳轉；還留在原地就換成手動引導卡
        setTimeout(() => { if (!document.hidden) location.href = "x-safari-" + url; }, 600);
        setTimeout(() => {
          if (document.hidden) return;
          const card = document.querySelector(".tip-card");
          if (!card) return;
          card.innerHTML = `<div class="tip-icon">🧭</div>
            <h2>差一步就跳出去了</h2>
            <p>這個 App 把自動跳轉擋下來了。<br>點畫面<b>右下角的指南針圖示</b>，<br>就能用瀏覽器開啟；或用分享選單選瀏覽器。</p>
            <button class="tip-open" data-do="share-link">開啟分享選單</button>
            <button class="tip-stay" data-do="dismiss-tip">先這樣玩就好</button>
            <div class="tip-arrow">↘</div>`;
        }, 1500);
      }
      break;
    }
    case "share-link": {
      const url = location.origin + location.pathname;
      if (navigator.share) navigator.share({title: document.title, url}).catch(()=>{});
      else toast("請點右下角指南針圖示，用瀏覽器開啟");
      break;
    }
    case "dismiss-tip":
      try { localStorage.setItem("type64-tip","1"); } catch {}
      document.querySelector(".webview-tip")?.remove();
      break;
    case "share":share();break;
    case "png":download(result.t).catch(()=>toast("下載失敗，請再試一次"));break;
  }
});
window.addEventListener("hashchange",route);
route();
})();
