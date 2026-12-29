(function(){var e=1e3,t={clip:5e3,video:3e5},n=1e4,r=3e4;function i(e){return s(o(e,`channelId`))&&c(o(e,`value`))&&c(o(e,`achievedAt`))&&c(o(e,`rescueUntil`)??null)&&l(o(e,`missed`)??null)}function a(e){return typeof e==`object`&&!!e}function o(e,t){return a(e)?e[t]:void 0}function s(e){return typeof e==`string`&&/^\d+$/.test(e)}function c(e){return e===null||Number.isSafeInteger(e)&&e>=0}function l(e){if(e===null)return!0;let t=o(e,`startedAt`),n=o(e,`endedAt`);return Number.isSafeInteger(t)&&Number.isSafeInteger(n)}function u(e){return f(d(e,`channelId`))&&[`moderator`,`vip`,`founder`,`subscriber`].every(t=>typeof d(e,t)==`boolean`)}function d(e,t){return typeof e==`object`&&e?e[t]:void 0}function f(e){return typeof e==`string`&&/^\d+$/.test(e)}function p(e){return/^\/(?:\w+\/clip|videos)\/([\w-]+)\/?$/.exec(e)?.[1]??null}var m=/серії переглядів|watch streak/i;function h(e){let t=[];for(let n of e.querySelectorAll(`nav [role="group"][aria-label]`))if(m.test(n.getAttribute(`aria-label`)??``))for(let e of n.querySelectorAll(`a[aria-label]`)){let n=g(e.getAttribute(`href`)??``,e.getAttribute(`aria-label`)??``);n&&t.push(n)}return t}function g(e,t){let n=/^\/(\w+)\/clip\/([\w-]+)/.exec(e);if(!n)return null;let r=n[1].toLowerCase(),i=t.toLowerCase().replaceAll(r,``).match(/\d+/g)??[];return i.length===1?{login:r,value:Number(i[0]),clipId:n[2]}:null}var _=class{#e;sample(e,t){let n=this.#e;return this.#e=e?{...e,at:t}:void 0,!e||!n||e.login!==n.login||e.element!==n.element?0:Math.max(0,Math.min(e.position-n.position,t-n.at))}},v=1e3,y=6e3,ee=[`a an the this that these those it its is are was were be been has have had do did can`,`i you your user users viewer viewers who whom which someone anyone`,`and or of in on at by to for from with as during while between after before when than any all`,`one more least badge badges earn earned earning award awarded get got give given grant granted`,`receive received unlock unlocked obtain obtained watch watched watching minute minutes hour hours`,`subscribe subscribed subscribing subscription subscriptions sub subs gift gifted gifting gifts`,`stream streams streamed streaming streamer streamers channel channels category categories twitch`].flatMap(e=>e.split(` `)),te=new Set(ee);function b(e,t){return`${e}/${t}`}function x(e){return e.normalize(`NFKC`).toLowerCase().replace(/\P{Script=Cyrillic}+/gu,e=>e.normalize(`NFD`).replace(/\p{M}/gu,``)).replace(/['’ʼ`]/g,``).split(/[^\p{L}\p{N}]+/u).filter(e=>e!==``)}function ne(e,t,n){let r=t.map(e=>x(e).join(` `)).join(`
`),i=e=>r.includes(e);if(e.every(i))return`name`;let a=e.filter(e=>!te.has(e)),o=e=>n.some(t=>!te.has(t)&&t.startsWith(e));return a.some(o)&&a.every(e=>i(e)||o(e))?`description`:null}function re(e){let t=e.at(-1);return e.length<2||!t?null:ee.some(e=>e.startsWith(t))?e.slice(0,-1):null}var S=`data-streak-keeper-badges`,C=`data-streak-keeper-hidden`,w=`data-streak-keeper-later`,T=`data-streak-keeper-heading`,E=`data-streak-keeper-chosen`,D=`data-streak-keeper-first`,O=`data-streak-keeper-streamer`,k=`data-streak-keeper-divider`,A=`#9147ff`,j=`#e8680c`,ie=`
[${C}] { display: none !important; }
[${w}] { order: 2 !important; }
[${T}]::after {
  content: attr(${T});
  order: 1;
  grid-column: 1 / -1;
  flex: 0 0 100%;
  margin: 8px 0 4px;
  font-size: 13px;
  font-weight: 600;
}
[${D}] { order: -1 !important; }
[${S}]:has(~ [${D}]) { order: -2 !important; }
[${O}] { order: -2 !important; }
[${k}]::before {
  content: attr(${k});
  order: -1;
  grid-column: 1 / -1;
  flex: 0 0 100%;
  margin: 10px 0 6px;
  padding-top: 8px;
  border-top: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  font-size: 13px;
  font-weight: 600;
}
[${E}] { border-radius: 4px !important; outline: 2px solid ${A} !important; }
[${E}="channel"] { outline-color: ${j} !important; }
[${E}="both"] { box-shadow: inset 0 0 0 2px ${j} !important; }
[${S}][${S}], [${S}][${S}] * { all: unset; box-sizing: border-box; }
[${S}][${S}] {
  display: block;
  flex: none;
  grid-column: 1 / -1;
  position: sticky;
  top: 0;
  z-index: 2;
  width: 100%;
  padding: 6px 0 10px;
  font-size: 13px;
  line-height: 1.4;
}
[${S}][${S}][data-collections] { position: static; padding: 0 0 6px; }
[data-collections][${S}][${S}] button { font-size: 12px; cursor: pointer; opacity: 0.85; }
[data-collections][${S}][${S}] button::before { content: "▾ "; }
[data-collections][${S}][${S}] button[aria-expanded="false"]::before { content: "▸ "; }
[data-collections][${S}][${S}] button:hover { text-decoration: underline; }
[${S}][${S}] input {
  display: block;
  width: 100%;
  margin-top: 8px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
  border-radius: 6px;
  cursor: text;
}
[${S}][${S}] input::placeholder { color: inherit; opacity: 0.75; }
[${S}][${S}] div { display: flex; gap: 6px; }
[${S}][${S}] [data-search] {
  flex: none;
  position: relative;
  width: 32px;
  min-height: 30px;
  margin-left: auto;
  border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
  border-radius: 6px;
  cursor: pointer;
}
[${S}][${S}] [data-search]::before {
  content: "";
  position: absolute;
  top: 7px;
  left: 8px;
  width: 7px;
  height: 7px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
[${S}][${S}] [data-search]::after {
  content: "";
  position: absolute;
  top: 18px;
  left: 16px;
  width: 7px;
  height: 2px;
  background: currentColor;
  transform: rotate(45deg);
}
[${S}][${S}] [data-search][aria-expanded="true"] {
  border-color: ${A};
  background: ${A};
  color: #fff;
}
[${S}][${S}] [role="switch"] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
  cursor: pointer;
}
[${S}][${S}] [role="switch"]::after {
  content: "";
  flex: none;
  width: 32px;
  height: 18px;
  border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
  border-radius: 9px;
  background: radial-gradient(circle at 8px 50%, currentColor 5.5px, transparent 6px);
}
[${S}][${S}] [role="switch"][aria-checked="true"]::after {
  border-color: #b84f04;
  background: radial-gradient(circle at 22px 50%, #fff 5.5px, transparent 6px) #b84f04;
}
[${S}][${S}] [data-hint] { font-size: 12px; }
[${S}][${S}] [data-hint]::before {
  content: "";
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 6px;
  border: 2px solid ${A};
  border-radius: 3px;
}
[${S}][${S}] [data-hint="channel"]::before { border-color: ${j}; }
[${S}][${S}] [data-own-off] [data-hint="channel"] { opacity: 0.45; }
[${S}][${S}] :is(input, button):focus-visible { outline: 2px solid ${A}; outline-offset: 1px; }
[${S}][${S}] p { display: flex; flex-wrap: wrap; gap: 2px 12px; }
[${S}][${S}] p:not(:empty) { margin-top: 6px; }
[${S}][${S}] [data-locked] {
  padding-bottom: 10px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  opacity: 0.7;
}
[${S}][${S}] [data-locked]::before { content: "🔒"; }
[${S}][${S}] [data-locked] { flex-wrap: nowrap; }
[${S}][${S}] [hidden] { display: none; }
[${S}][${S}][${C}] { display: none !important; }
`,ae=`chat-identity-menu__content`,M=`[role="radiogroup"]`,N=`.edit-appearance__badge-chooser`,oe=`${N}[data-badge-title]`,se=`${N}:not([data-badge-id])`,ce=`input[type="checkbox"]`,le=2,ue=`[aria-controls^="badge-collection"]`,de=`[aria-checked="true"]`,et=[`data-badge-id`,`data-badge-version`,`data-badge-title`,`alt`,`aria-checked`];function tt(e){if(!e.querySelector(`${M} ${oe}[data-badge-id]`))return null;let t=[];for(let n of e.querySelectorAll(N)){let r=n.closest(M);if(!r||!e.contains(r))continue;let i=n;for(;i.parentElement&&i.parentElement!==r;)i=i.parentElement;let{badgeId:a=``,badgeVersion:o=``,badgeTitle:s=``}=n.dataset,c=[s,n.querySelector(`img`)?.alt??``,a];i.querySelectorAll(N).length>1&&(i=n);let l=n.matches(de)||n.querySelector(de)!==null;t.push({item:i,button:n,list:r,isChosen:l,setId:a,version:o,names:c})}return t}function nt(e,t){let n=[...e.querySelectorAll(M)],r=n.find(e=>e.querySelector(oe)&&e.querySelector(se)),i=n.findLast(e=>!e.querySelector(N));if(!r||!i)return null;let a=e=>P(r,e)&&P(e,i),o=[...e.querySelectorAll(ce)].filter(a),s=o.at(-1);if(!s||o.length>le)return null;let c=n.filter(e=>a(e)&&e.querySelector(N)).find(e=>P(s,e))??null,l=[],u=[],d=!0,f=e=>{for(let n of e.children){if(t.includes(n))continue;let e=n.contains(s);if(n.contains(i)){if(e||n.contains(r))f(n);else if(F(n)===F(i)){let e=u.pop();(!F(e)||e?.querySelector(M))&&(d=!1)}}else n.contains(r)&&e?f(n):P(n,r)||n.contains(r)?l.push(n):P(n,i)&&u.push(n)}};if(f(e),!d||!u.some(e=>e.contains(s)))return null;let p=l.findIndex(e=>e.contains(r)),m=l[p];if(!m)return null;let h=l[p-1],g=F(m)===F(r)&&F(h)!==``&&!h?.querySelector(M),_=l.filter(e=>e!==m&&e.querySelector(ue)),v=g&&h?h:m,y=c;for(;y&&y.parentElement!==v.parentElement;)y=y===e?null:y.parentElement;return y?.contains(s)&&(y=null),{global:l,collections:_,globalStart:v,globalList:r,channelList:c,channelSection:y,ownSwitch:s}}function P(e,t){return(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)!==0&&!e.contains(t)}function rt(e){return e instanceof Element?e.closest(`${M} ${N}`):null}function it(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(/^rgb\(/.test(e))return e}return``}function F(e){return e?.textContent?.trim()??``}var at=1e3,I=3e4,ot=15e3,st=class{reloadedFor;#e=null;#t=null;#n=!1;#r=!1;#i=-1/0;#a={at:-1/0,startedAt:1/0};#o=null;#s=0;#c=0;#l=0;#u=null;constructor(e=null){this.reloadedFor=e}userAction(e){this.#i=e}started(e){this.#r=!1,this.#a.startedAt=e}paused(e){let{at:t,startedAt:n}=this.#a;(e-n>=500&&e-t<=1e4||e-this.#i<=5e3)&&(this.#r=!0)}step({login:e,isBlocked:t,hasError:n,video:r},i){e!==this.#e&&this.#d(e);let a=this.#t?.element===r?.element?this.#t:null;if(this.#t=r&&{element:r.element,position:r.position,at:i},t)return this.#o=null,this.#c=this.#l=0,null;if(r&&a&&!r.isPaused&&r.position!==a.position)return this.#f(i-a.at),null;if(this.#l=0,!this.#n||this.#r)return null;if(n)return this.#m(i);if(!r)return null;if(r.isPaused)return r.hasData?this.#p(i):null;this.#o=null,this.#c+=a?Math.min(i-a.at,I/2):0;let o=this.#u===null?I:ot;return this.#c>=o?this.#m(i):null}#d(e){this.#e=e,this.#t=null,this.#n=e===this.reloadedFor,this.reloadedFor=null,this.#r=!1,this.#a={at:-1/0,startedAt:1/0},this.#o=this.#u=null,this.#s=this.#c=this.#l=0}#f(e){this.#n=!0,this.#r=!1,this.#o=null,this.#c=0,this.#l+=e,this.#l<1e4||(this.#u=null,this.#s=0)}#p(e){return this.#c=0,this.#o??=e,e-this.#o<3e3?null:(this.#o=e,this.#s>=3?(this.#s=0,`reload`):(this.#s++,this.#a={at:e,startedAt:1/0},`play`))}#m(e){return this.#u===null?(this.#u=e,this.#c=0,`restart`):e-this.#u>=15e3?`reload`:null}};function L(){return document.querySelector(`[data-a-target="video-player"] video`)}function ct(){return/^\/moderator\/(\w+)\/?$/.exec(location.pathname)?.[1]?.toLowerCase()??null}function R(){return/^\/(\w+)\/?$/.exec(location.pathname)?.[1]?.toLowerCase()??null}var z={player:`.video-player, [data-a-target="video-player"]`,live:`.channel-root--live`,gate:`[data-a-target="content-classification-gate-overlay"], #channel-player-gate`,overlay:`.content-overlay-gate, [data-a-target="player-overlay-content-gate"]`,ad:`[data-a-target="video-ad-label"], [data-a-target="video-ad-countdown"]`,editable:`input:not([type="range"]), textarea, select, [contenteditable="true"], [role="textbox"]`},lt=[1e3,2e3,3e3],ut=[...lt,509,2001,4e3,5e3],dt=36e5,en=`streakKeeper.reloads`,B=null,tn=-1/0;function nn(){tn=Date.now()}function rn(e,t){e?B??=an(t):(B?.(),B=null)}function an(e){let{login:t,times:n}=un(),r=new st(Date.now()-(n.at(-1)??0)<12e4?t:null),i=new AbortController,{signal:a}=i,o=null,s=new AbortController,c=!1,l=e=>{e.isTrusted&&e.target instanceof Element&&e.target.closest(z.player)&&r.userAction(Date.now())};document.addEventListener(`pointerdown`,l,{capture:!0,signal:a}),document.addEventListener(`click`,l,{capture:!0,signal:a}),document.addEventListener(`keydown`,({target:e,code:t})=>{e instanceof Element&&e.closest(z.editable)?nn():(t===`Space`||t===`KeyK`)&&r.userAction(Date.now())},{capture:!0,signal:a});let u=e=>{if(e===o)return;s.abort(),s=new AbortController,o=e;let t={signal:s.signal};o?.addEventListener(`playing`,()=>r.started(Date.now()),t),o?.addEventListener(`pause`,()=>c||r.paused(Date.now()),t),o?.addEventListener(`leavepictureinpicture`,()=>{r.userAction(Date.now()),e?.paused&&r.paused(Date.now())},t)},d=()=>{let e=document.querySelector(`:is(${z.overlay}) button`);if(e&&lt.includes(sn()??0))return e.click();let t=o;t&&(c=!0,t.pause(),setTimeout(()=>{c=!1,a.aborted||cn(t)},500))},f=setInterval(()=>{if(!e())return p();u(L());let t=on(o),n=t&&r.step(t,Date.now());if(t&&n){if(n===`reload`)return ln(t.login);console.info(`Streak Keeper: the stream stopped, ${n}`),n===`restart`?d():o&&cn(o)}},at),p=()=>{clearInterval(f),i.abort(),s.abort()};return p}function on(e){let t=R();if(!t)return null;let n=e=>document.querySelector(e)!==null,r=sn();return{login:t,isBlocked:!(n(z.live)&&!Number.isFinite(e?.duration))||n(z.gate)||n(z.ad)||r!==null&&!ut.includes(r),hasError:r!==null,video:e&&{element:e,position:e.currentTime,isPaused:e.paused,hasData:e.readyState>0}}}function sn(){let e=document.querySelector(z.overlay);return e&&Number(/#\s*(\d+)/.exec(e.textContent??``)?.[1]??0)}async function cn(e){try{await e.play()}catch(t){if(!(t instanceof DOMException)||t.name!==`NotAllowedError`)return;e.muted=!0,e.play().catch(()=>{})}}function ln(e){if(document.hidden)return;let t=Date.now(),n=un().times.filter(e=>t-e<dt);if(!(!navigator.onLine||t-tn<6e4||n.length>=3)){try{let r={login:e,times:[...n,t]};sessionStorage.setItem(en,JSON.stringify(r))}catch{return}console.info(`Streak Keeper: the player does not recover, reload`),location.reload()}}function un(){try{let{login:e,times:t}=JSON.parse(sessionStorage.getItem(en)??`{}`);if(typeof e==`string`&&Array.isArray(t))return{login:e,times:t}}catch{}return{login:``,times:[]}}var V=null,H=!1;function dn(e,t,n,r){H=t,e?V??=er(n,r):(V?.(),V=null)}function er(e,t){let n=document.getElementsByClassName(ae),r=null,i=()=>{clearInterval(a),r?.close(),r=null},a=setInterval(()=>{if(!e())return i();let a=n[0];a?(r??=new tr(n,e,t)).follow(a):(r?.close(),r=null)},300);return i}var tr=class{contents;isConnected;ask;#e=null;#t=null;#n=null;#r=!1;#i=new Map;#a=!1;#o=null;#s=!1;#c=!1;#l=!1;#u=H;#d=-1/0;#f=document.createElement(`section`);#p=document.createElement(`input`);#m=document.createElement(`div`);#h=document.createElement(`button`);#g=document.createElement(`section`);#_=document.createElement(`button`);#v=document.createElement(`button`);#y=document.createElement(`p`);#b=document.createElement(`p`);#x=document.createElement(`p`);#S=new CSSStyleSheet;#C=new AbortController;#w=new MutationObserver(()=>{let e=this.contents[0];e&&this.follow(e,!0)});constructor(e,t,n){this.contents=e,this.isConnected=t,this.ask=n,this.#f.setAttribute(S,``),this.#f.role=`search`,this.#p.type=`search`,this.#p.autocomplete=`off`,this.#p.spellcheck=!1,this.#p.hidden=!0,this.#p.addEventListener(`input`,()=>{this.#s=!1,this.#E()}),this.#p.addEventListener(`focus`,()=>this.#l=!0),this.#p.addEventListener(`blur`,()=>queueMicrotask(()=>this.#f.isConnected&&(this.#l=!1))),this.#h.type=`button`,this.#h.dataset.search=``,this.#h.addEventListener(`click`,()=>this.#k()),this.#m.append(this.#h),this.#g.setAttribute(S,``),this.#g.dataset.collections=``,this.#_.type=`button`,this.#_.addEventListener(`click`,()=>this.#j()),this.#g.append(this.#_),this.#b.role=`status`,this.#x.dataset.locked=``,this.#v.type=`button`,this.#v.role=`switch`,this.#v.addEventListener(`click`,()=>this.#P()),this.#f.append(this.#m,this.#p,this.#b),this.#S.replaceSync(ie);let r={capture:!0,signal:this.#C.signal};for(let e of[`keydown`,`keypress`,`keyup`])window.addEventListener(e,e=>this.#U(e),r);window.addEventListener(`contextmenu`,e=>this.#F(e),r),window.addEventListener(`click`,e=>this.#I(e),r)}follow(e,t=e!==this.#e){if(!this.isConnected())return this.close();this.#e=e;let n=e.closest(`.chat-settings__popover`)??e;n!==this.#t&&(this.#t=n,this.#w.disconnect(),this.#w.observe(n,{subtree:!0,childList:!0,attributes:!0,attributeFilter:et})),t||this.#u!==H?this.#E():this.#f.isConnected&&this.#B(e)}close(){this.#w.disconnect(),this.#C.abort(),this.#L(),(this.#f.isConnected||this.#g.isConnected)&&this.#T(),this.#e=null,document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.#S)}#T(){if(this.#N(),this.#f.remove(),this.#g.remove(),this.#e)for(let e of[C,w,T,E,D,O,k])U(this.#e,e,new Map)}#E(){let e=this.#e;if(!e)return;this.#f.isConnected||this.#N(),this.#u=H;let t=tt(e);if(!t)this.#T();else if(!this.#n)this.#D();else{let n=this.#M(e);if(this.#z(e,n),this.#R(n,t))return this.#E();this.#V(e,t,n,this.#n)}this.#w.takeRecords()}async#D(){if(this.#r)return;this.#r=!0;let e=await this.ask({type:`badgeLabels`});if(!e){setTimeout(()=>{this.#r=!1,this.#E()},v);return}if(!this.#e)return;this.#n=e,this.#f.ariaLabel=this.#p.ariaLabel=this.#p.placeholder=e.search,this.#h.ariaLabel=this.#h.title=e.search,this.#v.textContent=e.ownBadge;for(let t of[`global`,`channel`]){let n=document.createElement(`span`);n.dataset.hint=t,n.textContent=t===`global`?e.leftClick:e.rightClick,this.#y.append(n)}this.#x.textContent=e.streamerLocked,this.#E();let t=await this.ask({type:`badgeDescriptions`});for(let[e,n]of Object.entries(t??{}))this.#i.set(e,x(n));this.#E()}#O(){let e=this.#e?.parentElement;if(!e)return;this.#f.style.position=`static`;let t=e.getBoundingClientRect().top-this.#f.getBoundingClientRect().top;this.#f.style.position=``,t>0&&(e.scrollTop-=t)}#k(){this.#c?this.#A():this.#c=!0,this.#E(),this.#c&&this.#p.focus({preventScroll:!0}),this.#O()}#A(){this.#c=!1,this.#p.value=``,this.#s=!1}#j(){H=!H,this.#E();let e={hideBadgeCollections:H};this.ask({type:`setSettings`,settings:e})}#M(e){return nt(e,[this.#f,this.#g])}#N(){this.#l&&(this.#d=performance.now()),this.#l=!1}#P(){let e=this.#e&&this.#M(this.#e);e&&(this.#L(),e.ownSwitch.click(),this.#O())}#F(e){let t=this.#e,n=rt(e.target);if(!e.isTrusted||!n||!t?.contains(n)||!this.#n||!this.isConnected())return;let r=tt(t),i=r?.find(e=>e.button===n),a=this.#M(t);if(!r||!i||!a?.ownSwitch.checked)return;let o=a.collections.some(e=>e.contains(n));if(i.list!==a.globalList&&i.list!==a.channelList&&!o)return;e.preventDefault(),e.stopImmediatePropagation(),this.#L();let s=window.setTimeout(()=>{this.#o=null,this.#s=!0,this.#E()},y);this.#o={key:b(i.setId,i.version),isClicked:!1,timer:s},this.#E()}#I(e){let t=this.#e,n=rt(e.target);if(!e.isTrusted||!n||!t?.contains(n))return;let r=this.#s;this.#s=!1;let i=this.#M(t);if(i?.channelList?.contains(n)){let t=this.isConnected()?rr(i.globalList,n):null;t?(e.preventDefault(),e.stopImmediatePropagation(),t.click()):this.#L()}r&&this.#E()}#L(){clearTimeout(this.#o?.timer),this.#o=null,this.#s=!1}#R(e,t){let n=this.#o;if(!n||!e?.channelList||!e.ownSwitch.checked)return!1;let r=t.find(({list:t,setId:r,version:i})=>t===e.channelList&&b(r,i)===n.key);return r?.isChosen&&this.#L(),!r||r.isChosen||n.isClicked?!1:(n.isClicked=!0,r.button.click(),!0)}#z(e,t){document.adoptedStyleSheets.includes(this.#S)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.#S]);for(let t of e.querySelectorAll(`[${S}]`))t!==this.#f&&t!==this.#g&&t.remove();this.#B(e);let[n]=t?.collections??[];n?this.#g.nextElementSibling!==n&&n.before(this.#g):this.#g.remove(),(t?this.#f.nextElementSibling===t.globalStart:this.#f===e.firstElementChild)||(this.#N(),t?t.globalStart.before(this.#f):e.prepend(this.#f),performance.now()-this.#d<1e3&&document.activeElement===document.body&&this.#p.focus({preventScroll:!0}),this.#d=-1/0)}#B(e){let t=it(e);this.#f.style.backgroundColor!==t&&(this.#f.style.backgroundColor=t)}#V(e,t,n,r){for(let e of[this.#v,this.#y])e.hidden=!n;this.#y.toggleAttribute(`data-own-off`,n?.ownSwitch.checked===!1),this.#x.hidden=n?.ownSwitch.checked!==!1,this.#v.isConnected||(this.#m.prepend(this.#v),this.#p.after(this.#y),this.#b.after(this.#x)),this.#p.hidden=!this.#c,this.#h.ariaExpanded=String(this.#c),this.#_.ariaExpanded=String(!H);let i=H?r.showCollections:r.hideCollections;this.#_.textContent!==i&&(this.#_.textContent=i),this.#v.setAttribute(`aria-checked`,String(n?.ownSwitch.checked===!0));let a=n?.ownSwitch.checked?n.channelList:null,o=n&&a?n.global.filter(e=>!n.collections.includes(e)):[];H&&o.push(...n?.collections??[]);let s=new Map(o.map(e=>[e,``])),c=new Map,l=new Map,u={name:new Set,description:new Set},d=x(this.#p.value);for(let{item:e,list:n,key:i,match:a}of d.length>0?this.#H(d,t):[])a?(a===`description`&&(c.set(e,``),l.set(n,r.byDescription)),o.some(t=>t.contains(e))||u[a].add(i)):s.set(e,``);for(let e of l.keys())/grid|flex/.test(getComputedStyle(e).display)||l.delete(e);let f=new Map,p=new Map;if(n&&a&&/grid|flex/.test(getComputedStyle(a).display)){let e=new Set(t.filter(({list:e})=>e===n.globalList).map(e=>nr(e))),i=t.filter(({list:e,item:t})=>e===a&&!s.has(t)&&!c.has(t)),o=i.filter(t=>t.setId&&!e.has(nr(t)));for(let{item:e}of o)f.set(e,``);o.length>0&&o.length<i.length&&p.set(a,r.global)}let m=n?.channelSection,h=m&&m.parentElement?.firstElementChild===this.#f;U(e,D,new Map(h?[[m,``]]:[])),U(e,O,f),U(e,k,p),U(e,C,s),U(e,w,c),U(e,T,l),U(e,E,n?ir(n,t):new Map);let g=[u.name.size>0&&`${r.byName}: ${u.name.size}`,u.description.size>0&&`${r.byDescription}: ${u.description.size}`].filter(Boolean),_=d.length>0?g.join(` · `)||r.nothing:``,v=this.#s?r.failed:_;this.#b.textContent!==v&&(this.#b.textContent=v)}#H(e,t){let n=t.map(({item:t,list:n,setId:r,version:i,names:a})=>{let o=b(r,i);return{item:t,list:n,key:o,match:r?ne(e,a,this.#i.get(o)??[]):null}}),r=n.some(({match:e})=>e)?null:re(e);return r?this.#H(r,t):n}#U(e){e.target instanceof Node&&(this.#f.contains(e.target)||this.#g.contains(e.target))&&e.key!==`Tab`&&(e.key===`Escape`&&!e.isComposing&&(e.type===`keydown`&&(e.repeat||(this.#a=this.#p.value!==``),this.#a&&(e.preventDefault(),this.#p.value=``,this.#s=!1,this.#E())),!this.#a)||(nn(),e.stopImmediatePropagation()))}};function nr({setId:e,version:t}){return b(e,t)}function rr(e,t){let{badgeId:n,badgeVersion:r}=t.dataset;return n?[...e.querySelectorAll(`[data-badge-id]`)].find(({dataset:e})=>e.badgeId===n&&e.badgeVersion===r)??null:null}function ir(e,t){let n=e=>{let n=t.find(t=>t.list===e&&t.isChosen);return n&&b(n.setId,n.version)},r=n(e.globalList),i=e.ownSwitch.checked?n(e.channelList):void 0,a=new Map;for(let{button:e,setId:n,version:o}of t){let t=b(n,o);t===r?a.set(e,t===i?`both`:`global`):t===i&&a.set(e,`channel`)}return a}function U(e,t,n){for(let r of e.querySelectorAll(`[${t}]`))n.has(r)||r.removeAttribute(t);for(let[e,r]of n)e.getAttribute(t)!==r&&e.setAttribute(t,r)}var ar=5e3,or=1e4,sr=[50,60,70,100],cr=class{#e=-1/0;step(e,t){return!e||e.isDisabled||e.isHidden||t-this.#e<6e4?!1:(this.#e=t,!0)}};function lr(e){let t=Number(/^\+(\d+)$/.exec(e.replace(/\s/g,``))?.[1]);return sr.find(e=>t===e||t*5===e)??null}var W=`[data-test-selector="community-points-summary"]`,ur=`${W} .claimable-bonus__icon`,dr=`${W} .community-points-summary__points-add-text`,G=null;function ei(e,t,n){e?G??=ti(t,n):(G?.(),G=null)}function ti(e,t){let n=new cr,r=new ni,i=setInterval(()=>{if(!e())return a();let i=R()??ct();r.follow(i);let o=i&&document.querySelector(ur),s=o?o.closest(`button`):null,c=s&&{isDisabled:s.disabled,isHidden:s.closest(`[aria-hidden="true"]`)!==null};if(!i||!s||!n.step(c,Date.now()))return;console.info(`Streak Keeper: bonus points, click`);let l=location.pathname;setTimeout(()=>{location.pathname!==l||document.querySelector(ur)||(console.info(`Streak Keeper: bonus points, result`,r.chest),e()&&t({type:`bonusClaimed`,login:i,points:r.chest}))},or),s.click()},ar),a=()=>{clearInterval(i),r.follow(null)};return a}var ni=class{chest=null;#e=null;#t=null;#n=new MutationObserver(()=>this.#r());follow(e){e!==this.#e&&(this.chest=null),this.#e=e;let t=e?document.querySelector(W):null;t!==this.#t&&(this.#t=t,this.#n.disconnect(),t&&(this.#n.observe(t,{subtree:!0,childList:!0,characterData:!0}),this.#r()))}#r(){for(let e of document.querySelectorAll(dr))this.chest=lr(e.textContent??``)??this.chest}},ri=5e3,ii=class{#e=new Map;step(e,t){let n=e.find(e=>{let n=this.#e.get(e);return!n||n.count<3&&t-n.at>=6e4});return n===void 0?null:(this.#e.set(n,{count:(this.#e.get(n)?.count??0)+1,at:t}),n)}},ai=`.inventory-max-width img.inventory-drop-image`,oi=`.reward-image-interactive`,K=null;function si(e,t){e?K??=ci(t):(K?.(),K=null)}function ci(e){let t=new ii,n=setInterval(()=>{if(!e())return clearInterval(n);if(!/^\/drops\/inventory\/?$/.test(location.pathname))return;let r=li(),i=t.step([...r.keys()],Date.now());i!==null&&(console.info(`Streak Keeper: drop, click`),r.get(i)?.click())},ri);return()=>clearInterval(n)}function li(){let e=new Map;for(let t of document.querySelectorAll(ai)){let n=t.parentElement?.parentElement;if(!n||n.querySelectorAll(`img.inventory-drop-image`).length!==1)continue;let r=[...n.querySelectorAll(`button`)].find(e=>!e.closest(oi));if(!r||r.disabled||r.ariaDisabled===`true`)continue;let i=`${t.src} ${n.nextElementSibling?.textContent??``}`;e.has(i)||e.set(i,r)}return e}function q(e){chrome.runtime.sendMessage(e).catch(()=>{})}async function ui(e){try{return await chrome.runtime.sendMessage(e)}catch{}}window.addEventListener(`message`,e=>{if(e.source!==window||e.data?.type!==`streak-keeper:page-streaks`)return;let{streaks:t,roles:n}=e.data;$()&&Array.isArray(t)&&t.every(i)&&q({type:`pageStreaks`,streaks:t}),$()&&Array.isArray(n)&&n.every(u)&&q({type:`pageRoles`,roles:n})});var di=new Map;function ea(){for(let{login:e,value:t,clipId:n}of h(document))di.get(e)!==t&&(di.set(e,t),q({type:`sidebarStreak`,login:e,value:t,clipId:n}))}var ta=new _,J={login:``,watchedMs:0};function Y(e){J.watchedMs<e||J.watchedMs<=0||(q({type:`watched`,login:J.login,watchedMs:Math.round(J.watchedMs)}),J={login:J.login,watchedMs:0})}function na(){let e=L();return ra()&&e&&!e.paused?`playing`:performance.now()<6e4?`starting`:`idle`}chrome.runtime.onMessage.addListener((e,t,n)=>{e.type===`playerState`?n(na()):X(e.settings)});function X(e){rn(e?.keepPlaying===!0,$),ei(e?.claimBonus===!0,$,q),si(e?.claimDrops===!0,$);let t=e?.hideBadgeCollections===!0;dn(e?.badgeSearch===!0,t,$,ui)}chrome.runtime.sendMessage({type:`tabSettings`}).then(X,()=>{});function ra(){let e=R(),t=L();return!e||!t||t.duration!==1/0?null:{login:e,element:t,position:t.currentTime*1e3}}function ia(){let e=ra(),t=ta.sample(e,Date.now());e&&e.login!==J.login&&(Y(0),J={login:e.login,watchedMs:0}),J.watchedMs+=t,Y(r)}var aa=new _,Z={mediaId:``,watchedMs:0,isReported:!1};function oa(){let e=p(location.pathname),n=e?L():null,i=n!==null&&Number.isFinite(n.duration),a=e&&i?{login:e,element:n,position:n.currentTime*1e3}:null,o=aa.sample(a,Date.now());e!==Z.mediaId&&(Q(0),Z={mediaId:e??``,watchedMs:0,isReported:!1}),Z.watchedMs+=o,Q(Z.isReported?r:t.clip)}function Q(e){let{mediaId:t,watchedMs:n}=Z;!t||n<e||n<=0||(q({type:`rescueWatched`,mediaId:t,watchedMs:Math.round(n)}),Z={mediaId:t,watchedMs:0,isReported:!0})}function $(){return chrome.runtime?.id!==void 0}var sa=setInterval(()=>{if(!$())return clearInterval(sa);ia(),ea()},n),ca=setInterval(()=>{if(!$())return clearInterval(ca);oa()},e);window.addEventListener(`pagehide`,()=>{$()&&(oa(),Q(0),ia(),Y(0))})})();