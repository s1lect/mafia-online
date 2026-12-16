// Збирає index.html, en/index.html і сторінки конфіденційності з teksty.js:  node _build.js
// Коли з'явиться власний домен: змініть адресу B і створіть файл CNAME
const fs=require('fs'),path=require('path'),D=__dirname;global.window=global;global.HRA=require(D+'/hra.js');global.matchMedia=()=>({matches:true});require(D+'/teksty.js');require(D+'/scena.js');global.document={documentElement:{dataset:{}}};global.localStorage=undefined;const TM=Function('document','localStorage','location','indexedDB','addEventListener','dispatchEvent',fs.readFileSync(D+'/temy.js','utf8')+';return window.TEMA')({documentElement:{dataset:{}}},{getItem(){return null}},{search:''},{open(){throw 0}},()=>{},()=>{});
const V=process.argv[2]||Date.now().toString(36),B='https://mafia-game.online/',SITE='https://molodprostir.com.ua/';
const PROST=fs.readFileSync(D+'/img/povir-u-sebe.svg','utf8');
const H='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21C5 16 2 12.500 2 8.500A5.500 5.500 0 0 1 12 5.500a5.500 5.500 0 0 1 10 3c0 4-3 7.500-10 12.500z"/></svg>';
const CSP="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: mediastream:; connect-src 'self' https://0.peerjs.com wss://0.peerjs.com http://127.0.0.1:* ws://127.0.0.1:*; object-src 'none'; base-uri 'none'; form-action 'self'"; // чужий код на сторінці не запуститься
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

for(const l of ['uk','en']){const T=TXT[l],en=l==='en',u=en?B+'en/':B,r=en?'../':'';
const ds=en?'Play Mafia online with friends on webcam. Free, in your browser: random roles, an animated night city and a ready script for the host.':'Грайте в мафію онлайн з друзями й вебкамерами. Безкоштовно, просто в браузері: випадкові ролі, нічне місто й готові слова для ведучого.';
const ld={"@context":"https://schema.org","@type":"WebApplication",name:en?'Mafia online':'Мафія онлайн',url:u,description:ds,applicationCategory:'GameApplication',operatingSystem:'Any',inLanguage:l,isAccessibleForFree:true,offers:{"@type":"Offer",price:"0",priceCurrency:"UAH"},publisher:{"@type":"Organization",name:'Молодіжний простір «Повір у себе»',url:SITE}};
const ex=en?'The city wakes up. The mafia came for a victim, but the doctor was there. Everyone is alive!':'Місто прокидається. Уночі мафія прийшла по свою жертву, але лікар був поруч. Усі живі!';
const im=(f,c='',w='',e='')=>`<img${c?` class="${c}"`:''} src="${r}img/${f}.webp" alt="" loading="lazy" decoding="async"${e}>`,LOGO=`<img class="zn" src="${r}img/znak.webp" alt="" width="200" height="200">`;
const roli=['civ','maf','don','cop','doc','cat'].map(x=>`<li><button type="button" class="rk" aria-pressed="false" aria-label="${T.roli[x][0]}">${im('karta/'+x+'-d')}${im('karta/'+x+'-n')}</button><h3>${T.roli[x][0]}</h3><p>${T.roli[x][1]}</p></li>`).join('');
const lg=`<a class="lg" href="./">${LOGO}<b>${en?'Mafia online':'Мафія онлайн'}</b></a>`;
const tem=[...TM.KL,'foto'].map(k=>`<button type="button" data-k="${k}" aria-pressed="false">${k==='foto'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 5 5"/></svg>':`<img src="${r}img/misto/${k}-mini.webp" alt="">`}<span>${TM.T[k][l]}</span></button>`).join('');
const KM=[['klub',50],['klub',50],['zasynaie',8],['mafiia',96],['komisar',12],['vtrata',96],['holos',50]],ST=[['start','strim-start-1920x1080.jpg'],['pauza','strim-pauza-1920x1080.jpg'],['kinets','strim-kinets-1920x1080.jpg'],['ramka','strim-ramka-1920x1080.png'],['obkladynka','strim-obkladynka-1920x1080.jpg'],['banner','strim-banner.jpg']];
const h=`<!doctype html>
<html lang="${l}" data-tema="stare" data-b="${r||'./'}" data-v="${V}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${T.t}</title>
<meta name="description" content="${ds}">
<link rel="canonical" href="${u}"><link rel="alternate" hreflang="uk" href="${B}"><link rel="alternate" hreflang="en" href="${B}en/"><link rel="alternate" hreflang="x-default" href="${B}en/">
<meta property="og:title" content="${T.t}"><meta property="og:description" content="${ds}"><meta property="og:url" content="${u}"><meta property="og:type" content="website"><meta property="og:image" content="${B}img/og-${l}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#18050C">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<link rel="apple-touch-icon" href="${r}img/znak-180.png"><link rel="icon" href="${r}img/znak-48.png" sizes="48x48">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preload" href="${r}img/moment/zavisa.webp" as="image"><link rel="preload" href="${r}img/misto/stare-v.webp" as="image"><link rel="preload" href="${r}fonts/yeseva-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}style.css?v=${V}">
<link rel="stylesheet" href="${r}golovna.css?v=${V}">
<script src="${r}temy.js?v=${V}"></script>
</head>
<body>
<div id="home"><div class="zav" aria-hidden="true"><i></i><i></i></div>
<header class="h-top"><div class="wrap">${lg}<nav><button class="btn sm sun dn" type="button" data-donat aria-label="${T.donate}">${H}<span>${T.donate}</span></button><a class="btn tem sm" href="${en?'../':'en/'}" hreflang="${en?'uk':'en'}">${T.mova}</a></nav></div></header>
<main>
<div class="svt"><div class="svt-c"><canvas aria-hidden="true"></canvas></div>
<section class="hero"><div class="wrap"><h1 aria-label="${T.h1}">${[...T.h1].map((c,i)=>`<span aria-hidden="true" style="--i:${i}">${c}</span>`).join('')}</h1><p class="lead">${T.lead}</p><p class="h-note">${T.nofree}</p><div class="h-act"><button class="btn" type="button" data-new>${T.create}</button><form class="h-join" novalidate><input name="kod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="90" placeholder="${T.codePh}" aria-label="${T.codePh}"><button class="btn" type="submit">${T.join}</button></form></div><p class="h-err" role="alert"></p><a class="h-bot" href="?bot=gravets">${T.bot}</a><a class="h-cr" href="${SITE}" target="_blank" rel="noopener"><i class="pra"></i><span>${T.by}. ${T.by2}</span></a><div class="h-tem" role="group" aria-label="${T.vyh}">${tem}</div></div><p class="h-skr">${T.skrol}</p></section></div>
<section class="nch" data-s="0"><div class="nch-l"><div class="km" aria-hidden="true">${KM.map((x,i)=>`<figure data-i="${i}"${i?'':' class="on"'}><img ${i<2?'src':'data-src'}="${r}img/moment/${x[0]}.webp" alt="" decoding="async" style="--f:${x[1]}%"></figure>`).join('')}<div class="dym"></div></div><h2>${T.nT}</h2><div class="nch-t"><ol>${T.nich.map((x,i)=>`<li${i?'':' class="on"'}>${i===1?`<div class="kd1"><span>${im('karta/spyna')}${im('karta/maf-n')}</span></div>`:''}<h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></div><div class="nch-p" aria-hidden="true">${T.nich.map(()=>'<i></i>').join('')}</div></div></section>
<section class="sek roli"><div class="wrap"><h2>${T.rolesH}</h2><p class="p1">${T.rolesP}</p><ul class="rl">${roli}</ul></div></section>
<section class="sek vygl"><div class="wrap">${im('rich/kamera','rech')}<h2>${T.vT}</h2><p class="p1">${T.vP}</p><div class="vyh"></div><div class="strm"><h3>${T.stT}</h3><p>${T.stP}</p><ul>${ST.map((x,i)=>`<li><a href="${r}img/strim/${x[1]}" download>${im('strim/'+x[0]+'-mini')}${T.stL[i]}</a></li>`).join('')}</ul></div></div></section>
<section class="lih"><div class="wrap lih-h"><h2>${T.shT}</h2><p>${T.shP}</p><p class="lih-n" role="status">${T.shN.replace('{n}','0')}</p></div><div class="lih-v"><div class="lih-k">${im('moment/dokazy','t')}${im('moment/dokazy','s')}<div class="lih-b">${[[17.9,80],[60.5,70],[81.8,44]].map(p=>`<button type="button" aria-label="${T.shB}" style="left:${p[0]}%;top:${p[1]}%"></button>`).join('')}</div></div></div><div class="lih-ok" hidden><h3>${T.shOk}</h3><p>${T.shOkP}</p><button class="btn" type="button" data-new>${T.create}</button></div></section>
<section class="sek hst"><div class="wrap"><div><h2>${T.hostH}</h2><p class="p1">${T.hostT}</p></div><div class="repl"><b>${T.hostEx}<span class="hv" aria-hidden="true">${'<i></i>'.repeat(14)}</span></b><p>${ex.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ')}</p>${im('rich/mikrofon','mkr')}</div></div></section>
<section class="sek pyt"><div class="wrap">${im('rich/lupa','rech')}<h2>${T.faqH}</h2><div class="faq">${T.faq.map(x=>`<details><summary>${E(x[0])}</summary><p>${E(x[1])}</p></details>`).join('')}</div></div></section>
<section class="fnl"><div class="fnl-f" aria-hidden="true">${im('moment/stil')}</div><div class="iskr" aria-hidden="true"></div><div class="wrap"><h2>${T.finT}</h2><p>${T.finP}</p><button class="btn" type="button" data-new>${T.create}</button></div></section>
<section class="kin"><div class="wrap"><a class="lgp" href="${SITE}" target="_blank" rel="noopener" aria-label="${T.by2}">${PROST}</a><div><h2>${T.krT}</h2><p>${T.krP}</p></div><div class="rw"><button class="btn" type="button" data-donat>${H}${T.donate}</button><a class="btn" href="${SITE}" target="_blank" rel="noopener">${T.krL}</a></div></div></section>
</main>
<footer class="pid"><div class="wrap">${lg}<span><i class="pra"></i>${T.by}. ${T.by2}</span><nav><a href="${SITE}" target="_blank" rel="noopener">${T.krL}</a><a href="pryvatnist.html">${T.pryv}</a></nav></div></footer>
</div>
<div id="app"></div>
<script src="${r}nalasht.js?v=${V}"></script><script src="${r}peerjs.min.js"></script><script src="${r}hra.js?v=${V}"></script><script src="${r}teksty.js?v=${V}"></script><script src="${r}scena.js?v=${V}"></script><script src="${r}merezha.js?v=${V}"></script><script src="${r}golovna.js?v=${V}"></script><script src="${r}vyhliad.js?v=${V}"></script><script src="${r}app.js?v=${V}"></script>
</body>
</html>
`;fs.writeFileSync(D+(en?'/en':'')+'/index.html',h);
const PR=en?['Privacy',[['Video and sound','They go directly between the players\' browsers, or through a relay if a network blocks direct connections. We do not record or store them.'],['What stays on your device','Your name in the game, the chosen look, your background photo and the current game. All of it is kept in your browser only. Clear the site data in your browser to delete it.'],['Connecting players','Browsers find each other through the public PeerJS service and public connection servers. Like any website, they see your IP address. Other players in the room may technically see it too.'],['No ads, no tracking','The site has no accounts, no advertising and no visitor counters. It is hosted on GitHub Pages, which may keep technical logs.'],['Recording','Any participant can record their own screen. Play with people you trust, and ask everyone before you stream. If players are under 18, get their parents\' consent.']],'Questions: ','Back to the game']:['Конфіденційність',[['Відео та звук','Ідуть напряму між браузерами гравців, а якщо мережа цього не дозволяє, то через сервер-посередник. Ми їх не записуємо й не зберігаємо.'],['Що лишається на вашому пристрої','Ім\'я в грі, обраний вигляд, ваше фото для фону й поточна партія. Усе це зберігається лише у вашому браузері. Щоб стерти, очистьте дані сайту в налаштуваннях браузера.'],['З\'єднання гравців','Браузери знаходять одне одного через публічний сервіс PeerJS і публічні сервери зв\'язку. Як і будь-який сайт, вони бачать вашу IP-адресу. Технічно її можуть побачити й інші гравці кімнати.'],['Без реклами й стеження','На сайті немає облікових записів, реклами й лічильників відвідувачів. Він розміщений на GitHub Pages, де можуть зберігатися технічні журнали.'],['Запис гри','Кожен учасник може записувати свій екран. Грайте з тими, кому довіряєте, і питайте згоди в усіх перед стримом. Якщо гравцям немає 18 років, потрібна згода батьків.']],'Запитання: ','До гри'];
fs.writeFileSync(D+(en?'/en':'')+'/pryvatnist.html',`<!doctype html>
<html lang="${l}" data-tema="stare">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${PR[0]}. ${en?'Mafia online':'Мафія онлайн'}</title><link rel="canonical" href="${u}pryvatnist.html"><meta name="theme-color" content="#18050C"><link rel="stylesheet" href="${r}style.css?v=${V}"></head>
<body><main class="wrap" style="max-width:48rem;padding-block:2rem 4rem">${lg}<h1 style="font-size:clamp(2.2rem,7vw,3.6rem);margin:2.4rem 0 1rem">${PR[0]}</h1>${PR[1].map(x=>`<h2 style="font-size:1.45rem;margin:1.8rem 0 .5rem">${x[0]}</h2><p>${x[1]}</p>`).join('')}<p style="margin:2rem 0">${PR[2]}<a href="mailto:povirusebe.space@gmail.com">povirusebe.space@gmail.com</a></p><a class="btn" href="./">${PR[3]}</a></main></body>
</html>
`)}
fs.writeFileSync(D+'/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${B}sitemap.xml\n`);
fs.writeFileSync(D+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['','en/'].map(x=>`<url><loc>${B}${x}</loc></url>`).join('\n')}\n</urlset>\n`);
// ---------- Вкладка адміна: пробна гра з ботами. Секретів тут немає, сторінка лише схована від пошуку ----------
{const T=TXT.uk,RO=['','civ','maf','don','cop','doc','cat'];
fs.mkdirSync(D+'/admin',{recursive:true});fs.writeFileSync(D+'/admin/index.html',`<!doctype html>
<html lang="uk" data-tema="stare" data-b="../">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Адмін. Мафія онлайн</title><meta name="robots" content="noindex"><meta name="theme-color" content="#18050C"><link rel="icon" href="../img/znak-48.png" sizes="48x48"><link rel="stylesheet" href="../style.css?v=${V}"><link rel="stylesheet" href="admin.css?v=${V}"><script src="../temy.js?v=${V}"></script></head>
<body><main class="wrap adm"><header><a class="lg" href="../"><img class="zn" src="../img/znak.webp" alt=""><b>Мафія онлайн</b></a></header>
<h1>Перевірка гри</h1><p class="vst">Зіграйте з ботами: уся партія йде у вашому браузері, друзі й камера не потрібні.</p>
<form id="f"><fieldset class="kym"><legend>Хто ви</legend><label><input type="radio" name="bot" value="veduchyi" checked><img src="../img/moment/klub.webp" alt=""><span><b>Ведучий</b>Бачите всі ролі, читаєте текст і натискаєте «Далі»</span></label><label><input type="radio" name="bot" value="gravets"><img src="../img/moment/holos.webp" alt=""><span><b>Гравець</b>Отримуєте роль, а партію веде бот</span></label></fieldset>
<div class="rd"><label class="fld">Моя роль<select class="inp" name="rol">${RO.map(x=>`<option value="${x}">${x?T.roli[x][0]:'Випадкова'}</option>`).join('')}</select></label><label class="fld">Скільки ботів<select class="inp" name="n">${[4,5,6,7,8,9,10,11].map(x=>`<option${x===7?' selected':''}>${x}</option>`).join('')}</select></label><label class="fld">Швидкість<select class="inp" name="sh"><option value="1">Звичайна</option><option value="2">Швидка</option></select></label><label class="fld">Вигляд<select class="inp" name="vyhliad">${TM.KL.map(k=>`<option value="${k}">${TM.T[k].uk}</option>`).join('')}</select></label></div>
<label class="sr"><span>Режим стримера</span><input type="checkbox" class="sw" name="strim" value="1"></label>
<button class="btn" type="submit">Почати гру</button></form>
<h2>Подивитися окремий екран</h2><p class="vst">Гра одразу перейде до потрібного моменту з вибраними вище налаштуваннями. Далі можна грати звідти.</p>
<ul class="ek">${[['lobby','moment/klub'],['karta','karta/spyna'],['son','moment/zasynaie'],['kishka','karta/cat-n'],['mafiia','moment/mafiia'],['don','moment/don'],['komisar','moment/komisar'],['likar','moment/likar'],['blok','rich/kit2'],['zhyvi','moment/zhyvi'],['vtrata','moment/vtrata'],['slovo','rich/mikrofon'],['rozmova','moment/stil'],['holos','moment/holos'],['vyrok','moment/vyhnannia'],['misto','moment/misto'],['mafiia2','moment/mafiia2']].map(x=>`<li><button type="button" data-e="${x[0]}"><img src="../img/${x[1]}.webp" alt="" loading="lazy"><span>${T.ekr[x[0]]}</span></button></li>`).join('')}</ul></main>
<script src="admin.js?v=${V}"></script></body></html>
`)}
