/* MAPOFKA World: úvodný panel SINGLE / MULTIPLAYER / TRAINING. Rozloženie: A riadky, B záložky, C dlaždice.
   Pôvodný obsah panela sa nemení, len sa presunie pod SINGLE. */
(function(){'use strict';
const K=document.querySelector('#s0 .konzD');if(!K||!window.MULTI)return;
const st=document.createElement('style');st.textContent=`
#wrap .konzD .pmB{font-family:Rubik,sans-serif;color:#e8fbff;border-radius:0;cursor:pointer;margin:0;-webkit-tap-highlight-color:transparent}
#wrap .konzD .pmB:focus-visible{outline:3px solid #fff;outline-offset:2px}
.pmB:active{transform:translate(2px,2px)}
.pmI{display:flex;align-items:center;justify-content:center;flex:none}.pmI svg{display:block;height:100%;width:auto;max-width:100%}.pmI .ov{height:100%}
.pmI.m{position:relative}.pmI.m .ov{position:absolute;width:35px;height:auto}.pmI.m .ov svg{width:100%;height:auto}.pmI.m .ov:first-child{left:0;top:2px}.pmI.m .ov:last-child{right:0;bottom:2px}
.pmA{display:flex;flex-direction:column;gap:9px}
#wrap .pmA .pmB{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:8px 12px;min-height:68px;text-align:left;border:3px solid}
.pmA .pmI{width:54px;height:46px}.pmA .pmX{flex:1}.pmX b,.pmX span{display:block}
#wrap .pmA .pmX b{font:800 21px/1.15 Rubik,sans-serif!important;letter-spacing:1px}#wrap .pmX span{font:500 14px/1.25 Rubik,sans-serif!important}
.pmA .pmB::after{content:'▶\\FE0E';font-size:18px}
#wrap .pmB.s{background:linear-gradient(#ffd27a,#ffb84d 45%,#ff9f3d);border-color:#1a1033;color:#1a1033;box-shadow:0 5px 0 #a8571a}
#wrap .pmB.m{background:linear-gradient(#10244a,#081226);border-color:#39d0ff;box-shadow:0 0 12px rgba(57,208,255,.45)}
#wrap .pmB.t{background:linear-gradient(#2a1550,#150a30);border-color:#b57bff;color:#e6d2ff;box-shadow:0 0 12px rgba(181,123,255,.45)}
.pmC{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
#wrap .pmC .pmB{border:3px solid;padding:7px 2px 6px;min-height:98px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;text-align:center;min-width:0}
.pmC .pmI{width:52px;height:42px}.pmC .pmI.m .ov{width:31px}#wrap .pmC .pmX b{font:800 16px/1.2 Rubik,sans-serif!important}#wrap .pmC .pmX span{font-size:13px!important}
.pmT{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
#wrap .pmT .pmB{font:800 15px Rubik,sans-serif;min-height:46px;padding:4px 0;background:#1a1033;border:3px solid #4b3a80;color:#d9cdf2}
#wrap .pmT .pmB[aria-selected=true]{background:#ffb84d;border-color:#1a1033;color:#1a1033;box-shadow:0 4px 0 #a8571a}
#wrap .konzD .pmZ{box-sizing:border-box;height:44px;padding:0 14px;margin:0 auto 0 0;background:#1a1033;border:3px solid #4b3a80;color:#d9cdf2;font:700 15px Rubik,sans-serif}
#wrap .konzD .lbtnD.pmL{font-size:24px!important;padding:20px 0!important;letter-spacing:1px}
#wrap .konzD .pmL{color:#1a1033;border-radius:0}
#wrap .konzD button.hutD{color:#e8fbff;border-radius:0}
#wrap #s0 .konzD.pmTab .lbtnD,#wrap .konzD .lbtnD.pmL{padding:13px 0!important}
#wrap .konzD.pmTab .radD .hutD b{font-size:17px;letter-spacing:0}
/* rampa stojí na Mesiaci: ikonky sietí ju zdvihli o 46px, v SINGLE ide Mesiac s ňou (rampaCss v index.html); v dlaždiciach je Mesiac na pôvodnom mieste a idú svetlá za posunutou vežou a plošinou */
body.socAon.pmDole #s0 .mesiac{top:560px!important}body.socAon.pmDole #s0 .nocX{translate:0 46px}body.socAon.pmDole #s0 .platN{translate:0 12px}
#s0:not(.odpal) .mesiac{transition:top .35s ease-out}
#s11 .mojT{display:none}
#s0 .menoR{position:absolute;right:0;top:calc(100% + 7px);display:flex;align-items:center;gap:7px;max-width:190px;min-height:34px;padding:2px 9px 2px 6px;background:rgba(5,13,29,.9);border:2px solid #39d0ff;color:#e8fbff;font:800 15px/1.1 Rubik,sans-serif;cursor:pointer;z-index:3}#s0 .menoR[hidden]{display:none}#s0 .menoR.si{border-color:#ffb84d;background:rgba(42,24,10,.94);padding:5px 10px;min-height:44px}#s0 .menoR.si span{font:600 12.5px/1.25 Rubik,sans-serif;color:#ffe9c4;text-align:center}#s0 .menoR.si b{display:block;font:800 16px/1.15 Rubik,sans-serif;letter-spacing:.6px;color:#ffb84d}body.pcOn #s0 .menoR{transform:translateX(var(--ex))}#s0 .menoR svg{width:36px;height:auto;display:block}#s0 .menoR span{white-space:nowrap}#s0 .menoR:focus-visible{outline:3px solid #fff;outline-offset:2px}
/* rebríček v ľavom paneli na PC, v štýle FLIGHT LOG */
body.pcOn .pcL:has(.ltT){background:repeating-linear-gradient(rgba(60,200,255,.05) 0 2px,transparent 2px 4px),rgba(5,13,29,.94);border-color:#39d0ff;box-shadow:0 0 18px rgba(57,208,255,.45);padding:22px 20px}
body.pcOn .pcL .ltT p{margin:0}body.pcOn .pcL .ltT .ltD{font:800 14px Orbitron,Rubik,sans-serif;letter-spacing:.14em;color:#9fdcf2;margin:2px 0 10px}
.ltR{display:grid;grid-template-columns:26px 50px 1fr auto;align-items:center;gap:9px;padding:7px 8px;border-bottom:2px dashed rgba(60,200,255,.3)}.ltR i{font:800 18px/26px Rubik,sans-serif;width:26px;text-align:center;color:#bfefff}.ltR .ov svg{width:50px;height:auto;display:block}.ltR span{font:700 clamp(16px,1.4vw,20px)/1.2 Rubik,sans-serif;color:#e8fbff;min-width:0;overflow-wrap:anywhere}.ltR span svg{width:17px;height:14px;margin-left:8px;vertical-align:-1px}.ltR b{font:800 clamp(19px,1.7vw,25px)/1 Rubik,sans-serif;color:#fff;text-shadow:0 0 10px rgba(60,200,255,.85)}
.ltR.m1 i{background:#ffd25a;color:#1a1033}.ltR.m2 i{background:#e3e9f5;color:#1a1033}.ltR.m3 i{background:#f0a368;color:#1a1033}.ltR.m1 b{color:#ffd25a;text-shadow:0 0 10px #ff9f3d}.ltR.ja{background:rgba(74,222,128,.2);box-shadow:inset 5px 0 0 #4ade80}
body.pcOn .pcL .ltT .ltR span{white-space:nowrap;flex-wrap:nowrap;min-width:0}@media(max-width:1300px){body.pcOn .pcL .ltT .ltR{column-gap:5px}body.pcOn .pcL .ltT .ltR span svg{width:13px;margin-left:4px}}
/* stredné panely na PC (skóre, nastavenia, zdieľanie...) vyzerajú ako TOP SHEEP a FLIGHT LOG */
body.pcOn .tel>.tabT{background:repeating-linear-gradient(rgba(60,200,255,.05) 0 2px,transparent 2px 4px),rgba(5,13,29,.95);box-shadow:0 0 18px rgba(57,208,255,.45)}
body.pcOn #s11 .riadky{column-gap:34px;row-gap:0;margin:6px 0 12px}body.pcOn #s11 .rr{background:none;border:0;border-bottom:2px dashed rgba(60,200,255,.35);height:66px;padding:0 6px}body.pcOn #s11 .rr span{color:#9fdcf2;font-size:19px;white-space:nowrap}body.pcOn #s11 .rr b{white-space:nowrap;font:800 21px Rubik,sans-serif!important;color:#fff;text-align:right}body.pcOn #s11 .rr:first-child b{color:#ffd25a}
body.pcOn .pcL .ltT .ltJ{font:600 17px Rubik,sans-serif;color:#f4ead2;margin-top:12px;text-align:center}.ltJ b{color:#ffd25a}
.ltB{width:100%;margin-top:12px;min-height:46px;font:800 16px Rubik,sans-serif;letter-spacing:.5px;color:#e8fbff;background:linear-gradient(#10244a,#081226);border:3px solid #39d0ff;cursor:pointer}.ltB:hover{filter:brightness(1.2)}.ltB:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media(max-height:680px){body.pcOn .pcL:has(.ltT){zoom:.88}}
/* FLIGHT LOG: „12 / 195“ je dlhšie, preto má číslo vlastný riadok */
@media(max-height:680px){body.pcOn .pcR{zoom:.88}}
body.pcOn .pcK:has(.pcZ){flex-wrap:wrap;row-gap:2px}body.pcOn .pcK:has(.pcZ) span{flex:1 0 100%;white-space:nowrap}body.pcOn .pcK .pcZ{margin-left:auto}
/* po pristátí v SINGLE vedie SCORES rovno do rebríčka */
#wrap #s7 .btnsT>div.sc{display:flex!important}#wrap #s7 .btnsT>div{flex:1 1 0!important;padding-left:4px!important;padding-right:4px!important;font-size:16px!important}
body.pmDole #s0 .rk-mesiac,body.pmDole #s0 .plosina.r1{translate:0 12px!important}
body.pmDole #s0 .veza.r1{translate:0 46px!important}body.pmDole #s0 .ovca-mesiac{translate:0 -20px!important}
#s0:not(.odpal) .rk-mesiac,#s0:not(.odpal) .plosina.r1,#s0:not(.odpal) .veza.r1,#s0:not(.odpal) .ovca-mesiac{transition:translate .35s ease-out}
@media(prefers-reduced-motion:reduce){#s0 .mesiac,#s0 .rk-mesiac,#s0 .plosina.r1,#s0 .veza.r1,#s0 .ovca-mesiac{transition:none!important}}
body.pmHi #s0 .rk-mesiac,body.pmHi #s0 .ovca-mesiac,body.pmHi #s0 .plosina.r1{translate:0 -76px!important}
#wrap .konzD [hidden]{display:none!important}
#wrap .konzD .pmH{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:46px;margin-top:8px;padding:3px 12px;background:linear-gradient(#10244a,#081226);border:3px solid #39d0ff;box-shadow:0 0 12px rgba(57,208,255,.45);text-align:left}
#wrap .pmH svg{width:32px;height:32px;flex:none}#wrap .pmH b{font:800 16px Rubik,sans-serif!important;white-space:nowrap}#wrap .pmH span{margin-left:auto;font:500 13px Rubik,sans-serif!important;white-space:nowrap}
/* multi má za sebou živý vesmír z úvodu: ostanú hviezdy, hmloviny, Zem, Slnko a kométy, zvyšok úvodu sa skryje */
body.multiOn #s0>*{visibility:hidden!important}body.multiOn #s0>:is(.blikD,.prudD,.oblD,.slnkoD,.gl,.kometaD){visibility:visible!important}
body.multiOn #s0::before,body.multiOn #s0::after{display:none!important}
body.multiOn .pcP,body.multiOn .pcMoon{display:none!important}
body.multiOn #s0 .gl.mala{translate:var(--zx,0) var(--zy,0);scale:var(--zs,1)}
#baK{display:none}
body.pcOn[data-scr="10"] #baK{display:grid;place-items:center;position:fixed;inset:0;z-index:60;padding:24px;background:rgba(5,2,15,.62);font-family:Rubik,sans-serif;color:#f4ead2;overflow:auto}
body.pcOn[data-scr="10"] #s10{display:none!important}body.pcOn[data-scr="10"] #s8{display:block!important}body.pcOn[data-scr="10"] #hutMoon{opacity:1!important}
#baK *{box-sizing:border-box;margin:0}#baK .ka{position:relative;width:min(720px,100%);background:#1a1033;border:3px solid #ffb84d;box-shadow:6px 6px 0 #a8571a,0 20px 60px #000;padding:26px 40px 34px;text-align:center}
#baK .vl{height:112px;display:flex;justify-content:center;margin-bottom:16px}#baK .vl .vlajkaD{position:static!important;flex:none;translate:none!important}
#baK h2{font:700 34px 'Pixelify Sans',sans-serif;color:#ffb84d;text-shadow:3px 3px 0 #a8571a;margin-bottom:16px}#baK p{font-size:20px;line-height:1.5;text-align:left;margin-bottom:14px}#baK p b{color:#ffe08a}
#baK .so{font:700 25px 'Pixelify Sans',sans-serif;text-align:center;color:#fff;margin:6px 0 20px}#baK button{width:min(420px,100%);font:800 21px Rubik,sans-serif;letter-spacing:1px;padding:16px;background:linear-gradient(#ffd27a,#ffb84d 45%,#ff9f3d);border:3px solid #1a1033;color:#1a1033;box-shadow:0 5px 0 #a8571a;border-radius:0;cursor:pointer}#baK button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#trv{position:fixed;inset:0;z-index:94;display:grid;place-items:center;padding:16px;background:rgba(5,2,15,.8);font-family:Rubik,sans-serif;color:#e8fbff}#trv[hidden]{display:none}
#trv *{box-sizing:border-box;margin:0}#trv .ok{position:relative;width:min(100%,400px);background:linear-gradient(#4b4b66,#2c2c44 60%,#232338);border:3px solid #0d0820;border-top:8px solid #ffb84d;box-shadow:0 10px 40px #000;padding:18px 16px}
#trv h2{font:800 23px/1.2 Rubik,sans-serif;color:#ffe08a;padding-right:52px;margin-bottom:16px}#trv button{font-family:inherit;color:inherit;border-radius:0;cursor:pointer}#trv button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#trv .zav{position:absolute;right:12px;top:10px;width:44px;height:44px;background:#0d2440;border:3px solid #39d0ff;font-size:18px;font-weight:800}
#trv .dva{display:grid;grid-template-columns:1fr 1fr;gap:12px}#trv .dva button{display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 8px;border:3px solid;min-width:0}
#trv .a{background:linear-gradient(#ffd27a,#ffb84d 45%,#ff9f3d);border-color:#1a1033;color:#1a1033!important;box-shadow:0 5px 0 #a8571a}#trv .b{background:linear-gradient(#10244a,#081226);border-color:#39d0ff;box-shadow:0 0 12px rgba(57,208,255,.45)}
#trv .dva .c{grid-column:1/-1;flex-direction:row;justify-content:center;gap:16px;padding:12px;background:linear-gradient(#2a1a4a,#1a1033);border-color:#b48cff;box-shadow:0 0 12px rgba(180,140,255,.4)}#trv .c .tx{display:flex;flex-direction:column;gap:3px;text-align:left}#trv .pmI{width:76px;height:76px}#trv .pmI.m .ov{width:48px}#trv b{font-size:20px;font-weight:800}#trv .dva span:last-child{font-size:15px;font-weight:500;line-height:1.3}#trv .dva button:hover{filter:brightness(1.1)}
@media(min-width:900px){#trv .ok{width:640px;padding:28px}#trv h2{font-size:32px;margin-bottom:24px}#trv .dva{gap:22px}#trv .dva button{padding:28px 14px;gap:14px}#trv .pmI{width:120px;height:120px}#trv .pmI.m .ov{width:76px}#trv b{font-size:27px}#trv .dva span:last-child{font-size:19px}#trv .zav{right:22px;top:20px}}`;document.head.appendChild(st);
const px=(m,p)=>'<svg viewBox="0 0 '+m[0].length+' '+m.length+'" shape-rendering="crispEdges" aria-hidden="true">'+m.map((r,y)=>[...r].map((c,x)=>p[c]?'<path fill="'+p[c]+'" d="M'+x+' '+y+'h1.02v1.02h-1.02z"/>':'').join('')).join('')+'</svg>';
const TERC=['....rrrrr....','..rrwwwwwrr..','.rwwwwwwwwwr.','.rwwrrrrrwwr.','rwwrwwwwwrwwr','rwwrwrrrwrwwr','rwwrwrrrwrwwr','rwwrwrrrwrwwr','rwwrwwwwwrwwr','.rwwrrrrrwwr.','.rwwwwwwwwwr.','..rrwwwwwrr..','....rrrrr....'];
const RAKE=(document.querySelector('#s0 .rk-mesiac svg')||{outerHTML:''}).outerHTML;
const CHAT=['.....rr......','....rrrr.b..','...rrrrrrb..','..rrrrrrrr..','.rrrrrrrrrr.','rrrrrrrrrrrr','.hhhhhhhhhh.','.hyyhhddhhh.','.hyyhhddhhh.','.hhhhhddhhh.','.hhhhhddhhh.','mmmmmmmmmmmm'];
const HUT=()=>'<button type="button" class="pmB pmH" data-m="h">'+px(CHAT,{r:'#e0483e',b:'#8a5a35',h:'#b87a45',y:'#ffe08a',d:'#3a2230',m:'#b4b1c4'})+'<b>MOON HUT</b><span>'+((P.querySelector('.suvN')||{}).textContent||'your souvenirs ▶\uFE0E')+'</span></button>';
const I={s:'<span class="pmI">'+RAKE+'</span>',m:'<span class="pmI m">'+MULTI.ovca(1)+MULTI.ovca(2)+'</span>',t:'<span class="pmI">'+px(TERC,{r:'#e0483e',w:'#f4ead2'})+'</span>'};
const N={s:'SINGLE',m:'MULTIPLAYER',t:'TRAINING'};
const P=document.createElement('div');P.className='pmP';while(K.firstChild&&!(K.firstChild.classList&&K.firstChild.classList.contains('soc')))P.appendChild(K.firstChild);
const M=document.createElement('div'),T=document.createElement('div');K.prepend(M,P,T); /* T je za P: hra si prvý .lbtnD a .obrD hľadá sama */
const FU=K.querySelector('.soc .sT'),SP=document.createElement('button');SP.type='button';SP.className='pmZ pmB';SP.dataset.z='menu';SP.textContent='◀\uFE0E MODES';if(FU)FU.after(SP);else K.append(SP);
const dnes=()=>!!P.querySelector('.lbtnD.hotovo');
const pod=(k,kr)=>k==='s'?(dnes()?'done ✓':kr?'daily country':'today’s secret country'):k==='m'?(kr?'with friends':MULTI.partia()?'your crew is waiting':'cities with your friends'):kr?'just for fun':'practice, just for fun';
const tl=(k,kr)=>'<button type="button" class="pmB '+k+'" data-m="'+k+'">'+I[k]+'<span class="pmX"><b>'+(kr&&k==='m'?'MULTI':N[k])+'</b><span>'+pod(k,kr)+'</span></span></button>';
const obr=(a,b)=>'<div class="obrD"><p class="t"><i class="led"></i>'+a+'</p><p class="m">'+b+'</p></div>';
let V='C',vid='menu';
/* PC: ľavý panel na úvode vysvetľuje tri hry, po výbere SINGLE pôvodný návod */
const PL=document.querySelector('.pcL'),PL0=PL?PL.innerHTML:'',PL1='<div class="ltT"></div>';
/* PC: namiesto PICK A GAME živý rebríček dňa; ťuknutie otvorí celý SCORES */
const CIP='<svg viewBox="0 0 11 9" shape-rendering="crispEdges" role="img" aria-label="computer"><path fill="#7f95b3" d="M0 0h11v7h-11zM3 8h5v1h-5z"/><path fill="#081226" d="M1 1h9v5h-9z"/><path fill="#7f95b3" d="M3 2h1v2h-1zM7 2h1v2h-1z"/></svg>',ESC=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const topKresli=()=>{const T=PL&&PL.querySelector('.ltT');if(!T||!window.MULTI||!MULTI.top)return;const d=MULTI.top(),l=d.l.slice(0,5),ja=d.l.find(x=>x.ja);if(ja&&!l.includes(ja))l[4]=ja;
T.innerHTML='<p class="pcT">TOP SHEEP</p><p class="ltD">TODAY</p>'+l.map(x=>'<div class="ltR'+(x.ja?' ja':'')+' m'+x.por+'"><i>'+x.por+'</i>'+x.o+'<span>'+ESC(x.p)+(x.pc?CIP:'')+'</span><b>'+x.b.toLocaleString('en')+'</b></div>').join('')+(d.ver&&ja?'':'<p class="ltJ">'+(d.b?'Your points: <b>'+d.b.toLocaleString('en')+'</b>':'Play SINGLE to score')+'</p>')+'<button type="button" data-a="scores" class="ltB">ALL SCORES ▶\uFE0E</button>'};
/* meno hráča pod SCORES v rohu, keď si vytvorí ovečku; ťuknutie otvorí rebríček */
const LI=document.querySelector('#s0 .lista'),MN=document.createElement('button');MN.type='button';MN.className='menoR';MN.dataset.a='scores';MN.hidden=true;if(LI)LI.appendChild(MN);
const menoKresli=()=>{const j=window.MULTI&&MULTI.ja&&MULTI.ja();MN.hidden=!window.MULTI;MN.classList.toggle('si',!j);if(!j){MN.removeAttribute('data-a');MN.innerHTML='<span><b>SIGN IN</b>to save your points</span>';MN.setAttribute('aria-label','Sign in to save your points')}else{MN.dataset.a='scores';MN.innerHTML=j.o+'<span>'+ESC(j.p)+'</span>';MN.setAttribute('aria-label',j.p+', open scores')}};
/* bez ovečky: výzva SIGN IN otvorí vytvorenie ovečky (bez e-mailu a hesla) alebo záložný kód */
MN.addEventListener('click',e=>{if(MN.classList.contains('si')){e.stopPropagation();MULTI.otvor('ucet')}});addEventListener('mapofka-top',()=>{topKresli();menoKresli()});menoKresli();
function kresli(){
 if(PL)PL.innerHTML=V==='C'&&vid!=='s'?PL1:PL0;topKresli();
 K.classList.toggle('pmTab',V==='B');document.body.classList.toggle('pmHi',V==='B');document.body.classList.toggle('pmDole',V==='C'&&vid!=='s');SP.hidden=V==='B'||vid!=='s';if(FU)FU.hidden=!SP.hidden;T.innerHTML='';
 if(V==='B'){const z=vid==='menu'?'s':vid;M.hidden=false;P.hidden=z!=='s';
  M.innerHTML='<div class="pmT" role="tablist">'+['s','m','t'].map(k=>'<button type="button" role="tab" class="pmB" data-z="'+k+'" aria-selected="'+(k===z)+'">'+(k==='m'?'MULTI':N[k])+'</button>').join('')+'</div>';
  T.innerHTML=(z==='m'?obr('PLAY WITH FRIENDS','everyone gets a different city')+'<button type="button" class="lbtnD pmL" data-m="m">'+(MULTI.partia()?'MY CREW':'START A CREW')+' ▶\uFE0E</button>'
  :z==='t'?obr('TRAINING','guess cities alone · just for fun')+'<button type="button" class="lbtnD pmL" data-m="t">START TRAINING ▶\uFE0E</button>':'');return}
 const s=vid==='s';P.hidden=!s;M.hidden=s;
 M.innerHTML=s?'':'<div class="pm'+V+'">'+['s','m','t'].map(k=>tl(k,V==='C')).join('')+'</div>'+HUT()}
K.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=b.dataset.z,m=b.dataset.m;
 if(z){vid=z;kresli();const f=M.querySelector('[data-z="'+z+'"],[data-m]');f&&f.focus({preventScroll:true});return}
 if(m==='s'){vid='s';kresli();SP.focus({preventScroll:true});if(prav){prav=0;const q=document.querySelector('[data-a=rules]');q&&q.click()}return}
 if(m==='h'){const h=P.querySelector('[data-a=hut]');h&&h.click();return}if(m==='t')return trening(b);if(m)MULTI.otvor(m)});
/* PC: kartička o bačovi s textom namiesto obrázka pre mobil, za ňou celá scéna s Mesiacom */
{const S10=document.querySelector('#s10'),spat=S10&&S10.querySelector('.hot');if(spat){const d=document.createElement('div');d.id='baK';d.setAttribute('role','dialog');d.setAttribute('aria-labelledby','baH');
d.innerHTML='<div class="ka"><div class="vl" aria-hidden="true"></div><h2 id="baH">WHY A BAČA AND SHEEP?</h2><p>In Slovakia, the <b>bača</b> is the head shepherd who lives in the mountains and looks after the sheep at the <b>salaš</b>, his hut on the meadow. Sheep, bryndza cheese and the shepherd’s axe <b>valaška</b> are old symbols of Slovak mountains and tradition.</p><p>MAPOFKA is made in Slovakia, so our bača took his sheep and his hut all the way to the Moon.</p><p class="so">SHOUTOUT TO SLOVAKIA!</p><button type="button">BACK TO THE HUT</button></div>';
const v=S10.querySelector('.vlajkaD');if(v)d.querySelector('.vl').appendChild(v.cloneNode(true));document.body.appendChild(d);
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))spat.click()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&getComputedStyle(d).display!=='none')spat.click()});
new MutationObserver(()=>{if(getComputedStyle(d).display!=='none')d.querySelector('button').focus({preventScroll:true})}).observe(document.body,{attributes:true,attributeFilter:['data-scr']})}}
/* okno: čo chceš trénovať. SINGLE = pôvodný simulátor, MULTI = mestá podľa indícií */
const W=document.createElement('div');W.id='trv';W.hidden=true;W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-labelledby','trvH');
W.innerHTML='<div class="ok"><h2 id="trvH">What do you want to train?</h2><button type="button" class="zav" data-t="x" aria-label="Close">✕</button><div class="dva"><button type="button" class="a" data-t="s">'+I.s+'<b>SINGLE</b><span>simulator with quick questions</span></button><button type="button" class="b" data-t="m">'+I.m+'<b>MULTI</b><span>find cities by 5 clues</span></button><button type="button" class="c" data-t="d">'+I.s+'<span class="tx"><b>DRIVE</b><span>catch fuel, avoid the rocks</span></span></button></div></div>';document.body.appendChild(W);
let odk=null;const zavriT=()=>{W.hidden=true;if(odk&&odk.isConnected)odk.focus({preventScroll:true})};
function trening(b){odk=b;W.hidden=false;W.querySelector('.a').focus({preventScroll:true})}
W.addEventListener('click',e=>{if(e.target===W)return zavriT();const b=e.target.closest('[data-t]');if(!b)return;zavriT();if(b.dataset.t==='s')P.querySelector('.trD').click();if(b.dataset.t==='m')MULTI.otvor('tren');if(b.dataset.t==='d')MULTI.otvor('drive')});
W.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')return zavriT();if(e.key==='Tab'){const f=[...W.querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
/* po dohraní alebo založení partie obnoviť texty */
const suv=()=>(P.querySelector('.suvN')||{}).textContent;let hot=dnes(),pa=MULTI.partia(),su=suv();setInterval(()=>{const h=dnes(),p=MULTI.partia(),s=suv();if(h!==hot||p!==pa||s!==su){hot=h;pa=p;su=s;kresli()}},1000);
/* pravidlá SINGLE sa novému hráčovi neukážu cez úvodný panel, ale až keď si SINGLE vyberie */
let prav=0;const RO=document.querySelector('.ruleO');let nove=false;try{nove=!localStorage.getItem('mapofka-videl')}catch(e){}
if(RO&&nove){const skry=()=>{if(!RO.classList.contains('on'))return;mo.disconnect();RO.classList.remove('on');prav=1},mo=new MutationObserver(skry);mo.observe(RO,{attributes:true,attributeFilter:['class']});skry()}
window.PANEL={rozlozenie(v){V=/^[ABC]$/.test(v)?v:'C';vid='menu';kresli()}};
PANEL.rozlozenie('C');
})();
