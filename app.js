const $=id=>document.getElementById(id);let screen='start',sport='rugby',topic=0;const names=['패스 규칙','몸싸움과 보호장비','선수 및 교체','경기 방식','득점 방식'];const data={rugby:[['후방·수평 패스','손으로 공을 상대 골라인 방향으로 던지는 행위는 반칙이다. 동료에게 뒤쪽이나 옆으로 패스하며, 킥으로는 전방에 공을 보낼 수 있다.','공을 앞으로 던지면 일반적으로 스크럼으로 재개한다.'],['태클 · 럭 · 스크럼','공을 가진 상대를 합법적으로 태클할 수 있다. 태클 후 공을 놓아야 하며 선수들은 럭을 통해 공을 다툰다. 위험한 태클과 공 없는 선수에 대한 방해는 금지된다.','연성 헤드기어와 마우스가드 등을 사용하며 단단한 헬멧은 일반 장비가 아니다.'],['15명','포워드 8명과 백스 7명이 기본 구성이다. 국제 경기에서는 통상 교체 선수 8명을 등록한다.','전술 교체 후 재출전은 제한되며 부상 등 예외가 있다.'],['80분','전후반 각 40분으로 진행된다. 태클 이후에도 공을 다투며 플레이가 이어질 수 있다.','스크럼, 라인아웃, 페널티 등으로 경기를 재개한다.'],['트라이 5점','상대 인골 지역에 공을 접지하면 트라이 5점이다. 컨버전 2점, 페널티 골 및 드롭 골은 각각 3점이다.','페널티 트라이는 7점이며 별도 컨버전을 하지 않는다.']],football:[['전방 패스','한 다운에 한 번, 공이 스크리미지 라인을 넘기 전에 라인 뒤에서 전방 패스를 할 수 있다. 후방 패스도 가능하다.','적격 리시버가 공을 잡으면 공격을 이어갈 수 있다.'],['태클 · 블로킹','공을 가진 선수를 태클하고, 공격팀은 허용된 블로킹으로 진로를 확보한다. 위험한 접촉과 홀딩 등은 반칙이다.','헬멧과 숄더패드 등 보호장비를 착용한다.'],['11명','필드에는 팀당 11명이 출전한다. 공격팀, 수비팀, 스페셜팀이 상황별로 투입된다.','플레이 사이에 규정에 따라 선수를 교체할 수 있다.'],['60분','15분씩 4쿼터다. 공격팀은 4번의 다운 안에 10야드를 전진하면 새 퍼스트 다운을 얻는다.','실패하면 일반적으로 공격권이 넘어가며 펀트 등을 선택할 수 있다.'],['터치다운 6점','공을 소유한 채 상대 골라인을 돌파하거나 엔드존에서 패스를 잡으면 터치다운 6점이다.','필드골 3점, 세이프티 2점, 터치다운 이후 킥 1점 또는 2점 전환을 시도한다.']]};
function show(s){screen=s;document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('active',e.id===s));charging=false;flight=null;window.scrollTo(0,0)}$('begin').onclick=()=>show('stadium');$('hybrid').onclick=()=>show('stadium');document.querySelectorAll('[data-back]').forEach(e=>e.onclick=()=>show(e.dataset.back));
$('hybrid').innerHTML=`<svg viewBox="0 0 300 300"><defs><radialGradient id="a" cx="30%" cy="35%"><stop stop-color="white"/><stop offset="1" stop-color="#879d99"/></radialGradient><radialGradient id="b" cx="35%" cy="35%"><stop stop-color="#c77d43"/><stop offset="1" stop-color="#522310"/></radialGradient><pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#000" opacity=".2"/></pattern></defs><path d="M150 15 Q30 58 48 150 Q30 242 150 285Z" fill="url(#a)"/><path d="M150 15 Q270 80 260 150 Q270 220 150 285Z" fill="url(#b)"/><path d="M150 15 Q270 80 260 150 Q270 220 150 285 Q30 242 48 150 Q30 58 150 15Z" fill="url(#grain)"/><path d="M65 89 Q100 72 150 67 M65 211 Q100 228 150 233" stroke="#087c58" stroke-width="18" fill="none"/><path d="M172 98V202" stroke="#eee" stroke-width="7"/>${Array.from({length:8},(_,i)=>`<path d="M158 ${106+i*12}h30" stroke="white" stroke-width="5" stroke-linecap="round"/>`).join('')}</svg>`;
function player(x,y,c,helmet=false,pose=0){if(!helmet){return `<g transform="translate(${x} ${y})"><ellipse cy="50" rx="28" ry="8" fill="#000" opacity=".35"/><path d="M-10 15L-19 35 -28 48 M10 15L20 34 28 48" stroke="#bc896b" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-19 35L-28 48 M20 34L28 48" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-21 38L-17 40 M19 38L23 36" stroke="#fff" stroke-width="3"/><path d="M-28 48l-6 3 M28 48l6 3" stroke="#18212b" stroke-width="9" stroke-linecap="round"/><path d="M-17 9H17L20 27H3L0 18 -3 27H-20Z" fill="#edf2f5" stroke="#aebbc4" stroke-width="1.5"/><path d="M-17 -18L${pose?-39:-26} ${pose?-28:5} M17 -18L${pose?39:28} ${pose?-28:6}" stroke="#bc896b" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-15 -24Q0 -30 15 -24L23 -14 17 -5 13 -9 15 16H-15L-13 -9 -17 -5 -23 -14Z" fill="${c}" stroke="#ffffff55" stroke-width="1.5"/><path d="M-15 -23L-21 -15 M15 -23L21 -15" stroke="#fff" stroke-width="4"/><path d="M-7 -26L0 -20 7 -26" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M-12 11H12" stroke="#000" stroke-opacity=".18" stroke-width="3"/><rect x="-5" y="-30" width="10" height="8" rx="3" fill="#bc896b"/><circle cy="-39" r="13" fill="#bc896b"/><path d="M-12 -43Q0 -59 12 -43L10 -46Q0 -49 -12 -43Z" fill="#322722"/><circle cx="-4" cy="-39" r="1.2" fill="#322722"/><circle cx="4" cy="-39" r="1.2" fill="#322722"/><path d="M-4 -33Q0 -31 4 -33" stroke="#80523e" fill="none" stroke-width="1.2"/><text y="4" fill="white" font-size="14" text-anchor="middle" font-weight="bold">${8+pose*3}</text></g>`;}return `<g transform="translate(${x} ${y})"><path d="M-29 -20Q-28 -31 -15 -29L-10 -24H10L15 -29Q28 -31 29 -20L25 -10H-25Z" fill="${c}" stroke="#ffffff88" stroke-width="2"/><ellipse cy="50" rx="26" ry="8" fill="#0006"/><path d="M-10 12L-19 35 -28 48 M10 12L20 34 28 47" stroke="#d5a27e" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-10 12L-19 35M10 12L20 34" stroke="#e8edf0" stroke-width="13" stroke-linecap="round"/><path d="M-19 35L-28 48M20 34L28 47" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M-21 38L-25 43M22 37L26 42" stroke="#fff" stroke-width="3"/><path d="M-28 48l-6 3M28 47l6 3" stroke="#18212b" stroke-width="9" stroke-linecap="round"/><path d="M-16 9H16L19 27H-19Z" fill="#e4e8e8"/><path d="M-20 -24Q0 -33 20 -24L15 16H-15Z" fill="${c}" stroke="#ffffff55" stroke-width="2"/><path d="M-17 -18L${pose?-39:-26} ${pose?-28:5} M17 -18L${pose?39:28} ${pose?-28:6}" stroke="#c78e6b" stroke-width="10" stroke-linecap="round"/><circle cy="-39" r="13" fill="${helmet?'#e7a735':'#bc896b'}"/><path d="M-12 -43Q0 -58 12 -43" fill="${helmet?'#ffcf62':'#322722'}"/>${helmet?'<path d="M-10 -46Q-4 -53 5 -49" fill="none" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/><path d="M1 -43H15L18 -38V-30H4L1 -35Z" fill="none" stroke="#26313b" stroke-width="2.5" stroke-linejoin="round"/><path d="M2 -36H18M9 -42V-30" fill="none" stroke="#26313b" stroke-width="2"/>':''}<text y="4" fill="white" font-size="13" text-anchor="middle" font-weight="bold">${8+pose*3}</text></g>`}
function hotspot(s,i,x,y,sh){return `<g class="hot" tabindex="0" role="button" data-s="${s}" data-i="${i}" aria-label="${s} ${names[i]}"><g class="shape">${sh}<rect x="${x-65}" y="${y-12}" width="130" height="25" rx="12" fill="#101b28" stroke="${s==='rugby'?'#54e3a5':'#ffc16b'}"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="white" font-size="12">${names[i]}</text></g></g>`}
let svg='<svg viewBox="0 0 1200 680" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#07101b"/><stop offset="1" stop-color="#34495a"/></linearGradient><pattern id="grass" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 5L3 1" stroke="#fff" opacity=".09"/></pattern></defs><rect width="1200" height="680" fill="url(#sky)"/>';for(let j=0;j<5;j++){svg+=`<rect y="${70+j*25}" width="1200" height="22" fill="${j%2?'#202e3b':'#364653'}"/>`;for(let i=0;i<100;i++)svg+=`<circle cx="${i*12+6}" cy="${80+j*25}" r="2" fill="${['#c4d0d5','#78949c','#b39165'][(i+j)%3]}" opacity=".6"/>`;}svg+='<rect y="220" width="600" height="460" fill="#286344"/><rect x="600" y="220" width="600" height="460" fill="#23674e"/><rect y="220" width="1200" height="460" fill="url(#grass)"/>';for(let i=0;i<10;i++){svg+=`<rect x="${i*60}" y="220" width="60" height="460" fill="${i%2?'#194f35':'#286344'}"/>`;}svg+='<rect x="0" y="220" width="50" height="460" fill="#123e2c"/><rect x="550" y="220" width="50" height="460" fill="#123e2c"/><rect y="220" width="600" height="460" fill="url(#grass)"/>';for(const x of [50,160,300,440,550]){svg+=`<path d="M${x} 220V680" stroke="white" opacity=".65" stroke-width="2"/>`;}for(const x of [250,350]){svg+=`<path d="M${x} 220V680" stroke="white" opacity=".55" stroke-width="2" stroke-dasharray="12 10"/>`;}svg+='<rect x="1" y="221" width="598" height="458" fill="none" stroke="white" stroke-width="2" opacity=".7"/>';for(let i=0;i<10;i++){svg+=`<rect x="${650+i*50}" y="220" width="50" height="460" fill="${i%2?'#1b573b':'#286d49'}"/>`;}svg+='<rect x="600" y="220" width="50" height="460" fill="#85451f"/><rect x="1150" y="220" width="50" height="460" fill="#85451f"/><rect x="600" y="220" width="600" height="460" fill="url(#grass)"/>';for(let i=0;i<=20;i++){svg+=`<path d="M${650+i*25} 220V680" stroke="white" opacity=".65" stroke-width="${i%2?1:2}"/>`;}for(let i=1;i<10;i++){let x=650+i*50,n=Math.min(i,10-i)*10;svg+=`<text x="${x}" y="310" fill="white" opacity=".65" font-size="15" font-weight="bold" text-anchor="middle">${n}</text><text x="${x}" y="655" fill="white" opacity=".8" font-size="15" font-weight="bold" text-anchor="middle">${n}</text>`;}for(let i=1;i<100;i++){let x=650+i*5;svg+=`<path d="M${x} 430v8 M${x} 462v8" stroke="white" opacity=".65" stroke-width="1"/>`;}svg+='<rect x="601" y="221" width="598" height="458" fill="none" stroke="white" stroke-width="2" opacity=".7"/><text transform="translate(625 450) rotate(-90)" fill="#ffdbab" font-size="23" font-weight="bold" letter-spacing="5" text-anchor="middle">FOOTBALL</text><text transform="translate(1175 450) rotate(90)" fill="#ffdbab" font-size="23" font-weight="bold" letter-spacing="5" text-anchor="middle">FOOTBALL</text>';svg+='<defs><linearGradient id="fieldShade" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#000" stop-opacity=".25"/><stop offset="45%" stop-color="#fff" stop-opacity=".04"/><stop offset="100%" stop-color="#000" stop-opacity=".18"/></linearGradient></defs><rect x="0" y="220" width="1200" height="460" fill="url(#fieldShade)" pointer-events="none"/><rect x="0" y="205" width="1200" height="15" fill="#101b28"/><path d="M0 218H1200" stroke="#8295a3" stroke-width="3"/><rect x="596" y="65" width="8" height="615" fill="#101b28"/><path d="M594 220V680" stroke="#54e3a5" stroke-width="2" opacity=".8"/><path d="M606 220V680" stroke="#ffc16b" stroke-width="2" opacity=".8"/><rect x="2" y="222" width="1196" height="456" fill="none" stroke="#0b1820" stroke-width="4" pointer-events="none"/>';for(let k=0;k<2;k++){let s=k?'football':'rugby',o=k*600,c=k?'#b96b26':'#14956c';svg+=`<text x="${o+300}" y="39" fill="${k?'#ffc16b':'#79efbc'}" font-size="24" font-weight="bold" text-anchor="middle">${s.toUpperCase()}</text>`;svg+=hotspot(s,3,o+300,75,`<rect x="${o+195}" y="90" width="210" height="108" rx="10" fill="#080f18" stroke="${c}" stroke-width="2.5"/><rect x="${o+200}" y="95" width="200" height="23" rx="5" fill="${k?'#51351c':'#17382c'}"/><text x="${o+300}" y="111" fill="${k?'#ffc16b':'#79efbc'}" font-size="12" font-weight="bold" text-anchor="middle">${k?'NFL FOOTBALL':'RUGBY UNION'}</text><text x="${o+250}" y="133" fill="#9eabb8" font-size="10" text-anchor="middle">HOME</text><text x="${o+350}" y="133" fill="#9eabb8" font-size="10" text-anchor="middle">AWAY</text><text x="${o+250}" y="159" fill="${k?'#ffc16b':'#79efbc'}" font-size="28" font-weight="bold" text-anchor="middle">24</text><text x="${o+300}" y="156" fill="#9eabb8" font-size="20" text-anchor="middle">:</text><text x="${o+350}" y="159" fill="white" font-size="28" font-weight="bold" text-anchor="middle">19</text><rect x="${o+205}" y="168" width="190" height="23" rx="5" fill="${k?'#51351c':'#17382c'}"/><text x="${o+300}" y="183" fill="white" font-size="12" text-anchor="middle">${k?'Q4 02:18 · 2ND &amp; 7':'2ND HALF · 68:14'}</text>`);svg+=hotspot(s,4,o+90,190,`<g stroke="${k?'#ffcf56':'white'}" stroke-width="7" fill="none"><path d="M${o+65} 210v110h50V210 M${o+90} 320v55"/></g>`);svg+=hotspot(s,2,o+435,205,player(o+435,280,c,!!k)+player(o+495,280,c,!!k));for(let i=0;i<3;i++)svg+=player(o+200+i*52,265,c,!!k);svg+=hotspot(s,0,o+220,350,player(o+220,425,c,!!k,1)+`<ellipse cx="${o+275}" cy="398" rx="13" ry="7" fill="${k?'#8b4726':'#eee'}"/>`);svg+=player(o+340,390,c,!!k,1);let sh='';for(let i=0;i<6;i++)sh+=player(o+365+(i%3)*43,535+Math.floor(i/3)*45,i<3?c:'#526b9b',!!k,1);svg+=hotspot(s,1,o+410,465,sh);} $('arena').innerHTML=svg+'</svg>';
document.querySelectorAll('#arena svg g[transform^="translate("]').forEach(playerGroup=>{
    const match=playerGroup.getAttribute('transform').match(/^translate\(([\d.-]+) ([\d.-]+)\)$/);
    if(!match)return;
    const x=Number(match[1]);
    if(x<600||x>=1200)return;
    playerGroup.setAttribute('transform',`translate(${match[1]} ${match[2]}) scale(-1 1)`);
    playerGroup.querySelectorAll('text').forEach(number=>{
        number.setAttribute('transform','scale(-1 1)');
    });
});
document.querySelectorAll('.hot').forEach(e=>{e.onclick=()=>detail(e.dataset.s,+e.dataset.i);e.onkeydown=x=>{if(x.key==='Enter')e.click()}});
function detail(s,i){sport=s;topic=i;let d=data[s][i],other=s==='rugby'?'football':'rugby';$('article').innerHTML=`<div class="detailhero ${s}"><div class="eyebrow">${s.toUpperCase()} · ${i+1}/5</div><h2>${names[i]}</h2><h3>${d[0]}</h3></div><div class="tabs">${names.map((n,j)=>`<button data-topic="${j}" class="${j===i?'active':''}">${n}</button>`).join('')}<button id="compare">상대 종목 보기 →</button></div><section class="placeholder" style="color:#e5edf4;min-height:0;border-style:solid"><h2>핵심 규칙</h2><p>${d[1]}</p><h3>알아두기</h3><p>${d[2]}</p><h3>상대 종목과 비교</h3><p>${data[other][i][0]} — ${data[other][i][1]}</p><a style="color:#9be3c9" href="${s==='rugby'?'https://passport.world.rugby/laws-of-the-game/laws-by-number/':'https://operations.nfl.com/rules-officiating/2026-nfl-rulebook'}" target="_blank" rel="noopener">공식 규정 출처 ↗</a></section>`;document.querySelectorAll('[data-topic]').forEach(e=>e.onclick=()=>detail(s,+e.dataset.topic));$('compare').onclick=()=>detail(other,i);show('detail')}
let c=$('field').getContext('2d'),aim,receiver,route,charging=false,power=0,flight=null,wins=0,total=0,lastRoute=-1,stamp=0,aimKeys={},aimPreviousFrame=0,receiverRouteElapsed=0,receiverStoppedAt=null,footballTimeoutFailed=false,chargeStartedAt=0;const routes=['슬랜트','아웃','포스트','컬'];function round(){let n;do{n=Math.floor(Math.random()*4)}while(n===lastRoute);lastRoute=n;receiver={x:sport==='rugby'?250:150,y:270};aim={x:sport==='rugby'?380:520,y:270};power=0;flight=null;charging=false;aimKeys={};receiverRouteElapsed=0;receiverStoppedAt=null;footballTimeoutFailed=false;chargeStartedAt=0;$('route').textContent=sport==='rugby'?'ROUTE · 후방 지원 '+(n+1):'';$('timeout').textContent='';$('score').textContent=`성공 ${wins} / 시도 ${total}`;stamp=performance.now()}function openGame(s){sport=s;wins=total=0;show('game');$('gameTitle').textContent=s==='rugby'?'RUGBY PASS':'QB PASS';$('message').textContent='조준 후 패스하세요';round()}document.querySelectorAll('[data-game]').forEach(e=>e.onclick=()=>openGame(e.dataset.game));$('reset').onclick=()=>openGame(sport);function origin(){return {x:sport==='rugby'?490:50,y:270}}function move(dx,dy){if(!flight){aim.x=Math.max(30,Math.min(970,aim.x+dx));aim.y=Math.max(30,Math.min(510,aim.y+dy))}}function startCharge(){if(screen==='game'&&!flight&&!charging&&!(sport==='football'&&footballTimeoutFailed)){power=0;chargeStartedAt=performance.now();charging=true}}function release(){if(!charging)return;charging=false;let o=origin(),angle=Math.atan2(aim.y-o.y,aim.x-o.x),dist=power*9,targetStrength=Math.round(Math.hypot(receiver.x-o.x,receiver.y-o.y)/9);flight={o,x:o.x+Math.cos(angle)*dist,y:o.y+Math.sin(angle)*dist,t:performance.now(),targetStrength,passPower:power};total++}let keys={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]};document.addEventListener('keydown',e=>{if(screen==='start'){show('stadium');return}if(screen!=='game'||sport==='rugby')return;if(keys[e.key]){e.preventDefault();if(!flight)aimKeys[e.key]=true}if(e.code==='Space'){e.preventDefault();if(!e.repeat)startCharge()}});document.addEventListener('keyup',e=>{if(keys[e.key]){e.preventDefault();aimKeys[e.key]=false}if(e.code==='Space'&&screen==='game'){e.preventDefault();release()}});window.addEventListener('blur',()=>{charging=false;aimKeys={}});document.querySelectorAll('[data-move]').forEach(e=>{const directions={left:'ArrowLeft',right:'ArrowRight',up:'ArrowUp',down:'ArrowDown'};const arrow=directions[e.dataset.move];e.onpointerdown=x=>{x.preventDefault();e.setPointerCapture(x.pointerId);aimKeys[arrow]=true};e.onpointerup=()=>{aimKeys[arrow]=false};e.onpointercancel=()=>{aimKeys[arrow]=false}});$('throw').onpointerdown=e=>{e.preventDefault();e.target.setPointerCapture(e.pointerId);startCharge()};$('throw').onpointerup=release;$('throw').onpointercancel=()=>charging=false;
const footballRoutePaths=[
    [{x:160,y:120},{x:360,y:120},{x:590,y:235}],
    [{x:210,y:390},{x:410,y:390},{x:410,y:475}],
    [{x:250,y:170},{x:520,y:170},{x:710,y:270}],
    [{x:190,y:410},{x:500,y:410},{x:550,y:410},{x:480,y:445}]
];
function footballRoutePosition(progress){
    const points=footballRoutePaths[lastRoute];
    const routePosition=Math.max(0,Math.min(1,progress))*(points.length-1);
    const segment=Math.min(Math.floor(routePosition),points.length-2);
    const fraction=routePosition-segment;
    const start=points[segment];
    const end=points[segment+1];
    return{
        x:start.x+(end.x-start.x)*fraction,
        y:start.y+(end.y-start.y)*fraction
    };
}
function footballMiniRoutePoint(point,start,maxX,maxY){
    return{
        x:850+(point.x-start.x)/maxX*80,
        y:455+(point.y-start.y)/maxY*35
    };
}
function flightDuration(flightState){
    const distance=Math.hypot(flightState.x-flightState.o.x,flightState.y-flightState.o.y);
    return Math.max(1,distance/900*4000);
}
let defensiveBack={x:205,y:270},passFlightResolved=false;
function draw(now){requestAnimationFrame(draw);if(screen!=='game'||sport==='rugby')return;if(charging)power=Math.min(100,(now-chargeStartedAt)/2000*100);$('meter').style.width=power+'%';$('powerText').textContent='강도 '+Math.round(power)+' / 100';
const frameDelta=Math.min((now-(aimPreviousFrame||now))/1000,0.05);
aimPreviousFrame=now;
if(sport==='football'){
    if(!flight){
        let dx=(aimKeys.ArrowRight?1:0)-(aimKeys.ArrowLeft?1:0);
        let dy=(aimKeys.ArrowDown?1:0)-(aimKeys.ArrowUp?1:0);
        const magnitude=Math.hypot(dx,dy)||1;
        move(dx/magnitude*245*frameDelta,dy/magnitude*245*frameDelta);
    }
    if(receiverRouteElapsed/4.5<1){
        receiverRouteElapsed+=frameDelta;
        Object.assign(receiver,footballRoutePosition(receiverRouteElapsed/4.5));
    }
    if(receiverRouteElapsed/4.5>=1){
        if(receiverStoppedAt===null)receiverStoppedAt=now;
        const remaining=Math.max(0,5-(now-receiverStoppedAt)/1000);
        $('timeout').textContent=footballTimeoutFailed?'':`패스 제한 ${remaining.toFixed(1)}초`;
        if(!footballTimeoutFailed&&now-receiverStoppedAt>=5000){
            footballTimeoutFailed=true;
            $('message').textContent='패스 실패!';
            total++;
            $('score').textContent=`성공 ${wins} / 시도 ${total}`;
        }
    }else{
        receiverStoppedAt=null;
        $('timeout').textContent='';
    }
    if(receiverStoppedAt===null||now-receiverStoppedAt<5000){
        defensiveBack={x:Math.min(950,receiver.x+55),y:receiver.y};
    }else{
        const targetX=Math.max(30,receiver.x-45);
        const targetY=receiver.y;
        const towardX=targetX-defensiveBack.x;
        const towardY=targetY-defensiveBack.y;
        const distance=Math.hypot(towardX,towardY)||1;
        const step=Math.min(1,300*frameDelta/distance);
        defensiveBack.x+=towardX*step;
        defensiveBack.y+=towardY*step;
    }
}
if(sport==='football'&&flight&&receiverStoppedAt!==null&&now-receiverStoppedAt>=5000){
    const flightProgress=Math.min(1,(now-flight.t)/flightDuration(flight));
    const ballX=flight.o.x+(flight.x-flight.o.x)*flightProgress;
    const ballY=flight.o.y+(flight.y-flight.o.y)*flightProgress;
    if(Math.hypot(ballX-defensiveBack.x,ballY-defensiveBack.y)<34){
        $('message').textContent='인터셉트! DB가 패스를 가로챘습니다.';
        round();
    }
}
c.fillStyle='#19563b';c.fillRect(0,0,1000,540);for(let i=0;i<10;i++){c.fillStyle=i%2?'#ffffff0b':'#0000000b';c.fillRect(i*100,0,100,540);c.strokeStyle='#ffffff77';c.strokeRect(i*100,0,100,540)}let o=origin();function dot(x,y,color,label,radius=17){c.fillStyle=color;c.beginPath();c.arc(x,y,radius,0,7);c.fill();c.fillStyle='white';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText(label,x,y+5);c.textAlign='start'}dot(o.x,o.y,'#d79c42',sport==='football'?'QB':'P');dot(receiver.x,receiver.y,'#4bd39b','R');
if(sport==='football')dot(defensiveBack.x,defensiveBack.y,'#587be8','DB');
if(sport==='football'){
    c.save();
    c.fillStyle='#102318';
    c.fillRect(820,360,160,160);
    c.strokeStyle='#ffffff55';
    c.lineWidth=2;
    c.strokeRect(820,360,160,160);

    const routePoints=footballRoutePaths[lastRoute];
    const routeStart=routePoints[0];
    const maxRouteX=Math.max(...routePoints.map(point=>point.x-routeStart.x))||1;
    const maxRouteY=Math.max(...routePoints.map(point=>Math.abs(point.y-routeStart.y)))||1;
    const miniPoints=routePoints.map(point=>
        footballMiniRoutePoint(point,routeStart,maxRouteX,maxRouteY));
    const miniReceiver=footballMiniRoutePoint(receiver,routeStart,maxRouteX,maxRouteY);

    c.strokeStyle='#f6ca67';
    c.fillStyle='#f6ca67';
    c.lineWidth=5;
    c.beginPath();
    c.moveTo(miniPoints[0].x,miniPoints[0].y);
    miniPoints.slice(1).forEach(point=>c.lineTo(point.x,point.y));
    c.stroke();
    const end=miniPoints[miniPoints.length-1];
    const beforeEnd=miniPoints[miniPoints.length-2];
    const directionLength=Math.hypot(end.x-beforeEnd.x,end.y-beforeEnd.y)||1;
    const directionX=(end.x-beforeEnd.x)/directionLength;
    const directionY=(end.y-beforeEnd.y)/directionLength;
    const arrowBaseX=end.x-directionX*12;
    const arrowBaseY=end.y-directionY*12;
    c.beginPath();
    c.moveTo(end.x,end.y);
    c.lineTo(arrowBaseX-directionY*5,arrowBaseY+directionX*5);
    c.lineTo(arrowBaseX+directionY*5,arrowBaseY-directionX*5);
    c.closePath();
    c.fill();

    c.fillStyle='#4bd39b';
    c.beginPath();
    c.arc(miniReceiver.x,miniReceiver.y,8,0,Math.PI*2);
    c.fill();
    c.strokeStyle='#ffffff';
    c.lineWidth=2;
    c.stroke();

    c.fillStyle='#ffffff';
    c.font='bold 14px sans-serif';
    c.textAlign='center';
    c.fillText(routes[lastRoute].toUpper?routes[lastRoute].toUpperCase():routes[lastRoute],900,510);
    c.textAlign='start';
    c.restore();
}
c.strokeStyle='#e1e8ed';c.setLineDash([8,8]);c.beginPath();c.moveTo(o.x,o.y);c.lineTo(aim.x,aim.y);c.stroke();c.setLineDash([]);c.beginPath();c.arc(aim.x,aim.y,12,0,7);c.stroke();c.fillStyle='#fff';c.font='bold 28px sans-serif';c.textAlign='left';c.fillText('목표 거리 '+Math.round(Math.hypot(receiver.x-o.x,receiver.y-o.y)/9)+'% 강도',20,38);c.textAlign='start';
if(flight){
    c.save();
    c.globalAlpha=0.7;
    c.fillStyle='#ff0000';
    c.beginPath();
    c.arc(flight.x,flight.y,18,0,Math.PI*2);
    c.fill();
    c.restore();
}
if(flight&&!passFlightResolved){
    const f=flight;
    const t=Math.min(1,(now-f.t)/flightDuration(f));
    const ballRadius=5+46*4*t*(1-t);
    dot(f.o.x+(f.x-f.o.x)*t,f.o.y+(f.y-f.o.y)*t,'#8e4927','',ballRadius);
    if(t===1){
        const legal=sport!=='rugby'||f.x<=o.x;
        const strengthOk=sport!=='football'||
            (f.targetStrength>0&&Math.abs(f.passPower-f.targetStrength)<=f.targetStrength*0.1);
        const positionOk=Math.hypot(f.x-receiver.x,f.y-receiver.y)<48;
        const ok=legal&&strengthOk&&positionOk;
        if(ok)wins++;
        $('message').textContent=ok?'패스 성공!':legal?'패스 실패!':'전방 패스 반칙!';
        passFlightResolved=true;
        if(sport!=='football'||receiverRouteElapsed/4.5>=1)round();
    }
}
if(sport==='football'&&passFlightResolved&&receiverRouteElapsed/4.5>=1)round();
}
requestAnimationFrame(draw);
// 핵심 규칙 비교 화면 전환
document.getElementById("openComparison").addEventListener("click", () => {
    show("comparison");
});

// 미식축구 측면은 오른쪽 골대를 공격 방향으로 사용한다.
const footballGoal = document.querySelector('.hot[data-s="football"][data-i="4"]');
if (footballGoal) {
    const footballGoalShape = footballGoal.querySelector('.shape');
    if (footballGoalShape) {
        footballGoalShape.innerHTML =
            '<g stroke="#ffcf56" stroke-width="7" fill="none"><path d="M1140 210v110h50V210 M1165 320v55"/></g>' +
            '<rect x="1100" y="178" width="130" height="25" rx="12" fill="#101b28" stroke="#ffc16b"/>' +
            '<text x="1165" y="195" text-anchor="middle" fill="white" font-size="12">득점 방식</text>';
    }
}

round = function () {
    let n;
    do {
        n = Math.floor(Math.random() * 4);
    } while (n === lastRoute);
    lastRoute = n;
    receiver = sport === 'rugby' ? { x: 250, y: 270 } : footballRoutePosition(0);
    aim = {
        x: sport === 'rugby' ? 380 : 520,
        y: 270
    };
    power = 0;
    flight = null;
    charging = false;
    aimKeys = {};
    aimPreviousFrame = 0;
    receiverRouteElapsed = 0;
    receiverStoppedAt = null;
    footballTimeoutFailed = false;
    defensiveBack = { x: Math.min(950, receiver.x + 55), y: receiver.y };
    passFlightResolved = false;
    chargeStartedAt = 0;
    $('route').textContent =
        sport === 'rugby' ? 'ROUTE · 후방 지원 ' + (n + 1) : '';
    $('timeout').textContent = '';
    $('score').textContent = `성공 ${wins} / 시도 ${total}`;
    stamp = performance.now();
};

origin = function () {
    return { x: sport === 'rugby' ? 490 : 50, y: 270 };
};

function drawFootballGoal() {
    requestAnimationFrame(drawFootballGoal);
    if (screen !== 'game' || sport !== 'football') return;
    c.save();
    c.fillStyle = '#ffcf56';
    c.fillRect(975, 210, 8, 140);
    c.fillRect(970, 210, 18, 8);
    c.beginPath();
    c.moveTo(979, 210);
    c.lineTo(979, 145);
    c.strokeStyle = '#ffcf56';
    c.lineWidth = 7;
    c.stroke();
    c.beginPath();
    c.moveTo(979, 145);
    c.lineTo(1035, 145);
    c.stroke();
    c.restore();
}
requestAnimationFrame(drawFootballGoal);

const existingOpenGame = openGame;
    const rugbyCanvas = $('rugbyField');
    const rugbyContext = rugbyCanvas.getContext('2d');
    const rugbyGameWrap = document.querySelector('.gamewrap');
    let rugbyRunner = { x: 65, y: 270 };
    let rugbyOpponents = [];
    let rugbyKeys = {};
    let rugbyResult = '';
    let rugbyPreviousFrame = 0;
    let rugbyDashUsed = false;
    let rugbyChaser = null;
    let rugbyChaserCanCatch = false;
    let rugbyChaseStartX = null;
    const rugbyOpponentSpeedMultiplier = 1.2;
    const rugbyDashDistance = 100;

    function resetRugbyRun() {
        rugbyRunner = { x: 65, y: 270 };
        rugbyOpponents = [
            { x: 260, y: 100, speed: 64 },
            { x: 390, y: 430, speed: 72 },
            { x: 535, y: 190, speed: 68 },
            { x: 680, y: 365, speed: 76 },
            { x: 825, y: 120, speed: 70 },
            { x: 320, y: 280, speed: 70 },
            { x: 455, y: 70, speed: 66 },
            { x: 575, y: 470, speed: 74 },
            { x: 720, y: 245, speed: 72 },
            { x: 890, y: 480, speed: 68 }
        ];
        rugbyOpponents.forEach(opponent => {
            opponent.speed *= rugbyOpponentSpeedMultiplier * (0.9 + Math.random() * 0.3);
        });
        rugbyKeys = {};
        rugbyResult = '';
        rugbyDashUsed = false;
        rugbyChaser = null;
        rugbyChaserCanCatch = false;
        rugbyChaseStartX = null;
        $('rugbyMessage').textContent = '방향키로 상대를 피해 오른쪽 골라인까지 달리세요!';
    }

    openGame = function (selectedSport) {
        if (selectedSport !== 'rugby') {
            rugbyGameWrap.classList.remove('rugby-mode');
            return existingOpenGame(selectedSport);
        }

        sport = 'rugby';
        wins = total = 0;
        show('game');
        $('gameTitle').textContent = 'RUGBY RUN';
        rugbyGameWrap.classList.add('rugby-mode');
        resetRugbyRun();
    };

    document.addEventListener('keydown', event => {
        if (screen !== 'game' || sport !== 'rugby') return;
        const directions = {
            ArrowLeft: 'left',
            ArrowRight: 'right',
            ArrowUp: 'up',
            ArrowDown: 'down'
        };
        if (event.code === 'Space') {
            event.preventDefault();
            event.stopImmediatePropagation();
            if (event.repeat || rugbyResult || rugbyDashUsed) return;
            const dx = (rugbyKeys.right ? 1 : 0) - (rugbyKeys.left ? 1 : 0);
            const dy = (rugbyKeys.down ? 1 : 0) - (rugbyKeys.up ? 1 : 0);
            const magnitude = Math.hypot(dx, dy);
            if (!magnitude) return;
            rugbyDashUsed = true;
            rugbyRunner.x = Math.max(28, Math.min(920,
                rugbyRunner.x + dx / magnitude * rugbyDashDistance));
            rugbyRunner.y = Math.max(36, Math.min(504,
                rugbyRunner.y + dy / magnitude * rugbyDashDistance));
            return;
        }
        if (directions[event.key]) {
            event.preventDefault();
            event.stopImmediatePropagation();
            rugbyKeys[directions[event.key]] = true;
        }
    }, true);

    document.addEventListener('keyup', event => {
        if (screen !== 'game' || sport !== 'rugby') return;
        const directions = {
            ArrowLeft: 'left',
            ArrowRight: 'right',
            ArrowUp: 'up',
            ArrowDown: 'down'
        };
        if (directions[event.key]) {
            event.preventDefault();
            event.stopImmediatePropagation();
            rugbyKeys[directions[event.key]] = false;
        }
    }, true);

    window.addEventListener('blur', () => {
        rugbyKeys = {};
    });

    function drawRugbyRun(timestamp) {
        requestAnimationFrame(drawRugbyRun);
        if (screen !== 'game' || sport !== 'rugby') {
            rugbyPreviousFrame = timestamp;
            return;
        }

        const delta = Math.min((timestamp - (rugbyPreviousFrame || timestamp)) / 1000, 0.05);
        rugbyPreviousFrame = timestamp;
        if (!rugbyResult) {
            let dx = (rugbyKeys.right ? 1 : 0) - (rugbyKeys.left ? 1 : 0);
            let dy = (rugbyKeys.down ? 1 : 0) - (rugbyKeys.up ? 1 : 0);
            const magnitude = Math.hypot(dx, dy) || 1;
            rugbyRunner.x = Math.max(28, Math.min(920, rugbyRunner.x + dx / magnitude * 225 * delta));
            rugbyRunner.y = Math.max(36, Math.min(504, rugbyRunner.y + dy / magnitude * 225 * delta));
            const anticipatedRunner = {
                x: Math.max(28, Math.min(920, rugbyRunner.x + dx / magnitude * 80)),
                y: Math.max(36, Math.min(504, rugbyRunner.y + dy / magnitude * 80))
            };

            if (!rugbyChaser && rugbyOpponents.every(opponent => opponent.x < rugbyRunner.x)) {
                rugbyChaser = rugbyOpponents.reduce((closest, opponent) =>
                    Math.hypot(opponent.x - rugbyRunner.x, opponent.y - rugbyRunner.y) <
                    Math.hypot(closest.x - rugbyRunner.x, closest.y - rugbyRunner.y)
                        ? opponent : closest
                );
                rugbyChaserCanCatch = Math.random() < 0.2;
                rugbyChaseStartX = rugbyRunner.x;
            }

            const goalApproach = rugbyChaseStartX === null ? 0 :
                Math.max(0, Math.min(1,
                    (rugbyRunner.x - rugbyChaseStartX) /
                    Math.max(1, 920 - rugbyChaseStartX)));
            const opponentPositions = rugbyOpponents.map(({ x, y }) => ({ x, y }));
            rugbyOpponents.forEach((opponent, index) => {
                const isChaser = opponent === rugbyChaser;
                const targetX = isChaser ? rugbyRunner.x : anticipatedRunner.x;
                const targetY = isChaser ? rugbyRunner.y : anticipatedRunner.y;
                let towardX = targetX - opponent.x;
                let towardY = targetY - opponent.y;
                for (let otherIndex = 0; otherIndex < opponentPositions.length; otherIndex++) {
                    if (otherIndex === index) continue;
                    const other = opponentPositions[otherIndex];
                    const awayX = opponent.x - other.x;
                    const awayY = opponent.y - other.y;
                    const separation = Math.hypot(awayX, awayY);
                    if (separation > 0 && separation < 100) {
                        const strength = (100 - separation) / separation;
                        towardX += awayX * strength;
                        towardY += awayY * strength;
                    }
                }
                const distance = Math.hypot(towardX, towardY) || 1;
                const speed = isChaser
                    ? opponent.speed + (900 - opponent.speed) * goalApproach
                    : opponent.speed;
                opponent.x += towardX / distance * speed * delta;
                opponent.y = Math.max(36, Math.min(504,
                    opponent.y + towardY / distance * speed * delta));

                const runnerDistance = Math.hypot(
                    rugbyRunner.x - opponent.x, rugbyRunner.y - opponent.y) || 1;
                if (isChaser && runnerDistance < 34) {
                    const offsetY = (opponent.y - rugbyRunner.y) / runnerDistance * 34;
                    opponent.y = Math.max(36, Math.min(504, rugbyRunner.y + offsetY));
                    const boundedOffsetY = opponent.y - rugbyRunner.y;
                    const offsetX = Math.sqrt(Math.max(0, 34 * 34 - boundedOffsetY * boundedOffsetY));
                    opponent.x = rugbyRunner.x + (opponent.x < rugbyRunner.x ? -1 : 1) * offsetX;
                    if (rugbyChaserCanCatch && rugbyRunner.x >= 910) {
                        rugbyResult = '실패! 상대 선수와 부딪혔습니다. 다시 시작해 도전하세요.';
                    }
                } else if (!isChaser && runnerDistance < 34) {
                    rugbyResult = '실패! 상대 선수와 부딪혔습니다. 다시 시작해 도전하세요.';
                }
            });

            if (rugbyRunner.x >= 920 && !rugbyResult) {
                rugbyResult = '성공! 상대를 피해 골라인까지 도달했습니다.';
            }
            if (rugbyResult) $('rugbyMessage').textContent = rugbyResult;
        }

        const ctx = rugbyContext;
        ctx.fillStyle = '#19563b';
        ctx.fillRect(0, 0, rugbyCanvas.width, rugbyCanvas.height);
        for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i % 2 ? '#ffffff0b' : '#0000000b';
            ctx.fillRect(i * 100, 0, 100, rugbyCanvas.height);
            ctx.strokeStyle = '#ffffff77';
            ctx.beginPath();
            ctx.moveTo(i * 100, 0);
            ctx.lineTo(i * 100, rugbyCanvas.height);
            ctx.stroke();
        }

        ctx.fillStyle = '#164329';
        ctx.fillRect(920, 0, 80, rugbyCanvas.height);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(920, 0);
        ctx.lineTo(920, rugbyCanvas.height);
        ctx.stroke();
        ctx.fillStyle = '#ffffffcc';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GOAL', 960, 270);

        function drawRunner(x, y, color, hasBall) {
            ctx.fillStyle = '#0006';
            ctx.beginPath();
            ctx.ellipse(x, y + 17, 21, 8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.fillRect(x - 10, y - 3, 20, 4);
            if (hasBall) {
                ctx.save();
                ctx.translate(x + 13, y - 11);
                ctx.rotate(-0.5);
                ctx.fillStyle = '#8b4726';
                ctx.beginPath();
                ctx.ellipse(0, 0, 8, 4, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        rugbyOpponents.forEach(opponent => drawRunner(opponent.x, opponent.y, '#c94c43', false));
        drawRunner(rugbyRunner.x, rugbyRunner.y, '#d79c42', true);
    }
    requestAnimationFrame(drawRugbyRun);