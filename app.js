{
const $=i=>document.getElementById(i);
/* Pozlar: n boyun, h kalça, a el, f ayak, a2/f2 arka el ve ayak. ab/fb dirsek ve diz yönü. [başlangıç, bitiş] */
const EX={
press:{t:'Dambıl göğüs press',m:'Göğüs, arka kol',g:'Kuvvet',db:1,ab:1,fb:-1,p:[{n:[60,119],h:[102,122],a:[69,103],f:[138,128]},{a:[66,80]}],s:['Sırtüstü yere uzanın, dizleri bükün, tabanlar yerde.','Dambılları göğüs hizasında tutun, dirsekler gövdeye yaklaşık 45 derece açık.','Yukarı itin, sonra üst kol yere değene kadar yavaşça indirin.'],b:'İterken nefes verin, indirirken alın.',c:'Ağırlığı yüzünüzün üstünden geçirmeyin.'},
row:{t:'Tek kol dambıl row',m:'Sırt, ön kol',g:'Kuvvet',db:1,ab:1,ab2:1,fb:-1,chair:[126,152,104],p:[{n:[118,68],h:[79,80],a:[116,106],a2:[134,102],f:[72,128],f2:[92,128]},{a:[104,82]}],s:['Bir elinizi sağlam bir sandalyeye dayayın, sırtınız düz olsun.','Dambılı kalçanıza doğru çekin, dirsek gövdeye yakın kalsın.','Yavaşça indirin. Set bitince kol değiştirin.'],b:'Çekerken nefes verin.',c:'Gövdenizi döndürmeyin, belinizi yuvarlamayın.'},
push:{t:'Eğimli şınav',m:'Göğüs, omuz, arka kol',g:'Kuvvet',ab:1,fb:-1,table:[134,176,88],p:[{n:[114,54],h:[87,87],a:[140,86],f:[52,127]},{n:[131,76],h:[97,99]}],s:['Ellerinizi kaymayan, sağlam bir masa veya tezgâha koyun.','Baştan topuğa düz bir çizgi oluşturun.','Göğsünüzü kenara yaklaştırın, sonra itip başa dönün.'],b:'İterken nefes verin.',c:'Zor gelirse duvarda yapın.'},
pull:{t:'Ayak destekli barfiks',m:'Sırt, ön kol',g:'Kuvvet',bar:22,ab:1,fb:-1,p:[{n:[95,60],h:[94,101],a:[102,22],f:[118,128]},{n:[92,45],h:[95,87],f:[118,128]}],s:['Barı omuz genişliğinde kavrayın, ayaklarınız yerde veya sağlam bir sandalyede kalsın.','Göğsünüzü bara yaklaştırın, bacaklarınızla yardım edin.','Yavaşça inin.'],b:'Çekerken nefes verin.',c:'Barın taşıma sınırı kilonuzun belirgin üzerinde olmalı. Uzun süre asılı kalmayın.'},
squat:{t:'Sandalyeye otur-kalk',m:'Bacak, kalça',g:'Kuvvet',ab:1,fb:-1,chair:[50,84,109],p:[{n:[100,33],h:[98,75],a:[124,60],f:[102,128]},{n:[92,62],h:[76,101],a:[128,74]}],s:['Sandalyenin önünde, ayaklar omuz genişliğinde durun.','Kalçanızı geriye verip oturağa hafifçe dokunun.','Topuklarınızdan güç alarak kalkın. Kolaylaşınca elinize dambıl alın.'],b:'Kalkarken nefes verin.',c:'Dizleriniz içe kapanmasın. Sandalye kaymasın.'},
rdl:{t:'Dambıl Romanian deadlift',m:'Arka bacak, kalça',g:'Kuvvet',db:1,ab:1,fb:-1,p:[{n:[100,33],h:[99,75],a:[107,72],f:[100,128]},{n:[122,60],h:[86,80],a:[116,99]}],s:['Dambıllar bacaklarınızın önünde, dizler hafif bükük durun.','Kalçanızı geriye itin, dambılları bacağa yakın indirin.','Arka bacakta gerilme hissedince kalkın.'],b:'Kalkarken nefes verin.',c:'Sırtınız düz kalsın, başınız dizden aşağı inmesin.'},
bridge:{t:'Kalça köprüsü',m:'Kalça, bel çevresi',g:'Kuvvet',ab:-1,fb:-1,p:[{n:[58,121],h:[99,122],a:[98,128],f:[130,128]},{h:[96,101]}],s:['Sırtüstü uzanın, dizleri bükün.','Kalçanızı omuz, kalça ve diz bir çizgi olana kadar kaldırın.','1 saniye sıkın, yavaşça indirin.'],b:'Kaldırırken nefes verin.',c:'Belinizi aşırı çukurlaştırmayın.'},
dead:{t:'Dead bug',m:'Karın',g:'Kuvvet',ab:1,ab2:1,fb:-1,p:[{n:[66,119],h:[107,121],a:[68,80],a2:[73,81],f:[137,95],f2:[139,99]},{a:[30,105],f2:[157,112]}],s:['Sırtüstü uzanın, kollar yukarıda, dizler 90 derece.','Bir kolu geriye, karşı bacağı ileriye uzatın.','Başa dönün, diğer tarafla tekrarlayın.'],b:'Uzatırken nefes verin.',c:'Beliniz yerden kalkıyorsa hareketi küçültün.'},
ohp:{t:'Oturarak omuz press',m:'Omuz, arka kol',g:'Kuvvet',db:1,ab:1,fb:-1,chair:[68,104,103],p:[{n:[88,54],h:[88,96],a:[104,48],f:[120,128]},{a:[93,15]}],s:['Dik oturun, hafif dambılları omuz hizasında tutun.','Dambılları başınızın üzerine itin.','Omuz hizasına yavaşça indirin.'],b:'İterken nefes verin.',c:'Hafif ağırlık seçin. Baş dönmesinde hemen bırakın.'},
curl:{t:'Biceps curl',m:'Ön kol',g:'Kuvvet',db:1,ab:1,fb:-1,p:[{n:[100,33],h:[99,75],a:[107,72],f:[100,128]},{a:[115,42]}],s:['Dik durun, dambıllar yanınızda, avuçlar öne bakar.','Dirsekleri sabit tutup dambılları omuza kaldırın.','Yavaşça indirin.'],b:'Kaldırırken nefes verin.',c:'Sallanarak kaldırmayın.'},
walk:{t:'Tempolu yürüyüş',m:'Kalp ve dolaşım',g:'Yürüyüş',ab:1,ab2:1,fb:-1,p:[{n:[102,34],h:[100,76],a:[118,64],a2:[84,66],f:[117,126],f2:[79,125]},{a:[84,66],a2:[118,64],f:[79,125],f2:[117,126]}],s:['İlk 5 dakika yavaş başlayın.','Konuşabildiğiniz, ama şarkı söyleyemediğiniz tempoya çıkın.','Son 5 dakikada yavaşlayın.'],b:'Doğal nefes alın.',c:'Göğüste baskı veya baş dönmesi olursa durun.'},
schest:{t:'Göğüs esnetme',m:'Göğüs, ön omuz',g:'Esneme',ab:1,fb:-1,post:74,p:[{n:[88,34],h:[88,76],a:[76,52],f:[100,128],f2:[76,128]},{n:[107,36],h:[102,77],f:[116,128]}],s:['Ön kolunuzu kapı kenarına dayayın.','Bir adım öne geçip göğsünüzü hafifçe açın.','20-30 saniye bekleyin, taraf değiştirin.'],b:'Yavaş nefes alın, tutmayın.',c:'Omuzda keskin ağrı olmamalı.'},
sback:{t:'Omuz ve sırt esnetme',m:'Üst sırt, omuz',g:'Esneme',ab:1,fb:-1,p:[{n:[100,33],h:[99,75],a:[120,60],f:[100,128]},{n:[107,37],h:[97,76],a:[146,46]}],s:['Parmaklarınızı önünüzde kenetleyin.','Kollarınızı öne uzatıp üst sırtınızı yuvarlayın.','20-30 saniye bekleyin.'],b:'Yavaş nefes alın.',c:'Boynunuzu zorlamayın.'},
ship:{t:'Kalça önü esnetme',m:'Kalça önü',g:'Esneme',ab:1,fb:-1,p:[{n:[90,50],h:[90,92],a:[114,74],f:[126,128],f2:[58,126]},{n:[101,53],h:[100,95],a:[122,82]}],s:['Bir dizinizi minderin üzerine koyun, diğer ayak önde.','Gövdeniz dik, kalçanızı hafifçe öne itin.','20-30 saniye bekleyin, taraf değiştirin.'],b:'Yavaş nefes alın.',c:'Diziniz ağrıyorsa ayakta, küçük adımla yapın.'},
sham:{t:'Arka bacak esnetme',m:'Arka bacak',g:'Esneme',ab:1,fb:-1,chair:[50,86,105],p:[{n:[74,56],h:[74,98],a:[98,84],f:[122,122],f2:[88,128]},{n:[95,62],a:[118,92]}],s:['Sandalyenin ucuna oturun, bir bacağınızı öne uzatın.','Sırtınız düz, kalçadan öne eğilin.','20-30 saniye bekleyin, taraf değiştirin.'],b:'Yavaş nefes alın.',c:'Başınızı dizinize indirmeye çalışmayın.'},
scalf:{t:'Baldır esnetme',m:'Baldır',g:'Esneme',ab:1,fb:-1,post:150,p:[{n:[110,40],h:[100,81],a:[148,54],f:[122,128],f2:[74,128]},{n:[120,45],h:[106,85]}],s:['Ellerinizi duvara dayayın, bir ayağınızı geriye alın.','Arka topuk yerde kalsın, öne yaslanın.','20-30 saniye bekleyin, taraf değiştirin.'],b:'Yavaş nefes alın.',c:'Yaylanmayın.'},
tai1:{t:'Başlangıç: kolları yükseltme',m:'Nefes, denge',g:'Tai Chi',ab:1,fb:-1,p:[{n:[100,33],h:[100,75],a:[110,70],f:[100,128]},{n:[98,41],h:[97,83],a:[134,48]}],s:['Ayaklar omuz genişliğinde, omuzlar gevşek.','Kolları yavaşça omuz hizasına yükseltin.','Dizleri hafif bükerek kolları indirin. 6-8 kez.'],b:'Kaldırırken nefes alın, indirirken verin.',c:'Dizlerinizi rahat olduğunuz kadar bükün.'},
tai2:{t:'Ağırlık aktarma ve itiş',m:'Bacak, denge',g:'Tai Chi',ab:1,fb:-1,p:[{n:[87,44],h:[86,86],a:[108,54],f:[126,128],f2:[72,128]},{n:[107,44],h:[105,86],a:[143,48]}],s:['Bir ayak önde, geniş bir adımda durun.','Ağırlığı arkaya alıp elleri göğse çekin.','Ağırlığı öne aktarırken elleri yavaşça ileri itin. Her yönde 6-8 kez.'],b:'Geri çekilirken nefes alın, iterken verin.',c:'Ön diziniz parmak uçlarınızı geçmesin.'}
};
const ik=(s,e,l,k)=>{let x=e[0]-s[0],y=e[1]-s[1],d=Math.hypot(x,y)||1;const D=Math.min(d,2*l-.2);const E=[s[0]+x/d*D,s[1]+y/d*D],h=Math.sqrt(l*l-D*D/4)*k;return[[(s[0]+E[0])/2-y/d*h,(s[1]+E[1])/2+x/d*h],E]};
const r=v=>Math.round(v*10)/10,L=(a,w,o)=>`<polyline points="${a.map(q=>r(q[0])+','+r(q[1])).join(' ')}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o||1}"/>`;
function body(x,t){
 const A=x.p[0],B={...A,...x.p[1]},q={};for(const k in A)q[k]=A[k].map((v,i)=>v+(B[k][i]-v)*t);
 const d=Math.hypot(q.n[0]-q.h[0],q.n[1]-q.h[1]),u=[(q.n[0]-q.h[0])/d,(q.n[1]-q.h[1])/d],hd=[q.n[0]+u[0]*14,q.n[1]+u[1]*14],sh=[q.n[0]-u[0]*3,q.n[1]-u[1]*3];
 const leg=(f,o)=>{const[k,e]=ik(q.h,f,27,x.fb);const toe=Math.abs(u[1])<.35&&f[1]<120?[e[0]+2,e[1]-8]:[e[0]+8,e[1]+1];return L([q.h,k,e],9,o)+L([e,toe],6,o)};
 const arm=(a,b,o)=>{const[k,e]=ik(sh,a,20,b);return L([sh,k,e],6.5,o)+(x.db?`<g fill="currentColor"><rect x="${r(e[0]-9)}" y="${r(e[1]-2)}" width="18" height="4"/><rect x="${r(e[0]-12)}" y="${r(e[1]-6)}" width="6" height="12" rx="2"/><rect x="${r(e[0]+6)}" y="${r(e[1]-6)}" width="6" height="12" rx="2"/></g>`:'')};
 return (q.f2?leg(q.f2,.45):'')+(q.a2?L([sh,...ik(sh,q.a2,20,x.ab2||x.ab)],6.5,.45):'')+leg(q.f)+L([sh,q.h],13)+`<circle cx="${r(hd[0])}" cy="${r(hd[1])}" r="8.5" fill="currentColor"/>`+arm(q.a,x.ab)}
function fig(id,t){const x=EX[id];let s='<g stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"><path d="M14 134H186"/>';
 if(x.bar)s+=`<path d="M62 ${x.bar}H140M66 ${x.bar}V8M136 ${x.bar}V8"/>`;
 if(x.chair){const[a,b,y]=x.chair;s+=`<path d="M${a} ${y}H${b}M${a+3} ${y}V134M${b-3} ${y}V134"/>`}
 if(x.table){const[a,b,y]=x.table;s+=`<path d="M${a} ${y}H${b}M${b-6} ${y}V134M${a+14} ${y}V134"/>`}
 if(x.post)s+=`<path d="M${x.post} 8V134" stroke-width="5"/>`;
 return s+'</g>'+body(x,t)}
const still=matchMedia('(prefers-reduced-motion:reduce)');
const thumb=(id,txt)=>`<button class="thumb" data-ex="${id}" aria-label="${EX[id].t}: nasıl yapılır"><svg viewBox="0 0 200 140" aria-hidden="true">${fig(id,.6)}</svg>${txt}</button>`;
let heroId='press',dlgId=null,play=true,phase=0,last=0;
function wave(p){p%=1;const e=v=>v*v*(3-2*v);return p<.4?e(p/.4):p<.5?1:p<.9?1-e((p-.5)/.4):0}
function frame(ts){const dt=Math.min(60,ts-last);last=ts;if(play){phase+=dt/3600;const t=wave(phase);if(dlgId)$('dFig').innerHTML=fig(dlgId,t);else if(scrollY<520)$('heroFig').innerHTML=fig(heroId,t)}requestAnimationFrame(frame)}
function setPlay(v){play=v;$('dPlay').textContent=v?'Durdur':'Oynat'}
setPlay(!still.matches);
function openEx(id){const x=EX[id];dlgId=id;phase=0;$('dFig').innerHTML=fig(id,play?0:.6);$('dName').textContent=x.t;$('dMus').textContent='Çalışan bölge: '+x.m;$('dSteps').innerHTML=x.s.map(q=>`<li>${q}</li>`).join('');$('dBreath').innerHTML='<b>Nefes:</b> '+x.b;$('dCare').innerHTML='<b>Dikkat:</b> '+x.c;$('dlg').showModal();$('dlg').scrollTop=0}
$('dlg').onclose=()=>{dlgId=null;setPlay(!still.matches)};$('dClose').onclick=()=>$('dlg').close();$('dPlay').onclick=()=>setPlay(!play);
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ex]');if(b)openEx(b.dataset.ex)});

/* Tarih ve plan */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),at=s=>new Date(s+'T12:00:00'),add=(s,n)=>{const d=at(s);d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((at(a)-at(b))/864e5);
const fmt=(s,o)=>at(s).toLocaleDateString('tr-TR',o),SM={day:'numeric',month:'short'},num=n=>n==null?'–':n.toLocaleString('tr-TR',{maximumFractionDigits:1});
const now=()=>iso(new Date()),monday=s=>add(s,-((at(s).getDay()+6)%7)),isDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(at(s))&&iso(at(s))===s;
const PLAN={1:['Göğüs ve sırt',['press','row','push','pull']],3:['Bacak ve karın',['squat','rdl','bridge','dead']],5:['Tüm vücut',['press','row','squat','ohp','curl']],0:['Dinlenme',[]]},WALK=['Yürüyüş ve esneme',['walk','schest','sback','ship','sham','scalf']];
const HAB=['Tuzu sınırladım (toplam 5 g altı)','Şekerli içecek içmedim','Tabağımın yarısı sebzeydi','Her öğünde protein yedim'];
const LIM={chest:[50,220],waist:[40,250],kg:[35,350],sys:[60,280],dia:[30,180]},NM={chest:'Göğüs',waist:'Bel',kg:'Kilo',sys:'Büyük tansiyon',dia:'Küçük tansiyon'};
let D={},ready=false,sel=now(),today=now(),tab='today',mode='w',ref=now();
const start=()=>Object.keys(D).sort()[0]||today;
const weekNo=d=>Math.max(1,Math.floor(diff(d,start())/7)+1),plan=d=>PLAN[at(d).getDay()]||WALK,walkMin=d=>Math.min(45,15+weekNo(d)*5);
const clean=o=>{const v={done:[],hab:[],tai:0,walk:0,m:{}};o=o||{};if(Array.isArray(o.done))v.done=o.done.filter(i=>EX[i]);if(Array.isArray(o.hab))v.hab=o.hab.filter(i=>i>=0&&i<HAB.length);for(const k of['tai','walk'])if(o[k]>0&&o[k]<=300)v[k]=+o[k];for(const k in LIM){const n=o.m&&o.m[k];if(typeof n==='number'&&n>=LIM[k][0]&&n<=LIM[k][1])v.m[k]=n}return v};
const get=d=>D[d]||clean();
const stat=d=>{const p=plan(d)[1];if(!p.length)return'';const n=p.filter(i=>get(d).done.includes(i)).length;return n===p.length?'full':n?'part':''};

/* Kayıt: tüm günler, şifreden türetilen anahtarla (PBKDF2 + AES-GCM) bu tarayıcıda saklanır */
const KEY='fatfith-kasa-v1',ITER=600000,te=new TextEncoder,b64=b=>{let o='';for(const x of new Uint8Array(b))o+=String.fromCharCode(x);return btoa(o)},un=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
let key=null,salt=null,who='',saving=false,again=false;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},okBox=o=>o&&o.v===1&&['salt','iv','ct'].every(k=>typeof o[k]==='string');
const norm=u=>u.normalize('NFKC').trim().toLowerCase();
async function derive(u,p,sl){const k=await crypto.subtle.importKey('raw',te.encode(JSON.stringify([norm(u),p.normalize('NFKC')])),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sl,iterations:ITER},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function persist(){const iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(D)));localStorage.setItem(KEY,JSON.stringify({v:1,salt:b64(salt),iv:b64(iv),ct:b64(ct)}))}
function note(t){$('state').hidden=!t;$('stateText').textContent=t||''}
async function flush(){if(saving){again=true;return}saving=true;try{do{again=false;await persist()}while(again);note('')}catch(e){note('Son değişiklik kaydedilemedi. Tarayıcı depolamasını kontrol edin ve Hesap bölümünden yedek alın.')}finally{saving=false}}
function edit(d,fn){if(!ready)return;const v=JSON.parse(JSON.stringify(get(d)));fn(v);D[d]=v;flush();draw()}
function gate(){const has=okBox(load());$('logTitle').textContent=has?'Giriş yapın':'Hesabınızı oluşturun';$('logText').textContent=has?'':'Kullanıcı adınızı ve en az 10 karakterli bir şifre seçin. Şifre sıfırlanamaz, bir yere not edin.';$('pass2L').hidden=has;$('pass').autocomplete=has?'current-password':'new-password';$('logBtn').textContent=has?'Giriş yap':'Hesap oluştur';$('forgot').hidden=!has}
$('logForm').onsubmit=async e=>{e.preventDefault();const say=t=>$('logMsg').textContent=t,u=$('user').value,p=$('pass').value,box=load(),has=okBox(box);
 if(!window.crypto||!crypto.subtle)return say('Bu adres güvenli bağlantı kullanmıyor. Sayfayı https ile açın.');
 if(!norm(u)||!p)return say('Kullanıcı adı ve şifre girin.');
 if(!has&&p.length<10)return say('Şifre en az 10 karakter olmalı.');if(!has&&p!==$('pass2').value)return say('Şifreler aynı değil.');
 $('logBtn').disabled=true;say('Açılıyor…');
 try{const sl=has?un(box.salt):crypto.getRandomValues(new Uint8Array(16)),k=await derive(u,p,sl);
  if(has){let raw;try{raw=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(box.iv)},k,un(box.ct))))}catch(x){say('Kullanıcı adı veya şifre yanlış.');return}
   D={};for(const d in raw)if(isDate(d))D[d]=clean(raw[d]);key=k;salt=sl}
  else{D={};key=k;salt=sl;await persist();if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
  who=u;ready=true;for(const i of['pass','pass2'])$(i).value='';say('');note('');document.body.classList.remove('locked');draw();show('today')
 }catch(x){key=null;say('Bu tarayıcı kayıt saklamaya izin vermiyor. Gizli sekmede değil, normal sekmede açın.')}finally{$('logBtn').disabled=false}};
$('forgot').onclick=()=>{$('forgotBox').hidden=!$('forgotBox').hidden};
$('wipe').onclick=e=>{if(!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent='Emin misiniz? Geri alınamaz';return}localStorage.removeItem(KEY);location.reload()};
let pend=null;const take=o=>{localStorage.setItem(KEY,JSON.stringify({v:1,salt:o.salt,iv:o.iv,ct:o.ct}));pend=null;$('fileBtn').textContent='Yedekten yükle';gate();$('logMsg').textContent='Yedek yüklendi. O yedeğin kullanıcı adı ve şifresiyle girin.'};
$('fileBtn').onclick=()=>pend?take(pend):$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(x){}if(!okBox(o)){$('logMsg').textContent='Bu dosya bir Fatfith yedeği değil.';return}if(okBox(load())){pend=o;$('fileBtn').textContent='Evet, değiştir';$('logMsg').textContent='Bu cihazdaki kayıtların yerine yedek geçecek.'}else take(o)};
$('acct').onclick=()=>{$('accMsg').textContent='';$('acc').showModal()};$('accClose').onclick=()=>$('acc').close();
const leave=()=>{if(saving)setTimeout(leave,100);else location.reload()};$('logout').onclick=leave;
$('backup').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem(KEY)],{type:'application/json'}));a.download='fatfith-yedek-'+now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('accMsg').textContent='Yedek hazırlandı. Dosya şifrelidir, açmak için şifreniz gerekir.'};
$('chForm').onsubmit=async e=>{e.preventDefault();const say=t=>$('accMsg').textContent=t,p=$('np').value;if(p.length<10)return say('Şifre en az 10 karakter olmalı.');if(p!==$('np2').value)return say('Şifreler aynı değil.');say('Değiştiriliyor…');const sl=crypto.getRandomValues(new Uint8Array(16)),k=await derive(who,p,sl);salt=sl;key=k;await flush();$('np').value=$('np2').value='';say('Şifre değişti. Eski yedekler eski şifreyle açılır, yeni bir yedek alın.')};
/* Uzun süre arka planda kalınca veya başka sekmede değişince kilitle */
let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(ready&&away&&Date.now()-away>9e5)leave()});
addEventListener('storage',e=>{if(e.key===KEY)location.reload()});
$('logFig').innerHTML=fig('press',.6);

/* Çizim */
function drawToday(){const p=plan(sel),v=get(sel),ids=p[1],n=ids.filter(i=>v.done.includes(i)).length,wk=weekNo(sel);
 $('date').textContent=fmt(sel,{weekday:'long',day:'numeric',month:'long'})+(sel===today?', bugün':'');$('name').textContent=p[0];
 $('count').textContent=!ids.length?'Bugün kaslarınızın toparlanma günü.':n===ids.length?'Tamamlandı. Elinize sağlık.':`${n} / ${ids.length} tamamlandı`;
 heroId=ids.find(i=>!v.done.includes(i))||ids[0]||'tai1';if(!play)$('heroFig').innerHTML=fig(heroId,.6);
 const m=monday(sel);$('strip').innerHTML=[...'0123456'].map(i=>{const d=add(m,+i),s=stat(d);return`<button data-day="${d}" class="${s}" aria-pressed="${d===sel}" ${d>today?'disabled':''} aria-label="${fmt(d,{weekday:'long',day:'numeric',month:'long'})}${s==='full'?', tamamlandı':s?', kısmen':''}">${fmt(d,{weekday:'short'})}<b>${at(d).getDate()}</b></button>`}).join('');
 $('listTitle').textContent=ids.length?`${wk}. hafta programı`:'Dinlenme günü';
 $('listNote').textContent=!ids.length?'İsterseniz aşağıdaki Tai Chi ile hafifçe hareket edin.':ids[0]==='walk'?'Yürüyüşten sonra kaslar sıcakken esneyin.':'Önce 5-8 dakika ısının. Set aralarında 60-90 saniye dinlenin, nefesinizi tutmayın.';
 $('list').innerHTML=ids.map(i=>{const x=EX[i],c=v.done.includes(i),sub=i==='walk'?walkMin(sel)+' dakika':x.g==='Esneme'?'2 kez, 20-30 saniye':`${wk>3?3:2} set, 10-12 tekrar`;return`<div class="item ${c?'done':''}"><label><input type="checkbox" id="x-${i}" data-do="${i}" ${c?'checked':''} ${ready?'':'disabled'}><span><b>${x.t}</b><small>${sub}</small></span></label>${thumb(i,'Nasıl yapılır')}</div>`}).join('');
 $('all').hidden=!ids.length||n===ids.length;$('all').disabled=!ready;
 $('taiMin').innerHTML=[0,10,15,20,30].map(q=>`<button id="t-${q}" data-tai="${q}" aria-pressed="${v.tai===q}" ${ready?'':'disabled'}>${q?q+' dk':'Yapmadım'}</button>`).join('');
 $('hab').innerHTML=HAB.map((h,i)=>`<label><input type="checkbox" id="h-${i}" data-hab="${i}" ${v.hab.includes(i)?'checked':''} ${ready?'':'disabled'}>${h}</label>`).join('');
 $('bp').hidden=!(v.m.sys>=180||v.m.dia>=110)}
function drawHist(){const ds=Object.keys(D).filter(d=>Object.keys(D[d].m).length).sort().reverse();$('hist').innerHTML=ds.length?'<table><thead><tr><th>Tarih</th><th>Göğüs</th><th>Bel</th><th>Kilo</th><th>Tansiyon</th><th></th></tr></thead><tbody>'+ds.slice(0,60).map(d=>{const m=D[d].m;return`<tr><td>${fmt(d,SM)}</td><td>${num(m.chest)}</td><td>${num(m.waist)}</td><td>${num(m.kg)}</td><td>${m.sys?m.sys+'/'+m.dia:'–'}</td><td><button data-del="${d}">Sil</button></td></tr>`}).join('')+'</tbody></table>':'<p class="mute">Henüz ölçüm yok. İlk ölçümünüz raporlardaki karşılaştırmanın başlangıcı olur.</p>';$('saveM').disabled=!ready}
function period(md,rf){if(md==='w'){const a=monday(rf);return[a,add(a,6)]}const d=at(rf);return[iso(new Date(d.getFullYear(),d.getMonth(),1,12)),iso(new Date(d.getFullYear(),d.getMonth()+1,0,12))]}
function calc(a,b){const o={full:0,target:0,walk:0,tai:0,hab:0,habN:0,bp:[],ch:{}},s=start();for(let d=a;d<=b;d=add(d,1)){if(d>today)break;const v=get(d);if(d>=s){if(plan(d)[1].length){o.target++;if(stat(d)==='full')o.full++}o.habN+=HAB.length}o.walk+=v.done.includes('walk')?v.walk:0;o.tai+=v.tai;o.hab+=v.hab.length;if(v.m.sys)o.bp.push(v.m)}
 for(const k of['kg','chest','waist']){const ds=Object.keys(D).filter(d=>D[d].m[k]!=null).sort(),inn=ds.filter(d=>d>=a&&d<=b);if(!inn.length)continue;const z=inn.at(-1),base=ds.filter(d=>d<a).at(-1)||inn[0];o.ch[k]={v:D[z].m[k],d:base===z?null:D[z].m[k]-D[base].m[k]}}
 if(o.bp.length){const av=k=>Math.round(o.bp.reduce((q,m)=>q+m[k],0)/o.bp.length);o.avg=av('sys')+'/'+av('dia')}return o}
const sg=n=>(n>0?'+':n<0?'−':'')+num(Math.abs(n));
function rows(o){const c=(k,u)=>o.ch[k]?[num(o.ch[k].v)+' '+u,o.ch[k].d==null?'ilk ölçüm':sg(o.ch[k].d)+' '+u]:['–','ölçüm yok'];return[['Yürüyüş',o.walk+' dk',''],['Tai Chi (ekstra)',o.tai+' dk',''],['Beslenme hedefleri',o.habN?'%'+Math.round(o.hab/o.habN*100):'–',''],['Göğüs çevresi',...c('chest','cm')],['Bel çevresi',...c('waist','cm')],['Kilo',...c('kg','kg')],['Ortalama tansiyon',o.avg||'–',o.bp.length?o.bp.length+' ölçüm':'ölçüm yok']]}
const label=()=>{const[a,b]=period(mode,ref);return mode==='w'?fmt(a,SM)+' – '+fmt(b,SM):fmt(a,{month:'long',year:'numeric'})};
function drawReport(){const[a,b]=period(mode,ref),o=calc(a,b);$('rW').setAttribute('aria-pressed',mode==='w');$('rM').setAttribute('aria-pressed',mode==='m');$('range').textContent=label();$('next').disabled=b>=today;
 const pa=mode==='w'?period('w',add(a,-7)):period('m',add(a,-1)),pv=calc(...pa),dn=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
 let cal=dn.map(x=>`<i>${x}</i>`).join('')+'<b></b>'.repeat((at(a).getDay()+6)%7);for(let d=a;d<=b;d=add(d,1))cal+=`<span class="${stat(d)} ${d>today?'off':''}">${at(d).getDate()}</span>`;
 $('rep').innerHTML=`<p class="big">${o.full} / ${o.target}</p><p>antrenman günü tamamlandı${pv.target?`. ${mode==='w'?'Önceki hafta':'Önceki ay'} ${pv.full} / ${pv.target}`:''}</p><div class="cal">${cal}</div><p class="mute">Dolu: tamamlandı. Çerçeveli: kısmen. Pazar dinlenme günüdür, hedefe katılmaz.</p><div class="stats">${rows(o).map(x=>`<span>${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small>`).join('')}</div>`;
 const ks=Object.keys(D).filter(d=>D[d].m.kg).sort(),k0=ks.length&&D[ks[0]].m.kg;$('goal').textContent=k0?`Başlangıç ${num(k0)} kg. İlk hedef ${num(k0*.95)} kg, sonraki ${num(k0*.9)} kg.`:'İlk kilonuzu girince hedefleriniz burada görünür.';
 for(const k of['kg','chest','waist'])line($('g'+k),k)}
function line(el,k){const ds=Object.keys(D).filter(d=>D[d].m[k]!=null).sort(),u=k==='kg'?'kg':'cm';if(ds.length<2){el.innerHTML=`<p class="mute">${ds.length?num(D[ds[0]].m[k])+' '+u+'. Grafik için bir ölçüm daha gerekli.':'Henüz ölçüm yok.'}</p>`;return}
 const W=el.clientWidth||320,v=ds.map(d=>D[d].m[k]),lo=Math.min(...v)-1,hi=Math.max(...v)+1,s=diff(ds.at(-1),ds[0]),X=d=>50+diff(d,ds[0])/s*(W-64),Y=n=>12+(hi-n)/(hi-lo)*106;
 el.innerHTML=`<svg viewBox="0 0 ${W} 150" role="img" aria-label="${NM[k]}: ${num(v[0])} ${u} değerinden ${num(v.at(-1))} ${u} değerine"><g fill="var(--mute)" font-size="13"><text x="0" y="17">${num(hi)}</text><text x="0" y="122">${num(lo)}</text><text x="50" y="144">${fmt(ds[0],SM)}</text><text x="${W-14}" y="144" text-anchor="end">${fmt(ds.at(-1),SM)}</text></g><path d="M50 12H${W-14}M50 118H${W-14}" stroke="var(--line)"/><polyline fill="none" stroke="var(--link)" stroke-width="3" stroke-linejoin="round" points="${ds.map(d=>r(X(d))+','+r(Y(D[d].m[k]))).join(' ')}"/>${ds.map(d=>`<circle cx="${r(X(d))}" cy="${r(Y(D[d].m[k]))}" r="4" fill="var(--link)"/>`).join('')}</svg>`}
function draw(){const f=document.activeElement&&document.activeElement.id;drawToday();drawHist();if(tab==='report')drawReport();if(f&&$(f)&&document.activeElement!==$(f))$(f).focus({preventScroll:true})}
function show(t){tab=t;for(const s of['today','measure','report','moves'])$(s).hidden=s!==t;document.querySelector('.hero').hidden=t!=='today';document.querySelectorAll('nav button').forEach(b=>b.dataset.t===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(t==='measure'&&!['chest','waist','kg','sys','dia'].some(i=>$(i).value))$('fDate').value=sel;if(t==='report')drawReport();scrollTo(0,0)}

document.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t)};
$('strip').onclick=e=>{const b=e.target.closest('[data-day]');if(b){sel=b.dataset.day;draw()}};
const setDone=(v,i,on)=>{v.done=v.done.filter(q=>q!==i);if(on)v.done.push(i);if(i==='walk')v.walk=on?walkMin(sel):0};
$('list').onchange=e=>{const i=e.target.dataset.do;if(i)edit(sel,v=>setDone(v,i,e.target.checked))};
$('all').onclick=()=>edit(sel,v=>plan(sel)[1].forEach(i=>{if(!v.done.includes(i))setDone(v,i,true)}));
$('taiMin').onclick=e=>{const b=e.target.closest('[data-tai]');if(b)edit(sel,v=>{v.tai=+b.dataset.tai})};
$('hab').onchange=e=>{const i=+e.target.dataset.hab,on=e.target.checked;edit(sel,v=>{v.hab=v.hab.filter(q=>q!==i);if(on)v.hab.push(i)})};
$('form').onsubmit=e=>{e.preventDefault();const say=t=>$('fMsg').textContent=t,d=$('fDate').value,x={};if(!ready)return say('Kayıtlar henüz yüklenmedi.');if(!isDate(d)||d>today)return say('Bugün veya daha önceki bir tarih seçin.');
 for(const k in LIM){const t=$(k).value.trim().replace(',','.');if(!t)continue;const n=Number(t);if(!(n>=LIM[k][0]&&n<=LIM[k][1]))return say(`${NM[k]} ${LIM[k][0]} ile ${LIM[k][1]} arasında olmalı.`);x[k]=n}
 if(!Object.keys(x).length)return say('En az bir ölçüm girin.');if((x.sys==null)!==(x.dia==null))return say('Tansiyonun iki değerini de girin.');if(x.sys<=x.dia)return say('Büyük tansiyon küçükten yüksek olmalı.');
 edit(d,v=>Object.assign(v.m,x));for(const k in LIM)$(k).value='';say(fmt(d,SM)+' ölçümü eklendi.');if(x.sys>=180||x.dia>=110){$('bp').hidden=false;scrollTo(0,0)}};
$('hist').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;if(b.textContent==='Sil'){b.textContent='Emin misiniz?';return}edit(b.dataset.del,v=>{v.m={}})};
$('rW').onclick=()=>{mode='w';ref=today;drawReport()};$('rM').onclick=()=>{mode='m';ref=today;drawReport()};
$('prev').onclick=()=>{ref=add(period(mode,ref)[0],-1);drawReport()};$('next').onclick=()=>{ref=add(period(mode,ref)[1],1);drawReport()};
$('copy').onclick=async()=>{const[a,b]=period(mode,ref),o=calc(a,b),t=`Fatfith ${mode==='w'?'haftalık':'aylık'} rapor, ${label()}\nAntrenman: ${o.full} / ${o.target}\n`+rows(o).map(x=>`${x[0]}: ${x[1]}${x[2]?' ('+x[2]+')':''}`).join('\n');try{await navigator.clipboard.writeText(t);$('cMsg').textContent='Kopyalandı.'}catch(e){$('cMsg').textContent='Kopyalanamadı.'}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today!==now()){if(sel===today)sel=now();today=now();draw()}});
addEventListener('resize',()=>{if(tab==='report')drawReport()});
$('taiFig').innerHTML=thumb('tai1','Kolları yükseltme')+thumb('tai2','Ağırlık aktarma');
$('lib').innerHTML=['Kuvvet','Yürüyüş','Esneme','Tai Chi'].map(g=>`<h2>${g}</h2><div class="lib">${Object.keys(EX).filter(i=>EX[i].g===g).map(i=>thumb(i,EX[i].t)).join('')}</div>`).join('');
draw();show('today');requestAnimationFrame(frame);gate();
}
