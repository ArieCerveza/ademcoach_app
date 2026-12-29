var te=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)te(n,r,{get:e[r],enumerable:!0});return t&1||te(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},et=new URL(`poppins-latin-500-normal-CuJcEvRp.woff2`,import.meta.url).href;const tt={beats:[0,1],first:0,bpm:60,confidence:0,source:`manual`};function i(e){return e?.grid&&e.grid.beats.length>=2?e.grid:tt}function a(e,t){let n=Math.min(8,e.length-1),r=e.length-1;return t?(e[r]-e[r-n])/n:(e[n]-e[0])/n}function o(e,t){let{beats:n}=e,r=t+e.first,i=n.length-1;if(r<=0)return n[0]+r*a(n,!1);if(r>=i)return n[i]+(r-i)*a(n,!0);let o=Math.floor(r);return n[o]+(r-o)*(n[o+1]-n[o])}function s(e,t){let{beats:n}=e,r=n.length-1;if(t<=n[0])return(t-n[0])/a(n,!1)-e.first;if(t>=n[r])return r+(t-n[r])/a(n,!0)-e.first;let i=0,o=r;for(;o-i>1;){let e=i+o>>1;n[e]<=t?i=e:o=e}return i+(t-n[i])/(n[o]-n[i])-e.first}const c=/* @__PURE__ */ new WeakMap;function l({beats:e,bpm:t},n){let r=2*Math.max(4,Math.round(n*t/120)),i=[];for(let t=0;t+r<e.length;t+=4)i.push({at:e[t+r/2],bpm:60*r/(e[t+r]-e[t])});return i}function u(e){let[t,n]=[e[0],e[e.length-1]],r=0,i=.006;return e.forEach((e,a)=>{let o=t.bpm+(n.bpm-t.bpm)*(e.at-t.at)/(n.at-t.at||1);Math.abs(e.bpm/o-1)>i&&([r,i]=[a,Math.abs(e.bpm/o-1)])}),r?[...u(e.slice(0,r+1)),...u(e.slice(r)).slice(1)]:[t,n]}function d(e){let{beats:t}=e,n=c.get(t);if(!n){let r=l(e,25).map(e=>e.bpm);n=r.length>1&&Math.max(...r)/Math.min(...r)>=1.02?u(l(e,12)):[],c.set(t,n)}return n}function f(e){let t=[],n=e.from,r=e.from;for(let i of e.jumps??[])t.push({from:n,to:i.out,at:r}),r+=i.out-n,n=i.into;return t.push({from:n,to:e.to,at:r}),t}function p(e){return f(e).reduce((e,t)=>e+t.to-t.from,0)}function m(e,t){let n=e.length-1;for(;n>0&&e[n].at>t;)n--;return e[n].from+t-e[n].at}const h=/* @__PURE__ */ new WeakMap;function g(e,t){let n=i(e.assets[t.assetId]),{from:r,to:a,jumps:c}=t;if(!c?.length)return{grid:n,to:a,segments:[{from:r,to:a,at:r}]};let l=h.get(t);if(l&&l.grid===n&&l.from===r&&l.to===a&&l.jumps===c)return l.result;let u=function(e,t){let n=[],r=Math.min(-e.first,Math.ceil(s(e,t[0].from)));t.forEach((i,a)=>{let c=a===t.length-1,l=a===0?r:Math.ceil(s(e,i.from-.06)),u=c?Math.max(e.beats.length-1-e.first,s(e,i.to)):1/0;for(;l<=u;l++){let t=o(e,l);if(!c&&t>=i.to-.06)break;n.push(i.at+t-i.from)}});let i=t[t.length-1];return{grid:{...e,beats:n,first:-r},to:i.at+i.to-i.from,segments:t}}(n,f(t));return h.set(t,{grid:n,from:r,to:a,jumps:c,result:u}),u}const _=/* @__PURE__ */ new WeakMap;function v(e,t){let{speed:n,tempo:r,tempoMode:a,from:o}=t,{grid:s}=g(e,t),c=_.get(t);if(c&&c.speed===n&&c.tempo===r&&c.mode===a&&c.grid===s&&c.from===o)return c.warp;let l=x(n,r??[],function(e,t){if(!t.tempoMode||!d(i(e.assets[t.assetId])).length)return[];let{grid:n,to:r}=g(e,t),{beats:a,bpm:o}=n,s=[];for(let e=4;e+4<a.length;e+=4)a[e]<t.from||a[e]>r||s.push({at:a[e]-t.from,speed:o*(a[e+4]-a[e-4])/480});return s}(e,t));return _.set(t,{speed:n,tempo:r,mode:a,grid:s,from:o,warp:l}),l}const y=e=>Math.min(1.6,Math.max(.5,e));function b(e){return t=>{let n=0,r=e.length-1;if(t<=e[n].at)return e[n].speed;if(t>=e[r].at)return e[r].speed;for(;r-n>1;){let i=n+r>>1;e[i].at<=t?n=i:r=i}let[i,a]=[e[n],e[r]];return i.speed+(a.speed-i.speed)*(t-i.at)/(a.at-i.at)}}function x(e,t,n=[]){let r=t.map(t=>({at:t.at,speed:y(e*t.factor)})),i=r.length?b(r):()=>e;if(!r.length&&!n.length)return{toTime:t=>t/e,toMusic:t=>t*e,speedAt:()=>e,lineAt:i,isOriginal:Math.abs(e-1)<1e-6};let a=r;if(n.length){let e=b(n);a=[...new Set([...r,...n].map(e=>e.at))].sort((e,t)=>e-t).map(t=>({at:t,speed:y(i(t)*e(t))}))}let o=[{music:0,time:0,speed:a[0].speed,slope:0}];a.forEach((e,t)=>{let n=o[o.length-1],r=a[t+1],i=r?(r.speed-e.speed)/(r.at-e.at):0;o.push({music:e.at,time:C(n,e.at),speed:e.speed,slope:i})});let s=(e,t)=>{let n=0,r=o.length;for(;r-n>1;){let i=n+r>>1;o[i][e]<=t?n=i:r=i}return o[n]};return{toTime:e=>C(s(`music`,e),e),toMusic:e=>{let t=s(`time`,e),n=e-t.time;return t.music+(Math.abs(t.slope)<1e-9?n*t.speed:t.speed*Math.expm1(t.slope*n)/t.slope)},speedAt:e=>{let t=s(`music`,e);return t.speed+t.slope*(e-t.music)},lineAt:i,isOriginal:!1}}function S(e,t,n){return function(e,t,n){let{grid:r,segments:a}=g(e,t);return t.tempoMode?r.bpm:function(e,t){let n=d(e);if(!n.length)return e.bpm;let r=n.findIndex(e=>e.at>t);if(r<0)return n[n.length-1].bpm;if(r===0)return n[0].bpm;let[i,a]=[n[r-1],n[r]];return i.bpm+(a.bpm-i.bpm)*(t-i.at)/(a.at-i.at)}(i(e.assets[t.assetId]),m(a,t.from+n))}(e,t,n)*v(e,t).lineAt(n)}function C(e,t){let n=t-e.music;return e.time+(Math.abs(e.slope)<1e-9?n/e.speed:Math.log1p(e.slope*n/e.speed)/e.slope)}[{id:`contours`,name:`Golvende lijnen`,group:`shape`,layer:!0,count:`lijnen`},{id:`folds`,name:`Vloeiende vorm`,group:`shape`,layer:!0,count:`lijnen`},{id:`petals`,name:`Bloem van cirkels`,group:`shape`,layer:!0,count:`bladeren`},{id:`grain`,name:`Stippencirkel`,group:`shape`,layer:!0,count:`streepjes`},{id:`bloom`,name:`Ademende bloem`,group:`shape`,layer:!0,count:`bladeren`},{id:`sphere`,name:`Bol van deeltjes`,group:`shape`,layer:!0,count:`deeltjes`},{id:`globe`,name:`3D-bol van puntjes`,group:`shape`,layer:!0,count:`puntjes`},{id:`jellies`,name:`Kwallen van puntjes`,group:`shape`,layer:!0,count:`kwallen`},{id:`medusas`,name:`Realistische kwallen`,group:`shape`,layer:!0,count:`kwallen`},{id:`lanterns`,name:`Lichtgevende kwallen`,group:`shape`,layer:!0,count:`kwallen`},{id:`orbs`,name:`Reis door puntjesbollen`,group:`shape`,layer:!0,count:`puntjes`},{id:`beacon`,name:`Bol met lichtstralen`,group:`shape`,layer:!0,count:`gaatjes`},{id:`beacons`,name:`Zwevende bollen met lichtstralen`,group:`shape`,layer:!0,count:`bollen`},{id:`bubbles`,name:`Grote zeepbellen`,group:`shape`,layer:!0,count:`zeepbellen`},{id:`silk`,name:`Vloeiende zijde`,group:`shape`,layer:!1,count:null},{id:`plain`,name:`Rustig kleurverloop`,group:`shape`,layer:!1,count:null},{id:`hills`,name:`Heuvels`,group:`land`,layer:!1,count:null},{id:`valley`,name:`Realistische heuvels`,group:`land`,layer:!1,count:null},{id:`meadow`,name:`Realistische bloemenweide`,group:`land`,layer:!1,count:null},{id:`mountains`,name:`Bergen`,group:`land`,layer:!1,count:null},{id:`peaks`,name:`Realistische bergen`,group:`land`,layer:!1,count:null},{id:`sea`,name:`Zee`,group:`land`,layer:!1,count:null},{id:`openSea`,name:`Realistische zee`,group:`land`,layer:!1,count:null},{id:`bamboo`,name:`Bamboebos`,group:`land`,layer:!1,count:null},{id:`coral`,name:`Realistisch koraalrif`,group:`land`,layer:!1,count:null},{id:`grove`,name:`Realistisch bamboebos`,group:`land`,layer:!1,count:null},{id:`pines`,name:`Realistisch dennenbos`,group:`land`,layer:!1,count:null},{id:`brook`,name:`Realistisch loofbos met beekje`,group:`land`,layer:!1,count:null},{id:`clouds`,name:`Boven de wolken`,group:`land`,layer:!1,count:null},{id:`cloudSea`,name:`Realistisch boven de wolken`,group:`land`,layer:!1,count:null},{id:`seabed`,name:`Zeebodem in zonlicht`,group:`land`,layer:!1,count:null},{id:`reef`,name:`Realistische zeebodem`,group:`land`,layer:!1,count:null},{id:`stars`,name:`Sterrenhemel`,group:`land`,layer:!1,count:`sterren`},{id:`starLake`,name:`Realistische sterrenhemel`,group:`land`,layer:!1,count:`sterren`},{id:`space`,name:`Reis door de sterren`,group:`fantasy`,layer:!1,count:`sterren`},{id:`glow`,name:`Gloeiende paddenstoelen`,group:`fantasy`,layer:!1,count:null},{id:`lamps`,name:`Paddenstoelen in de nacht`,group:`fantasy`,layer:!1,count:null},{id:`stripes`,name:`Gestreepte paddenstoelen`,group:`fantasy`,layer:!1,count:null},{id:`mandala`,name:`Kosmische mandala`,group:`fantasy`,layer:!1,count:`stralen`},{id:`spiral`,name:`Spiraal van bloemen`,group:`fantasy`,layer:!1,count:`bloemen`},{id:`wings`,name:`Fractale vleugels`,group:`fantasy`,layer:!1,count:`lagen`},{id:`dunes`,name:`Lagen van heuvels`,group:`abstract`,layer:!1,count:`lagen`},{id:`ridges`,name:`Bergen van lijnen`,group:`abstract`,layer:!1,count:`lijnen`},{id:`dots`,name:`Zee van punten`,group:`abstract`,layer:!0,count:`punten`},{id:`deep`,name:`Onderwaterwereld`,group:`abstract`,layer:!1,count:`linten`},{id:`dust`,name:`Zwevende deeltjes`,group:`shape`,layer:!0,count:`deeltjes`}].filter(e=>e.layer);const ee={height:1,gaze:0,fog:0,fogDepth:20,fogBase:0,fogBreath:0,fogGround:!1,fogUneven:.6,fogPlumes:.4,fogSpeed:3,windWay:70,time:null,timeEnd:null,waves:1,waveSpeed:1,wind:1,weather:`none`,weatherAmount:1,clouds:null,cloudDepth:.4,cloudUneven:.6,cloudDark:.3,cloudSize:1,cloudHigh:1.2,cloudSpeed:60,snowCover:0,flakeSize:1,rainbow:0,rainbowWay:25,thunder:0,sunHigh:null,sunWay:-35,cloudRays:.5,treeRays:.5},t={fog:0,fogDepth:20,fogBase:0,fogGround:!1,fogUneven:.6,fogPlumes:.4,fogSpeed:3,wind:1,weather:`none`,weatherAmount:1,clouds:null,cloudDepth:.4,cloudUneven:.6,cloudDark:.3,cloudSize:1,cloudHigh:1.2,cloudSpeed:60,snowCover:0,flakeSize:1,rainbow:0,thunder:0};({...t}),{...t},{...t},{...t},{...t},{...t},{...t},{...t},{...t},{...t},{...t};const ne=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),re=[{id:`lagoon`,name:`Lagune`,colors:[`3fe6b8`,`55b4d8`,`6e74f0`,`ffffff`]},{id:`dusk`,name:`Schemering`,colors:[`ffb199`,`c66bd6`,`3a2f9e`,`fff1e0`]},{id:`forest`,name:`Bos`,colors:[`d7f29b`,`3f9f7f`,`0e4a4f`,`f4ffe6`]},{id:`night`,name:`Nacht`,colors:[`5f7bff`,`26339c`,`0a0f3a`,`b7f7e4`]},{id:`ocean`,name:`Diepzee`,colors:[`4fd6e0`,`13708f`,`062a45`,`e2fbff`]},{id:`ember`,name:`Gloed`,colors:[`ffd27a`,`e0603c`,`5a1836`,`fff3dc`]},{id:`coral`,name:`Koraal`,colors:[`ff8f8a`,`e0234f`,`39405c`,`ffe6d6`]},{id:`cosmos`,name:`Kosmos`,colors:[`ff5ad9`,`4a4dff`,`150a3c`,`a8ecff`]},{id:`paper`,name:`Papier`,colors:[`ffffff`,`f1f4ff`,`dbe1ff`,`3653ff`],text:`#021eaa`,spatial:[`8fa2ff`,`3653ff`,`2334a8`,`ffffff`]}].map(e=>{let{text:t,spatial:n}=e;return{id:e.id,name:e.name,css:e.colors.map(e=>`#${e}`),colors:e.colors.flatMap(ne),isPaper:!!t,text:t??`#ffffff`,spatial:(n??e.colors).flatMap(ne)}}),ie=e=>re.find(t=>t.id===e)??re[0],ae=[`jellies`,`medusas`,`lanterns`],oe=[`bubbles`,`beacons`,...ae],se=e=>oe.includes(e)||e===`dust`,ce=e=>ae.includes(e),w=(e,{along:t,pace:n})=>oe.includes(e)||se(e)&&(t<1||!!n),le=({image:e,along:t,pace:n})=>oe.includes(e)?0:se(e)?Math.max(0,(t-.7)/.30000000000000004)*Math.max(0,1-(n??0)/3):1;function ue(e){let t=le(e);return t===0||t===1?[e]:[{...e,strength:e.strength*(1-t)},{...e,along:1,pace:0,strength:e.strength*t}]}const de=e=>({along:ce(e)?.5:+!oe.includes(e),pace:ce(e)?null:0,roam:!0,dot:1,even:!1,turn:1,holes:1,beam:1,beamLength:1,endless:!1,coloring:1}),n=(e,t={})=>({image:e,size:1,strength:1,count:1,speed:1,away:8,high:.5,...de(e),...t}),r=(e,t,n=[],r={})=>({image:e,palette:t,layers:n,count:1,speed:1,cruise:null,rise:0,zoom:1,glint:1,glintSize:1,...ee,...de(e),...r}),nt={hills:6,mountains:6,sea:6,clouds:6,bamboo:3,stripes:3,glow:3,lamps:3,seabed:3,deep:3,stars:3.5,space:12,valley:7.5,peaks:7.5,openSea:7.5,reef:7.5,grove:7.5,cloudSea:7.5,starLake:7.5,meadow:5,pines:5,brook:4,coral:4,dots:2,orbs:6.5,bubbles:5,beacons:5,dust:5,jellies:0,medusas:0,lanterns:0},rt=({image:e,layers:t,...n})=>{let r=(e,t)=>e in nt&&(e!==`dust`||w(e,t));return r(e,n)?[nt[e]]:t.filter(e=>r(e.image,e)).map(e=>nt[e.image])},it=e=>Math.max(0,...rt(e)),at=(e,{pace:t})=>t??Math.max(4,it(e)+4),ot=[`contours`,`folds`,`petals`,`grain`,`bloom`,`sphere`,`globe`,`jellies`,`medusas`,`lanterns`,`orbs`,`bubbles`,`beacon`,`beacons`,`silk`,`mandala`,`spiral`,`wings`],st=e=>ot.includes(e),ct=[`valley`,`peaks`,`openSea`,`reef`,`grove`,`cloudSea`,`starLake`,`meadow`,`pines`,`brook`,`coral`],T=e=>ct.includes(e),lt=(e,{image:t,...n})=>T(e)&&st(t)&&t!==`orbs`&&!w(t,n),ut=[`height`,`gaze`,`fog`,`time`,`wind`,`weather`],E=[...ut,`sun`],dt=ut.filter(e=>e!==`time`),en={valley:[...E,`trees`,`waves`,`clouds`,`snowCover`],peaks:[...E,`trees`,`waves`,`clouds`,`snowCover`],hills:[...E,`waves`,`clouds`,`snowCover`],mountains:[...E,`waves`,`clouds`,`snowCover`],meadow:[...E,`trees`,`clouds`,`snowCover`],pines:[...E,`trees`,`snowCover`],brook:[...E,`trees`,`waves`,`snowCover`],openSea:[`height`,`gaze`,`fog`,`time`,`sun`,`waves`,`weather`,`clouds`],sea:[`height`,`gaze`,`fog`,`time`,`sun`,`waves`,`weather`,`clouds`],bamboo:[...E,`trees`,`snowCover`],grove:[...E,`trees`,`snowCover`],clouds:[...E,`clouds`,`snowCover`],cloudSea:[...E,`clouds`],stars:[`gaze`,`fog`,`waves`,`weather`],starLake:[`height`,`gaze`,`fog`,`waves`,`wind`,`weather`,`clouds`,`snowCover`],seabed:[`height`,`gaze`],reef:[`height`,`gaze`,`waves`],coral:[`height`,`gaze`,`waves`],deep:[`height`,`gaze`],glow:dt,lamps:dt,stripes:dt,dots:[`height`],dunes:[`height`]},D=(e,t)=>!!en[e]?.includes(t);r(`contours`,`lagoon`),r(`plain`,`lagoon`,[n(`folds`)]),r(`plain`,`paper`,[n(`folds`)]),r(`plain`,`dusk`,[n(`petals`),n(`dust`,{strength:.6})]),r(`plain`,`ocean`,[n(`grain`)]),r(`dunes`,`ember`,[n(`grain`,{size:.8,strength:.8})]),r(`ridges`,`night`,[n(`dust`,{strength:.7})]),r(`dots`,`ocean`,[n(`sphere`,{size:.8})]),r(`hills`,`forest`,[n(`petals`,{size:.8})]),r(`sea`,`dusk`,[n(`sphere`,{size:.9})]),r(`bamboo`,`forest`),r(`clouds`,`ember`),r(`glow`,`coral`),r(`lamps`,`night`,[n(`dust`,{strength:.6})]),r(`stripes`,`cosmos`),r(`mandala`,`cosmos`),r(`spiral`,`cosmos`),r(`wings`,`cosmos`),r(`mountains`,`lagoon`,[n(`folds`,{size:.8,strength:.8})]),r(`globe`,`lagoon`),r(`jellies`,`cosmos`),r(`seabed`,`lagoon`,[n(`medusas`)]),r(`lanterns`,`ocean`),r(`hills`,`lagoon`,[n(`bubbles`)]),r(`beacon`,`ember`),r(`sea`,`night`,[n(`beacons`)]),r(`orbs`,`dusk`),r(`stars`,`night`,[n(`petals`,{size:.8})]),r(`space`,`cosmos`),r(`deep`,`ocean`,[n(`globe`,{size:.8})]);const tn=[r(`hills`,`lagoon`,[n(`folds`,{size:.8})]),r(`plain`,`lagoon`,[n(`petals`)]),r(`bamboo`,`forest`,[n(`sphere`,{size:.9})]),r(`ridges`,`night`,[n(`bloom`,{size:.8}),n(`dust`,{strength:.7})]),r(`clouds`,`ember`,[n(`folds`,{size:.8})]),r(`sphere`,`ocean`),r(`mandala`,`cosmos`),r(`lamps`,`night`,[n(`petals`,{size:.8})]),r(`sea`,`dusk`,[n(`sphere`,{size:.9})]),r(`mountains`,`forest`,[n(`folds`,{size:.8})]),r(`plain`,`dusk`,[n(`petals`)]),r(`dunes`,`ember`,[n(`bloom`,{size:.8})]),r(`plain`,`ocean`,[n(`grain`)]),r(`dots`,`night`,[n(`sphere`,{size:.8})]),r(`seabed`,`lagoon`,[n(`medusas`)]),r(`globe`,`dusk`),r(`deep`,`ocean`,[n(`globe`,{size:.8})]),r(`stars`,`night`,[n(`petals`,{size:.8})]),r(`jellies`,`cosmos`),r(`lanterns`,`ocean`),r(`hills`,`dusk`,[n(`bubbles`)]),r(`orbs`,`ocean`),r(`space`,`cosmos`,[n(`bloom`,{size:.8})]),r(`beacon`,`ember`),r(`mountains`,`night`,[n(`beacons`)])];function nn(e){return Math.max(.5,e.in+e.holdIn+e.out+e.holdOut)}const rn=1e-6;function an(e,t){let n=s(g(e,t).grid,t.from);return n<=rn?0:Math.ceil(n/4-rn)*4}function O(e,t,n){let r=t.block,i=o(g(e,r).grid,n+an(e,r));return t.start+v(e,r).toTime(i-r.from)}function on(e,t,n){let r=t.block;return s(g(e,r).grid,r.from+v(e,r).toMusic(n-t.start))-an(e,r)}function sn(e,t,n,r,i){let a=nn(n),o=n=>O(e,t,n),s=n.start;for(;o(s)<r-rn;)s+=a;let c=[o(s)];for(;c.length<2e4;){let e=s+a;if(n.end!==null&&e>n.end+.25||o(e-.25)>i)break;s=e,c.push(o(s))}return c}function cn(e,t,n){if(e.length<2)return e;let r=e.length-1,i=e[r]-e[r-1];if(t-e[r]>Math.max(12,2*i))return e;let a=Math.max(0,r-4),o=t-e[a],s=Math.max(1,Math.round(o/((i+n)/2))),c=Array.from({length:s},(e,t)=>i+(n-i)*(t+.5)/s),l=o/c.reduce((e,t)=>e+t,0),u=e.slice(0,a+1);for(let e of c)u.push(u[u.length-1]+e*l);return u[u.length-1]=t,u}function ln(e,t){let{on:n}=e.settings.lastBreath;return(t===`in`||t===`out`)&&(n===t||n===`both`)}function un(e,{part:t,edges:n,endsIn:r}){if(n.length<2)return 0;let i=n[n.length-1]-n[n.length-2];return r?e.settings.lastBreath.on===`none`?0:i*(e.settings.lastBreath.stretch-1):i*er(t).reduce((t,[n,r])=>t+(ln(e,n)?r:0),0)*(e.settings.lastBreath.stretch-1)}function dn(e,t,n){if(n.longHold<=0||typeof n.recoveryHold!=`number`)return{in:0,hold:0,out:0};let r=60/S(e,t,p(t)),i=(e,t,n)=>Math.min(n,Math.max(t,e));return n.endWith===`in`?{in:0,hold:0,out:i(n.out*r,3.5,7)}:{in:i(n.in*r,2.5,5),hold:n.recoveryHold,out:i(n.out*r,3.5,7)}}function er(e){let t=nn(e),n=e.in+e.holdIn+e.out+e.holdOut||t;return[[`in`,e.in/n],[`holdIn`,e.holdIn/n],[`out`,e.out/n],[`holdOut`,e.holdOut/n]].filter(([,e])=>e>0)}function tr({block:e,start:t,end:n,fadeIn:r}){return e.type===`song`&&e.fadeIn!==void 0?Math.min(e.fadeIn,(n-t)/2):r}function nr(e,t){let n=[],r=[],i=e.blocks,a=t=>t.type===`song`?function(e,t){return Math.max(.1,v(e,t).toTime(p(t)))}(e,t):Math.max(1,t.seconds),o=t,s=-1/0,c=0;i.forEach((t,l)=>{let u=a(t),d=i[l+1],f=function(e,t,n){let{kind:r}=t.transition;if(r===`full`)return t.type===`song`&&n?.type!==`song`?`full`:`crossfade`;if(r!==`auto`)return r;if(t.type!==`song`||n?.type===`song`)return`blend`;let i=e.assets[t.assetId],a=i?.grid;return!a||!n&&t.to<i.seconds-.5?`blend`:(a.heard?.[1]??(a.source===`exact`?a.beats[a.beats.length-1]:-1/0))>t.to-2.5?`full`:`blend`}(e,t,d),p=t.transition.kind===`cut`?0:t.transition.seconds;p=Math.max(0,Math.min(p,u*.45,d?a(d)*.45:1/0));let m=0;if(t.type===`pause`){let t=s-o+p+function(e,t){if(t?.type!==`song`||!t.breaths.length)return 0;let n={block:t,start:0,end:0,fadeIn:0,fadeOut:0,kind:`cut`,extended:0};return Math.max(0,-Math.min(...t.breaths.map(t=>O(e,n,t.start))))}(e,d);t>u&&(m=t-u,u=t)}let h={block:t,start:o,end:o+u,fadeIn:c,fadeOut:p,kind:f,extended:m};if(n.push(h),o=h.end-(d?p:0),c=p,t.type===`song`){let n=d?.type===`pause`&&f!==`full`?h.end-p:h.end,i=[...t.breaths].sort((e,t)=>e.start-t.start);i.forEach((a,o)=>{let c=i[o+1],l=a.end===null?n:1/0;if(c&&(l=Math.min(l,O(e,h,c.start))),O(e,h,a.start)>=h.end-rn)return;let u=sn(e,h,a,s,l),f=Math.min(3,sn(e,h,a,-1/0,l).length-1),p=u.length-1<f;if(p){let t=on(e,h,u[0]);for(let n=u.length;n<=f;n++)u.push(O(e,h,t+n*nn(a)))}if(u.length<2)return;let m=!c&&a.end===null&&a.longHold<=0&&d?.type===`song`&&d.breaths.some(e=>e.start<=0),g=a.endWith===`in`&&!m;if(g&&function(e,t,n,r,i){let a=r.length-1,o=n=>O(e,t,n),s=r=>o(on(e,t,r)+n.in),c=s(r[a]);c<=(n.end===null?i:Math.min(i,o(n.end)))+.1?r.push(c):a>0&&(r[a]=s(r[a-1]))}(e,h,a,u,l),r.push({part:a,placed:h,edges:u,endsIn:g}),a.longHold>0){let n=dn(e,t,a);s=u[u.length-1]+un(e,{part:a,edges:u,endsIn:g})+a.longHold+n.in+n.hold+n.out}else p&&(s=u[u.length-1]+un(e,{part:a,edges:u,endsIn:g}))})}});let l=Math.min(0,...r.map(e=>e.edges[0]));if(l<-1e-6&&t===0)return nr(e,-l);r.forEach((e,t)=>{if(e.edges.length<2)return;let i=e.edges[0];for(let a=t-1;a>=0;a--){let t=r[a];if(!(t.edges.length<2)){if(t.placed===e.placed)break;for(;t.edges.length>1&&t.edges[t.edges.length-1]>i+rn;){let e=t.edges[t.edges.length-1]-t.edges[t.edges.length-2];if(t.edges[t.edges.length-1]-i<e/2&&t.part.longHold===0)break;t.edges.pop()}for(n.indexOf(e.placed)-n.indexOf(t.placed)===1&&t.part.end===null&&e.part.start<=0&&t.part.longHold===0&&(t.edges=cn(t.edges,i,e.edges[1]-i));t.edges.length>1&&t.edges[t.edges.length-1]>i+.001;)t.edges.pop();if(t.edges.length>1)break}}});let u=[],d=r.filter(e=>e.edges.length>1),f=d.map(({part:t,placed:n,edges:r,endsIn:i})=>{let a=r[r.length-1],o=Math.min(1/0,...d.filter(e=>e.edges[0]>=a-.5&&e.edges!==r).map(e=>e.edges[0])),s=t.longHold<=0&&o-a<.5,c=t.longHold>0?1/0:o-a,l=s?0:un(e,{part:t,edges:r,endsIn:i}),f=Math.min(l,c),p=n.block.id,m=t.gain??1,h=er(t),g=nn(t),_=r.length-(i?2:1);for(let a=0;a<_;a++){let o=on(e,n,r[a]),c=O(e,n,o),d=O(e,n,o+g),_=(r[a+1]-r[a])/(d-c),v=a===r.length-2&&!s&&!i,y=0,b=0;for(let[i,s]of h){let d=r[a]+(O(e,n,o+y*g)-c)*_+b;y+=s;let h=v&&ln(e,i);h&&l>0&&(b+=s*(r[a+1]-r[a])*(e.settings.lastBreath.stretch-1)*(f/l));let x={phase:i,start:d,end:r[a]+(O(e,n,o+y*g)-c)*_+b,blockId:p,partId:t.id,index:a,gain:m};h&&(x.accent=!0),u.push(x)}}let v=a+f;if(i){let n=e.settings.lastBreath.on!==`none`;u.push({phase:`in`,start:r[_],end:v,blockId:p,partId:t.id,index:_,gain:m,...n?{accent:n}:{}})}let y=t.longHold,b=r.length-1,x=v+y;y>0&&u.push({phase:i?`longIn`:`long`,start:v,end:x,blockId:p,partId:t.id,index:b,gain:m});let S=dn(e,n.block,t),C=x+S.in+S.hold;if(S.out>0){let e={blockId:p,partId:t.id,index:b,gain:m};S.in>0&&u.push({...e,phase:`in`,start:x,end:x+S.in,accent:!0}),S.hold>0&&u.push({...e,phase:`longIn`,start:x+S.in,end:C}),u.push({...e,phase:`out`,start:C,end:C+S.out,accent:!0})}return{part:t,blockId:p,start:r[0],end:v,beatEnd:a,holdEnd:x,release:C,restEnd:C+S.out,breaths:b}});u.sort((e,t)=>e.start-t.start);let m=[];for(let t of e.clips){let r=ar(e,n,f,t),i=e.assets[t.assetId];if(r===null||!i)continue;let a=(i.seconds-t.trimStart-t.trimEnd)/rr(e,t);a>0&&m.push({clip:t,start:r,end:r+a})}m.sort((e,t)=>e.start-t.start);let{lastBreath:h}=e.settings,g=h.amount>0?h.seconds:ir(e,`breath`),_=Math.max(0,...n.map(e=>e.end),...m.map(e=>e.end),...f.map(e=>e.restEnd),...m.map(t=>t.end+ir(e,t.clip.track)),...f.map(t=>t.end+ir(e,`breath`)),...u.filter(e=>e.accent).map(e=>e.end+g));return{project:e,blocks:n,parts:f,breaths:u,clips:m,speech:function(e,t){let n=[];for(let{clip:r,start:i,end:a}of t){if(r.track!==`voice`)continue;let t=e.assets[r.assetId];for(let[e,o]of t.speech??[[0,t.seconds]]){let t=Math.max(i,i+e-r.trimStart),s=Math.min(a,i+o-r.trimStart);s>t&&n.push([t,s])}}n.sort((e,t)=>e[0]-t[0]);let r=[];for(let[e,t]of n){let n=r[r.length-1];n&&e<=n[1]+.8?n[1]=Math.max(n[1],t):r.push([e,t])}return r}(e,m),duration:_}}function rr(e,t){return t.track===`signal`?2**(e.settings.signal.pitch/12):1}function ir(e,t){let{amount:n,seconds:r}=e.settings.reverb[t];return n>0?r:0}function ar(e,t,n,r){let i=r.auto;if(i){let a=n.find(e=>e.part.id===i.partId);if(!a)return null;let o=r.track===`signal`;if(i.edge===`hold`&&a.part.endWith===`in`&&(o||r.assetId===`builtin.voice.recovery`))return null;if(i.edge===`hold`)return a.part.longHold>0?Math.max(0,a.holdEnd+(i.seconds??0)):null;if(i.edge===`release`){if(a.part.longHold<=0)return null;if(o)return a.release;if(a.restEnd===a.holdEnd)return a.holdEnd+12;let t=e.assets[r.assetId],n=t?.speech?.[t.speech.length-1]?.[1]??t?.seconds??0;return Math.max(a.end,a.release-n+r.trimStart)}let s=t.find(e=>e.block.id===a.blockId),c=on(e,s,i.edge===`start`?a.start:i.breaths>0?a.beatEnd:a.end)-i.breaths*nn(a.part);return Math.max(0,O(e,s,c))}let a=t.find(e=>e.block.id===r.blockId);if(!a)return null;let o=a.block.type===`song`?O(e,a,r.at):a.start+r.at;return Math.max(0,o)}function or(e,t){let n=-1,r=e.length;for(;r-n>1;){let i=n+r>>1;e[i].start<=t?n=i:r=i}return n}const sr=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));function cr(e,t){let{breaths:n}=e,r=or(n,t),i=n[r];if(i&&t<i.end){let e=(t-i.start)/(i.end-i.start),n=i.phase===`in`?sr(e):i.phase===`out`?1-sr(e):+(i.phase===`holdIn`||i.phase===`longIn`);return{phase:i.phase,level:n,remaining:i.end-t}}let a=i?t-i.end:t+10,o=n[r+1]?n[r+1].start-t:1e9;return{phase:`rest`,level:sr(a/8)*sr(o/8)*(.35+.15*Math.sin(2*Math.PI*t/19)),remaining:o}}async function lr(e){return(await navigator.storage.getDirectory()).getDirectoryHandle(e,{create:!0})}const ur=e=>e.replace(/[^a-zA-Z0-9._-]/g,`_`);async function dr(e,t){try{return await(await(await lr(e)).getFileHandle(ur(t))).getFile()}catch{return null}}async function ei(e,t,n=!1){let r=await(await(await lr(e)).getFileHandle(ur(t),{create:!0})).createSyncAccessHandle();return n||r.truncate(0),r}const ti=`
// A thin line of light at the distance 0.0.
float neon(float away, float wide) { return wide * wide / (away * away + wide * wide); }
vec3 lit(vec3 x) { return paper > 0.5 ? mix(colors[0], colors[3] * 0.8, clamp(dot(x, vec3(0.4)), 0.0, 1.0)) : 1.0 - exp(-x * 1.25); }
const float TAU = 6.2831853;
mat2 spin(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
`,ni=`${ti}
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  float number = max(4.0, floor(8.0 * count + 0.5)) * 2.0;
  float part = TAU / number;
  p *= 1.12 - 0.3 * level;
  p *= spin(flow * 0.012);
  float r = length(p);
  float a = abs(mod(atan(p.y, p.x), part) - part * 0.5);
  vec2 q = vec2(cos(a), sin(a)) * r;
  float w = pixel();
  vec3 deep = colors[2], warm = mix(colors[0], vec3(1.0, 0.55, 0.25), 0.5);
  // The walls of a tunnel: long beams with small plates of metal, that move to the outside.
  float depth = 0.45 / max(r, 0.02) + flow * 0.05;
  vec2 wall = vec2(a / part * 14.0, depth * 9.0);
  vec2 cell = floor(wall);
  float plate = hash(cell + 7.0) * 0.65 + 0.35 * hash(floor(wall * 2.0) + 31.0);
  float edge = smoothstep(0.0, 0.12, min(fract(wall.x), fract(wall.y)));
  float beams = 0.5 + 0.5 * cos(a * number * 2.0 + 0.8 * sin(depth * 3.0));
  float fade = smoothstep(0.38, 0.95, r);
  vec3 color = mix(deep, colors[0], 0.12 + 0.5 * plate * plate * beams) * (0.14 + 0.75 * plate * edge) * fade * (0.55 + 0.6 * level);
  color += colors[1] * 0.35 * power(1.0 - beams, 5.0) * fade * edge;
  // Folded triangles between the ring and the beams.
  float light = 0.0, cold = 0.0;
  vec2 z = q;
  float scale = 1.0;
  for (int i = 0; i < 5; i++) {
    z = abs(z - vec2(0.33 + 0.03 * level, 0.0)) - vec2(0.09, 0.05);
    z *= spin(0.72 + 0.05 * sin(flow * 0.07 + float(i)));
    z *= 1.42;
    scale *= 1.42;
    float away = min(abs(z.x), abs(z.y + 0.12)) / scale;
    float near = exp(-(r - 0.62) * (r - 0.62) * 10.24);
    light += neon(away, 0.0016 + w * 0.5) * near * (i < 2 ? 1.0 : 0.45);
    cold += neon(abs(length(z) - 0.16) / scale, 0.0018 + w * 0.5) * near * 0.4;
  }
  color += mix(colors[0], colors[3], 0.2) * light * (0.35 + 0.5 * level) + colors[1] * cold;
  // Studs around the ring.
  for (int i = 0; i < 2; i++) {
    float k = float(i);
    vec2 middle = vec2(cos(part * 0.5 * k), sin(part * 0.5 * k)) * (0.74 + 0.33 * k);
    vec2 s = q - middle;
    float body = smoothstep(0.075 + w, 0.075 - w, length(s));
    float dots = smoothstep(0.32, 0.12, length(fract(s * 62.0) - 0.5));
    float round = sqrt(max(0.0, 1.0 - dot(s, s) / 0.0057));
    color = mix(color, mix(deep * 0.5, colors[0], dots * round) * (0.4 + 0.8 * level), body);
  }
  // The large ring opens with the breath.
  float ring = 0.37 + 0.05 * level;
  float corner = r * cos(a * 0.92) / cos(part * 0.23);
  color *= mix(0.12, 1.0, smoothstep(ring - 0.02, ring + 0.09, r));
  color += colors[1] * (neon(corner - ring - 0.035, 0.022) * 1.1 + 0.5 * neon(corner - ring - 0.1, 0.006));
  float waves = ring - 0.055 + 0.018 * cos(a * number);
  color += warm * (neon(r - waves, 0.005 + 0.003 * energy) + 0.7 * neon(r - waves + 0.032, 0.0035)) * (0.7 + 0.8 * level);
  // A net of thin lines goes into the distance.
  if (r < ring) {
    float web = log(max(r, 0.004) * (1.0 + 0.06 * cos(a * number))) * 3.4 - flow * 0.12;
    float line = abs(fract(web) - 0.5) / 3.4 * r;
    float spoke = min(a, part * 0.5 - a) * r;
    float inside = smoothstep(ring - 0.07, ring - 0.12, r);
    color += warm * inside * (neon(line, 0.0022 + w * 0.4) * 0.75 + neon(spoke, 0.0015 + w * 0.4) * 0.4) * (0.25 + 0.75 * level) * smoothstep(0.0, 0.06, r);
    color += warm * 0.5 * exp(-r * r * 160.0) * (0.3 + level);
  }
  return lit(color * (0.9 + 0.25 * energy));
}`,ri=`${ti}
// One flower with "leaves" leaves. The result is the light, the part with color and the edge.
vec3 flower(vec2 p, float leaves, float turn, float w) {
  float r = length(p), a = atan(p.y, p.x) + turn;
  float k = abs(fract(a / TAU * leaves) - 0.5) * 2.0;
  float outer = 0.45 - 0.045 * k * k;
  w = max(w, 0.004);
  float body = smoothstep(outer + w, outer - w, r);
  float light = 0.0;
  // Rings of pointed leaves, one inside the other.
  float size_ = 0.42;
  for (int i = 0; i < 5; i++) {
    float shift = float(i) * 0.5;
    float m = abs(fract(a / TAU * leaves + shift) - 0.5) * 2.0;
    float edge = size_ * (1.0 - 0.34 * m);
    light += neon(r - edge, 0.006 + w * 0.5) * (0.75 - 0.1 * float(i));
    light += 0.16 * smoothstep(edge + w, edge - w, r) * smoothstep(size_ * 0.35, size_, r);
    size_ *= 0.72;
  }
  light += 0.5 * exp(-r * r * 380.0);
  return vec3(light * body, body, neon(r - outer, 0.008 + w * 0.5));
}
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  p = (p - vec2(0.22 + 0.05 * sin(flow * 0.04), 0.04 * cos(flow * 0.05))) * (1.05 - 0.14 * level);
  float r = max(length(p), 0.0005);
  // The turn and the distance become a flat plane with a net of hexagons. The net closes after one turn.
  float across = max(5.0, floor(11.0 * count + 0.5)), up = 4.0;
  vec2 period = across * vec2(1.0, 0.0) + up * vec2(0.5, 0.8660254);
  vec2 z = vec2(atan(p.y, p.x), -log(r) - flow * 0.035) / TAU;
  vec2 plane = vec2(z.x * period.x - z.y * period.y, z.x * period.y + z.y * period.x);
  // Find the nearest flower.
  vec2 n = vec2(plane.x - plane.y * 0.57735, plane.y * 1.1547);
  vec2 best = vec2(0.0), at = vec2(9.0);
  vec2 base = floor(n);
  for (int i = 0; i < 4; i++) {
    vec2 c = base + vec2(i % 2, i / 2);
    vec2 away = plane - vec2(c.x + 0.5 * c.y, c.y * 0.8660254);
    if (dot(away, away) < dot(at, at)) { at = away; best = c; }
  }
  // The same flower keeps its number after one turn.
  float id = best.x * up - best.y * across;
  float kind = mod(id, 3.0);
  float chance = hash(vec2(mod(id, 251.0), 5.0));
  float side = clamp(0.5 + p.x * 0.55 + 0.18 * sin(id * 1.7), 0.0, 1.0);
  vec3 tone = mix(colors[0], colors[1], smoothstep(0.2, 0.75, side));
  float leaves = kind < 0.5 ? 8.0 : kind < 1.5 ? 6.0 : 10.0;
  vec3 f = flower(at, leaves, flow * (0.03 + 0.04 * chance) * (kind < 1.0 ? 1.0 : -1.0), pixel() / r * length(period) / TAU * 1.2);
  float open = 0.35 + 0.75 * level;
  float glass = (0.16 + 0.3 * chance) * (1.0 - 1.2 * dot(at, at));
  vec3 color = colors[2] * 0.12;
  // Every third flower is dark glass with bright lines.
  if (kind > 1.5) glass *= 0.18;
  tone = mix(tone, tone * tone * 1.25, 0.6);
  color += tone * f.y * glass * open * 1.5;
  color += mix(tone, colors[3], 0.35 + 0.25 * chance) * f.x * (0.3 + 0.65 * open);
  color += mix(tone, colors[3], 0.55) * f.z * (0.35 + 0.4 * energy);
  // Small stars in the corners between three flowers.
  float gap = 1.0 - f.y;
  vec2 q = plane * 9.0;
  float net = neon(abs(sin(q.x)) * 0.1 + abs(sin(q.x * 0.5 + q.y * 0.866)) * 0.1, 0.03);
  color += mix(colors[3], vec3(0.9, 0.9, 0.3), 0.3) * gap * net * 0.35 * open;
  // Everything goes into a dark hole in the middle.
  color *= smoothstep(0.03, 0.42, r) * (0.75 + 0.35 * smoothstep(0.2, 1.2, r));
  return lit(color * 1.5);
}`,ii=`${ti}
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  p *= 1.0 - 0.16 * level;
  float r0 = length(p);
  vec2 z = abs(p);
  vec3 color = vec3(0.0);
  float number = max(3.0, floor(7.0 * count + 0.5));
  // Each layer is a fan of curved leaves. The next layer is larger and lies behind it.
  float rest = 1.0;
  for (float i = 0.0; i < number; i++) {
    float k = i / number;
    float size_ = (0.16 + 0.24 * i) * (0.72 + 0.4 * level);
    // Two circles through the middle make a leaf. The lines between them are circles too.
    vec2 q = z / size_;
    float d = max(dot(q, q), 0.0001);
    vec2 inv = q / d;
    float turn = 0.08 * sin(flow * 0.06 + i);
    inv *= spin(turn);
    vec2 cell = inv * (1.6 + 0.5 * k);
    float inside = smoothstep(0.98, 1.0, inv.x + inv.y * 0.4);
    if (inside <= 0.0) continue;
    vec2 g = fract(cell) - 0.5;
    float w = fwidth(cell.x) + fwidth(cell.y) + 0.002;
    float vein = 0.0, s = 1.0;
    vec2 h = g;
    for (int j = 0; j < 5; j++) {
      h = abs(h) / clamp(dot(h, h), 0.06, 1.0) - vec2(0.92 + 0.04 * sin(flow * 0.05), 0.62);
      s *= 1.7;
      vein += neon(min(abs(h.x), abs(h.y)) / s, 0.012 + w * 0.25) * 0.4;
    }
    // Where the lines are smaller than a pixel, show only a soft light.
    vein = mix(vein, 0.35, smoothstep(0.06, 0.28, w));
    float rim = neon(min(abs(g.x), abs(g.y)), 0.02 + w * 0.3);
    vec3 tone = mix(colors[3], mix(colors[1], colors[0], 0.5 + 0.5 * sin(i * 1.3 + inv.y * 2.2)), 0.3 + 0.65 * k);
    float bright = (0.3 + 0.7 * level) * mix(1.25, 0.4, k);
    color += rest * inside * tone * (vein * 0.62 + rim * 0.9 + 0.03) * bright;
    rest *= 1.0 - inside * 0.75;
  }
  color += colors[3] * exp(-r0 * r0 * 60.0) * (0.4 + 0.8 * level);
  return lit(color + colors[2] * 0.12);
}`,ai=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,oi=[`size`,`level`,`energy`,`calm`,`flow`,`lift`,`count`,`layer`,`paper`,`colors`,`water`,`shift`],si=`
vec3 image(vec2 p, out float solid) {
  vec3 color = shape(p, solid);
  return layer.y > 0.0 ? color : mix(ground(p * layer.x), color, min(solid, 1.0));
}`,ci={contours:`
vec3 image(vec2 p, out float solid) {
  float r = length(p), a = atan(p.y, p.x);
  vec2 d = vec2(cos(a), sin(a));
  float t = flow * 0.12;
  float wave = (noise(d * 1.1 + vec2(t, -t) + r * 0.5 + 20.0) - 0.5) * 0.5
             + (noise(d * 2.3 - vec2(t * 1.3, t) + r * 0.8 + 60.0) - 0.5) * (0.12 + 0.12 * energy);
  float scale = 0.74 + 0.72 * level;
  float x = (r + wave * smoothstep(0.0, 0.7, r)) / scale;
  vec3 color = ramp(x * 0.6);
  color = mix(color, colors[3], (1.0 - paper) * 0.18 * exp(-x * x * 9.0) * (0.4 + level));
  float rings = x * 20.0 * count;
  float w = max(fwidth(rings), 0.0001);
  float edge = abs(fract(rings - 0.5) - 0.5);
  float wide = 0.055 * (1.0 + energy * 0.8);
  float line = 1.0 - smoothstep(wide, wide + w * 1.3, edge);
  line *= smoothstep(1.25, 0.55, x) * smoothstep(0.02, 0.09, x) * (0.45 + 0.4 * level);
  solid = max(line * 1.15, 0.5 * smoothstep(1.15, 0.0, x));
  return mix(color, colors[3], line);
}`,silk:`
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  float t = flow * 0.05;
  vec2 q = p * (0.62 - 0.14 * level);
  vec2 w = vec2(noise(q * 1.1 + vec2(t, 20.0 - t)), noise(q * 1.1 + vec2(40.0 - t, t * 0.7)));
  float f = noise(q * 0.9 + w * 1.7 + 80.0) * 0.8 + noise(q * 2.1 + w * 1.2 + 11.0) * 0.2;
  float fold = 0.5 + 0.5 * sin((f * 3.2 + w.x * 1.6 + dot(p, vec2(0.16, 0.34))) * 6.2832);
  float glow = level * exp(-dot(p, p) * 0.9);
  vec3 color = ramp(1.12 - 0.85 * f - 0.55 * glow - 0.16 * fold);
  float light = power(fold, 3.0) * (0.12 + 0.2 * level + 0.12 * energy);
  color = mix(color, colors[3], light);
  return color * mix(0.86 + 0.22 * level, 1.0, paper);
}`,bloom:`
vec3 image(vec2 p, out float solid) {
  p *= 0.68;
  float r = length(p), a = atan(p.y, p.x);
  float t = flow * 0.06;
  float soft = (noise(p * 1.2 + t + 30.0) - 0.5) * 0.3;
  vec3 color = ramp(0.62 + r * 0.35 + soft);
  solid = 0.0;
  int leaves = int(6.0 * max(count, 0.4) + 0.5);
  for (int i = leaves - 1; i >= 0; i--) {
    // With more leaves, the flower keeps its size.
    float k = float(i) * 5.0 / float(max(leaves - 1, 1));
    float turn = t * (0.7 + 0.12 * k) * (i % 2 == 0 ? 1.0 : -1.0) + k * 0.41;
    float open = 0.16 + 0.115 * k * (0.35 + 0.75 * level) + 0.10 * level;
    float leaf = 0.5 + 0.5 * cos((a + turn) * 6.0);
    float edge = open * (0.68 + 0.42 * power(leaf, 0.8) + 0.05 * energy);
    float w = 0.012 + 0.02 * k;
    float inside = smoothstep(edge + w, edge - w, r);
    float away = (r - edge) / (0.012 + 0.004 * k);
    float rim = exp(-away * away);
    color = mix(color, ramp(0.1 + 0.11 * k + r * 0.35), inside * 0.42);
    color = mix(color, colors[3], rim * (0.12 + 0.14 * level + 0.08 * energy));
    solid = 1.0 - (1.0 - solid) * (1.0 - inside * 0.2) * (1.0 - rim * 0.3);
  }
  return mix(color, colors[3], (1.0 - paper) * 0.3 * exp(-r * r * (26.0 - 14.0 * level)));
}`,folds:`
const vec2 OUTER[12] = vec2[12](vec2(-0.1031, -0.0320), vec2(-0.0089, -0.0790), vec2(-0.1045, 0.0109), vec2(-0.2391, 0.1143),
  vec2(0.0288, 0.0267), vec2(-0.0155, -0.0147), vec2(0.0177, -0.0328), vec2(-0.0024, 0.0186),
  vec2(0.0221, 0.0098), vec2(0.0071, -0.0082), vec2(-0.0045, -0.0079), vec2(-0.0031, -0.0115));
const vec2 INNER[6] = vec2[6](vec2(-0.0032, 0.0137), vec2(0.0116, -0.0151), vec2(-0.0021, -0.0049), vec2(-0.0066, -0.0030), vec2(-0.0047, 0.0011), vec2(-0.0023, 0.0033));
vec2 times(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec3 shape(vec2 p, out float solid) {
  float r = length(p);
  vec2 d = p / max(r, 0.0001);
  float turn = flow * 0.035;
  d = times(d, vec2(cos(turn), sin(turn)));
  vec2 wave = vec2(1.0, 0.0);
  float far = 0.0, near = 0.0;
  for (int k = 0; k < 12; k++) {
    wave = times(wave, d);
    // Each wave slowly moves around its own place, so the shape flows and always comes back to the drawing.
    float n = float(k);
    float move = (0.3 + 0.12 * n) * sin(flow * (0.11 + 0.013 * n) + n * 1.9);
    float high = 1.0 + 0.25 * sin(flow * 0.09 + n * 2.7);
    vec2 w = times(wave, vec2(cos(move), sin(move)));
    far += dot(w, OUTER[k]) * high;
    if (k < 6) near += dot(w, INNER[k]);
  }
  float open = 0.4 + 0.24 * level + 0.012 * energy;
  float outer = (1.136 + far * (0.45 + 0.6 * level + 0.15 * energy)) * open;
  float inner = (0.0872 + near) * open * (1.0 + 0.8 * level);
  float x = (r - inner) / (outer - inner);
  float number = max(3.0, floor(40.0 * count + 0.5));
  float rings = x * number;
  float w = max(fwidth(rings), 0.0001);
  float edge = abs(fract(rings - 0.5) - 0.5) / w;
  float wide = max(size.y / 1080.0, 0.5) * (0.75 + 0.35 * energy);
  float line = 1.0 - smoothstep(wide - 0.5, wide + 0.6, edge);
  // If the lines are too near to each other for the pixels, show their mean.
  line = mix(line, min(1.0, 2.0 * wide * w), smoothstep(0.3, 0.55, w));
  line *= step(-0.5, rings) * step(rings, number + 0.5);
  float inside = smoothstep(1.02, 0.98, x) * smoothstep(-0.02, 0.02, x);
  float fill = inside * (0.1 + 0.1 * level) * (1.0 - 0.6 * paper) * (1.0 - x * 0.6);
  solid = 1.0 - (1.0 - line * (0.72 + 0.28 * level)) * (1.0 - fill);
  vec3 stroke = mix(colors[3], colors[0], (1.0 - paper) * 0.45 * smoothstep(0.35, 1.0, x));
  return mix(colors[0], stroke, line / max(line + fill, 0.0001));
}${si}`,petals:`
vec3 shape(vec2 p, out float solid) {
  const vec3 RADIUS = vec3(0.121, 0.206, 0.28), PLACE = vec3(0.12, 0.357, 0.72);
  float number = max(3.0, floor(15.0 * count + 0.5));
  float w = pixel() * 0.8;
  float scale = 0.55 + 0.38 * level;
  float light = 0.0, rest = 1.0, rim = 0.0;
  for (int ring = 0; ring < 3; ring++) {
    float k = float(ring);
    // The rings open one after the other, and turn in different directions.
    float open = smoothstep(0.0, 1.0, level * 1.5 - k * 0.22);
    float place = PLACE[ring] * scale * mix(0.62, 1.0, open);
    float radius = RADIUS[ring] * scale * (0.92 + 0.14 * open + 0.05 * energy * sin(flow * 0.8 + k * 2.0));
    float turn = flow * (0.05 - 0.035 * k) + k * 0.05;
    for (float i = 0.0; i < number; i++) {
      float a = (i / number) * 6.28318 + turn;
      float away = length(p - vec2(sin(a), cos(a)) * place) - radius;
      float inside = smoothstep(w, -w, away);
      float share = inside * (0.13 - 0.02 * k);
      light += share * (1.0 - 0.3 * k);
      rest *= 1.0 - share;
      rim = max(rim, smoothstep(2.5 * w, 0.0, abs(away)));
    }
  }
  solid = 1.0 - rest * (1.0 - rim * 0.16);
  vec3 color = mix(colors[3], colors[0], clamp(light * 0.45 + length(p) * 0.4, 0.0, 0.7));
  return paper > 0.5 ? colors[3] : color;
}${si}`,plain:`
vec3 image(vec2 p, out float solid) { solid = 1.0; return ground(p); }`,dark:`
vec3 image(vec2 p, out float solid) { solid = 1.0; return dark(p); }`,dunes:`
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  float up = smoothstep(-0.2, 1.1, p.y);
  vec3 bright = paper > 0.5 ? colors[0] : mix(colors[0], colors[3], 0.25);
  vec3 color = mix(mix(bright, colors[1], 0.25), mix(colors[1], colors[2], 0.75), up);
  // The sun becomes larger with the inhalation.
  vec2 sun = p - vec2(0.42, 0.3 + 0.1 * level);
  float r = length(sun), wide = 0.15 + 0.1 * level;
  vec3 light = paper > 0.5 ? mix(colors[2], colors[3], 0.25) : mix(colors[0], colors[3], 0.7);
  color = mix(color, light, 0.5 * exp(-r * r / (wide * wide * 5.0)) * (0.4 + 0.6 * level));
  color = mix(color, light, smoothstep(pixel() * 1.5, -pixel() * 1.5, r - wide));
  int number = int(max(3.0, floor(7.0 * count + 0.5)));
  vec3 deep = paper > 0.5 ? mix(colors[2], colors[3], 0.62) : colors[2] * 0.42;
  vec3 mist = mix(bright, colors[1], 0.35);
  for (int i = 0; i < number; i++) {
    float k = float(i) / float(number - 1);
    float x = p.x * mix(1.9, 0.75, k) + float(i) * 17.3 + flow * 0.04 * (0.25 + 1.5 * k);
    float h = noise(vec2(x, float(i) * 5.0)) * 0.7 + noise(vec2(x * 2.3, float(i) * 9.0 + 40.0)) * 0.24 + noise(vec2(x * 5.1, 80.0)) * 0.06;
    // The near hills move more with the breath.
    float top = mix(0.16, -1.02, power(k, 0.85)) + (h - 0.35) * mix(0.42, 0.75, k) + (lift - 0.5) * 0.09 * k;
    float below = top - p.y;
    vec3 hill = mix(mix(colors[1], bright, 0.35), deep, power(k, 0.8));
    hill = mix(hill, light, 0.22 * (1.0 - k) * exp(-below * 9.0) * level);
    hill = mix(hill, mist, smoothstep(0.02, 0.55, below) * 0.6 * (1.0 - 0.75 * k) * (1.15 - 0.4 * level));
    float slope = 0.75;
    color = mix(color, hill, smoothstep(-pixel() * slope, pixel() * slope, below));
  }
  return color;
}`,ridges:`
float high(float x, float row, float grow) {
  float far = row * 0.13 + flow * 0.085;
  float n = noise(vec2(x * 1.35 + 30.0, far)) * 0.62 + noise(vec2(x * 3.1 + 70.0, far * 1.7)) * 0.28 + noise(vec2(x * 8.0, far * 3.0)) * 0.1;
  n = max(0.0, n - 0.24);
  float middle = 0.3 + 0.7 * exp(-x * x * 0.75);
  return n * n * 2.4 * middle * grow;
}
vec3 image(vec2 p, out float solid) {
  solid = 1.0;
  vec3 color = dark(p);
  float number = max(8.0, floor(34.0 * count + 0.5));
  float step_ = 1.45 / number;
  float grow = 0.45 + 0.75 * level + 0.25 * energy;
  float w = pixel();
  float wide = max(0.0019, w * 0.75);
  // Start with the nearest line that can reach this pixel.
  float first = max(0.0, floor((p.y - 1.25 * grow + 1.12) / step_));
  float light = 0.0, tone = 0.0;
  for (float i = first; i < number; i++) {
    float base = -1.12 + i * step_;
    if (base > p.y + 0.02) break;
    float row = i * 34.0 / number;
    float h = high(p.x, row, grow);
    float slope = (high(p.x + 0.004, row, grow) - h) / 0.004;
    float away = (p.y - base - h) / sqrt(1.0 + slope * slope);
    float line = smoothstep(wide + w, wide - w * 0.4, abs(away));
    float far = i / number;
    float now = line * mix(1.0, 0.35, far);
    if (now > light) { light = now; tone = clamp(h * 1.5, 0.0, 1.0); }
    // Below this line, the mountain hides everything.
    if (away < -wide) {
      vec3 body = paper > 0.5 ? colors[0] : colors[2] * 0.12 + colors[1] * 0.16 * tone;
      color = mix(body, color, 0.35 + 0.4 * far);
      break;
    }
  }
  vec3 stroke = paper > 0.5 ? colors[3] : mix(mix(colors[1], colors[0], 0.55), colors[3], tone);
  return mix(color, stroke, light);
}`,mandala:ni,spiral:ri,wings:ii},li=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D source;
uniform ivec2 size;
out vec4 result;

vec3 pixel(int x, int y) {
  return texelFetch(source, ivec2(x, size.y - 1 - y), 0).rgb;
}`,ui=`${li}
// BT.709 with the limited range of video.
float luma(vec3 c) {
  return (16.0 + 219.0 * dot(c, vec3(0.2126, 0.7152, 0.0722))) / 255.0;
}
vec2 chroma(int x, int y) {
  vec3 c = (pixel(x, y) + pixel(x + 1, y) + pixel(x, y + 1) + pixel(x + 1, y + 1)) * 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return (128.0 + 224.0 * vec2((c.b - l) / 1.8556, (c.r - l) / 1.5748)) / 255.0;
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  int x = at.x * 4;
  if (at.y < size.y) {
    result = vec4(luma(pixel(x, at.y)), luma(pixel(x + 1, at.y)), luma(pixel(x + 2, at.y)), luma(pixel(x + 3, at.y)));
  } else {
    int y = (at.y - size.y) * 2;
    result = vec4(chroma(x, y), chroma(x + 2, y));
  }
}`,di=`${li}
void main() {
  result = vec4(pixel(int(gl_FragCoord.x), int(gl_FragCoord.y)), 1.0);
}`;var ea=class{gl;format;width;height;target;image;program;packed;slots=[];bytes;started=0;finished=0;columns;rows;constructor(e,t,n,r){this.gl=e,this.format=t,this.width=n,this.height=r,this.columns=t===`NV12`?n/4:n,this.rows=t===`NV12`?r*3/2:r,this.bytes=this.columns*this.rows*4;let i=(t,n)=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,n);let i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{texture:r,buffer:i}},a=i(n,r);this.image=a.texture,this.target=a.buffer,this.packed=i(this.columns,this.rows).buffer,this.program=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,ai],[e.FRAGMENT_SHADER,t===`NV12`?ui:di]]){let t=e.createShader(n);e.shaderSource(t,r),e.compileShader(t),e.attachShader(this.program,t)}if(e.linkProgram(this.program),!e.getProgramParameter(this.program,e.LINK_STATUS))throw Error(`The conversion shader has an error.`);e.useProgram(this.program),e.uniform2i(e.getUniformLocation(this.program,`size`),n,r);for(let t=0;t<5;t++){let t=e.createBuffer();e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.bufferData(e.PIXEL_PACK_BUFFER,this.bytes,e.STREAM_READ),this.slots.push({buffer:t,sync:null})}e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}get waiting(){return this.started-this.finished}get isFull(){return this.waiting===5}start(){let{gl:e,columns:t,rows:n}=this,r=this.slots[this.started++%5];e.bindFramebuffer(e.FRAMEBUFFER,this.packed),e.useProgram(this.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.image),e.viewport(0,0,t,n),e.drawArrays(e.TRIANGLES,0,3),e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.readPixels(0,0,t,n,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()}async next(e,t){return ta(this.format,await this.read(),this.width,this.height,e,t)}async read(){let{gl:e}=this,t=this.slots[this.finished%5];for(;;){let n=e.clientWaitSync(t.sync,0,0);if(n===e.ALREADY_SIGNALED||n===e.CONDITION_SATISFIED)break;if(n===e.WAIT_FAILED||e.isContextLost())throw Error(`The graphics card stopped.`);await new Promise(e=>setTimeout(e))}e.deleteSync(t.sync),t.sync=null,this.finished++;let n=new Uint8Array(this.bytes);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),n}};function ta(e,t,n,r,i,a){return new VideoFrame(t,{format:e,codedWidth:n,codedHeight:r,timestamp:i,duration:a,layout:e===`NV12`?[{offset:0,stride:n},{offset:n*r,stride:n}]:[{offset:0,stride:n*4}],colorSpace:e===`NV12`?{primaries:`bt709`,transfer:`bt709`,matrix:`bt709`,fullRange:!1}:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[t.buffer]})}const k={water:[0,0,0,0],shift:[0,0]};function na(e){let t=e.lastIndexOf(`void main()`),n=/vec4 q = project\(/.test(e);return`${e.slice(0,t)}uniform vec4 water;
uniform vec2 shift;
float awayFrom = 0.0;
${n?`vec4 projectShape(vec3 p) { vec4 q = project(p); awayFrom = q.w; return q; }
`:``}void drawShape()${e.slice(t+11).replace(/vec4 q = project\(/g,`vec4 q = projectShape(`)}
void main() {
  drawShape();
  gl_Position.xy += shift * vec2(size.y / size.x, 1.0) * gl_Position.w;
  if (water.x < 0.5) return;
  float w = gl_Position.w, away = water.x > 1.5 ? 0.0 : awayFrom > 0.0 ? awayFrom : w == 1.0 ? 0.0 : w;
  // A shape that is far away has its mirror image near the horizon.
  float line = away > 0.0 ? water.y - water.z / away : water.w;
  gl_Position.y = (2.0 * line - gl_Position.y / w) * w;
}`}const ra=e=>e===`grain`||e===`dots`||e===`dust`,ia=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;
uniform float level, energy, flow, trip, lift, count, scale, strength, paper;
uniform vec3 colors[4];
out vec3 at;
out vec4 light;
flat out float half_;
float hash(vec2 p) {
  p = mod(p, 256.0);
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec2 corner() { return vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0; }
// Draws a short line with round ends. "along" is the half of the line. "soft" is 1.0 for a soft point.
void put(vec2 middle, vec2 along, float wide, float soft, vec4 color) {
  float least = 1.1 / size.y;
  color.a *= min(1.0, wide / least);
  wide = max(wide, least);
  float edge = wide + 1.5 / size.y;
  float long_ = length(along);
  vec2 way = long_ > 0.00001 ? along / long_ : vec2(1.0, 0.0);
  vec2 c = corner() * vec2(long_ + edge, edge);
  // A negative width means a soft point.
  at = vec3(c, soft > 0.5 ? -wide : wide);
  light = color;
  half_ = long_;
  gl_Position = vec4((middle + way * c.x + vec2(-way.y, way.x) * c.y) * vec2(size.y / size.x, 1.0), 0.0, 1.0);
}
`,aa={grain:`${ia}
layout(location = 0) in vec4 line;
uniform int copy;
void main() {
  vec2 middle = line.xy / 32000.0 * 32767.0;
  vec2 along = line.zw / 256000.0 * 32767.0;
  float r = length(middle);
  vec2 way = middle / max(r, 0.0001);
  float n = hash(line.xy * 97.0 + 3.0);
  if (copy > 0) {
    float a = 0.8 + n * 0.5;
    middle = mat2(cos(a), sin(a), -sin(a), cos(a)) * middle * (0.97 + 0.06 * n);
    along = mat2(cos(a), sin(a), -sin(a), cos(a)) * along;
    way = middle / max(r, 0.0001);
  }
  float open = smoothstep(0.0, 1.0, level * 1.35 - 0.35 * r - 0.1 * n);
  float order = (1.0 - open) * 0.94;
  float ring = (floor(r * 0.66 / 0.0204) + 0.5) * 0.0204;
  vec2 around = vec2(-way.y, way.x);
  float loose = smoothstep(0.28, 0.75, r);
  // Loose lines float on a slow stream. The music makes the stream stronger.
  vec2 stream = vec2(noise(middle * 3.1 + flow * 0.13), noise(middle * 3.1 + 50.0 - flow * 0.11)) - 0.5;
  vec2 place = middle * (1.0 + 0.05 * energy * loose) + stream * loose * (0.1 + 0.1 * energy);
  place = mix(place, way * ring, order);
  along = mix(along, around * 0.0075 * sign(dot(along, around) + 0.00001), order);
  float turn = flow * 0.03 + order * 0.25 * r;
  mat2 rotate = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  float zoom = (0.8 + 0.1 * level) * scale;
  vec3 color = paper > 0.5 ? colors[3] : mix(colors[3], colors[0], smoothstep(0.25, 1.0, r) * 0.8);
  float alpha = (0.62 + 0.38 * level) * (0.75 + 0.25 * sin(flow * 0.7 * (0.5 + n) + n * 60.0) * loose) * strength;
  put(rotate * place * zoom + vec2(0.0, 0.03), rotate * along * zoom, 0.0019 * zoom, 0.0, vec4(color, alpha));
}`,dots:`${ia}
void main() {
  float dense = sqrt(count);
  int columns = int(230.0 * dense), rows = int(120.0 * dense);
  float gap = 0.115 / dense;
  float route = trip;
  float x = (float(gl_InstanceID % columns) - 0.5 * float(columns)) * gap;
  float row = float(gl_InstanceID / columns) + floor(route / gap);
  float far = row * gap;
  float z = far - route + 0.75;
  vec2 p = vec2(x, far);
  float wave = (noise(p * vec2(0.34, 0.42) + vec2(0.0, flow * 0.03)) - 0.5) * 2.6
             + sin(x * 0.9 + far * 0.7 + flow * 0.42) * 0.22 + sin(far * 1.5 - x * 0.6 - flow * 0.33) * 0.14;
  float high = wave * (0.32 + 0.62 * level + 0.12 * energy);
  vec2 screen = vec2(x, high - 1.55 - 0.15 * lift) / z * 1.5 + vec2(0.0, 0.34);
  float top = smoothstep(-0.7, 1.1, high);
  float depth = float(rows) * gap;
  float alpha = smoothstep(0.75, 1.5, z) * smoothstep(depth, depth * 0.45, z) * (0.35 + 0.65 * top) * strength;
  vec3 color = paper > 0.5 ? mix(colors[3], colors[2], 0.35 * (1.0 - top)) : mix(mix(colors[1], colors[0], 0.5 + 0.5 * top), colors[3], top * top);
  put(screen, vec2(0.0), (0.0075 + 0.008 * top + 0.004 * energy) * scale / z * 1.5 / sqrt(dense), 0.0, vec4(color, alpha));
}`,dust:`${ia}
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), d = hash(id + 33.1);
  float near = 0.35 + 1.3 * c * c;
  float x = mod(a + flow * 0.004 * (d - 0.3), 1.0) * 4.4 - 2.2;
  float y = mod(b + flow * 0.006 * near, 1.0) * 2.8 - 1.4;
  vec2 p = vec2(x + 0.05 * sin(flow * 0.3 + b * 40.0), y + (level - 0.5) * 0.24 * near + 0.03 * sin(flow * 0.4 + a * 50.0));
  float wide = (0.0045 + 0.011 * d * d) * near * scale * (1.0 + 0.3 * energy);
  float alpha = (0.25 + 0.55 * level) * (0.6 + 0.4 * sin(flow * (0.5 + d) + a * 70.0)) * strength;
  vec3 color = paper > 0.5 ? colors[3] : mix(colors[3], colors[0], b);
  put(p, vec2(0.0), wide * 1.8, 1.0, vec4(color, alpha));
}`};var oa=class{gl;plain;programs=/* @__PURE__ */ new Map;lines;lineCount;constructor(e,t){this.gl=e,this.plain=t;let n=new Int16Array(Uint8Array.from(atob(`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`),e=>e.charCodeAt(0)).buffer);this.lineCount=n.length/4,this.lines=e.createVertexArray(),e.bindVertexArray(this.lines),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.SHORT,!0,0,0),e.vertexAttribDivisor(0,1),e.bindVertexArray(t)}prepare(e){if(this.programs.has(e))return;let t=M(this.gl,na(aa[e]),`#version 300 es
precision highp float;
uniform vec2 size;
in vec3 at;
in vec4 light;
flat in float half_;
out vec4 result;
void main() {
  float away = length(vec2(max(abs(at.x) - half_, 0.0), at.y));
  float wide = abs(at.z);
  float a = at.z < 0.0 ? pow(max(0.0, 1.0 - away / wide), 1.6) : smoothstep(wide + 1.0 / size.y, wide - 1.0 / size.y, away);
  a *= light.a;
  result = vec4(light.rgb * a, a);
}`);this.programs.set(e,{program:t,at:new Map([`size`,`level`,`energy`,`flow`,`trip`,`lift`,`count`,`scale`,`strength`,`paper`,`colors`,`copy`,`water`,`shift`].map(e=>[e,this.gl.getUniformLocation(t,e)]))})}draw(e,t,n,r,{water:i,shift:a}=k){let{gl:o}=this;this.prepare(e);let{program:s,at:c}=this.programs.get(e);o.useProgram(s),o.uniform2f(c.get(`size`),n,r);for(let[e,n]of[[`level`,t.level],[`energy`,t.energy],[`flow`,t.flow],[`trip`,t.trip],[`lift`,t.lift],[`count`,t.count],[`scale`,t.size],[`strength`,t.strength],[`paper`,+!!t.isPaper]])o.uniform1f(c.get(e)??null,n);o.uniform3fv(c.get(`colors`),t.colors),o.uniform4fv(c.get(`water`),i),o.uniform2fv(c.get(`shift`),a),o.enable(o.BLEND),o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);let l=e=>o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Math.round(e));if(e===`grain`)o.bindVertexArray(this.lines),o.uniform1i(c.get(`copy`)??null,0),l(this.lineCount*Math.min(1,t.count)),t.count>1&&(o.uniform1i(c.get(`copy`)??null,1),l(this.lineCount*(t.count-1))),o.bindVertexArray(this.plain);else if(e===`dots`){let e=Math.sqrt(t.count);l(Math.floor(230*e)*Math.floor(120*e))}else l(1500*t.count);o.disable(o.BLEND)}};function A(e,t){let n=e.createProgram(),r=t.map((t,r)=>{let i=e.createShader(r?e.FRAGMENT_SHADER:e.VERTEX_SHADER);return e.shaderSource(i,t),e.compileShader(i),e.attachShader(n,i),i});return e.linkProgram(n),{program:n,shaders:r}}function sa(e,{program:t}){let n=e.getExtension(`KHR_parallel_shader_compile`);return!n||e.isContextLost()||!!e.getProgramParameter(t,n.COMPLETION_STATUS_KHR)}function j(e,{program:t,shaders:n}){if(!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw Error(`${n.map(t=>e.getShaderInfoLog(t)).join(` `)} ${e.getProgramInfoLog(t)}`);return t}const ca=/* @__PURE__ */ new WeakMap;async function la(e,t,n){let r=A(e,[t,n]);for(;!sa(e,r);)await new Promise(e=>setTimeout(e,10));j(e,r),ca.has(e)||ca.set(e,/* @__PURE__ */ new Map),ca.get(e).set(t+n,r)}function M(e,t,n){let r=ca.get(e),i=t+n,a=r?.get(i);return r?.delete(i),a?.program??j(e,A(e,[t,n]))}const ua={song:-15,rest:-19,voice:-15,signal:-12.5},da={song:1.4,rest:1.4,voice:1.4,signal:1};function eo(e,t,n){let r=e.assets[t]?.loudness;if(!e.settings.balance||!r)return 1;let i=n===`signal`?r.loudest:r.mean,a=10**((ua[n]-i)/20);return a<=1?a:Math.max(1,Math.min(a,8,da[n]/Math.max(.001,r.peak)))}const to=e=>e===`long`||e===`longIn`;function no({breaths:e},t){let n=or(e,t),r=e[n];if(!r||t>=r.end||to(r.phase))return null;let i=t=>e[t]?.partId===r.partId&&e[t].blockId===r.blockId,a=/* @__PURE__ */ new Map,o=0,s=!1,c=n;for(;i(c-1)&&!to(e[c-1].phase)&&e[c-1].index>=r.index-2;)c--;if(i(c-1)&&to(e[c-1].phase))return null;for(let t=c;i(t)&&!to(e[t].phase)&&e[t].index<=r.index+2;t++){let{index:n,start:r,phase:i}=e[t];a.has(n)||a.set(n,r),o=e[t].end,s||=i===`out`}let l=[...a.values()],u=l.length>1?(l[l.length-1]-l[0])/(l.length-1):s?o-l[0]:0;return u>0?Math.round(120/u)/2:null}function ro(e,t){let n=t.type===`song`?t.assetId:t.source.kind===`asset`?t.source.assetId:``,r=e.assets[n];return r?t.type===`song`?{asset:r,range:[t.from,t.to]}:{asset:r,range:t.source.kind===`asset`&&t.source.range||[0,r.seconds]}:null}function io({blocks:e,project:t,duration:n}){let{look:r,varied:i}=t.settings,a=[],o=0,s=0,c=-1/0,l={id:`session`,look:r,start:0,fade:0,end:n,blockId:null,isSong:!1};e.some(e=>e.block.type===`song`)||a.push(l);for(let{block:t,start:n,end:l}of e)if(t.type===`song`){if(!t.noImage){let e=t.look??(i?tn[o%tn.length]:r),l=t.imageFade??5,u=o?Math.max((s+n)/2,c+5):-1/0;c=o?u:-5,a.push({id:t.id,look:e,start:Math.max(0,u-l/2),fade:l,end:0,blockId:t.id,isSong:!0})}o++,s=l}for(let{id:r,look:i,at:o,fade:s,blockId:c}of t.images){let t=c?e.find(e=>e.block.id===c):null;if(c&&!t)continue;let l=t?t.start+Math.min(o,t.end-t.start-5):Math.min(o,n-5);a.push({id:r,look:i,start:Math.max(0,l),fade:s,end:0,blockId:c??null,isSong:!1})}a.sort((e,t)=>e.start-t.start);let u=a.filter((e,t)=>!a[t+1]||a[t+1].start-e.start>=1);return u.length?(Object.assign(u[0],{start:0,fade:0}),u.forEach((e,t)=>{let r=u[t+1];e.fade=Math.min(e.fade,(r?.start??Math.max(n,e.start+e.fade))-e.start),t&&(u[t-1].end=e.start+e.fade),e.end=Math.max(n,e.start)}),u):[l]}const ao=[`hills`,`mountains`,`sea`,`sphere`,`bamboo`,`clouds`,`glow`,`lamps`,`stripes`,`globe`,`jellies`,`seabed`,`deep`,`stars`,`space`,`orbs`,`bubbles`,`medusas`,`lanterns`,`beacon`,`beacons`],N=e=>ao.includes(e);var oo=class{session;energy;calm;flow;swim;plan;constructor(e,t){this.session=e;let n=Math.ceil(e.duration*20)+2,r=new Float32Array(n),i=new Float32Array(n).fill(1);for(let i of e.blocks){let{block:a,start:o,end:s}=i,c=tr(i),l=i.kind===`full`?0:i.fadeOut,u=a.type===`song`?a.assetId:a.source.kind===`asset`?a.source.assetId:null,d=u?t.get(u):void 0,p=u?eo(e.project,u,a.type===`song`?`song`:`rest`):1,h=a.type===`song`?v(e.project,a):null,[g,_]=ro(e.project,a)?.range??[0,1],y=a.type===`song`?f(a):null;for(let e=Math.max(0,Math.ceil(o*20));e<Math.min(n,s*20);e++){let t=e/20,n=.25;if(d?.length){let e=g+(h?h.toMusic(t-o):(t-o)%(_-g)),r=Math.floor((y?m(y,e):e)*50)%d.length;n=Math.min(1,p*Math.max(d[r]??0,d[r+1]??0)/255)}let i=Math.min(1,c?(t-o)/c:1,l?(s-t)/l:1);r[e]+=n*Math.max(0,i)*Math.min(1,a.gain)}}for(let t of e.breaths)t.phase!==`long`&&t.phase!==`longIn`&&i.fill(0,Math.floor(t.start*20),Math.ceil(t.end*20));this.plan=function(e){let t=[],n=``;for(let{look:r,start:i,fade:a}of io(e)){let e=JSON.stringify(r);e!==n&&t.push({start:i,fade:a,look:r}),n=e}return t}(e),this.energy=so(r,.12),this.calm=so(i,2),this.flow=new Float64Array(n),this.swim=new Float64Array(n);let a=cr(e,0).level;for(let t=1;t<n;t++){let n=(.35+.65*(1-this.calm[t]))/20,r=a;a=cr(e,t/20).level,this.flow[t]=this.flow[t-1]+n,this.swim[t]=this.swim[t-1]+.32*n+.4*Math.max(0,r-a)}}get images(){return this.plan.flatMap(({look:e})=>[e.image,...e.layers.map(e=>e.image)])}at(e){let t=Math.max(0,Math.min(this.flow.length-1.001,e*20)),n=Math.floor(t),r=e=>e[n]+(t-n)*(e[n+1]-e[n]),i=cr(this.session,e);return{level:i.level,trail:[0,1,2,3].map(t=>cr(this.session,e-t*.35).level),energy:Math.min(1,r(this.energy)),calm:r(this.calm),flow:r(this.flow),swim:r(this.swim),progress:Math.min(1,Math.max(0,e/Math.max(1,this.session.duration))),text:this.session.project.settings.showText?lo(i):``,caption:[co(this.session,e),function(e,t){let n=e.project.settings.showPace?no(e,t):null;return n?`${(e=>String(e).replace(`.`,`,`))(n)} ${n===1?`ademhaling`:`ademhalingen`} per minuut`:``}(this.session,e)].filter(Boolean).join(`
`),...function(e,t){let n=e.length-1;for(;n>0&&e[n].start>t;)n--;let{look:r,start:i,fade:a}=e[n],o=a>0?(t-i)/a:1;return n===0||o>=1?{look:r,next:null,mix:0,index:n}:{look:e[n-1].look,next:r,mix:o*o*(3-2*o),index:n-1}}(this.plan,e)}}};function so(e,t){let n=1-Math.exp(-1/(t*20)),r=e.slice();for(let e=1;e<r.length;e++)r[e]=r[e-1]+n*(r[e]-r[e-1]);for(let e=r.length-2;e>=0;e--)r[e]=r[e+1]+n*(r[e]-r[e+1]);return r}function co({blocks:e,project:t},n){let r=e[or(e,n)],i=r?.block;if(i?.type!==`song`)return``;let{showTitle:a,showBpm:o}=t.settings,s=t.assets[i.assetId],c=a?s?.name:``,l=``;return o&&s?.grid&&(l=`${Math.round(S(t,i,v(t,i).toMusic(n-r.start)))} BPM`),[c,l].filter(Boolean).join(`, `)}function lo({phase:e,remaining:t}){if(e===`in`)return`Adem in`;if(e===`out`)return`Adem uit`;if(e===`holdIn`||e===`holdOut`)return`Vasthouden`;if(e===`long`||e===`longIn`){let e=Math.ceil(t);return`Vasthouden, nog ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}return`Rust`}function uo(e){let t=new Uint8Array(e*e),n=e=>e-Math.floor(e);for(let r=0;r<t.length;r++){let i=n(r%e*.1031),a=n(Math.floor(r/e)*.1031),o=i*(a+33.33)+a*(i+33.33)+i*(i+33.33);t[r]=255*n((i+o+a+o)*(i+o))}return t}const P={wide:160,high:90,columns:8,rows:4},es=P.columns*P.rows,ts=`
// The columns go a little outside the screen. The rows are close together at the horizon.
const float FOG_WIDE = 1.12, FOG_HIGH = 2.2, FOG_NARROW = 0.55;
const float FOG_FAR = 320.0;
float fogDistance(float layer) { return 2.0 * (exp(layer * 5.0814) - 1.0); }
float fogLayer(float far) { return log(1.0 + far * 0.5) / 5.0814; }
`,ns=`${ts}
uniform highp sampler2D fogCells;
// From a direction in the world to the screen: to the right, up and ahead.
uniform mat3 fogCamera;
// x: one metre, y: the place of the horizon on the screen, z: 1.0 if the layer goes on after the last cell.
uniform vec3 fogUnit;
vec2 fogCell(vec2 at, float layer) {
  vec2 cells = vec2(${P.wide}.0, ${P.high}.0);
  vec2 place = clamp(at * cells, vec2(0.5), cells - 0.5) + cells * vec2(mod(layer, ${P.columns}.0), floor(layer / ${P.columns}.0));
  return textureLod(fogCells, place / (cells * vec2(${P.columns}.0, ${P.rows}.0)), 0.0).xy;
}
// x: the light that the mist gives. y: the part of the light behind it that comes through.
vec2 fogBefore(vec3 from, vec3 d, float far) {
  vec3 q = fogCamera * d;
  float z = max(q.z, 0.05), metres = far / fogUnit.x;
  float x = q.x / z / FOG_WIDE, y = q.y / z - fogUnit.y;
  y *= (FOG_HIGH + FOG_NARROW) / (FOG_HIGH * (abs(y) + FOG_NARROW));
  float layer = clamp(fogLayer(metres), 0.0, 1.0) * ${es}.0 - 1.0, first = floor(layer);
  vec2 at = vec2(x, y) * 0.5 + 0.5;
  vec2 a = first < 0.0 ? vec2(0.0, 1.0) : fogCell(at, first), b = fogCell(at, min(first + 1.0, ${es-1}.0));
  vec2 seen = mix(a, b, layer - first);
  float last = FOG_FAR * fogUnit.x;
  if (far > last && fogUnit.z > 0.5) {
    float rest = 1.0 - fogAmount(from + d * last, d, far - last);
    seen = vec2(seen.x + seen.y * (1.0 - rest), seen.y * rest);
  }
  return seen;
}
`;var rs=/* @__PURE__ */ e({FOG:()=>ic,NO_FOG:()=>ss,atHour:()=>ul,cloudRaysOf:()=>cc,cloudShapeOf:()=>uc,dayUnder:()=>nl,flashAt:()=>tl,fogAmount:()=>rc,fogOf:()=>ls,fogShapeOf:()=>cs,fogThere:()=>tc,gazeOf:()=>os,groundOf:()=>ds,hourOf:()=>rl,metreOf:()=>us,ownSunOf:()=>oc,realLightAt:()=>ol,riseOf:()=>as,sunAt:()=>dl,treeRaysOf:()=>lc,weatheredOf:()=>el,windOf:()=>ec});const is={valley:[2.3,.8,16],meadow:[1.3,.75,14],pines:[1.45,.7,7],brook:[1.35,.6,7],openSea:[3.1,2,20],reef:[1.9,1,6.5],coral:[1.75,1.15,5.5],grove:[1.6,.7,6],cloudSea:[3.6,1.2,24],starLake:[2.3,.8,22],peaks:[2.3,.8,22],hills:[2.1,.7,13],mountains:[2.3,.7,14],sea:[2.5,1.9,14],bamboo:[1.25,.5,4.5],clouds:[6.2,4,15],glow:[1,.45,4],lamps:[1,.45,4],stripes:[1,.45,4],seabed:[2,1.4,4.7],deep:[2,1.9,7],dots:[0,-4.5,14],dunes:[0,1.5,-4]};function as({image:e,height:t,waves:n}){let r=is[e];if(!r)return 0;let[i,a,o]=r,s=e===`sea`||e===`openSea`?Math.max(0,n-1)*1.5:0;return(t<1?(a-i)*(1-t):(o-i)*(t-1))+s}const os=({image:e,gaze:t})=>D(e,`gaze`)?t*.3:0,ss=[0,0,1,1];function cs(e,{level:t,blownFog:n,flow:r}){let{image:i,fog:a,fogDepth:o,fogBase:s,fogBreath:c,fogGround:l,fogUneven:u,fogPlumes:d}=e;if(!a||!D(i,`fog`))return null;let f=l?0:s;return{density:(l?.55/Math.sqrt(1+o):.045*(1+3/(1+o)))*a*a*(1-.92*c*(e=>e*e*(3-2*e))(t)),low:f,high:f+o,soft:Math.min(.3+.12*o,l?.15+.2*o:1/0),isGround:l,uneven:u,plumes:d,drift:n,clock:r}}function ls(e,t,n=us(e.image),r=ds(e.image)){let i=cs(e,{level:t,blownFog:[0,0],flow:0});if(!i)return ss;let{density:a,low:o,high:s,soft:c}=i,l=o-3*c*Math.max(0,1-o/(3*c));return[a/n,l*n+r,s*n+r,c*n]}const us=e=>T(e)?1:.35,ds=e=>e===`clouds`?2:0,ec=e=>[Math.sin(e*Math.PI/180),Math.cos(e*Math.PI/180)],tc=([e,t,n,r],i)=>e?e*(1/(1+Math.exp((t-i)/r))-1/(1+Math.exp((n-i)/r))):0,nc=e=>e>20?e:Math.log(1+Math.exp(e));function rc([e,t,n,r],i,a,o){if(!e)return 0;let s=e=>r*(nc((e-t)/r)-nc((e-n)/r)),c=Math.abs(a-i)<.05?i+.05:a;return 1-Math.exp(-e*o*(s(c)-s(i))/(c-i))}const ic=`
// The layer of mist: its density, its lower and upper side, and how soft these sides are.
uniform vec4 fog;
// How far the wind moved the clouds, and how strong the wind is.
uniform vec2 wind;
float softly(float x) { return x > 20.0 ? x : log(1.0 + exp(x)); }
float fogBelow(float y) { return fog.w * (softly((y - fog.y) / fog.w) - softly((y - fog.z) / fog.w)); }
// The part of the light that the mist takes away between two places, without its uneven shape.
float fogAmount(vec3 from, vec3 d, float far) {
  if (fog.x <= 0.0) return 0.0;
  float rise = d.y * far;
  if (abs(rise) < 0.05) rise = 0.05;
  return 1.0 - exp(-fog.x * far * (fogBelow(from.y + rise) - fogBelow(from.y)) / rise);
}
${ns}
// x: how wet the ground is, y: how many drops fall on the water, z: how much snow lies on the ground, w: how much light the falling rain or snow takes away for each metre.
uniform vec4 weathered;
// The part of the sunlight that rain or snow takes away in a landscape without a sky of its own.
uniform float overcast;
// The direction to the middle of the rainbow, and how bright it is.
uniform vec4 bow;
float weatherHash(vec2 p) {
  vec3 q = fract(vec3(mod(p, 1024.0).xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
// The rings that drops of rain make on the water: how much each ring changes the slope. "p" is in metres, and "pixel" is the size of one pixel on the water in metres.
vec2 rings(vec2 p, float time, float pixel) {
  vec2 sum = vec2(0.0);
  if (weathered.y <= 0.0 || pixel > 0.12) return sum;
  for (int i = 0; i < 4; i++) {
    // A ring that is smaller than a few pixels would give loose dots, so it goes away.
    float size = 0.46 + 0.13 * float(i), seen = smoothstep(0.24, 0.1, pixel / size);
    if (seen <= 0.0) continue;
    vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * p / size + float(i) * 17.3, cell = floor(q);
    float own = weatherHash(cell + float(i) * 71.0), t = time * (1.1 + 0.3 * own) + own * 37.0, turn = floor(t);
    // Each cell has a new drop at a new place, again and again.
    vec2 place = 0.3 + 0.4 * vec2(weatherHash(cell + turn * 3.7), weatherHash(cell + turn * 5.3 + 9.0));
    if (weatherHash(cell + turn * 1.9 + 50.0) > weathered.y) continue;
    vec2 d = fract(q) - place;
    float r = length(d), age = t - turn, front = age * 0.3;
    float wave = sin((r - front) * 40.0) * smoothstep(0.11, 0.0, abs(r - front)) * (1.0 - age) * smoothstep(0.02, 0.2, age);
    sum += transpose(mat2(0.8, 0.6, -0.6, 0.8)) * d / max(r, 0.04) * wave * seen;
    p = p.yx + 3.1;
  }
  return sum * 0.5;
}
// The share of a place that is under snow. "up" is 1.0 for flat land, and "uneven" is a random number from 0 to 1.
float snowOn(float up, float uneven) {
  return weathered.z <= 0.0 ? 0.0 : smoothstep(0.0, 0.3, weathered.z * 1.5 - uneven - (1.0 - up) * 0.9);
}
vec3 spectrum(float t) {
  // From violet (0) to red (1).
  vec3 x = (vec3(t) - vec3(0.88, 0.57, 0.22)) / vec3(0.42, 0.36, 0.33);
  vec3 c = exp(-x * x * 1.9) * vec3(1.0, 0.86, 0.95);
  c.r += 0.4 * exp(-power(abs(t - 0.02) / 0.13, 2.0));
  // Without the part that all colors share, the colors are clearer.
  c = max(c - 0.55 * min(c.r, min(c.g, c.b)), 0.0);
  return c * smoothstep(-0.02, 0.12, t) * smoothstep(1.06, 0.92, t);
}
// The rainbow is a part of a circle around the point opposite the sun. It is in the air before things that are far away.
vec3 rainbow(vec3 color, vec3 d, float far) {
  if (bow.w <= 0.0) return color;
  float angle = degrees(acos(clamp(dot(d, bow.xyz), -1.0, 1.0)));
  if (angle > 58.0) return color;
  float t = (angle - 39.4) / 3.4, u = (55.0 - angle) / 5.0;
  // A very bright rainbow has a second one around it, with the colors in the opposite order.
  float second = smoothstep(0.6, 1.0, bow.w) * 0.45;
  vec3 light = spectrum(t) + spectrum(u) * second;
  // The sky inside the bow is a little lighter, and between the two bows it is darker.
  float inside = smoothstep(41.0, 37.0, angle) * smoothstep(0.0, 40.0, angle) * 0.07, between = smoothstep(42.8, 44.5, angle) * smoothstep(51.0, 48.5, angle) * second * 0.2;
  float before = (1.0 - exp(-far * far / 90000.0)) * smoothstep(-0.16, 0.02, d.y + 0.05) * bow.w;
  float bright = 0.16 + 0.5 * dot(color, vec3(0.3, 0.5, 0.2));
  return color * (1.0 - before * (between + 0.22 * max(max(light.r, light.g), light.b))) + bright * before * (light * vec3(0.85, 0.62, 0.95) + inside);
}
`,ac=[[0,[.62,.24,.08,.03,.05,.13,.46,.24,.15,.62]],[4,[.88,.46,.2,.034,.07,.18,.5,.33,.23,.76]],[11,[1,.72,.44,.04,.095,.23,.46,.41,.38,.9]],[22,[1,.88,.71,.044,.11,.26,.39,.44,.47,1]],[36,[1,1,1,.045,.115,.27,.36,.44,.5,1]],[80,[1,1,1,.045,.115,.27,.36,.44,.5,1]]];function oc(e){let{image:t,sunHigh:n,sunWay:r,time:i}=e;if(n===null||!D(t,`sun`))return null;let a=n*Math.PI/180,o=r*Math.PI/180,[s,c,l]=cl(ac,i===null?n:80),u=s.map((e,t)=>ll(e,c[t],l)),d=u.slice(0,3),f=u.slice(3,6),p=u.slice(6,9),m=(e,t)=>e.map((e,n)=>e*t(n)),h=e=>(f[e]/sc.zenith[e]+p[e]/sc.horizon[e])/2;return{place:[Math.sin(o)*Math.cos(a),Math.max(.004,Math.sin(a)),-Math.cos(o)*Math.cos(a)],tint:d,dim:u[9],air:{sunColor:m([1,.9,.72],e=>d[e]),zenith:f,horizon:p},direct:m([1.42,1.3,1.12],e=>d[e]),above:m([.38,.47,.62],h),below:m([.19,.225,.28],h)}}const sc={zenith:[.045,.115,.27],horizon:[.36,.44,.5]},cc=({image:e,cloudRays:t},n)=>n&&D(e,`sun`)?t*Math.min(1,n.amount*5)*Math.min(1,(1-n.amount)*4+.12):0,lc=e=>D(e.image,`trees`)?e.treeRays*(1-el(e).overcast):0;function uc(e,{blownClouds:t,flow:n}){let{image:r,cloudDepth:i,cloudUneven:a,cloudDark:o,cloudSize:s,cloudHigh:c}=e,l=e.clouds??(T(r)&&e.sunHigh!==null&&D(r,`sun`)?r===`cloudSea`?0:.3:null);return l===null||!D(r,`clouds`)?null:{high:c*1e3,deep:250+2600*i*i+500*i,amount:l,uneven:a,size:s,bright:1-.72*o*(.35+.65*l),drift:t,clock:n,flash:tl(e.thunder,n)}}const dc=-13*Math.PI/180;function el(e){let{image:t,weather:n,weatherAmount:r,snowCover:i,rainbow:a,rainbowWay:o}=e,s=D(t,`weather`)?r:0,c=n===`rain`?s:0,l=n===`snow`?s:0,u=o*Math.PI/180;return{effect:[Math.min(1,c*1.6),Math.min(1,.18+.4*c)*+(c>0),D(t,`snowCover`)?i:0,.0011*c**1.4+.0016*l**1.4],overcast:D(t,`clouds`)?0:Math.min(.9,c*1.1+l*.7),bow:[Math.sin(u)*Math.cos(dc),Math.sin(dc),-Math.cos(u)*Math.cos(dc),D(t,`weather`)?a:0]}}function tl(e,t){let n=Math.floor(t/7),r=e=>Math.abs(Math.sin(n*12.9898+e*78.233)*43758.5453)%1,i=t-n*7-.5-4*r(1);return r(2)>.25+.75*e||i<0||!e?{light:0,turn:0}:{light:(.45+.55*e)*(1-Math.exp(-i*14))*Math.exp(-i*2.6),turn:(r(3)-.5)*1.5}}const nl=e=>e?1-.55*e.amount**2*(1.25-e.bright)+.22*e.flash.light:1;function rl({image:e,time:t,timeEnd:n},{progress:r}){return t===null||!D(e,`time`)?null:n===null?t:(t+(n<t?n+24-t:n-t)*r)%24}const il=[[0,`night`],[4.8,`night`],[6.2,`ember`],[7.2,`coral`],[8.8,`lagoon`],[17.5,`lagoon`],[19.8,`dusk`],[21,`cosmos`],[22.3,`night`],[24,`night`]],al=[[0,[.12,.18,.34,1,1,1,1,1,1]],[4.8,[.12,.18,.34,1,1,1,1,1,1]],[6.2,[.66,.46,.4,2,1.02,.55,.62,.7,1.15]],[7.3,[.95,.76,.64,1.5,1.05,.78,.82,.92,1.12]],[9,[1,1,1,1,1,1,1,1,1]],[17,[1,1,1,1,1,1,1,1,1]],[19.4,[.82,.56,.44,1.9,.98,.52,.62,.66,1.05]],[20.8,[.36,.27,.42,1.7,.8,.7,.5,.55,1]],[22.3,[.12,.18,.34,1,1,1,1,1,1]],[24,[.12,.18,.34,1,1,1,1,1,1]]];function ol(e){let[t,n,r]=cl(al,e);return t.map((e,t)=>ll(e,n[t],r))}const sl=[[0,[-.3,.34,.9]],[4.4,[-.3,.2,.93]],[5.2,[-.3,-.08,.95]],[5.4,[-.3,-.08,.95]],[6.5,[-.28,.1,.95]],[9.5,[-.55,.42,.75]],[13,[-.1,.75,.65]],[17,[.35,.36,.88]],[19.6,[.3,.1,.95]],[20.7,[.3,-.08,.95]],[20.9,[-.3,-.08,.95]],[22.5,[-.3,.25,.92]],[24,[-.3,.34,.9]]];function cl(e,t){let n=Math.max(1,e.findIndex(([e])=>e>=t)),[[r,i],[a,o]]=[e[n-1],e[n]];return[i,o,Math.min(1,Math.max(0,(t-r)/(a-r)))]}const ll=(e,t,n)=>e+(t-e)*n;function ul(e,t){let[n,r,i]=cl(il,e),a=t(n),o=t(r);return a.map((e,t)=>ll(e,o[t],i))}function dl(e){let[t,n,r]=cl(sl,e),i=t.map((e,t)=>ll(e,n[t],r)),a=e<12?(5.4-e)/.8:(e-20.8)/1.4;return{sun:i,share:Math.min(1,Math.max(0,(i[1]+.03)*9)),night:Math.min(1,Math.max(0,a))}}const F={columns:54,rows:62,vertices:63},I=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;
// 0: hills, 1: mountains, 2: sea, 3: sphere, 4: bamboo, 5: clouds, 6: striped mushrooms, 7: red mushrooms, 8: mushrooms at night,
// 9: globe of dots, 10: jellyfish, 11: seabed, 12: abstract world under water,
// 13: sky with stars, 14: journey between the stars,
// 15: globes to go through, 16: soap bubbles, 17: real jellyfish, 18: jellyfish that give light, 19: loose particles,
// 20: ball with beams of light, 21: field of these balls.
uniform int kind;
// The breath (0 to 1), the loudness of the music and a clock.
uniform float level, energy, flow;
// The height of the camera (0 to 1). The user sets how much it follows the breath.
uniform float lift;
// The position of the camera on its route.
uniform float route;
// How far the camera went compared with a shape that has its own speed.
uniform float trip;
// 1.0 for the image, and -1.0 for the mirror image in the water.
uniform float mirror;
uniform vec3 sun, sunColor, zenith, horizon;
uniform float night, haze;
uniform vec3 colors[4];
// The number of particles. 1.0 is normal.
uniform float particles;
// For the sphere in front of another image: the height of its middle, its size, and its share. As the background: 0, its size, and 0.
uniform vec3 ahead;
// The size of the dots, and 1.0 if all dots have the same size.
uniform vec2 dots;
// The number of the shape itself. "kind" is the landscape around it.
uniform int self;
// 0.0, or the size of the shapes if the camera goes through a field of them.
uniform float travel;
// How far the user moved the camera up, and the angle that it looks up.
uniform vec2 camera;
// The strength of the waves. 1.0 is normal.
uniform float waveSize;
// The time of the waves. They have their own speed.
uniform float tide;

const float FOCUS = 1.35;
// pow() with a number below 0 has no result, and some graphics cards then draw a black dot.
// Rounding can put a value just below 0, so these shaders use only this function.
float power(float x, float y) { return pow(max(x, 0.0), y); }
vec3 power(vec3 x, vec3 y) { return pow(max(x, 0.0), y); }

float hash(vec2 p) {
  p = mod(p, 256.0);
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
float fbm(vec2 p) {
  float sum = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += noise(p) * a;
    p = TURN * p * 2.03 + 17.3;
    a *= 0.5;
  }
  return sum;
}

// The route has bends. The two waves together give straight parts, wide bends and sharper bends.
// xy: how often the waves come. zw: how wide they are. The slow images have shorter bends.
vec4 bends() { return kind < 4 || kind == 5 || kind > 13 ? vec4(0.043, 0.097, 6.2, 2.9) : vec4(0.083, 0.19, 3.3, 1.5); }
float road(float z) { vec4 b = bends(); return sin(z * b.x) * b.z + sin(z * b.y + 1.0) * b.w; }

// Rocks on the seabed. The route stays free.
float rocks(vec2 p) {
  float r = noise(p * 0.19 + 5.0) * 0.65 + noise(TURN * p * 0.46 + 31.0) * 0.35;
  return smoothstep(0.52, 0.8, r) * smoothstep(1.6, 5.0, abs(p.x - road(p.y)));
}

// Between the stars, the route also goes up and down.
float climb(float z) { return 4.0 * sin(z * 0.037) + 1.8 * sin(z * 0.081 + 2.0); }

// The height of the land. The water is at height 0.
float land(vec2 p) {
  float h;
  if (kind == 6) return 0.0;
  if (kind == 11) {
    float r = rocks(p);
    return noise(p * 0.11) * 0.9 + noise(p * 0.33 + 8.0) * 0.25 + r * (1.2 + 1.7 * noise(p * 0.4 + 60.0)) + r * (noise(p * 1.3) * 0.7 + noise(p * 2.9) * 0.25);
  }
  if (kind == 12) {
    h = noise(p * 0.1 + 4.0) * 4.6 + noise(TURN * p * 0.24 + 9.0) * 1.5;
    return h * (0.3 + 0.7 * smoothstep(1.0, 11.0, abs(p.x - road(p.y))));
  }
  if (kind == 4 || kind > 6) {
    float away = abs(p.x - road(p.y));
    return smoothstep(0.8, 6.0, away) * (0.25 + 0.7 * noise(p * 0.3)) + noise(p * 1.3) * 0.07;
  }
  if (kind == 5) {
    // Steep rocks with a flat top.
    float a = noise(p * 0.052 + 3.0), b = noise(TURN * p * 0.12 + 20.0);
    float rock = smoothstep(0.5, 0.78, a * 0.7 + b * 0.3);
    float cracks = 1.0 - abs(noise(p * 0.33 + 60.0) * 2.0 - 1.0);
    h = 0.4 + a * 2.2 + rock * (1.6 + 4.6 * b + 1.6 * cracks * cracks) + noise(p * 0.6) * 0.9 * (0.3 + rock) + noise(p * 1.5) * 0.35;
    return h * smoothstep(3.0, 20.0, abs(p.x - road(p.y)));
  }
  if (kind == 0) {
    h = noise(p * 0.065) * 5.6 + noise(TURN * p * 0.15 + 9.0) * 2.4 + noise(p * 0.42) * 0.5 + noise(p * 1.1) * 0.12;
  } else {
    float a = 7.6, weight = 1.0;
    vec2 q = p * 0.055;
    h = 0.0;
    for (int i = 0; i < 6; i++) {
      float r = 1.0 - abs(noise(q) * 2.0 - 1.0);
      r *= r * weight;
      weight = clamp(r * 1.7, 0.0, 1.0);
      h += r * a;
      a *= 0.48;
      q = TURN * q * 2.07 + 5.1;
    }
  }
  float side = abs(p.x - road(p.y)) + (noise(p * 0.22 + 40.0) - 0.5) * 5.0;
  float valley = kind == 0 ? smoothstep(1.5, 17.0, side) : smoothstep(2.0, 24.0, side);
  return -0.45 + valley * (h + 0.75);
}

// Waves with sharp tops. Each wave pulls the next smaller waves with it.
float waves(vec2 p, int count) {
  float a = 1.0, f = 1.0, speed = 1.5, sum = 0.0, total = 0.0, turn = 0.0;
  p *= 0.32;
  for (int i = 0; i < count; i++) {
    vec2 d = vec2(sin(turn), cos(turn));
    float x = dot(d, p) * f + tide * speed;
    float v = exp(sin(x) - 1.0);
    p -= d * v * cos(x) * a * 0.3;
    sum += v * a;
    total += a;
    a *= 0.81;
    f *= 1.19;
    speed *= 1.07;
    turn += 1232.399963;
  }
  return sum / total;
}
float seaHeight(vec2 p, int count) { return (waves(p, count) - 0.45) * (1.9 + 1.5 * level) * waveSize; }

// The normal height of the camera, without the breath.
float standing(float z) {
  return kind == 14 ? climb(z) : kind > 10 ? 2.0 : kind == 0 ? 2.1 : kind == 1 ? 2.3 : kind == 4 ? 1.25 : kind == 5 ? 6.2 : kind > 5 ? 1.0 : 2.5;
}
vec3 eye() {
  return vec3(road(route), standing(route) + (kind > 10 ? 0.9 : 0.55) * lift + camera.x, route);
}
// The camera looks a little into the next bend.
float yaw() {
  vec4 b = bends();
  float z = route + 1.5;
  return atan(cos(z * b.x) * b.x * b.z + cos(z * b.y + 1.0) * b.y * b.w);
}
// The camera looks a little down, or up to high things.
float usualPitch() {
  if (kind == 13) return -0.24 - 0.12 * lift;
  if (kind == 14) return -atan(cos(route * 0.037) * 0.148 + cos(route * 0.081 + 2.0) * 0.146);
  return kind == 11 ? 0.13 : kind == 12 || kind > 14 ? 0.0 : kind == 4 ? -0.13 : kind == 5 ? 0.12 : kind > 5 ? -0.13 : 0.045;
}
float pitch() { return usualPitch() - camera.y; }

// The place as the camera sees it: right, up and forward.
vec3 inView(vec3 p) {
  vec3 d = p - eye();
  float s = sin(yaw()), c = cos(yaw());
  d = vec3(d.x * c - d.z * s, d.y, d.x * s + d.z * c);
  return vec3(d.x, d.y * cos(pitch()) + d.z * sin(pitch()), d.z * cos(pitch()) - d.y * sin(pitch()));
}
vec4 project(vec3 p) {
  vec3 d = inView(p);
  return vec4(d.x * FOCUS * size.y / size.x, d.y * FOCUS, 160.0 * (d.z - 0.1) / 159.9 * 2.0 - d.z, d.z);
}
// The direction of a pixel. "at" goes from -1 to 1.
vec3 direction(vec2 at) {
  vec3 d = vec3(at.x * size.x / size.y / FOCUS, at.y / FOCUS, 1.0);
  d = vec3(d.x, d.y * cos(pitch()) - d.z * sin(pitch()), d.z * cos(pitch()) + d.y * sin(pitch()));
  float s = sin(yaw()), c = cos(yaw());
  return normalize(vec3(d.x * c + d.z * s, d.y, d.z * c - d.x * s));
}

// The sky with the clouds of the user, and the part of the sunlight that comes through them. "domed" is 1.0 if there is such a sky.
uniform float domed;
uniform highp sampler2D dome, cloudShade;
uniform vec4 cloudMap;
vec4 domeAt(vec3 d, float blur) {
  float high = asin(clamp(d.y, -1.0, 1.0)) * 57.29578, turn = atan(d.x, d.z) * 57.29578;
  vec4 c = textureLod(dome, vec2((turn + 93.0) / 186.0, clamp((high + 3.0) / 73.0, 0.004, 0.996)), blur);
  return vec4(c.rgb * c.rgb * 3.0, c.a);
}
${ic}
float clouded(vec2 p) { return domed > 0.5 ? textureLod(cloudShade, p * cloudMap.xy + cloudMap.zw, 0.0).r : 1.0 - overcast; }
// Without the clouds and the sun itself. The mist in the distance has this color.
vec3 air(vec3 d) {
  if (domed > 0.5) return domeAt(vec3(d.x, max(d.y, 0.05), d.z), 5.0).rgb;
  vec3 color = mix(horizon, zenith, 1.0 - exp(-max(d.y, 0.0) * 3.2));
  float s = max(dot(d, sun), 0.0);
  return color + sunColor * (power(s, 5.0) * 0.12 + power(s, 40.0) * 0.3) * (0.6 + 0.7 * level);
}
vec3 sky(vec3 d) {
  vec4 open = domed > 0.5 ? domeAt(d, 0.0) : vec4(1.0);
  vec3 color = domed > 0.5 ? open.rgb : air(d);
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.16);
    float n = fbm(p * 0.75 + vec2(flow * 0.012, 3.0));
    float cover = (1.0 - domed) * smoothstep(0.46, 0.8, n) * smoothstep(0.0, 0.16, d.y);
    float thick = smoothstep(0.5, 0.95, fbm(p * 0.75 + sun.xz * 0.16 + vec2(flow * 0.012, 3.0)));
    float s = max(dot(d, sun), 0.0);
    vec3 cloud = mix(horizon * 1.1 + sunColor * (0.22 + 0.5 * power(s, 8.0)), mix(zenith, horizon, 0.45), thick * 0.75);
    if (night > 0.0) {
      vec2 q = d.xy / (d.z + 0.6) * 95.0;
      vec2 cell = floor(q);
      float star = hash(cell + 11.0);
      vec2 place = fract(q) - 0.5 - 0.5 * (vec2(hash(cell + 31.0), hash(cell + 57.0)) - 0.5);
      color += open.a * night * step(0.93, star) * smoothstep(0.13, 0.0, length(place)) * (star - 0.9) * 9.0 * smoothstep(0.02, 0.3, d.y) * vec3(0.8, 0.9, 1.0);
    }
    float disk = night > 0.0 ? smoothstep(0.99925, 0.99945, s) : smoothstep(0.9993, 0.9997, s);
    color += open.a * sunColor * disk * (night > 0.0 ? 1.1 : 3.0);
    color = mix(color, cloud, cover * 0.72);
  }
  return color;
}
// The layer of mist that the user adds. In the dark it is a little lighter than the air.
vec3 foggy(vec3 color, vec3 d, float far) {
  if (weathered.w > 0.0) color = mix(color, air(normalize(vec3(d.x, 0.12 + 0.6 * max(d.y, 0.0), d.z))), 1.0 - exp(-weathered.w * min(far, 300.0 / max(d.y, 0.3)) / 0.35));
  color = rainbow(color, vec3(d.xy, -d.z), far / 0.35);
  if (fog.x <= 0.0) return color;
  vec3 light = air(normalize(vec3(d.x, 0.06 + 0.3 * max(d.y, 0.0), d.z)));
  vec2 seen = fogBefore(eye(), d, far);
  return color * seen.y + (light * 0.95 + 0.012) * seen.x;
}
// The breath opens the mist.
vec3 mist(vec3 color, vec3 d, float far) {
  float x = far * haze * (1.25 - 0.5 * level);
  color = mix(color, air(vec3(d.x, max(d.y, 0.02), d.z)), 1.0 - exp(-x * sqrt(x)));
  return foggy(color, d, far);
}
// The part of a mirror image that you see through the mist between the camera and the water. The water below it already has this mist.
float mirrorSeen(vec3 place) {
  if (fog.x <= 0.0) return 1.0;
  vec3 way = vec3(place.x, -place.y, place.z) - eye();
  float far = length(way);
  return fogBefore(eye(), way / far, far * eye().y / max(eye().y + place.y, 0.01)).y;
}
`,L=`
uniform highp sampler2D depths;
// 1.0 if the distances of the landscape are known.
uniform float hiding;
float visible(vec2 place, float z) {
  float clear = 1.0 - fogAmount(eye(), direction(place * 2.0 - 1.0), z);
  if (hiding < 0.5) return clear;
  float far = 0.1 / max(1.0 - textureLod(depths, place, 0.0).r * 0.999375, 0.00001);
  return clear * smoothstep(-0.2, 0.2, far - z);
}
// The lowest and the highest place for a shape in the landscape.
float inside(vec2 p, float y, float room) {
  float low = kind > 12 ? -1000.0 : kind == 2 ? seaHeight(p, 5) : max(land(p), 0.0);
  y = max(y, low + room);
  return kind == 11 ? min(y, 5.9 - room) : y;
}
`,R=`${I}
// Converts light into a color for the screen. A little noise prevents bands.
vec4 shown(vec3 light) {
  vec3 x = max(light, 0.0) * 0.95;
  x = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  return vec4(power(x, vec3(1.0 / 2.2)) + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}
`,z=`#version 300 es
out vec2 at;
void main() {
  at = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(at, 0.0, 1.0);
}`,eu=`${R}
in vec2 at;
out vec4 result;
void main() {
  if (kind == 3 || kind == 9 || kind > 14) {
    // A dark room with a soft light around the sphere.
    float r = length(at * vec2(size.x / size.y, 1.0));
    vec3 dark = power(colors[2], vec3(2.2)) * 0.07;
    vec3 glow = power(mix(colors[1], colors[2], 0.4), vec3(2.2));
    float wide = 0.42 + 0.4 * level;
    vec3 color = dark * (1.25 - 0.35 * r) + glow * (0.05 + 0.2 * level) * exp(-r * r / (wide * wide));
    result = shown(color);
    return;
  }
  if (kind == 4 || kind > 5) {
    vec3 d = direction(at);
    vec3 color = air(vec3(d.x, max(d.y, 0.0), d.z));
    if (kind == 8) {
      // Dark hills in the mist.
      float hill = 0.1 + 0.16 * fbm(vec2(atan(d.x, d.z) * 3.0, 4.0));
      color = mix(color, mix(zenith, horizon, 0.35), smoothstep(hill + 0.01, hill - 0.03, d.y) * 0.6);
    }
    result = shown(foggy(color, d, 300.0));
    return;
  }
  vec3 d = direction(at);
  result = shown(foggy(sky(d), d, 300.0));
}`,tu=`${I}
out vec3 place;
out vec3 normal;
out float shade;
float height(vec2 p) { return kind == 2 ? seaHeight(p, 10) : land(p); }
void main() {
  float i = float(gl_VertexID % 321 - 160);
  float row = float(gl_VertexID / 321);
  // The points stay at the same place in the world when the camera moves.
  float outside = max(abs(i) - 100.0, 0.0);
  float x = i * 0.16 + sign(i) * outside * outside * 0.03;
  float z = (floor(route / 0.3) + row) * 0.3;
  float h = height(vec2(x, z));
  shade = 1.0;
  if (kind == 2) {
    normal = vec3(0.0, 1.0, 0.0);
  } else {
    float e = 0.12;
    normal = vec3(h - land(vec2(x + e, z)), e, h - land(vec2(x, z + e)));
    // Look for higher land in the direction of the sun.
    vec2 way = sun.xz / max(length(sun.xz), 0.001);
    float rise = sun.y / max(length(sun.xz), 0.001);
    float t = 0.5;
    for (int k = 0; k < 7; k++) {
      shade = min(shade, 0.5 + 2.2 * (h + 0.05 + rise * t - land(vec2(x, z) + way * t)) / t);
      t *= 1.7;
    }
    shade = clamp(shade, 0.0, 1.0);
  }
  place = vec3(x, h, z);
  gl_Position = project(vec3(x, h * mirror, z));
}`,nu=`${R}
in vec3 place;
in vec3 normal;
in float shade;
out vec4 result;

vec3 sea(vec3 d, float far) {
  float e = 0.012 + far * 0.0012;
  float h = seaHeight(place.xz, 16);
  vec3 n = normalize(vec3(h - seaHeight(place.xz + vec2(e, 0), 16), e, h - seaHeight(place.xz + vec2(0, e), 16)));
  n = normalize(mix(n, vec3(0, 1, 0), 0.85 * min(1.0, sqrt(far * 0.009))));
  vec2 drops = rings(place.xz / 0.35, flow, max(length(dFdx(place.xz)), length(dFdy(place.xz))) / 0.35);
  n = normalize(n - vec3(drops.x, 0.0, drops.y));
  float facing = max(dot(n, -d), 0.0);
  float mirrorPart = 0.03 + 0.97 * power(1.0 - facing, 5.0);
  vec3 r = reflect(d, n);
  r.y = abs(r.y);
  vec3 deep = mix(horizon, zenith, 0.6) * vec3(0.05, 0.13, 0.16) + sunColor * vec3(0.0, 0.02, 0.022);
  // Light goes through the tops of the waves.
  float top = smoothstep(0.1, 1.5, place.y);
  vec3 through = (horizon * vec3(0.1, 0.3, 0.28) + sunColor * vec3(0.03, 0.1, 0.09)) * top;
  vec3 color = mix(deep + through, air(r), mirrorPart);
  color += clouded(place.xz) * sunColor * power(max(dot(r, sun), 0.0), 420.0) * 3.0;
  float foam = smoothstep(0.62, 1.0, waves(place.xz, 16) + 0.12 * noise(place.xz * 5.0)) * (1.0 - smoothstep(10.0, 40.0, far));
  return mix(color, horizon * 0.7 + sunColor * 0.3, foam * 0.5 * min(waveSize, 1.0));
}

void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  if (kind == 2) {
    result = shown(mist(sea(d, far), d, far * 0.8));
    return;
  }
  // The mirror image shows only the land above the water, and the image shows no land below the water.
  if (place.y < 0.0) discard;
  // Small bumps give detail between the points of the net.
  vec2 p = place.xz;
  float near = 1.0 / (1.0 + far * 0.09);
  float e = 0.03;
  float b0 = noise(p * 2.6) * 0.09 + noise(p * 8.0) * 0.03;
  vec2 bump = vec2(noise((p + vec2(e, 0)) * 2.6) * 0.09 + noise((p + vec2(e, 0)) * 8.0) * 0.03, noise((p + vec2(0, e)) * 2.6) * 0.09 + noise((p + vec2(0, e)) * 8.0) * 0.03);
  vec3 n = normalize(normalize(normal) + vec3(b0 - bump.x, 0.0, b0 - bump.y) / e * near * (kind == 1 ? 1.3 : 0.7));
  float flat_ = normalize(normal).y;
  float broad = noise(p * 0.35 + 3.0), fine = noise(p * 3.1), grain = mix(0.5, noise(p * 11.0), near);
  vec3 color;
  if (kind > 3) {
    if (kind == 5) {
      float layers = noise(vec2(place.y * 3.4 + broad * 2.0, broad * 4.0));
      vec3 rock = mix(vec3(0.1, 0.085, 0.07), vec3(0.3, 0.25, 0.19), layers * 0.65 + fine * 0.35) * (0.7 + 0.6 * grain);
      vec3 wood = mix(vec3(0.02, 0.035, 0.014), vec3(0.075, 0.085, 0.025), fine) * (0.5 + grain);
      color = mix(rock, wood, smoothstep(0.5, 0.75, flat_ + (fine - 0.5) * 0.3));
    } else if (kind == 4) {
      // Dry leaves on sand, and moss next to the path.
      float leaves = noise(p * vec2(17.0, 11.0)) * 0.6 + noise(TURN * p * 29.0) * 0.4;
      color = mix(vec3(0.16, 0.12, 0.07), vec3(0.34, 0.27, 0.15), leaves * (0.4 + near)) * (0.8 + 0.4 * fine);
      float side = abs(p.x - road(p.y));
      color = mix(color, mix(vec3(0.03, 0.055, 0.02), vec3(0.08, 0.1, 0.03), fine) * (0.6 + 0.8 * leaves), smoothstep(0.9, 2.4, side + broad));
      // Spots of sun move over the path.
      color *= 1.0 + 1.6 * level * smoothstep(0.55, 0.8, noise(p * 0.9 + vec2(flow * 0.05, 0.0)));
    } else {
      color = power(colors[kind == 7 ? 1 : 2], vec3(2.2)) * (kind == 7 ? 0.09 : 0.16) * (0.5 + grain);
    }
  } else if (kind == 0) {
    color = mix(vec3(0.045, 0.105, 0.02), vec3(0.17, 0.2, 0.045), broad * 0.75 + fine * 0.25);
    color = mix(color, vec3(0.22, 0.16, 0.075), smoothstep(0.55, 0.9, noise(p * 0.8 + 30.0)) * 0.35);
    color *= 0.72 + 0.56 * grain;
    color = mix(color, vec3(0.17, 0.14, 0.11) * (0.7 + 0.6 * fine), smoothstep(0.78, 0.6, flat_));
  } else {
    float layers = noise(vec2(place.y * 2.4 + broad * 3.0, broad * 4.0));
    color = mix(vec3(0.09, 0.08, 0.075), vec3(0.24, 0.215, 0.19), layers * 0.6 + fine * 0.4) * (0.75 + 0.5 * grain);
    vec3 grass = mix(vec3(0.05, 0.09, 0.025), vec3(0.13, 0.15, 0.05), fine);
    color = mix(color, grass, smoothstep(3.4, 1.6, place.y + broad * 1.6) * smoothstep(0.6, 0.8, flat_));
    float snow = smoothstep(4.6, 6.4, place.y + (fine - 0.5) * 1.6 + broad * 1.8) * smoothstep(0.42, 0.62, flat_ + (grain - 0.5) * 0.15);
    color = mix(color, vec3(0.78, 0.83, 0.9), snow);
  }
  if (kind < 2) color = mix(vec3(0.15, 0.125, 0.09) * (0.8 + 0.4 * grain), color, smoothstep(0.02, 0.35, place.y + (fine - 0.5) * 0.2));
  color *= 1.0 - 0.4 * weathered.x;
  color = mix(color, vec3(0.78, 0.83, 0.9), snowOn(flat_, 0.45 * noise(TURN * p * 0.6 + 7.0) + 0.3 * noise(TURN * TURN * p * 1.7) + 0.25 * fine) * (kind < 2 ? smoothstep(0.03, 0.2, place.y) : 1.0));
  float shade_ = shade * clouded(p);
  float direct = max(dot(n, sun), 0.0) * shade_;
  vec3 above = mix(horizon, zenith, 0.5);
  vec3 light = sunColor * direct * 2.6 + above * (0.42 + 0.5 * n.y) * (0.65 + 0.35 * shade) + horizon * 0.14 * (1.0 - n.y);
  // A thin edge of light when the sun is behind the land.
  light += sunColor * power(1.0 - max(dot(n, -d), 0.0), 4.0) * max(dot(d, sun), 0.0) * 0.6 * shade_;
  color = mist(color * light, d, far);
  result = shown(color);
  if (mirror < 0.0) {
    // The water shows less of the land when you look down into it.
    result.a = (0.3 + 0.55 * power(1.0 - clamp(place.y / far * 1.6, 0.0, 1.0), 3.0)) * mirrorSeen(place);
  }
}`,ru=`${I}
out vec3 place;
void main() {
  vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2);
  place = vec3((p.x - 0.5) * 300.0, 0.0, route - 1.0 + p.y * 150.0);
  gl_Position = project(place);
}`,iu=`${R}
in vec3 place;
out vec4 result;
float ripple(vec2 p) { return noise(p * vec2(1.6, 2.6) + vec2(tide * 0.3, tide * 0.45)) * 0.6 + noise(p * vec2(4.1, 6.3) - vec2(tide * 0.5, -tide * 0.4)) * 0.25; }
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  float e = 0.05;
  float h = ripple(place.xz);
  vec2 slope = vec2(h - ripple(place.xz + vec2(e, 0)), h - ripple(place.xz + vec2(0, e))) / e * waveSize - 3.0 * rings(place.xz / 0.35, flow, max(length(dFdx(place.xz)), length(dFdy(place.xz))) / 0.35);
  vec3 n = normalize(vec3(slope.x, 1.0 / (0.07 / (1.0 + far * 0.12)), slope.y));
  float mirrorPart = 0.04 + 0.96 * power(1.0 - max(dot(n, -d), 0.0), 5.0);
  vec3 r = reflect(d, n);
  r.y = abs(r.y);
  vec3 deep = mix(horizon, zenith, 0.5) * vec3(0.06, 0.12, 0.13);
  vec3 color = mix(deep, sky(r), clamp(mirrorPart * 1.15, 0.0, 1.0)) + clouded(place.xz) * sunColor * power(max(dot(r, sun), 0.0), 500.0) * 2.0;
  result = shown(mist(color, d, far));
}`,au=`${I}
out vec3 place;
out vec3 normal;
out float inside;
out float tint;
void main() {
  vec2 cell = vec2(gl_InstanceID % ${F.columns} - ${F.columns/2}, float(gl_InstanceID / ${F.columns}) + floor(route / 1.05));
  vec2 p = (cell + 0.9 * vec2(hash(cell + 3.0), hash(cell + 91.0))) * vec2(1.15, 1.05);
  float h = land(p);
  float wood = noise(p * 0.13 + 70.0);
  float highest = kind == 0 ? 5.2 : kind == 5 ? 9.0 : 3.4;
  float grows = step(hash(cell + 44.0), smoothstep(0.42, 0.62, wood)) * step(kind == 5 ? 2.5 : 0.35, h) * step(h, highest);
  float tall = (0.55 + 0.75 * hash(cell + 17.0)) * (kind == 0 ? 1.0 : kind == 5 ? 0.85 : 0.72) * grows;
  // Three cones on top of each other, with seven sides each.
  int tier = gl_VertexID / 21, corner = gl_VertexID % 3, part = (gl_VertexID % 21) / 3;
  float low = 0.12 + float(tier) * 0.25;
  float high = tier == 2 ? 1.0 : low + 0.46;
  float wide = 0.27 - float(tier) * 0.065;
  float angle = (float(part) + (corner == 2 ? 1.0 : 0.0)) * 6.28318 / 7.0 + hash(cell + 5.0) * 6.0;
  vec2 around = vec2(cos(angle), sin(angle));
  vec3 v = corner == 0 ? vec3(0.0, high, 0.0) : vec3(around.x * wide, low, around.y * wide);
  float middle = (float(part) + 0.5) * 6.28318 / 7.0 + hash(cell + 5.0) * 6.0;
  normal = normalize(vec3(corner == 0 ? cos(middle) : around.x, 0.45, corner == 0 ? sin(middle) : around.y));
  inside = corner == 0 ? 0.55 + 0.2 * float(tier) : 1.0;
  tint = hash(cell + 8.0);
  // The tops move a little in the wind.
  v.x += sin(flow * 0.9 + p.x + p.y * 0.6) * 0.02 * wind.y * v.y * v.y;
  place = vec3(p.x, h - 0.05, p.y) + v * tall;
  gl_Position = project(vec3(place.x, place.y * mirror, place.z));
}`,ou=`${R}
in vec3 place;
in vec3 normal;
in float inside;
in float tint;
out vec4 result;
void main() {
  if (place.y < 0.0) discard;
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 n = normalize(normal);
  float needles = mix(0.5, noise(vec2(atan(n.z, n.x) * 9.0, place.y * 26.0)), 1.0 / (1.0 + far * 0.12));
  vec3 color = mix(vec3(0.018, 0.045, 0.018), vec3(0.055, 0.09, 0.025), tint) * (0.45 + 1.1 * needles) * inside;
  color = mix(color, vec3(0.6, 0.65, 0.72), 0.8 * snowOn(0.9, 1.5 - 1.1 * inside + 0.7 * (1.0 - needles)));
  vec3 light = clouded(place.xz) * sunColor * (max(dot(n, sun), 0.0) * 1.9 + power(max(dot(d, sun), 0.0), 6.0) * 0.8) + mix(horizon, zenith, 0.5) * (0.5 + 0.4 * n.y);
  result = shown(mist(color * light, d, far));
  if (mirror < 0.0) result.a = 0.6 * mirrorSeen(place);
}`,su=`${I}
out vec2 corner;
out vec4 light;
float cloud(vec3 p) { return noise(p.xy * 1.7 + p.z + 40.0) + noise(p.yz * 1.7 - p.x + 90.0) - 1.0; }
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256) + float(gl_InstanceID / 65536) * 0.219;
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), k = hash(id + 33.1);
  float open = level * level * (3.0 - 2.0 * level);
  float radius = 0.68 + 0.62 * open;
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec3 p;
  float bright, warm;
  bool isDust = k > 0.94;
  if (isDust) {
    // A few particles move freely around the sphere.
    float angle = a * 6.28318 + flow * 0.05 * (0.4 + b);
    float r = 1.25 + 1.9 * c;
    p = vec3(cos(angle) * r, (b - 0.5) * 3.2 + sin(flow * 0.2 + a * 30.0) * 0.12, sin(angle) * r);
    bright = 0.25;
    warm = 0.2;
  } else {
    // Each particle goes up through the middle of the sphere and comes back along the outside.
    float u = fract(a + flow * 0.022 * (0.7 + 0.6 * b));
    float turn = c * 6.28318;
    float edge;
    if (u < 0.36) {
      float s = u / 0.36;
      float wide = sin(3.14159 * s) * (0.05 + 0.62 * b * b);
      float angle = turn + s * 3.4 + flow * 0.12;
      p = vec3(cos(angle) * wide, (s * 2.0 - 1.0) * 0.97, sin(angle) * wide);
      edge = wide;
      warm = 1.0;
    } else {
      float s = (u - 0.36) / 0.64;
      float y = 1.0 - 2.0 * s;
      float wide = sqrt(max(0.0, 1.0 - y * y));
      float angle = turn + 3.4 + s * 1.5 + flow * 0.12;
      float layer = 0.9 + 0.1 * sqrt(b);
      p = vec3(cos(angle) * wide, y, sin(angle) * wide) * layer;
      edge = wide;
      warm = 0.0;
    }
    // Soft streams move the surface. The music makes them stronger.
    float push = cloud(p * 1.25 + vec3(0.0, flow * 0.11, flow * 0.05));
    p *= 1.0 + push * (0.05 + 0.09 * energy);
    bright = (0.3 + 0.5 * smoothstep(-0.3, 0.4, push)) * (warm > 0.5 ? 1.5 : 0.8) * smoothstep(0.0, 0.3, edge);
    p *= radius;
  }
  float s = sin(flow * 0.07), q = cos(flow * 0.07);
  p = vec3(p.x * q - p.z * s, p.y, p.x * s + p.z * q);
  p = vec3(p.x * 0.956 - p.y * 0.292, p.x * 0.292 + p.y * 0.956, p.z);
  p = vec3(p.x, p.y * 0.94 - p.z * 0.342, p.y * 0.342 + p.z * 0.94);
  float depth = p.z + 4.6;
  float front = clamp(0.5 - p.z / (2.0 * radius), 0.0, 1.0);
  float blur = abs(p.z + radius * 0.55) * 0.0035 * (1.0 - dots.y);
  // Fewer particles are larger, so the sphere keeps its shape.
  float wide = (0.0055 + 0.006 * mix(fract(b * 77.0), 0.5, dots.y) + 0.002 * energy) * dots.x * power(particles, -0.3) + blur;
  vec2 place = p.xy * 2.75 / depth;
  // The particles around the sphere keep their place.
  float grow = isDust ? 1.0 : ahead.y;
  float scale = wide * 2.75 / depth * 1.6 * grow;
  float least = 1.5 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  place = place * grow + vec2(0.0, ahead.x);
  gl_Position = vec4((place + corner * scale) * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  vec3 outer = mix(colors[1], colors[0], smoothstep(-0.8, 0.9, p.y / radius));
  vec3 color = mix(outer, mix(colors[0], colors[3], 0.75), warm * 0.8);
  color = mix(color, colors[3], 0.35 * smoothstep(0.55, 0.85, bright));
  light = vec4(color, bright * dim * (0.28 + 0.72 * front) * (0.45 + 0.45 * open) / (1.0 + blur * 90.0) * power(particles, -0.2));
  if (ahead.z > 0.0) light.a *= isDust ? 0.0 : 0.5 * ahead.z;
}`,cu=`${R}
in vec2 at;
out vec4 result;
void main() {
  float r = length(at * vec2(size.x / size.y, 1.0) - vec2(0.0, ahead.x)) / ahead.y;
  float radius = 0.44 + 0.38 * level * level * (3.0 - 2.0 * level);
  float glow = 0.2 * exp(-r * r / (radius * radius * 1.6)) * (0.3 + 0.7 * level) * ahead.z;
  result = vec4(colors[1] * glow, glow);
}`,lu={height:[z,`${I}
uniform vec4 map;
in vec2 at;
out vec4 result;
void main() { result = vec4(max(land((at * 0.5 + 0.5 - map.zw) / map.xy), 0.0)); }`],sky:[z,eu],land:[tu,nu],water:[ru,iu],tree:[au,ou],sphere:[su,`#version 300 es
precision highp float;
uniform vec3 ahead;
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float d = dot(corner, corner);
  float alpha = light.a * (1.0 - smoothstep(0.0, 1.0, d));
  // The particle covers only a part of the color behind it, so many particles together give light.
  // In front of another image it covers more, because on a light sky the sum becomes white.
  result = vec4(light.rgb * alpha, alpha * mix(0.45, 0.92, ahead.z));
}`],halo:[`#version 300 es
uniform vec2 size;
out vec2 at;
void main() {
  at = vec2(gl_VertexID == 1 ? 12.0 : -4.0, gl_VertexID == 2 ? 12.0 : -4.0);
  gl_Position = vec4(at, 0.0, 1.0);
}`,cu],finish:[z,`#version 300 es
precision highp float;
uniform float calm;
uniform sampler2D image;
out vec4 result;
void main() {
  vec3 color = texelFetch(image, ivec2(gl_FragCoord.xy), 0).rgb * (1.0 - 0.1 * calm);
  result = vec4(color, 1.0);
}`]};function uu(e){let t=M(e,z,`#version 300 es
precision highp float;
precision highp int;
uniform float layer;
out vec4 result;
vec3 random(vec3 p, float period) {
  p = mod(p, period) + 0.5;
  vec3 q = fract(p * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yxx) * q.zyx);
}
float slope(vec3 cell, vec3 f, vec3 corner, float period) { return dot(random(cell + corner, period) * 2.0 - 1.0, f - corner); }
float perlin(vec3 p, float period) {
  p *= period;
  vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 o = vec2(0.0, 1.0);
  return mix(
    mix(mix(slope(i, f, o.xxx, period), slope(i, f, o.yxx, period), u.x), mix(slope(i, f, o.xyx, period), slope(i, f, o.yyx, period), u.x), u.y),
    mix(mix(slope(i, f, o.xxy, period), slope(i, f, o.yxy, period), u.x), mix(slope(i, f, o.xyy, period), slope(i, f, o.yyy, period), u.x), u.y), u.z);
}
// Round lumps: 1.0 in the center of a lump.
float lumps(vec3 p, float period) {
  p *= period;
  vec3 i = floor(p), f = p - i;
  float near = 1.0;
  for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) {
    vec3 o = vec3(x, y, z), d = o + random(i + o, period) - f;
    near = min(near, dot(d, d));
  }
  return 1.0 - sqrt(near);
}
float soft(vec3 p, float period) {
  float sum = 0.0, a = 1.0;
  for (int i = 0; i < 5; i++) {
    sum += a * perlin(p, period);
    period *= 2.0;
    a *= 0.5;
  }
  return sum;
}
void main() {
  vec3 p = vec3(gl_FragCoord.xy, layer + 0.5) / 128.0;
  vec4 l = vec4(lumps(p, 4.0), lumps(p, 8.0), lumps(p, 16.0), lumps(p, 32.0));
  float even = clamp(0.5 + 0.62 * soft(p, 4.0), 0.0, 1.0);
  float round_ = dot(l.xyz, vec3(0.625, 0.25, 0.125));
  // Red: soft shapes with round edges. Green and blue: round lumps of two sizes. Alpha: soft shapes.
  result = vec4(clamp(mix(round_, 1.0, even) * 1.35 - 0.42, 0.0, 1.0), dot(l.yzw, vec3(0.625, 0.25, 0.125)), dot(l.zw, vec2(0.7, 0.3)), even);
}`),n=e.createTexture(),r=e.createFramebuffer();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_3D,n),e.texStorage3D(e.TEXTURE_3D,Math.log2(128)+1,e.RGBA8,128,128,128),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(0,0,128,128),e.disable(e.BLEND),e.useProgram(t);let i=e.getUniformLocation(t,`layer`);for(let t=0;t<128;t++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,n,0,t),e.uniform1f(i,t),e.drawArrays(e.TRIANGLES,0,3);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(e.TEXTURE_3D),e.deleteFramebuffer(r),e.deleteProgram(t),n}const B={side:192,wide:9e3},du=`
precision highp float;
precision highp int;
precision highp sampler3D;
uniform sampler3D noise;
// The height of the lower side and the depth, in metres. Then the amount, from 0 to 1, and how uneven the clouds are.
uniform vec4 layer;
// How far the wind moved the clouds, a clock, and the size of the clouds.
uniform vec4 moved;
uniform vec3 eye, sun;
const float PI = 3.14159265;
// The world is a ball, so clouds that are far away go down to the horizon. This ball is smaller than the real one.
const float BALL = 1300000.0;
float power(float x, float y) { return pow(max(x, 0.0), y); }
float within(float x, float low, float high) { return clamp((x - low) / (high - low), 0.0, 1.0); }
// The height above the ground.
float highOf(vec3 p) { return p.y + dot(p.xz - eye.xz, p.xz - eye.xz) / (2.0 * BALL); }
// The density of the clouds. "fine" is 0.0 for only the large shapes. "step_" is the size of the smallest part that is visible.
float cloudAt(vec3 p, float step_, bool fine) {
  float h = (highOf(p) - layer.x) / layer.y;
  if (h <= 0.0 || h >= 1.0) return 0.0;
  // The wind is stronger higher up, so the tops lean forward.
  vec3 q = vec3(p.x - moved.x, h * layer.y, p.z - moved.y);
  float size = 5200.0 * moved.w, lod = log2(max(step_, 1.0) * 128.0 / size) - 0.5;
  float amount = layer.z;
  // Large areas have more or fewer clouds.
  float area = textureLod(noise, vec3(q.xz / (size * 3.7), 0.31 + moved.z * 0.0006), 0.0).a - 0.5;
  float some = clamp(amount + area * 1.5 * (1.0 - abs(2.0 * amount - 1.0) * 0.75), 0.0, 1.0);
  float shape = textureLod(noise, vec3(q.x, q.z, q.y * 1.15 + moved.z * 9.0) / size, max(lod, 0.0)).r;
  float edge = mix(0.84, 0.24, power(some, 0.95));
  // The lower side is flat. The tops are round, and each cloud has its own height.
  float tall = mix(0.35, 1.0, within(shape + area * 0.5, edge, edge + 0.3));
  float form = smoothstep(0.0, 0.07, h) * (1.0 - power(h / tall, 2.2));
  float dense = shape - edge - (1.0 - form) * mix(0.32, 0.45, amount);
  if (dense <= 0.0) return 0.0;
  if (fine && layer.w > 0.0) {
    vec3 r = vec3(q.x, q.z, q.y + moved.z * 14.0);
    vec2 a = textureLod(noise, r / (size * 0.21), max(lod + 2.25, 0.0)).gb;
    float b = textureLod(noise, r.yzx / (size * 0.061), max(lod + 4.0, 0.0)).g;
    // Thin wisps at the lower side, and round lumps at the top.
    float lumps = 0.55 * a.x + 0.27 * a.y + 0.28 * b;
    lumps = mix(lumps, 1.0 - lumps, smoothstep(0.05, 0.35, h));
    dense -= (lumps - 0.22) * layer.w * 0.62 * (1.0 - within(dense, 0.05, 0.5));
  }
  return clamp(dense * 10.0, 0.0, 1.0);
}
`,ed=`#version 300 es
${du}
uniform highp sampler2D photo;
// 0: a photo that has no clouds. 1: a clear day. 2: the sky of the simple landscapes.
uniform int kind;
uniform vec3 sunColor, zenith, horizon;
// The colors of the light on the clouds: from the sun, and from the sky above and below.
uniform vec3 direct, above, below;
// The direction and the half width of the part that the camera sees, and the share of the light that dark clouds keep.
uniform vec3 view;
uniform float level;
// The lightning inside the clouds: its light and its direction.
uniform vec2 flash;
in vec2 at;
out vec4 result;
vec3 clear(vec3 d, vec2 place) {
  float s = max(dot(d, sun), 0.0);
  if (kind == 0) {
    vec3 c = textureLod(photo, place, 0.0).rgb;
    return c * c * 3.0;
  }
  if (kind == 1) {
    vec3 color = mix(horizon, zenith, 1.0 - exp(-max(d.y, 0.0) * 3.6));
    return color + sunColor * (0.1 * power(s, 4.0) + 0.3 * power(s, 24.0) + 1.2 * power(s, 220.0));
  }
  vec3 color = mix(horizon, zenith, 1.0 - exp(-max(d.y, 0.0) * 3.2));
  return color + sunColor * (power(s, 5.0) * 0.12 + power(s, 40.0) * 0.3) * (0.6 + 0.7 * level);
}
// The distance to a height above the ground, on a line that goes up.
float farTo(float high, float rise) {
  float a = 1.0 / (2.0 * BALL), c = high - eye.y;
  // For a small angle, the usual formula loses its precision.
  return 2.0 * c / (rise + sqrt(rise * rise + 4.0 * a * c));
}
void main() {
  vec2 place = at * 0.5 + 0.5;
  float turn = (place.x * 186.0 - 93.0) * PI / 180.0, high = (place.y * 73.0 - 3.0) * PI / 180.0;
  vec3 d = vec3(sin(turn) * cos(high), sin(high), -cos(turn) * cos(high));
  vec3 color = clear(d, place);
  float open = 1.0;
  if (layer.z > 0.0) {
    // Below the horizon, the color is the same as at the horizon.
    float rise = max(d.y, 0.004);
    vec3 e = normalize(vec3(d.x, rise, d.z));
    float a = farTo(layer.x, e.y), b = farTo(layer.x + layer.y, e.y);
    bool seen = abs(turn - view.x) < view.y;
    // Long steps through the open air, and short steps in a cloud.
    float long_ = (b - a) / (seen ? 20.0 : 8.0), short_ = seen ? long_ * 0.2 : long_;
    float own = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float pixel = 0.0016 * a, detail = max(pixel, short_ * 0.3);
    float toSun = dot(e, sun);
    // Drops of water send most of the light ahead, so thin clouds near the sun are bright.
    float ahead_ = 0.72 + 0.45 * power(toSun, 3.0) + 1.7 * power(toSun, 18.0);
    // Lightning makes one part of the clouds bright from the inside.
    float near = turn - flash.y;
    vec3 bolt = vec3(0.62, 0.7, 1.0) * flash.x * exp(-near * near * 7.0) * exp(-max(high - 0.1, 0.0) * 2.4);
    float mean = 0.0;
    vec3 light = vec3(0.0);
    float t = a + own * 0.6 * short_, empty = 9.0;
    for (int i = 0; i < 64; i++) {
      if (t > b) break;
      vec3 p = eye + e * t;
      bool inCloud = empty < 7.0 || !seen;
      float dense = cloudAt(p, inCloud ? detail : long_ * 0.1, inCloud && seen);
      if (!inCloud) {
        if (dense > 0.0) {
          // The cloud starts somewhere in the last step, so go back.
          t = max(t - long_, a) + short_;
          empty = 0.0;
        } else t += long_;
        continue;
      }
      if (dense <= 0.0) {
        empty += 1.0;
        t += short_;
        continue;
      }
      empty = 0.0;
      float here_ = t;
      t += short_;
      // How much cloud there is between this place and the sun.
      float before = 0.0, reach = layer.y * 0.05 + 25.0;
      vec3 way = normalize(sun + vec3(0.0, 0.25, 0.0));
      for (float j = 0.0; j < (seen ? 3.0 : 2.0); j++) {
        before += cloudAt(p + way * reach * 0.6, reach * 0.5, j < 1.0) * reach;
        p += way * reach;
        reach *= 2.2;
      }
      float h = (highOf(eye + e * here_) - layer.x) / layer.y;
      // Light also goes around inside a cloud, so its dark side is never black.
      float through = max(exp(-before * 0.016), 0.42 * exp(-before * 0.0022));
      float edge = 1.0 - 0.5 * exp(-dense * 4.0);
      vec3 here = direct * through * ahead_ * edge * view.z + mix(below, above, 0.25 + 0.75 * h) * (0.4 + 0.6 * exp(-before * 0.0035)) * mix(1.0, view.z, 0.7);
      here += bolt * (0.35 + 0.65 * exp(-before * 0.004));
      float part = 1.0 - exp(-dense * min(short_, 260.0) * 0.011);
      light += open * part * here;
      mean += open * part * here_;
      open *= 1.0 - part;
      if (open < 0.02) { open = 0.0; break; }
    }
    float full = 1.0 - open;
    if (full > 0.001) {
      // Clouds that are far away get the color of the air.
      float hazy = 1.0 - exp(-mean / full / 26000.0);
      vec3 air = clear(normalize(vec3(d.x, max(d.y, 0.03), d.z)), vec2(place.x, max(place.y, 0.09)));
      // An overcast sky has no blue light at the horizon.
      air = mix(air, (above + below) * 0.5 * view.z + direct * 0.12 * view.z, 0.75 * layer.z * layer.z);
      light = mix(light, air * full, hazy);
      // Near the horizon, all clouds are part of the haze.
      float low = smoothstep(0.035, 0.0, d.y);
      light = mix(light, (air + bolt * 0.4) * full, low);
      color = color * open + light;
    }
  }
  // The same code as in the photos: the root of the light. A little noise prevents bands.
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.yx + 13.0, vec2(0.06711056, 0.00583715)))) - 0.5;
  result = vec4(sqrt(clamp(color / 3.0, 0.0, 1.0)) + grain / 255.0, open);
}`,td=`#version 300 es
${du}
uniform vec2 center;
in vec2 at;
out vec4 result;
void main() {
  vec3 p = vec3(center.x + at.x * ${B.wide/2}.0, 0.0, center.y + at.y * ${B.wide/2}.0), way = normalize(vec3(sun.x, max(sun.y, 0.25), sun.z));
  float sum = 0.0, step_ = layer.y / way.y / 7.0;
  for (float i = 0.0; i < 7.0; i++) sum += cloudAt(p + way * (layer.x / way.y + (i + 0.5) * step_), 90.0, false) * step_;
  result = vec4(exp(-sum * 0.006));
}`,nd={sunColor:[1,.9,.72],zenith:[.045,.115,.27],horizon:[.36,.44,.5]},rd=[`noise`,`layer`,`moved`,`eye`,`sun`,`photo`,`kind`,`sunColor`,`zenith`,`horizon`,`direct`,`above`,`below`,`view`,`level`,`center`,`flash`],id=({x:e,y:t,along:n,yaw:r,tilt:i,level:a,clouds:o})=>[[o.drift[0]-e,1.8],[o.drift[1]-n,1.8],[t,.5],[r,.04],[i,.04],[a,.05],[o.clock,.4],[o.flash.light,.02]];var ad=class{gl;noise;dome;shadows;image;shade;target;width=0;ready=null;photos=[];constructor(e,t){this.gl=e,this.noise=t;let n=t=>{let n=M(e,z,t);return{program:n,at:Object.fromEntries(rd.map(t=>[t,e.getUniformLocation(n,t)]))}};this.dome=n(ed),this.shadows=n(td),this.target=e.createFramebuffer(),this.image=e.createTexture(),this.shade=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.shade),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,B.side,B.side),this.smooth(e.LINEAR)}smooth(e){let{gl:t}=this;for(let[n,r]of[[t.TEXTURE_MIN_FILTER,e],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,n,r)}numberOf(e){return this.photos.includes(e)||this.photos.push(e),this.photos.indexOf(e)}draw(e,t){let{gl:n}=this,{clouds:r}=e,i=Math.max(512,Math.min(2048,Math.ceil(t*1.1/64)*64)),a=Math.round(i*73/186),o=id(e),{drift:s,clock:c,flash:l,...u}=r,d=JSON.stringify([u,l.light&&l.turn,e.sun,e.air,e.direct,e.above,e.below,e.photo&&this.numberOf(e.photo),i]);if(this.ready?.key===d&&o.every(([e,t],n)=>Math.abs(e-this.ready.moves[n][0])<t))return this.ready.dome;let f=B.wide/B.side,p=[e.x,-e.along].map(e=>Math.round(e/f)*f),m={image:this.image,shade:this.shade,map:[1/B.wide,1/B.wide,.5-p[0]/B.wide,.5-p[1]/B.wide]};this.ready={key:d,moves:o,dome:m},n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_3D,this.noise),n.activeTexture(n.TEXTURE0),i!==this.width&&(this.width=i,n.bindTexture(n.TEXTURE_2D,this.image),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,i,a,0,n.RGBA,n.UNSIGNED_BYTE,null),this.smooth(n.LINEAR_MIPMAP_LINEAR));let h=[e.x,e.y,-e.along],g=({program:t,at:i})=>{n.useProgram(t),n.uniform1i(i.noise,1),n.uniform4f(i.layer,r.high,r.deep,r.amount,r.uneven),n.uniform4f(i.moved,r.drift[0],-r.drift[1],r.clock,r.size),n.uniform3fv(i.eye,h),n.uniform3fv(i.sun,e.sun)};n.bindFramebuffer(n.FRAMEBUFFER,this.target),n.bindTexture(n.TEXTURE_2D,null),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.shade,0),n.viewport(0,0,B.side,B.side),g(this.shadows),n.uniform2f(this.shadows.at.center,p[0],p[1]),n.drawArrays(n.TRIANGLES,0,3),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.image,0),n.viewport(0,0,i,a);let{at:_}=this.dome;g(this.dome),n.bindTexture(n.TEXTURE_2D,e.photo),n.uniform1i(_.photo,0),n.uniform1i(_.kind,e.photo?0:e.air&&!e.isDay?2:1);let v=e.air??nd;return n.uniform3fv(_.sunColor,v.sunColor),n.uniform3fv(_.zenith,v.zenith),n.uniform3fv(_.horizon,v.horizon),n.uniform3fv(_.direct,e.direct),n.uniform3fv(_.above,e.above),n.uniform3fv(_.below,e.below),n.uniform3f(_.view,e.yaw,Math.min(1.7,Math.atan(1.317/Math.cos(Math.min(1.2,Math.abs(e.tilt)+.64)))+.12),r.bright),n.uniform1f(_.level,e.level),n.uniform2f(_.flash,r.flash.light,e.yaw+r.flash.turn),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,this.image),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,null),m}};const od=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
${ts}
uniform sampler3D noise;
uniform highp sampler2D ground;
// From a place in the world in metres to a place in the map of the ground. The last value is one metre.
uniform vec4 map;
uniform float metre;
uniform vec3 eye, sun;
uniform mat3 fromScreen;
uniform float horizon;
// The density, the lower and the upper side, and how soft these sides are.
uniform vec4 fog;
// How uneven the mist is, its plumes, a clock, and 1.0 if it lies on the ground.
uniform vec4 shape;
uniform vec2 drift;
out vec4 result;
// The number of places that the shader looks at in each cell.
const float PARTS = 3.0;
float groundAt(vec2 p) { return max(textureLod(ground, p * map.xy + map.zw, 0.0).r / metre, 0.0); }
vec4 shapes(vec3 p, float size, float step_) { return textureLod(noise, p / size, max(log2(step_ * 128.0 / size) - 1.4, 0.0)); }
float densityAt(vec3 p, float step_, out float inside) {
  float deep = fog.z - fog.y, uneven = shape.x, clock = shape.z;
  float land = shape.w > 0.5 ? groundAt(p.xz) : 0.0;
  // Heavy cold air collects in the low places.
  float low = shape.w > 0.5 ? mix(0.3, 1.0, exp(-land / 14.0)) : 1.0;
  float high = p.y - land - fog.y;
  vec3 q = vec3(p.x - drift.x, high, p.z - drift.y);
  float size = 5.0 + 1.1 * min(deep, 40.0);
  // Large thick and thin areas.
  float wide = shapes(vec3(q.x, clock * 0.12, q.z), size * 11.0, step_).a;
  float middle = shapes(vec3(q.x * 0.8 + 7.0, clock * 0.17 + high * 0.3, q.z), size * 4.3, step_).a;
  float thick = clamp(1.0 + uneven * ((wide - 0.5) * 6.5 + (middle - 0.5) * 3.5), 0.04, 3.2);
  // Now and then, a plume goes up from the mist.
  float place = shapes(vec3(q.x * 1.3 + 31.0, clock * 0.21, q.z * 1.3), size * 5.0, step_).r * 0.6 + middle * 0.5;
  float plume = shape.y * smoothstep(0.5, 0.72, place);
  float up = clock * (0.3 + 0.02 * deep);
  // The billows of a plume are taller, and they rise and turn.
  vec3 r = vec3(q.x + sin(high * 0.5 + clock * 0.3) * plume * 0.8, (high - up * (0.2 + shape.y)) * mix(0.95, 0.68, plume), q.z);
  vec4 fine = shapes(r, size * 2.2, step_);
  vec4 small_ = shapes(r * vec3(1.0, 0.8, 1.0) + vec3(3.0, -up * 0.3, clock * 0.1), size * 0.75, step_);
  float billow = (fine.a - 0.5) * 2.6 + (fine.g - 0.42) * 0.9 + (small_.b - 0.4) * 0.8;
  float top = deep * low * thick + plume * (1.2 + 1.5 * min(deep, 12.0)) * clamp(0.5 + 2.4 * (fine.a - 0.4), 0.0, 2.2);
  float soft = max(fog.w, step_ * 0.12);
  float x = top - high + billow * uneven * (0.5 * deep + 1.6 * plume + 0.3);
  inside = clamp(high / max(top, 0.3), 0.0, 1.0);
  float dense = smoothstep(-soft, soft * 2.5 + 0.35 * top, x);
  // Below its lower side, a layer in the air is open. A layer from the ground is not.
  if (fog.y > 0.01) dense *= smoothstep(-soft * 2.0, soft * 2.0, high + billow * uneven * 0.4 * deep);
  // Thin parts are almost open. A plume is thinner at its top.
  dense *= mix(1.0, clamp(0.35 + 0.7 * thick + billow * 1.5, 0.03, 2.6), uneven) * mix(1.0, 1.0 - 0.55 * inside, plume);
  return fog.x * dense;
}
void main() {
  vec2 cell = gl_FragCoord.xy - 0.5, tile = floor(cell / vec2(${P.wide}.0, ${P.high}.0));
  vec2 at = ((cell - tile * vec2(${P.wide}.0, ${P.high}.0)) + 0.5) / vec2(${P.wide}.0, ${P.high}.0) * 2.0 - 1.0;
  float layer = tile.x + tile.y * ${P.columns}.0;
  float a = fogDistance(layer / ${es}.0), b = fogDistance((layer + 1.0) / ${es}.0);
  float y = at.y * FOG_HIGH * FOG_NARROW / (FOG_HIGH + FOG_NARROW - abs(at.y) * FOG_HIGH) + horizon;
  vec3 d = normalize(fromScreen * vec3(at.x * FOG_WIDE, y, 1.0));
  float inside, other, step_ = (b - a) / PARTS, dense = 0.0, light = 0.0, reach = 0.7 + 0.12 * (fog.z - fog.y);
  for (float i = 0.0; i < PARTS; i++) {
    vec3 p = eye + d * (a + (i + 0.5) * step_);
    float here = densityAt(p, step_, inside);
    if (here < 0.00001) continue;
    // The side to the sun has more light, and the inside of thick mist has less.
    float before = densityAt(p + sun * reach, step_, other);
    dense += here;
    light += here * clamp(0.97 + 0.16 * (inside - 0.5) + 0.5 * (here - before) / fog.x, 0.6, 1.4);
  }
  if (dense > 0.0) light /= dense;
  dense /= PARTS;
  result = vec4(dense * (b - a), light, 0.0, 1.0);
}`,sd=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D cells;
out vec4 result;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy), size = ivec2(${P.wide}, ${P.high}), tile = at / size, own = at - tile * size;
  float open = 1.0, light = 0.0;
  for (int i = 0; i <= tile.x + tile.y * ${P.columns}; i++) {
    vec2 c = texelFetch(cells, own + size * ivec2(i % ${P.columns}, i / ${P.columns}), 0).xy;
    float part = 1.0 - exp(-c.x);
    light += open * part * c.y;
    open *= 1.0 - part;
  }
  result = vec4(light, open, 0.0, 1.0);
}`;var cd=class{gl;noise;fill;sum;places=/* @__PURE__ */ new Map;images;flat;constructor(e,t){this.gl=e,this.noise=t,e.getExtension(`EXT_color_buffer_float`),e.getExtension(`EXT_color_buffer_half_float`),this.fill=M(e,z,od),this.sum=M(e,z,sd),this.images=[0,1].map(()=>{let t=e.createTexture(),n=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,P.wide*P.columns,P.high*P.rows);for(let[t,n]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,t,n);return e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),{image:t,target:n}}),this.flat=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.flat),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,/* @__PURE__ */ new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST)}at(e,t){let n=this.places.get(t);return n===void 0&&this.places.set(t,n=this.gl.getUniformLocation(e,t)),n}draw({eye:e,sun:t,yaw:n,tilt:r,ahead:i,unit:a,ground:o,map:s,fog:c}){let{gl:l,fill:u}=this,d=Math.sin(n),f=Math.cos(n),p=Math.sin(r),m=Math.cos(r),h=[f,0,-d*i],g=[-p*d,m,-p*f*i],_=[m*d,p,m*f*i],v=-Math.tan(r)*1.35,[y,b]=[.7593750000000001,1.35];l.disable(l.BLEND),l.disable(l.DEPTH_TEST),l.viewport(0,0,P.wide*P.columns,P.high*P.rows),l.bindFramebuffer(l.FRAMEBUFFER,this.images[0].target),l.useProgram(u),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_3D,this.noise),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,o??this.flat),l.uniform1i(this.at(u,`noise`),1),l.uniform1i(this.at(u,`ground`),0),l.uniform4f(this.at(u,`map`),s[0]*a,s[1]*a,s[2],s[3]),l.uniform1f(this.at(u,`metre`),a),l.uniform3f(this.at(u,`eye`),e[0]/a,e[1]/a,e[2]/a),l.uniform3fv(this.at(u,`sun`),t),l.uniformMatrix3fv(this.at(u,`fromScreen`),!1,[...h.map(e=>e/y),...g.map(e=>e/b),..._]),l.uniform1f(this.at(u,`horizon`),v),l.uniform4f(this.at(u,`fog`),c.density,c.low,c.high,c.soft),l.uniform4f(this.at(u,`shape`),c.uneven,c.plumes,c.clock,+!!c.isGround),l.uniform2f(this.at(u,`drift`),c.drift[0],c.drift[1]*i),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,this.images[1].target),l.useProgram(this.sum),l.bindTexture(l.TEXTURE_2D,this.images[0].image),l.uniform1i(this.at(this.sum,`cells`),0),l.drawArrays(l.TRIANGLES,0,3),l.bindTexture(l.TEXTURE_2D,null),l.bindFramebuffer(l.FRAMEBUFFER,null);let x=[0,1,2].flatMap(e=>[h[e]*y,g[e]*b,_[e]]);return{image:this.images[1].image,camera:x,unit:[a,v,+!c.isGround]}}};const ld={one:84,field:40},ud=(e,t)=>Math.max(6,Math.round((t?ld.field:ld.one)*e)),dd=`${I}
// How fast the balls turn, and the strength and the length of the beams. 1.0 is normal. The last value is 1.0 if the beams have no end.
uniform vec4 beams;
// The number of holes in one ball.
uniform float holes;
const float TAU = 6.2831853, GOLD = 1.6180340;

// The holes have equal distances on the ball.
vec3 holeAt(float i) {
  float y = 1.0 - (2.0 * i + 1.0) / holes, a = TAU * fract(i * GOLD);
  return vec3(cos(a) * sqrt(max(1.0 - y * y, 0.0)), sin(a) * sqrt(max(1.0 - y * y, 0.0)), y);
}
// The radius of a hole on a ball with radius 1.
float holeSize(float i) {
  float gap = sqrt(2.0 * TAU / holes);
  return gap * min(0.24 * dots.x * (dots.y > 0.5 ? 1.0 : 0.6 + 0.75 * hash(vec2(i, 7.0))), 0.44);
}
`,ef={beacon:[`${dd}
${L}
// How much faster than the landscape the balls come to the camera.
uniform float approach;
// For a beam: the place along and across it. For the skin: the place on the screen.
out vec2 spot;
flat out int isBeam;
// The middle of the ball as the camera sees it, and its radius.
flat out vec4 ball;
// The size of the lens, how visible the ball is, and the strength of its light.
flat out vec3 lens;
// The length of the beam on the screen, its two widths, and how much the camera looks along it.
flat out vec4 beam;
// The distances of the two ends, the length of the beam in the world, and a random number.
flat out vec4 ends;
flat out mat3 way;
flat out float whole;

mat3 turnX(float a) { float s = sin(a), c = cos(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 turnY(float a) { float s = sin(a), c = cos(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 turnZ(float a) { float s = sin(a), c = cos(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
// Three axes, each with its own slow waves. The axis and the direction of the turn change all the time.
mat3 turning(vec3 seed) {
  float t = beams.x + seed.x * 400.0;
  float a = 2.7 * sin(t * 0.13 + seed.y * TAU) + 0.8 * sin(t * 0.31 + 1.0);
  float b = 3.1 * sin(t * 0.101 + seed.z * TAU + 2.0) + 0.7 * sin(t * 0.37);
  float c = 2.2 * sin(t * 0.083 + seed.x * TAU + 4.0) + 0.6 * sin(t * 0.27 + 3.0);
  return turnY(b) * turnX(a) * turnZ(c);
}
void hide() { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); }

void main() {
  int number = int(holes + 0.5), parts = 2 * number + 1;
  int part = gl_InstanceID % parts;
  float open = level * level * (3.0 - 2.0 * level), wide = size.x / size.y;
  vec2 corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec3 seed = vec3(0.13, 0.4, 0.77), middle = vec3(0.0, 0.0, 4.6);
  float radius = 0.5 + 0.34 * open, shown_ = ahead.z > 0.0 ? ahead.z : 1.0;
  float zoom = 2.75 * ahead.y;
  vec2 shift = vec2(0.0, ahead.x);
  if (travel > 0.0) {
    // The balls are in the landscape, from far to near. The field has no end.
    const float DEEP = 40.0;
    float gap = DEEP / float(max(1, int(particles * 24.0 + 0.5)));
    float row = floor((route + approach) / gap) + DEEP / gap - float(gl_InstanceID / parts);
    vec2 id = vec2(mod(row, 251.0), mod(floor(row / 251.0), 251.0));
    seed = vec3(hash(id + 5.0), hash(id + 23.0), hash(id + 37.0));
    vec3 more = vec3(hash(id + 47.0), hash(id + 61.0), hash(id + 83.0));
    radius = (0.22 + 0.42 * more.z * more.z) * (0.78 + 0.44 * open) * travel;
    vec3 p = vec3(0.0, 0.0, row * gap - approach);
    p.x = road(p.z) + (more.x * 2.0 - 1.0) * 7.0;
    p.y = standing(p.z) - 1.0 + 4.4 * more.y;
    // Each ball floats in its own circle.
    float t = flow * (0.16 + 0.3 * seed.y) * (seed.z < 0.5 ? -1.0 : 1.0) + seed.x * TAU;
    p += vec3(cos(t) * 0.9, sin(t * 1.27 + more.x * 6.0) * 0.5, sin(t * 0.83) * 0.7);
    p.y = inside(p.xz, p.y, radius * 1.15);
    middle = inView(p);
    float far = p.z - route;
    shown_ *= smoothstep(radius * 1.3 + 0.2, radius * 2.6 + 1.0, middle.z) * smoothstep(DEEP - 1.0, DEEP * 0.7, far) * exp(-power(max(far, 0.0) * haze, 1.35));
    // Each ball has its own center of the image, so that it is round at each place on the screen.
    zoom = FOCUS;
    shift = middle.xy / max(middle.z, 0.1) * FOCUS;
    middle.xy = vec2(0.0);
  }
  lens = vec3(zoom, shown_, beams.y * (0.5 + 0.5 * open + 0.25 * energy));
  ball = vec4(middle, radius);
  way = turning(seed);
  isBeam = part == number ? 0 : 1;
  spot = vec2(0.0);
  beam = ends = vec4(0.0);
  whole = 1.0;
  if (shown_ <= 0.002 || middle.z < radius * 1.1 + 0.1) { hide(); return; }
  if (isBeam == 0) {
    // The skin, with room for the soft light around the ball.
    spot = middle.xy / middle.z + corner * radius * 2.5 / sqrt(middle.z * middle.z - radius * radius);
    vec2 place = spot * lens.x + shift;
    gl_Position = vec4(place.x / wide, place.y, 0.0, 1.0);
    return;
  }
  bool isFront = part > number;
  float i = float(isFront ? part - number - 1 : part);
  vec3 axis = way * holeAt(i);
  // The skin hides the start of the beams at the back.
  if (isFront != (dot(axis, -middle) > radius)) { hide(); return; }
  float some = hash(vec2(i, 31.0)), hole = holeSize(i);
  float long_ = 1.0 + 2.3 * beams.z * (0.65 + 0.5 * open) * (0.75 + 0.5 * some);
  // An endless beam goes to the horizon. It spreads less, so that it stays a beam.
  if (beams.w > 0.5) long_ = 70.0 / radius;
  vec3 from = middle + axis * radius * 0.985, to = middle + axis * radius * long_;
  if (from.z < 0.2) { hide(); return; }
  // A beam stops before it is behind the camera.
  float part_ = to.z < 0.2 ? (from.z - 0.2) / (from.z - to.z) : 1.0;
  to = mix(from, to, part_);
  long_ = mix(1.0, long_, part_);
  vec2 a = from.xy / from.z * lens.x, b = to.xy / to.z * lens.x;
  float least = 1.0 / size.y;
  float thin = max(radius * hole / from.z * lens.x, least), thick = max(radius * hole * (beams.w > 0.5 ? 1.0 + (long_ - 1.0) * 0.16 : long_) / to.z * lens.x, least);
  float reach = length(b - a);
  vec2 along_ = reach > 0.0001 ? (b - a) / reach : vec2(1.0, 0.0);
  float room = thin * 3.6;
  spot = vec2(corner.x < 0.0 ? -room : max(reach, room), corner.y * max(thick, room));
  vec2 place = a + along_ * spot.x + vec2(-along_.y, along_.x) * spot.y + shift;
  gl_Position = vec4(place.x / wide, place.y, 0.0, 1.0);
  beam = vec4(max(reach, 0.0001), thin, thick, isFront ? max(dot(axis, -normalize(from)), 0.0) : 0.0);
  ends = vec4(from.z, to.z, long_, some);
  // The part of the beam that is in front of the camera.
  whole = part_;
}`,`${dd}
${L}
in vec2 spot;
flat in int isBeam;
flat in vec4 ball;
flat in vec3 lens;
flat in vec4 beam;
flat in vec4 ends;
flat in mat3 way;
flat in float whole;
out vec4 result;

// Finds the nearest hole without a search through all holes. x: its number, y: its distance.
vec2 nearest(vec3 p) {
  float k = max(2.0, floor(log(holes * TAU * 0.5 * 2.236068 * max(1.0 - p.z * p.z, 0.00001)) / log(GOLD + 1.0)));
  float f = power(GOLD, k) / 2.236068;
  vec2 F = vec2(floor(f + 0.5), floor(f * GOLD + 0.5));
  vec2 ka = 2.0 * F / holes, kb = TAU * (fract((F + 1.0) * GOLD) - (GOLD - 1.0));
  mat2 back = mat2(ka.y, -ka.x, kb.y, -kb.x) / (ka.y * kb.x - ka.x * kb.y);
  float top = 1.0 - 1.0 / holes;
  vec2 cell = floor(back * vec2(atan(p.y, p.x), p.z - top)), best = vec2(0.0, 9.0);
  for (int s = 0; s < 4; s++) {
    float y = top - dot(ka, vec2(s % 2, s / 2) + cell);
    y = clamp(y, -1.0, 1.0) * 2.0 - y;
    float i = clamp(floor(holes * 0.5 - y * holes * 0.5), 0.0, holes - 1.0);
    float d = distance(holeAt(i), p);
    if (d < best.y) best = vec2(i, d);
  }
  return best;
}

void main() {
  vec2 pixel = gl_FragCoord.xy / size;
  if (isBeam == 1) {
    float t = clamp(spot.x / beam.x, 0.0, 1.0), wide = mix(beam.y, beam.z, t);
    float before = min(spot.x, 0.0);
    float body = power(1.0 - (spot.y * spot.y + before * before) / (wide * wide), 1.4);
    // The light spreads, so the beam becomes weaker. Mist moves through it.
    // The place in the world is not the same as the place on the screen.
    float x = t * ends.x / mix(ends.y, ends.x, t), z = mix(ends.x, ends.y, x), far = mix(1.0, ends.z, x);
    body *= (beams.w > 0.5 ? 0.8 / power(far, 0.28) : power(1.0 - x * whole, 1.2) / power(far, 0.7)) * smoothstep(0.2, 1.2, z);
    // The end of a beam on the screen is always soft.
    body *= smoothstep(1.0, 0.6, t * step(0.999, whole));
    // In a field, many endless beams cross each other. In front of the skin, a beam is thin, so that the holes stay visible.
    body *= (travel > 0.0 && beams.w > 0.5 ? 0.62 : 1.0) * mix(1.0, 0.22, smoothstep(0.1, 0.75, beam.w)) * (0.75 + 0.5 * noise(vec2(log(far) * 4.0 - flow * 0.35, ends.w * 90.0)));
    // A beam that comes to the camera is a round light.
    body *= smoothstep(0.5, 2.5, beam.x / beam.y);
    float flare = beam.w * beam.w * exp(-dot(spot, spot) / (beam.y * beam.y * 2.3));
    float amount = min((body * 0.95 + flare * 0.32) * lens.z, 1.4) * lens.y * visible(pixel, z);
    vec3 tint = mix(colors[0], colors[1], 0.55 * ends.w);
    vec3 color = mix(mix(colors[3], tint, 0.25), tint, smoothstep(1.0, 2.6, far));
    result = vec4(color * amount, min(amount * 0.85, 1.0));
    return;
  }
  vec3 d = normalize(vec3(spot, 1.0)), c = ball.xyz;
  float b = dot(d, c), r = sqrt(max(dot(c, c) - b * b, 0.0)) / ball.w;
  // The size of one pixel on the ball.
  float w = 2.0 / size.y / lens.x * c.z / ball.w;
  float solid = smoothstep(1.0 + 0.5 * w, 1.0 - w, r);
  vec3 light = vec3(0.0);
  float glow = 0.32 * lens.z * exp(-max(r - 1.0, 0.0) * 2.8) * smoothstep(2.4, 1.2, r);
  if (solid > 0.0) {
    float inner = min(r, 0.9999);
    vec3 n = (d * (b - ball.w * sqrt(1.0 - inner * inner)) - c) / ball.w;
    float front = max(dot(n, -d), 0.0);
    vec3 p = normalize(n * way);
    vec2 hole = nearest(p);
    float wide = holeSize(hole.x);
    float soft = w / max(front, 0.2);
    float isOpen = smoothstep(wide + soft, wide - soft, hole.y);
    // Metal in the colors of the palette, with light from above.
    vec3 metal = mix(colors[2], colors[1], 0.35 + 0.35 * n.y) * (0.62 + 0.45 * max(dot(n, normalize(vec3(-0.5, 0.75, -0.6))), 0.0));
    metal += mix(colors[1], colors[3], 0.6) * 0.4 * power(max(dot(reflect(d, n), normalize(vec3(-0.5, 0.75, -0.6))), 0.0), 18.0);
    metal += colors[0] * 0.4 * power(1.0 - front, 2.5);
    // A raised edge around each hole, and light that touches the skin.
    float edge = (hole.y - wide) / wide;
    metal += colors[0] * (0.22 * smoothstep(0.32, 0.24, edge) + 0.4 * lens.z * exp(-max(edge, 0.0) * 3.2));
    // Through the hole you see the thickness of the skin, and the lamp inside.
    const float INSIDE = 0.86;
    float lamp = 0.0;
    if (r < INSIDE) {
      vec3 m = (d * (b - ball.w * sqrt(INSIDE * INSIDE - r * r)) - c) / ball.w;
      lamp = smoothstep(wide + soft, wide - soft, distance(normalize(m * way), holeAt(hole.x)));
    }
    float power_ = min(0.45 + 0.6 * lens.z, 1.3);
    vec3 wall = mix(colors[1], colors[0], 0.7) * (0.35 + 0.5 * power_);
    vec3 bulb = mix(colors[0], colors[3], 0.35 + 0.65 * exp(-r * r * 2.5)) * power_;
    light = mix(metal, mix(wall, bulb, lamp), isOpen);
  }
  float seen = lens.y * visible(pixel, c.z - ball.w * sqrt(max(1.0 - r * r, 0.0)));
  vec3 around = mix(colors[0], colors[1], 0.3) * glow;
  result = vec4(mix(around, light + around * 0.25, solid), mix(glow * 0.4, 1.0, solid)) * seen;
}`]},tf=(e,t,n)=>t*n,V={points:40,step:.5,ahead:4},H=[0,0,0],nf=(e,t)=>{let n=Math.floor(t),r=t-n;return[0,1,2].map(t=>e[n*3+t]+r*(e[n*3+3+t]-e[n*3+t]))},rf={normal:12,most:24},af=e=>e-Math.floor(e),of=(e,t)=>af(Math.sin(e*127.1+t*311.7+74.7)*43758.5453);function sf(e,t,n,r,i,a=tf){let o=e/V.step+V.points,s=Math.floor(o)-(V.points-V.ahead/V.step),c=function(e){for(let t=H.length/3;t<e;t++){let e=t*V.step,n=.05*Math.sin(e*.083)+.05*Math.sin(e*.29+2),r=.12+.42*Math.sin(e*.119+.6)+.22*Math.sin(e*.27),i=Math.cos(r)*V.step,a=(t-1)*3;H.push(H[a]+Math.sin(n)*i,H[a+1]+Math.sin(r)*V.step,H[a+2]+Math.cos(n)*i)}return H}(s+V.points+1),l=nf(c,o),u=(s-o)*V.step,d=Float32Array.from(c.slice(s*3,(s+V.points)*3),(e,t)=>e-l[t%3]);for(let e=0;e<V.points;e++)d[e*3+1]=(d[e*3+1]-(u+e*V.step)*.1131)*.4;let f=Math.min(n,rf.most),p=(e=>Math.PI*(1-e))(i),m=Array.from({length:f},(n,i)=>{let o=r?p*(i%2?-1:1)*(.1+.9*af(i*.618+.35)):p,s=af(i*.382+.2)+a(`x${i}`,e,Math.sin(o))/22,c=(i+.3*of(i,1))/f+(a(`z${i}`,e,Math.cos(o))-t)/30,l=of(i,2+7*Math.floor(s)+Math.floor(c));return[(af(s)*2-1)*11,af(c)*30-2,o,i+Math.min(l,.999)]}),h=new Float32Array(rf.most*4);return h.set(m.sort((e,t)=>t[1]-e[1]).flat()),{first:u,points:d,field:h,drift:(l[1]-o*V.step*.1131)*.4}}const U={skin:1500,ribs:1088,edge:480,rings:360,arms:1200,tentacles:2340},cf=Object.values(U).reduce((e,t)=>e+t),lf=e=>Math.max(1,Math.floor(rf.normal*e+.5)),uf=`#version 300 es
precision highp float;
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float d = length(corner);
  float w = fwidth(d);
  float alpha = light.a * (1.0 - smoothstep(max(0.55, 1.0 - 2.0 * w), 1.0, d));
  result = vec4(light.rgb * alpha, alpha * 0.8);
}`,df=`${I}
out vec2 corner;
out vec4 light;
float swell(vec3 p) { return noise(p.xy * 1.4 + p.z * 0.8 + vec2(flow * 0.16, 40.0)) + noise(p.yz * 1.4 - p.x * 0.8 + vec2(90.0, flow * 0.13)) - 1.0; }
vec3 turn(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c); }
vec3 tilt(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
void main() {
  // The dots have equal distances. Whole numbers keep the angles exact.
  float total = floor(6000.0 * particles + 0.5);
  float y = 1.0 - (float(gl_InstanceID) + 0.5) * 2.0 / total;
  float angle = float(uint(gl_InstanceID) * 2654435769u) / 4294967296.0 * 6.2831853;
  vec3 p = vec3(cos(angle) * sqrt(1.0 - y * y), y, sin(angle) * sqrt(1.0 - y * y));
  float open = level * level * (3.0 - 2.0 * level);
  float push = swell(p);
  float radius = 0.68 + 0.62 * open;
  float high = push * (0.07 + 0.1 * energy);
  // The axis of the globe moves slowly, so all sides become visible.
  vec3 n = tilt(turn(p, flow * 0.13), 0.45 + 0.5 * sin(flow * 0.06));
  vec3 q = n * radius * (1.0 + high);
  float depth = q.z + 4.6;
  float front = -n.z;
  // Large and small dots make a pattern that flows over the globe.
  float pattern = smoothstep(-0.45, 0.5, push);
  pattern = mix(pattern, 0.55, dots.y);
  float wide = (0.006 + 0.0155 * pattern) * dots.x * (0.75 + 0.25 * radius) * power(particles, -0.42) * (front > 0.0 || dots.y > 0.5 ? 1.0 : 0.7);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  float scale = wide * 2.75 / (dots.y > 0.5 ? 4.0 : depth) * ahead.y;
  float least = 1.2 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  // The dots lie flat on the globe, so they are narrow near its edge.
  vec2 way = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(1.0, 0.0);
  vec2 c = vec2(corner.x * (dots.y > 0.5 ? 1.0 : max(abs(n.z), 0.3)), corner.y) * scale;
  vec2 place = q.xy * 2.75 / depth * ahead.y + vec2(0.0, ahead.x) + way * c.x + vec2(-way.y, way.x) * c.y;
  gl_Position = vec4(place * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  vec3 color = mix(colors[1], colors[0], smoothstep(-0.7, 0.8, n.y + push * 0.6));
  color = mix(color, colors[3], 0.65 * smoothstep(0.55, 1.0, pattern) * smoothstep(-0.2, 0.7, dot(n, vec3(-0.4, 0.6, -0.7))));
  float bright = front > 0.0 ? 0.62 + 0.38 * front : 0.1 + 0.12 * (1.0 + front);
  light = vec4(color, bright * dim * (0.7 + 0.3 * open));
  if (ahead.z > 0.0) light.a *= ahead.z;
}`,ep=`${I}
${L}
// For each jellyfish: the place to the side and in front of the camera, the direction and a number of its own.
uniform vec4 field[${rf.most}];
// How far they went up or down.
uniform float drift;
// The direction of this jellyfish, compared with the route.
vec2 heading = vec2(1.0, 0.0);
uniform vec3 way[${V.points}];
// The distance of the first point of the route.
uniform float first;
// The breath now, and three moments before now. The movement goes from the top to the tentacles.
uniform vec4 trail;

float past(float x) {
  x = clamp(x, 0.0, 1.0) * 3.0;
  float a = x < 1.0 ? mix(trail.x, trail.y, x) : x < 2.0 ? mix(trail.y, trail.z, x - 1.0) : mix(trail.z, trail.w, x - 2.0);
  return a;
}
vec3 route3(float s) {
  float x = clamp((s - first) / ${V.step.toFixed(2)}, 1.0, ${(V.points-2.01).toFixed(2)});
  int i = int(x);
  float t = x - float(i), u = 1.0 - t;
  vec3 p = (way[i - 1] * u * u * u + way[i] * (3.0 * t * t * t - 6.0 * t * t + 4.0) + way[i + 1] * (3.0 * u * u * u - 6.0 * u * u + 4.0) + way[i + 2] * t * t * t) / 6.0;
  return vec3(p.x * heading.x + p.z * heading.y, p.y, p.z * heading.x - p.x * heading.y);
}

// At the end of its way, a jellyfish is not visible.
float edge_ = 1.0;
struct Jelly { vec3 middle, ahead, side, up; float s, large, seed; };
Jelly jelly(int who) {
  Jelly j;
  // The jellyfish are in the view of the camera, from far to near. Each can have its own direction.
  vec4 own = field[who];
  j.seed = fract(own.w);
  float turned = yaw(), c = cos(turned), s = sin(turned);
  heading = vec2(cos(own.z + turned), sin(own.z + turned));
  j.large = (0.68 + 0.45 * fract(j.seed * 17.3)) * travel;
  j.s = 0.0;
  j.ahead = normalize(route3(0.3) - route3(-0.3));
  j.side = normalize(cross(vec3(0.0, 1.0, 0.0), j.ahead));
  j.up = cross(j.ahead, j.side);
  // At the edges of the field and very near the camera, it is not visible.
  edge_ = smoothstep(28.0, 21.0, own.y) * smoothstep(11.0, 8.0, abs(own.x)) * smoothstep(0.2, 0.8, own.y) * smoothstep(1.2, 3.2, length(own.xy));
  vec2 p = eye().xz + vec2(own.x * c + own.y * s, own.y * c - own.x * s);
  j.middle = vec3(p.x, inside(p, standing(p.y) + (kind > 13 ? -2.6 + 5.0 * fract(j.seed * 41.7) : -0.5 + 2.8 * fract(j.seed * 41.7)) + drift, 1.1 * j.large), p.y);
  return j;
}
vec3 view(vec3 p) { return inView(p); }
// A point on the skin: xy is the distance from the axis and the place along the axis. v goes from the top (0) to the edge (1).
vec2 bell(float v) {
  float open = past(v * 0.35);
  float a = v * mix(2.0, 1.62, open);
  return vec2(mix(0.6, 1.0, open) * sin(a) * (1.0 - 0.1 * v * (1.0 - open)), mix(0.84, 0.62, open) * cos(a));
}
float smoothNoise(float a, float b) { return noise(vec2(a, b)) * 2.0 - 1.0; }

// A point of an arm or a tentacle. p is the start of the arm, "down" is the distance from the start, and "share" goes from 0 to 1.
// The arms and the tentacles follow the line that the jellyfish swam. They also move freely.
vec3 strand(Jelly j, vec3 p, float share, float down, float free, float line) {
  // The breath goes down through the tentacles as a wave.
  p.xy *= 1.0 + 0.45 * (past(0.3 + 0.7 * share) - 0.5) * smoothstep(0.0, 0.25, share);
  p.z -= down;
  // Noise has no fixed rhythm, so each tentacle moves in its own way.
  vec2 wave = vec2(smoothNoise(down * 0.75 - flow * 0.42, line), smoothNoise(down * 0.75 - flow * 0.38 + 50.0, line + 3.7))
    + 0.45 * vec2(smoothNoise(down * 1.9 - flow * 0.8, line + 31.0), smoothNoise(down * 1.9 - flow * 0.74 + 20.0, line + 47.0));
  p.xy += wave * free * power(share, 0.85);
  // Take the bend of the line that is behind the jellyfish.
  float length_ = down * j.large;
  return j.middle + (j.side * p.x + j.up * p.y + j.ahead * p.z) * j.large + route3(j.s - length_) - route3(j.s) + j.ahead * length_;
}
float lens() { return FOCUS; }
// Things very near the camera and far away disappear slowly.
float seen(float z) {
  return edge_ * smoothstep(0.5, 2.0, z) * exp(-power(z * haze * 0.65, 1.35));
}
float uncovered(vec3 q) { return visible(q.xy * lens() * ahead.y / max(q.z, 0.2) * vec2(size.y / size.x, 1.0) * 0.5 + 0.5, q.z); }
`,tp=`${ep}
out vec2 corner;
out vec4 light;

void main() {
  int who = gl_InstanceID / ${cf}, n = gl_InstanceID % ${cf};
  Jelly j = jelly(who);
  vec2 id = vec2(n % 256, n / 256 + who * 29);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7);
  // The place next to the axis (xy) and along the axis (z), and the place in the world.
  vec3 p, place = vec3(0.0);
  float bright, wide = 0.011, warm = 0.0, down = 0.0;
  bool isSkin = false;
  vec2 normal = vec2(0.0);
  float angle;
  if (n < ${U.skin+U.ribs}) {
    float v;
    if (n < ${U.skin}) {
      v = sqrt((float(n) + 0.5) / ${U.skin}.0);
      angle = float(uint(n) * 2654435769u) / 4294967296.0 * 6.2831853;
      bright = 0.34;
      wide = 0.0085;
    } else {
      int k = n - ${U.skin};
      v = 0.16 + 0.84 * (float(k % 34) + 0.5) / 34.0;
      angle = float(k / 34) / 32.0 * 6.2831853;
      bright = 0.62 * smoothstep(0.1, 0.5, v);
      wide = 0.0085 + 0.006 * v;
    }
    vec2 q = bell(v);
    vec2 next = bell(v + 0.02) - q;
    normal = normalize(vec2(-next.y, next.x) + 0.00001);
    isSkin = true;
    float fold = 1.0 + 0.035 * cos(angle * 16.0) * smoothstep(0.6, 1.0, v);
    p = vec3(cos(angle) * q.x * fold, sin(angle) * q.x * fold, q.y);
    warm = 0.25 * smoothstep(0.75, 1.0, v);
  } else if (n < ${U.skin+U.ribs+U.edge}) {
    // Small flaps hang on the edge.
    int k = n - ${U.skin+U.ribs};
    angle = (float(k) + 0.5) / ${U.edge}.0 * 6.2831853;
    vec2 q = bell(1.0);
    float flap = abs(sin(angle * 16.0));
    float hang = (0.03 + 0.1 * flap) * float(k % 3) / 2.0;
    p = vec3(vec2(cos(angle), sin(angle)) * q.x * (1.0 - 0.25 * hang), q.y - hang);
    bright = 0.75;
    warm = 0.6;
  } else if (n < ${U.skin+U.ribs+U.edge+U.rings}) {
    // Four rings of light in the middle.
    int k = n - ${U.skin+U.ribs+U.edge};
    float quarter = float(k % 4) * 1.5707963 + 0.4;
    float turn = b * 6.2831853;
    float open = past(0.1);
    vec2 middle = vec2(cos(quarter), sin(quarter)) * 0.27;
    vec2 ring = vec2(cos(turn), sin(turn)) * (0.15 + 0.035 * a);
    p = vec3((middle + ring) * mix(0.72, 1.0, open), mix(0.52, 0.34, open) - 0.35 * dot(ring + middle, ring + middle) + 0.05 * c);
    bright = 0.55;
    warm = 0.85;
    wide = 0.0105;
  } else {
    float share, free, own;
    if (n < ${U.skin+U.ribs+U.edge+U.rings+U.arms}) {
      int k = n - ${U.skin+U.ribs+U.edge+U.rings};
      own = float(k % 4);
      share = (float(k / 4) + a) / 300.0;
      angle = own * 1.5707963 + 0.8;
      down = share * (1.9 + 0.5 * hash(vec2(own, j.seed * 90.0)));
      // Each arm is a ribbon with waves.
      float across = (b - 0.5) * 2.0;
      float ruffle = sin(share * 34.0 - flow * 1.1 + own * 2.0) * abs(across);
      vec2 out_ = vec2(cos(angle), sin(angle));
      vec2 arm = out_ * (0.13 + 0.07 * ruffle) + vec2(-out_.y, out_.x) * across * 0.17 * (1.0 - 0.75 * share);
      p = vec3(arm * (1.0 - 0.45 * share), 0.32);
      free = 0.42;
      bright = 0.5 * (1.0 - share * 0.75) * (0.55 + 0.45 * abs(across));
      warm = 0.75 * (1.0 - share);
      wide = 0.0095;
      own += 60.0;
    } else {
      int k = n - ${U.skin+U.ribs+U.edge+U.rings+U.arms};
      own = float(k % 26);
      share = (float(k / 26) + 0.5) / 90.0;
      angle = (own + 0.5 * hash(vec2(own, 5.0))) / 26.0 * 6.2831853;
      down = share * (2.0 + 1.9 * hash(vec2(own, 11.0 + float(who))));
      vec2 q = bell(1.0);
      p = vec3(vec2(cos(angle), sin(angle)) * q.x * 0.96 * mix(1.0, 0.5, smoothstep(0.0, 1.0, share)), q.y);
      free = 0.8;
      bright = 0.8 * power(1.0 - share, 0.8) + 0.06;
      wide = 0.0125 - 0.006 * share;
      warm = 0.35 * (1.0 - share);
    }
    place = strand(j, p, share, down, free, own * 7.31 + j.seed * 97.0);
  }
  if (down == 0.0) place = j.middle + (j.side * p.x + j.up * p.y + j.ahead * p.z) * j.large;
  vec3 q = view(place);
  if (isSkin) {
    // The skin is thin. It gives the most light where you look along it.
    vec3 m = j.side * cos(angle) * normal.x + j.up * sin(angle) * normal.x + j.ahead * normal.y;
    vec3 turned = view(place + m * 0.01) - q;
    float along = 1.0 - min(1.0, abs(turned.z) * 100.0);
    bright *= 0.5 + 1.5 * along * along;
  }
  float blur = abs(q.z - 6.5) * 0.0011;
  float z = max(q.z, 0.2);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  float scale = (wide * j.large * (1.0 + 0.25 * energy) + blur) * lens() / z * ahead.y;
  float least = 1.3 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  vec2 at = q.xy * lens() / z * ahead.y + corner * scale;
  gl_Position = q.z < 0.6 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(at * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  // Each jellyfish has its own mix of the colors.
  vec3 skin = mix(colors[1], colors[0], 0.15 + 0.7 * j.seed);
  vec3 color = mix(skin, mix(colors[0], colors[3], 0.6), warm);
  color = mix(color, mix(colors[1], colors[2], 0.35), smoothstep(0.5, 3.2, down) * 0.7);
  light = vec4(color, min(1.0, bright * (0.75 + 0.35 * level)) * dim * seen(q.z) * uncovered(q) / (1.0 + blur * 60.0));
  if (ahead.z > 0.0) light.a *= ahead.z;
}`,np=`${ep}
out vec2 corner;
out vec4 light;
void main() {
  Jelly j = jelly(gl_InstanceID);
  vec3 q = view(j.middle - j.ahead * 0.15 * j.large);
  float z = max(q.z, 0.2);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec2 at = (q.xy + corner * (1.75 + 0.35 * past(0.1)) * j.large) * lens() / z * ahead.y;
  gl_Position = q.z < 0.6 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(at * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  light = vec4(mix(colors[1], colors[0], 0.15 + 0.7 * j.seed), seen(q.z) * uncovered(q));
}`,rp=`${R}
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float r = dot(corner, corner);
  float soft = power(1.0 - min(r, 1.0), 2.0) * light.a;
  float glow = soft * (0.07 + 0.13 * level) * (self == 17 ? 0.5 : self == 18 ? 1.7 : 1.0) * (ahead.z > 0.0 ? 0.6 * ahead.z : 1.0);
  result = vec4(light.rgb * glow + (hash(gl_FragCoord.xy) - 0.5) / 255.0 * step(0.001, soft), 0.0);
}`,ip=`${R}
in vec2 at;
out vec4 result;
void main() {
  vec2 p = at * vec2(size.x / size.y, 1.0);
  vec3 deep = power(colors[2], vec3(2.2)), middle = power(colors[1], vec3(2.2));
  float h = 0.4 * sin(flow * 0.014 + 0.4);
  float up = p.y * 0.5 + 0.5 - h * 0.45;
  vec3 color = deep * (0.035 + 0.13 * smoothstep(-0.2, 1.4, up)) + middle * 0.12 * power(clamp(up, 0.0, 1.5), 2.5) * (0.6 + 0.5 * level);
  color += middle * 0.05 * exp(-dot(p, p) * 0.9) * (0.5 + level);
  float beam = noise(vec2(p.x * 2.4 / (2.6 - p.y) * 2.0 + flow * 0.03, flow * 0.05)) * noise(vec2(p.x * 5.5 / (2.6 - p.y) * 2.0 - flow * 0.04, 9.0 + flow * 0.04));
  color += middle * beam * 0.22 * smoothstep(-0.7, 1.2, p.y - h) * (0.5 + 0.6 * level);
  result = shown(color);
}`,ap={globe:[df,uf],jelly:[tp,uf],aura:[np,rp],depth:[z,ip]},op={count:7,dots:2600},sp={width:256,height:144,levels:6},cp=`${I}
out vec2 corner;
out vec4 light;
const float GAP = 6.4;
vec3 line(float z) { return vec3(1.9 * sin(z * 0.13) + 0.8 * sin(z * 0.29 + 1.0), 1.2 * sin(z * 0.17 + 2.0) + 0.5 * sin(z * 0.37), z); }
vec3 spin(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c); }
void main() {
  int total = int(${op.dots}.0 * particles + 0.5);
  int n = gl_InstanceID % total;
  // Draw from far to near.
  float who = float(${op.count-1} - gl_InstanceID / total);
  float at = trip + 20.0;
  float row = floor(at / GAP) + who;
  vec2 own = vec2(mod(row, 251.0), 13.0);
  float a = hash(own), b = hash(own + 31.0), c = hash(own + 77.0);
  // A quarter of the dots makes the inner skin.
  bool isInner = n % 4 == 0;
  float amount = floor(float(total) / 4.0), i = float(n / 4);
  if (!isInner) {
    i = float(n - n / 4 - 1);
    amount = float(total) - amount - 1.0;
  }
  float y = clamp(1.0 - (i + 0.5) * 2.0 / amount, -1.0, 1.0);
  float angle = float(uint(i) * 2654435769u) / 4294967296.0 * 6.2831853;
  vec3 s = vec3(cos(angle) * sqrt(1.0 - y * y), y, sin(angle) * sqrt(1.0 - y * y));
  float open = level * level * (3.0 - 2.0 * level);
  float push = noise(s.xy * 1.9 + s.z + vec2(flow * 0.17, a * 90.0)) + noise(s.yz * 1.9 - s.x + vec2(b * 90.0, flow * 0.14)) - 1.0;
  float radius = (1.9 + 0.7 * c) * (0.78 + 0.34 * open) * (isInner ? 0.5 : 1.0) * (1.0 + push * (0.09 + 0.08 * energy));
  float tilt = a * 6.0;
  vec3 p = spin(s, flow * (isInner ? -0.16 : 0.1) + b * 6.0) * radius;
  p = vec3(p.x * cos(tilt) - p.y * sin(tilt), p.x * sin(tilt) + p.y * cos(tilt), p.z);
  p += line(row * GAP) + vec3(a - 0.5, b - 0.5, 0.0) * 1.1;

  // The camera follows the line and turns slowly around its own axis.
  vec3 from = line(at), front = normalize(line(at + 5.0) - from);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), front)), up = cross(front, right);
  vec3 q = p - from;
  q = vec3(dot(q, right), dot(q, up), dot(q, front));
  float roll = 0.35 * sin(flow * 0.05);
  q.xy = vec2(q.x * cos(roll) - q.y * sin(roll), q.x * sin(roll) + q.y * cos(roll));
  float z = max(q.z, 0.05);
  float pattern = mix(smoothstep(-0.45, 0.5, push), 0.5, dots.y);
  float wide = (0.012 + 0.016 * pattern) * dots.x * power(particles, -0.4) * (1.0 + 0.3 * energy);
  // Dots next to the camera are not sharp.
  float blur = 0.005 * smoothstep(1.6, 0.3, z);
  float scale = (wide + blur) * 1.5 / z * ahead.y;
  float least = 1.2 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  gl_Position = q.z < 0.12 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4((q.xy * 1.5 / z * ahead.y + corner * scale) * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  float far = ${op.count-1}.0 * GAP;
  float seen = smoothstep(far, far * 0.45, z) * smoothstep(0.12, 0.8, z);
  vec3 color = mix(mix(colors[1], colors[0], fract(row * 0.618)), colors[3], isInner ? 0.55 : 0.5 * smoothstep(0.6, 1.0, pattern));
  light = vec4(color, seen * dim * (0.55 + 0.35 * open) * wide / (wide + blur));
  if (ahead.z > 0.0) light.a *= ahead.z;
}`,lp=`${I}
${L}
// How much faster than the landscape the bubbles come to the camera.
uniform float approach;
out vec2 corner;
flat out vec3 own;
// The distance of the middle, the radius, and how visible the bubble is.
flat out vec3 where;
// Each bubble turns in its own direction and at its own speed, so they play around each other.
vec3 dance(vec3 a, vec3 b) {
  float t = flow * (0.22 + 0.5 * a.x) * (b.x < 0.5 ? -1.0 : 1.0) + a.y * 6.2831853;
  vec3 wide = vec3(cos(t), 0.8 * sin(t * 1.27 + b.y * 6.0), sin(t * 0.83 + b.z * 6.0)) * (0.45 + 0.55 * a.z);
  float u = flow * (0.7 + 0.6 * b.y) + b.z * 6.2831853;
  return wide + vec3(sin(u), cos(u * 0.9), 0.0) * 0.16;
}
void main() {
  float i = float(gl_InstanceID), wide = size.x / size.y;
  float open = level * level * (3.0 - 2.0 * level);
  corner = (vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0) * 1.06;
  // The bubbles are in the landscape, from far to near. The field has no end.
  float total = max(1.0, floor(110.0 * particles + 0.5));
  const float DEEP = 40.0;
  float gap = DEEP / total;
  float row = floor((route + approach) / gap) + total - i;
  vec2 id = vec2(mod(row, 251.0), mod(floor(row / 251.0), 251.0));
  own = vec3(hash(id + 3.0), hash(id + 17.0), hash(id + 29.0));
  vec3 more = vec3(hash(id + 43.0), hash(id + 59.0), hash(id + 71.0));
  // Many small bubbles, and some large bubbles.
  float radius = (0.12 + 0.32 * own.x + 0.65 * power(own.z, 4.0)) * (0.8 + 0.4 * open) * travel;
  vec3 p = vec3(0.0, 0.0, row * gap - approach);
  p.x = road(p.z) + (more.x * 2.0 - 1.0) * 7.5;
  p.y = standing(p.z) - (kind == 13 ? 0.4 : 1.4) + 5.0 * more.y;
  p += dance(own, more) * vec3(1.5, 1.0, 1.1);
  p.y = inside(p.xz, p.y, radius + 0.1);
  vec4 q = project(p);
  float far = p.z - route;
  where = vec3(q.w, radius, smoothstep(radius + 0.15, radius * 1.7 + 0.9, q.w) * smoothstep(DEEP - 1.0, DEEP * 0.7, far) * exp(-power(max(far, 0.0) * haze, 1.35)));
  gl_Position = q.w < 0.15 || where.z <= 0.0 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q.xy / q.w + corner * radius * FOCUS / q.w * vec2(1.0 / wide, 1.0), 0.0, 1.0);
}`,up=`${R}
${L}
in vec2 corner;
flat in vec3 own;
flat in vec3 where;
out vec4 result;
uniform sampler2D ripples;
// The clock of the colors.
uniform float coloring;
// A thin film of soap shows some colors and removes others. This depends on its thickness (in nanometers) and on the angle.
vec3 film(float thick, float facing) {
  float bent = sqrt(1.0 - (1.0 - facing * facing) / 1.77);
  vec3 wave = sin(6.2831853 * 1.33 * thick * bent / vec3(650.0, 540.0, 450.0));
  return wave * wave;
}
float thickness(vec3 n) {
  // The soap moves down, so the film is thin at the top. Streams fold into each other and mix the colors all the time.
  float t = coloring * (2.0 + 0.8 * own.y) + own.x * 60.0;
  float turn = 0.7 * sin(t * 0.11) + n.z * 0.5;
  vec2 p = vec2(n.x * cos(turn) - n.y * sin(turn), n.x * sin(turn) + n.y * cos(turn)) * 1.2 + own.xy * 40.0;
  vec2 bend = vec2(noise(p + vec2(t * 0.17, 7.0)), noise(p + vec2(30.0, -t * 0.14))) - 0.5;
  vec2 fold = vec2(noise(p * 1.4 + bend * 2.6 + vec2(60.0, t * 0.2)), noise(p * 1.4 + bend * 2.6 + vec2(-t * 0.16, 90.0))) - 0.5;
  float stream = noise(p * vec2(1.0, 1.6) + fold * 3.0 + vec2(t * 0.06, t * 0.1)) - 0.5;
  // The whole film also becomes thicker and thinner, so each bubble gets other colors in some seconds.
  float swell = sin(t * 0.21) + 0.6 * sin(t * 0.137 + 2.0);
  return 430.0 - 150.0 * n.y + 340.0 * stream + 130.0 * fold.x + 105.0 * swell + 60.0 * own.z;
}
// The reflection of a bright part of the sky, with soft edges.
float window(vec3 n, vec2 middle, vec2 half_) {
  vec2 q = (n.xy - middle) / half_;
  // The skin is round, so the window is bent.
  q.x += q.y * q.y * 0.22 * sign(middle.x);
  q *= q;
  return smoothstep(1.0, 0.35, dot(q, q)) * (0.8 + 0.2 * q.y);
}
void main() {
  float turn = atan(corner.y, corner.x), r = length(corner);
  // A large bubble is never exactly round.
  r /= 1.0 + 0.018 * sin(turn * 2.0 + flow * 1.3 + own.x * 6.0) + 0.009 * sin(turn * 3.0 - flow * 1.7 + own.y * 6.0);
  float w = fwidth(r);
  float whole = 1.0 - smoothstep(1.0 - 1.5 * w, 1.0, r);
  if (whole <= 0.0) discard;
  r = min(r, 0.9995);
  float z = sqrt(1.0 - r * r);
  vec2 p = vec2(cos(turn), sin(turn)) * r;
  vec3 near = vec3(p, z), back = vec3(p, -z);
  float edge = 0.035 + 0.965 * power(1.0 - z, 2.6);
  // The front skin shows the world like a round mirror. The back skin shows it upside down.
  vec2 way = p * (0.36 + 0.13 * r);
  vec3 up = textureLod(ripples, 0.5 + vec2(-way.x, way.y), 1.6).rgb;
  vec3 down = textureLod(ripples, 0.5 + vec2(way.x, -way.y), 2.4).rgb;
  vec3 a = film(thickness(near), max(z, 0.05)), b = film(thickness(back * vec3(-1.0, 1.0, 1.0) + 0.7), max(z, 0.05));
  // The colors are strong, because the camera looks at the bright sky in the film.
  vec3 color = a * (up * 1.1 + 0.27) * (edge * 1.1 + 0.2) + b * (down * 0.75 + 0.18) * (edge * 0.8 + 0.12);
  color += mix(a, vec3(1.0), 0.75) * window(near, vec2(-0.46, 0.5), vec2(0.15, 0.19)) * 0.62;
  color += mix(b, vec3(1.0), 0.6) * window(back, vec2(0.42, -0.47), vec2(0.1, 0.13)) * 0.32;
  // A soft line of light along the inside of the edge.
  float line = smoothstep(0.9, 0.985, r) * smoothstep(1.0, 0.985, r);
  color += mix(a, vec3(1.0), 0.35) * line * (0.2 + 0.3 * max(0.0, dot(normalize(p + 0.0001), vec2(-0.6, 0.8)))) * (0.4 + dot(up, vec3(0.33)));
  float share = min(1.0, edge * 0.72 + 0.14 + 0.3 * smoothstep(0.75, 1.0, dot(up, vec3(0.333))));
  float show = whole * ahead.z * where.z * visible(gl_FragCoord.xy / size, where.x - z * where.y);
  result = vec4(color * show, share * show);
}`,dp=`${I}
${L}
uniform float approach;
out vec2 corner;
out vec4 light;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), d = hash(id + 33.1);
  const float DEEP = 26.0;
  float from = route + approach;
  float far = mod(a * DEEP + fract(d * 91.7) - from, DEEP);
  // A particle that comes back gets another place.
  float turn = mod(floor((a * DEEP + fract(d * 91.7) - from) / DEEP), 89.0);
  vec2 other = vec2(hash(id + turn * 3.0 + 5.0), hash(id + turn * 7.0 + 101.0));
  float t = flow * (0.25 + 0.35 * d);
  vec3 p = vec3(0.0, 0.0, route + far + 0.3 * sin(t * 0.8 + c * 50.0));
  p.x = road(p.z) + (other.x * 2.0 - 1.0) * 8.5 + 0.45 * sin(t + b * 40.0) + 0.2 * sin(t * 2.3 + c * 30.0);
  // The particles rise with the inhalation and sink with the exhalation.
  p.y = standing(p.z) - 2.2 + 6.2 * other.y + 0.4 * sin(t * 0.9 + a * 50.0) + (level - 0.5) * 0.7;
  p.y = inside(p.xz, p.y, 0.12);
  vec4 q = project(p);
  float z = max(q.w, 0.1);
  float wide = (0.015 + 0.032 * d * d) * (1.0 + 0.3 * energy) * travel;
  float blur = 0.02 * smoothstep(2.2, 0.4, z);
  float scale = (wide + blur) * 1.8 * FOCUS / z;
  float least = 1.6 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  gl_Position = q.w < 0.2 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q.xy / q.w + corner * scale * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  float seen = smoothstep(0.2, 1.0, z) * smoothstep(DEEP, DEEP * 0.6, far) * exp(-power(far * haze * 0.7, 1.35)) * visible(q.xy / z * 0.5 + 0.5, z);
  float alpha = (0.3 + 0.6 * level) * (0.65 + 0.35 * sin(flow * (0.5 + d) + a * 70.0)) * seen * sqrt(dim) * wide / (wide + blur);
  light = vec4(mix(colors[3], colors[0], b), alpha * ahead.z);
}`,em=`${I}
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float a = power(1.0 - length(corner), 1.6) * light.a;
  result = vec4(light.rgb * a, a);
}`,tm={orb:[cp,uf],bubble:[lp,up],mote:[dp,em]},W={around:97,along:41,across:15,arms:4,threads:28,parts:60},nm=`${ep}
uniform int who;
// For the skin: 0 is the far side, 1 is the inner skin, 2 is the near side.
uniform int layer;
out vec3 spot;
out vec3 facing;
out vec4 look;
out float seen_;
flat out float seed;
void show(vec3 place) {
  spot = view(place);
  seen_ = seen(spot.z);
  gl_Position = vec4(spot.xy * lens() * ahead.y * vec2(size.y / size.x, 1.0), 0.0, spot.z);
}
`,rm=`${nm}
vec3 skin(float v, float angle) {
  vec2 q = bell(v);
  float rim = bell(1.0).y;
  if (layer == 1) q = vec2(q.x * mix(0.84, 0.985, v * v * v), rim + (q.y - rim) * 0.7);
  // The edge has round flaps, and the skin has soft folds near the edge.
  float low = smoothstep(0.72, 1.0, v);
  float r = q.x * (1.0 + 0.03 * cos(angle * 16.0) * low);
  return vec3(cos(angle) * r, sin(angle) * r, q.y - 0.075 * low * low * abs(cos(angle * 8.0)));
}
void main() {
  Jelly j = jelly(who);
  float angle = float(gl_VertexID % ${W.around}) / ${W.around-1}.0 * 6.2831853;
  float v = float(gl_VertexID / ${W.around}) / ${W.along-1}.0;
  float at = max(v, 0.012);
  vec3 p = skin(v, angle), a = skin(at, angle + 0.02) - skin(at, angle - 0.02), b = skin(at + 0.01, angle) - skin(at - 0.01, angle);
  vec3 n = normalize(cross(b, a));
  vec3 place = j.middle + (j.side * p.x + j.up * p.y + j.ahead * p.z) * j.large;
  vec3 m = j.side * n.x + j.up * n.y + j.ahead * n.z;
  show(place);
  facing = view(place + m) - spot;
  look = vec4(v, angle, 0.0, m.y);
  seed = j.seed;
}`,im=`${R}
${L}
in vec3 spot;
in vec3 facing;
in vec4 look;
in float seen_;
flat in float seed;
out vec4 result;
uniform sampler2D grains;
// The same numbers as noise(), but from an image. This is faster, and the skin has many layers.
float grain(vec2 p) {
  vec2 i = floor(p), f = p - i;
  return textureLod(grains, (i + f * f * f * (f * (f * 6.0 - 15.0) + 10.0) + 0.5) / 256.0, 0.0).r;
}
// The palette of the user gives a soft tint. The glow uses the full colors.
vec3 body() { return mix(vec3(0.86, 0.92, 1.0), mix(colors[1], colors[0], 0.2 + 0.7 * seed), 0.45); }
vec3 warmth() { return mix(vec3(1.0, 0.7, 0.66), colors[0], 0.3); }
vec3 glowing(float part) { return mix(mix(colors[0], colors[1], 0.35 * seed), colors[3], part); }
// A narrow bright line with a wide soft glow. x is the distance from the middle, and w is the width.
float shine(float x, float w) { return exp(-x * x / (w * w)) + 0.28 * exp(-abs(x) / (w * 2.6)); }
void put(vec3 light, float alpha) {
  float share = seen_ * ahead.z * visible(gl_FragCoord.xy / size, spot.z);
  result = vec4(min(light, vec3(1.2)) * share, clamp(alpha, 0.0, 1.0) * share);
}
`,am=`${im}
uniform int layer;
void main() {
  float v = look.x, angle = look.y;
  vec3 n = normalize(facing), ray = normalize(vec3(spot.xy, spot.z));
  float f = -dot(n, ray);
  if (layer == 0 ? f > 0.0 : layer == 2 ? f <= 0.0 : false) discard;
  // The skin ends softly at its outline, so the outline has no steps.
  float side = abs(f);
  float whole = layer == 1 ? 1.0 : smoothstep(0.0, max(fwidth(f) * 1.8, 0.001), side);
  whole *= smoothstep(1.0, 1.0 - fwidth(v) * 1.5, v);
  bool isLight = self == 18;
  vec2 flat_ = vec2(cos(angle), sin(angle)) * v;
  float rim = power(1.0 - side, 2.6);
  float light = 0.5 + 0.5 * smoothstep(-0.8, 1.0, look.w);
  float speck = grain(flat_ * 23.0 + seed * 50.0) * 0.6 + grain(flat_ * 51.0) * 0.4;
  float wave = grain(flat_ * 4.0 + seed * 90.0);
  // Thin canals go from the middle to the edge.
  float turn = angle * 32.0 / 6.2831853 + (grain(flat_ * 7.0) - 0.5) * 0.35 * v;
  float beside = abs(fract(turn) - 0.5);
  float w = fwidth(turn);
  float canal = w > 0.5 ? 0.0 : smoothstep(0.075 + w, 0.02, beside) * smoothstep(0.15, 0.45, v);
  vec3 color;
  float alpha;
  if (layer == 1) {
    // Four bright rings, and the muscles that pull the skin together.
    float ring = 0.0;
    // The rings are only in the middle.
    if (v < 0.65) for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.5707963 + 0.4;
      vec2 out_ = vec2(cos(a), sin(a)), q = flat_ - out_ * 0.31;
      float d = abs(length(q) - 0.14 - 0.03 * (grain(q * 14.0 + a * 5.0) - 0.5));
      ring += smoothstep(0.05, 0.0, d) * smoothstep(1.0, 0.5, dot(normalize(q + 0.0001), out_));
    }
    ring = min(ring, 1.0);
    float muscle = smoothstep(0.45, 0.75, v) * (0.5 + 0.5 * sin(v * 95.0)) * 0.1;
    alpha = 0.05 + muscle + 0.16 * rim + ring * (isLight ? 0.3 : 0.5) * (0.8 + 0.3 * speck);
    color = mix(body(), warmth(), ring) * light * alpha * 1.25;
    if (isLight) color = color * 0.5 + glowing(0.25) * ring * (0.28 + 0.3 * level);
  } else {
    // One half of the jellyfish has dark bands like a compass.
    float band = smoothstep(0.2, 0.08, abs(fract(angle * 16.0 / 6.2831853 + 0.25) - 0.5) / (0.35 + 0.8 * v)) * smoothstep(0.22, 0.6, v) * step(0.45, seed);
    float edge = smoothstep(0.8, 0.98, v);
    alpha = 0.085 + 0.6 * rim + 0.1 * smoothstep(0.55, 0.8, speck) + 0.08 * wave + 0.13 * canal + 0.2 * edge + band * 0.2;
    vec3 base = mix(body(), warmth() * vec3(0.8, 0.5, 0.42), band * 0.75 + edge * 0.25);
    color = base * light * alpha * (0.95 + 0.25 * level);
    if (layer == 0) { color *= 0.6; alpha *= 0.6; }
    else {
      // Wet skin reflects the light from above.
      vec3 h = normalize(vec3(-0.35, 0.8, -0.75) - ray);
      float wet = max(dot(n, h), 0.0);
      color += vec3(0.9, 0.96, 1.0) * (power(wet, 90.0) * 0.5 + power(wet, 14.0) * 0.09) * (0.7 + 0.5 * wave);
    }
    if (isLight) {
      color *= 0.42;
      alpha *= 0.7;
      // Light runs along the lines, from the top to the edge.
      float run = 0.3 + 0.9 * power(0.5 + 0.5 * sin(v * 7.0 - flow * 1.9 + seed * 20.0), 3.0);
      float away = abs(fract(angle * 16.0 / 6.2831853 + 0.5) - 0.5) / 16.0 * 6.2831853 * max(sin(v * 1.7), 0.05);
      float stripe = shine(away, 0.011) * smoothstep(0.12, 0.3, v) * run;
      // Points of light between the lines, and a row along the edge.
      vec2 cell = vec2(angle * 32.0 / 6.2831853 + 0.5, v * 13.0);
      vec2 id = vec2(mod(floor(cell.x), 32.0), floor(cell.y));
      float pick = hash(id + seed * 60.0);
      vec2 off = (fract(cell) - 0.5 - (vec2(pick, hash(id + 9.0)) - 0.5) * 0.4) * vec2(0.196 * max(sin(v * 1.7), 0.05), 0.1);
      float dot_ = shine(length(off), 0.012 + 0.009 * pick) * step(0.5, pick) * smoothstep(0.25, 0.4, v) * (0.35 + 0.65 * sin(flow * (0.5 + pick) + pick * 40.0) * sin(flow * (0.5 + pick) + pick * 40.0));
      vec2 bead = vec2((fract(angle * 48.0 / 6.2831853) - 0.5) * 0.131, (v - 0.965) * 1.2);
      float row = shine(length(bead), 0.02);
      float power_ = (0.55 + 0.6 * level) * (layer == 0 ? 0.45 : 1.0);
      color += (glowing(0.15) * stripe * 0.95 + glowing(0.7) * dot_ * 0.95 + glowing(0.45) * row * 0.9) * power_;
      alpha += (stripe + dot_ + row) * 0.25;
    }
  }
  put(color * whole, alpha * whole);
}`,om=`${nm}
void main() {
  Jelly j = jelly(who);
  float own = float(gl_InstanceID);
  float share = float(gl_VertexID % ${W.around}) / ${W.around-1}.0;
  float across = float(gl_VertexID / ${W.around}) / ${(W.across-1)/2}.0 - 1.0;
  float angle = own * 1.5707963 + 0.8;
  float down = share * (2.0 + 0.6 * hash(vec2(own, j.seed * 90.0)));
  vec2 out_ = vec2(cos(angle), sin(angle));
  // Each arm is a thin ribbon. Its edges are longer than its middle, so they have many folds.
  float loose = across * across;
  float fold = (sin(share * 47.0 - flow * 0.9 + own * 2.0 + across * 1.3) * 0.6 + smoothNoise(share * 13.0 - flow * 0.35, own * 9.0 + sign(across) * 3.0 + j.seed * 40.0)) * loose;
  float wide = 0.19 * (1.0 - 0.72 * share) * smoothstep(-0.05, 0.12, share);
  vec2 arm = out_ * (0.12 + 0.12 * fold * (1.0 - 0.5 * share)) + vec2(-out_.y, out_.x) * across * wide * (1.0 + 0.25 * fold);
  show(strand(j, vec3(arm, 0.3), share, down, 0.42, (own + 60.0) * 7.31 + j.seed * 97.0));
  facing = vec3(0.0);
  look = vec4(share, across, 0.0, own);
  seed = j.seed;
}`,sm=`${im}
void main() {
  vec3 n = normalize(cross(dFdx(spot), dFdy(spot)) + 0.0000001);
  float side = abs(dot(n, normalize(spot)));
  float share = look.x, across = abs(look.y);
  float whole = smoothstep(1.0, 1.0 - max(0.08, fwidth(look.y) * 1.5), across) * smoothstep(0.0, 0.08, share) * smoothstep(1.0, 0.7, share);
  float specks = grain(vec2(share * 60.0, look.y * 7.0 + look.w * 10.0));
  float alpha = (0.2 + 0.4 * power(1.0 - side, 2.0) + 0.24 * smoothstep(0.55, 0.95, across) + 0.12 * specks) * (1.0 - 0.45 * share);
  vec3 color = mix(warmth(), body(), 0.35 + 0.5 * share) * alpha * (0.75 + 0.35 * abs(n.y));
  if (self == 18) {
    color *= 0.4;
    alpha *= 0.6;
    float line = shine((across - 0.86) * 0.16, 0.009) * (0.3 + 0.9 * power(0.5 + 0.5 * sin(share * 16.0 - flow * 1.9 + look.w), 3.0));
    color += glowing(0.3) * line * 0.6 * (0.5 + 0.6 * level) * (1.0 - share * 0.6);
  }
  put(color * whole, alpha * whole);
}`,cm=`${nm}
void main() {
  Jelly j = jelly(who);
  float own = float(gl_InstanceID);
  float share = float(gl_VertexID / 2) / ${W.parts}.0;
  float corner = float(gl_VertexID % 2) * 2.0 - 1.0;
  float angle = (own + 0.5 * hash(vec2(own, 5.0))) / ${W.threads}.0 * 6.2831853;
  float tall = 2.1 + 2.1 * hash(vec2(own, 11.0 + float(who)));
  vec2 q = bell(1.0);
  vec3 a, b;
  for (int i = 0; i < 2; i++) {
    float s = share + float(i) * 0.012;
    vec3 p = vec3(vec2(cos(angle), sin(angle)) * q.x * 0.95 * mix(1.0, 0.5, smoothstep(0.0, 1.0, s)), q.y - 0.02);
    a = b;
    b = strand(j, p, s, s * tall, 0.8, own * 7.31 + j.seed * 97.0);
  }
  show(a);
  // The waves make the tentacle longer. The lamps stay round.
  float stretch = length(b - a) / (0.012 * tall * j.large);
  vec3 next = view(b);
  vec2 way = next.xy / max(next.z, 0.3) - spot.xy / max(spot.z, 0.3);
  way = length(way) > 0.000001 ? normalize(way) : vec2(1.0, 0.0);
  // The ribbon is wider than the tentacle, so there is space for the glow.
  float wide = self == 18 ? 0.055 : mix(0.0125, 0.005, share);
  float least = 1.6 * max(spot.z, 0.3) / (size.y * lens() * ahead.y);
  float real = max(wide * j.large, least);
  spot.xy += vec2(-way.y, way.x) * corner * real;
  gl_Position.xy = spot.xy * lens() * ahead.y * vec2(size.y / size.x, 1.0);
  facing = vec3(share * tall, real / j.large, wide * j.large / real);
  look = vec4(share, corner, stretch, own);
  seed = j.seed;
}`,lm=`${im}
void main() {
  float share = look.x, across = abs(look.y);
  float down = facing.x, off = look.y * facing.y;
  if (self != 18) {
    float round_ = smoothstep(1.0, 0.25, across);
    float alpha = 0.55 * round_ * facing.z * (1.0 - 0.8 * share) * (0.75 + 0.25 * sin(down * 60.0));
    put(mix(mix(body(), warmth(), 0.45), body(), share) * alpha * 1.05, alpha);
    return;
  }
  float whole = power(1.0 - across * across, 1.5) * smoothstep(1.0, 0.985, share);
  float line = smoothstep(0.011, 0.003, abs(off)) * (1.0 - 0.75 * share);
  // Small lamps along the tentacle, and a larger lamp at its end.
  float step_ = 4.5, n = floor(down * step_);
  float lamp = shine(length(vec2((fract(down * step_) - 0.5) / step_ * look.z, off)), 0.0125) * (0.25 + 0.75 * power(0.5 + 0.5 * sin(n * 0.8 - flow * 1.9 + look.w), 2.0));
  float tip = shine(length(vec2((0.965 - share) * down / max(share, 0.01) * look.z, off)), 0.021);
  float glow = (0.55 + 0.6 * level) * facing.z;
  vec3 color = body() * line * 0.22 + (glowing(0.1) * line * 0.25 + glowing(0.45) * lamp * 0.8 + glowing(0.75) * tip * 1.1) * glow;
  put(color * whole, (line * 0.3 + lamp * 0.2 + tip * 0.3) * whole * facing.z);
}`,um={skin:[rm,am],frill:[om,sm],thread:[cm,lm]},dm={count:10,dots:2600},eh=`vec3 linear(int i) { return power(colors[i], vec3(2.2)); }
float solid(vec3 p) {
  float i = floor(p.z), f = fract(p.z);
  return mix(noise(p.xy + i * 17.3), noise(p.xy + (i + 1.0) * 17.3), f * f * (3.0 - 2.0 * f));
}
float dust(vec3 p) {
  float sum = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += solid(p) * a;
    p = vec3(TURN * p.xy, p.z).yzx * 2.03 + 11.7;
    a *= 0.5;
  }
  return sum;
}
// The sky turns slowly around one point, like the real sky. "way" is 1.0 or -1.0.
vec3 turned(vec3 d, float way) {
  const vec3 AXIS = vec3(-0.36, 0.7, 0.617);
  float a = flow * 0.005 * way;
  return d * cos(a) + cross(AXIS, d) * sin(a) + AXIS * dot(AXIS, d) * (1.0 - cos(a));
}
// The middle of the Milky Way is the plane with this direction.
const vec3 BAND = vec3(0.78, 0.5, -0.376);
// The height of the mountains and the trees at the horizon.
float skyline(vec3 d) {
  float a = atan(d.x, d.z);
  float h = 0.035 + 0.1 * noise(vec2(a * 3.1 + 20.0, 1.0)) + 0.03 * noise(vec2(a * 11.0 + 40.0, 2.0)) + 0.008 * noise(vec2(a * 47.0 + 90.0, 3.0));
  return h * h * 7.0;
}
float trees(vec3 d) {
  float a = atan(d.x, d.z) + 4.0;
  float h = 0.0;
  for (int i = 0; i < 2; i++) {
    float x = a * (i == 0 ? 95.0 : 142.0), n = floor(x);
    float tall = (0.35 + 0.65 * hash(vec2(n, 5.0 + float(i)))) * smoothstep(0.38, 0.62, noise(vec2(a * 4.3, 8.0)));
    float side = abs(fract(x) - 0.5) * 2.0;
    h = max(h, tall * (1.0 - side) * (0.85 + 0.15 * sin(side * 25.0)));
  }
  return 0.006 + 0.034 * h;
}
`,th=`${R}
${eh}
in vec2 at;
out vec4 result;
vec3 heaven(vec3 d) {
  vec3 color = mix(horizon, zenith, 1.0 - exp(-max(d.y, 0.0) * 3.0));
  vec3 q = turned(d, -1.0);
  float off = dot(q, BAND);
  float wide = exp(-off * off * 16.0), narrow = exp(-off * off * 70.0);
  float cloud = dust(q * 3.2 + 5.0), dark = dust(q * 6.5 + 30.0);
  float lanes = smoothstep(0.42, 0.62, dark) * narrow;
  vec3 milk = mix(mix(sunColor, vec3(0.6, 0.7, 1.0), 0.5), vec3(1.0, 0.82, 0.66), 0.55 * narrow);
  float bright = wide * smoothstep(0.2, 0.75, cloud) * 0.2 + narrow * (0.1 + 0.3 * cloud * cloud);
  color += milk * bright * (1.0 - 0.8 * lanes) * (0.55 + 0.65 * level) * smoothstep(-0.05, 0.35, d.y);
  color += sunColor * wide * smoothstep(0.52, 0.8, dust(q * 2.3 + 60.0)) * 0.12;
  return color;
}
// Now and then, a shooting star.
float shooting(vec3 d) {
  float turn = floor(flow / 17.0), t = (flow / 17.0 - turn) * 17.0 / 1.1;
  if (t > 1.0) return 0.0;
  vec2 p = vec2(atan(d.x, d.z) - yaw(), d.y);
  vec2 from = vec2((hash(vec2(turn, 3.0)) - 0.5) * 1.1, 0.42 + 0.3 * hash(vec2(turn, 9.0)));
  vec2 way = normalize(vec2(hash(vec2(turn, 21.0)) < 0.5 ? -1.0 : 1.0, -0.35 - 0.3 * hash(vec2(turn, 33.0))));
  float along = dot(p - from, way), across = dot(p - from, vec2(-way.y, way.x));
  float head = t * 0.5;
  float tail = smoothstep(head - 0.2, head, along) * step(along, head);
  return tail * tail * exp(-across * across * 900000.0) * sin(3.14159 * t);
}
void main() {
  vec3 d = direction(at), way = d;
  bool isWater = d.y < 0.0;
  float edge = 0.0;
  if (isWater) {
    // Soft waves on the lake. Far away they are smaller in the image.
    vec2 p = d.xz / max(-d.y, 0.002);
    float calmness = 0.012 * waveSize * smoothstep(0.0, 0.12, -d.y);
    d.y = -d.y;
    d.xy += (vec2(noise(p * vec2(1.6, 3.4) + vec2(tide * 0.12, tide * 0.2)), noise(p * vec2(2.3, 5.1) + vec2(50.0 - tide * 0.1, tide * 0.26))) - 0.5) * calmness * 2.0;
    d = normalize(vec3(d.x, max(d.y, 0.0), d.z));
  }
  vec3 color = heaven(d) + vec3(0.85, 0.92, 1.0) * shooting(d) * 1.6;
  float w = 1.5 / size.y / FOCUS;
  float far = skyline(d), near = trees(d);
  vec3 stone = mix(zenith, horizon, 0.45 + 0.4 * smoothstep(far, 0.0, d.y)) * 0.62;
  color = mix(color, stone, smoothstep(w, -w, d.y - far));
  color = mix(color, zenith * 0.22, smoothstep(w, -w, d.y - near));
  if (isWater) color = color * (0.42 + 0.3 * exp(-d.y * 5.0)) + zenith * 0.12;
  // A thin line of mist lies on the water.
  color += horizon * 0.35 * exp(-d.y * 60.0) * (0.6 + 0.5 * level);
  // The lake is 1.5 below the camera, and the hills are far away.
  result = shown(foggy(color, way, isWater ? min(1.5 / max(-way.y, 0.001), 160.0) : 160.0));
}`,nh=`${I}
${eh}
out vec2 corner;
out vec4 light;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), k = hash(id + 33.1);
  float y = b * 2.0 - 1.0;
  vec3 s = vec3(cos(a * 6.2831853) * sqrt(1.0 - y * y), y, sin(a * 6.2831853) * sqrt(1.0 - y * y));
  bool isMilk = gl_InstanceID % 2 == 0;
  // Half of the stars are small stars in the Milky Way.
  if (isMilk) s = normalize(s - BAND * dot(s, BAND) * (0.65 + 0.33 * k));
  vec3 d = kind == 13 ? turned(s, 1.0) : s;
  float bright = isMilk ? 0.12 + 0.35 * c * c : 0.14 + 1.1 * power(c, 26.0) + 0.3 * c * c;
  float visible = 1.0;
  if (kind == 13) {
    float w = 0.003;
    visible = smoothstep(0.0, w, d.y - max(skyline(d), trees(d))) * smoothstep(0.0, 0.25, d.y + 0.03);
    d.y *= mirror;
    if (mirror < 0.0) {
      visible *= 0.42;
      d.x += 0.004 * sin(flow * 0.9 + a * 40.0);
      d.y += 0.003 * sin(flow * 0.7 + b * 40.0);
    }
    // The air makes the stars twinkle.
    bright *= 0.72 + 0.28 * sin(flow * (1.2 + 2.6 * k) + a * 60.0);
  }
  vec4 q = project(eye() + d * 50.0);
  float scale = (0.0011 + 0.0042 * bright) * (1.0 + 0.2 * level);
  float least = 1.25 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  // The large stars get a soft glow.
  float glow = bright > 0.6 ? 3.2 : 1.4;
  gl_Position = q.w < 0.1 || visible <= 0.0 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q.xy / q.w + corner * scale * glow * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  vec3 color = k < 0.3 ? vec3(1.0, 0.82, 0.62) : k < 0.65 ? vec3(0.7, 0.82, 1.0) : vec3(1.0);
  light = vec4(mix(color, colors[0], 0.18), min(1.0, 0.35 + bright) * dim * visible * (0.8 + 0.3 * level));
}`,rh=`#version 300 es
precision highp float;
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float r = dot(corner, corner);
  float soft = max(0.0, 1.0 - r);
  float middle = smoothstep(0.32, 0.0, r);
  result = vec4(mix(light.rgb, vec3(1.0), middle * 0.5) * light.a * (middle + 0.3 * soft * soft), 0.0);
}`,ih=`${R}
${eh}
in vec2 at;
out vec4 result;
void main() {
  vec3 d = direction(at);
  vec3 q = d * 1.7 + vec3(0.0, 0.0, route * 0.004);
  vec3 bend = vec3(dust(q + 3.0), dust(q.zxy + 19.0), 0.4) * 1.5;
  float a = dust(q * 1.3 + bend), b = dust(q.yzx * 1.6 + bend * 1.3 + 40.0), c = dust(q * 3.4 - bend + 70.0);
  vec3 color = linear(2) * 0.035;
  color += linear(1) * smoothstep(0.42, 0.85, a) * (0.25 + c) * 0.55;
  color += linear(0) * smoothstep(0.5, 0.85, b) * c * 0.75;
  color += linear(3) * power(smoothstep(0.45, 0.8, a) * smoothstep(0.42, 0.75, b), 1.5) * 0.35;
  // Dark dust in front of the light.
  color *= 1.0 - 0.75 * smoothstep(0.48, 0.68, dust(q * 2.4 + 90.0));
  result = shown(color * (0.55 + 0.6 * level));
}`,ah=`${I}
${eh}
out vec2 corner;
out vec4 light;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), k = hash(id + 33.1);
  const float DEEP = 90.0;
  float z = route + mod(a * DEEP + fract(k * 91.7) - route, DEEP);
  // No star is exactly on the route.
  float r = 0.7 + 34.0 * power(b, 0.62), turn = c * 6.2831853;
  vec3 p = vec3(road(z) + cos(turn) * r, climb(z) + sin(turn) * r, z);
  vec4 q = project(p);
  float far = max(q.w, 0.05);
  float large = 0.006 + 0.05 * power(k, 14.0);
  float scale = large * (1.0 + 0.35 * level + 0.3 * energy) * FOCUS / far * 2.4;
  float least = 1.3 / size.y;
  float dim = min(1.0, scale * scale / (least * least) * 6.0);
  scale = max(scale, least);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  float seen = smoothstep(DEEP, DEEP * 0.6, z - route) * smoothstep(0.3, 1.6, far);
  gl_Position = q.w < 0.2 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q.xy / q.w + corner * scale * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  float hue = fract(c * 37.0);
  vec3 color = hue < 0.35 ? colors[3] : hue < 0.7 ? mix(colors[0], vec3(1.0), 0.45) : mix(colors[1], vec3(1.0), 0.45);
  light = vec4(color, seen * dim);
}`,oh=`${I}
${eh}
out vec2 corner;
out vec4 light;
void main() {
  const float GAP = 15.0;
  int who = gl_InstanceID / ${dm.dots}, n = gl_InstanceID % ${dm.dots};
  float row = floor(route / GAP) + float(who);
  vec2 own = vec2(mod(row, 251.0), 9.0);
  float h0 = hash(own), h1 = hash(own + 31.0), h2 = hash(own + 77.0), h3 = hash(own + 123.0);
  vec2 id = vec2(n % 256, n / 256);
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), k = hash(id + 33.1);
  float z = row * GAP;
  float away = (mod(row, 2.0) < 0.5 ? -1.0 : 1.0) * (6.0 + 9.0 * h0);
  vec3 middle = vec3(road(z) + away, climb(z) + (h1 - 0.5) * 11.0, z);
  float r = n % 5 == 0 ? 0.24 * b * b : power(b, 0.75);
  float open = 0.82 + 0.36 * level;
  float angle = (a < 0.5 ? 0.0 : 3.14159) + 5.2 * power(r, 0.6) / open + (c - 0.5) * (0.5 + 0.9 * k) + flow * 0.05 / (0.35 + r);
  float thick = (hash(id + 201.0) - 0.5) * (0.05 + 0.3 * exp(-r * r * 40.0));
  vec3 p = vec3(cos(angle) * r, thick, sin(angle) * r) * (2.6 + 2.6 * h2) * open;
  float t = (h3 - 0.5) * 2.4, u = 0.35 + 0.8 * h1;
  p = vec3(p.x * cos(t) - p.y * sin(t), p.x * sin(t) + p.y * cos(t), p.z);
  p = vec3(p.x, p.y * cos(u) - p.z * sin(u), p.y * sin(u) + p.z * cos(u));
  vec4 q = project(middle + p);
  float far = max(q.w, 0.05);
  float scale = (0.018 + 0.05 * k * k * k) * FOCUS / far * 1.6;
  float least = 1.3 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  gl_Position = q.w < 0.2 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q.xy / q.w + corner * scale * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  vec3 color = mix(mix(colors[3], colors[0], smoothstep(0.0, 0.35, r)), colors[1], smoothstep(0.35, 1.0, r));
  float seen = smoothstep(GAP * ${dm.count-1}.0, GAP * 6.0, z - route) * smoothstep(0.5, 4.0, far);
  light = vec4(color, seen * max(dim, 0.12) * (0.4 + 0.45 * level) * (1.0 - 0.45 * r));
}`,sh={night:[z,th],star:[nh,rh],nebula:[z,ih],near:[ah,rh],galaxy:[oh,rh]},G=1024,ch={count:22e3,parts:5},lh={count:110,parts:48},uh=[[1,1,1,.3],[2,-1,.9,2.1],[-1,2,.85,4.4],[2,2,.6,1.2],[3,1,.55,5.3],[-3,2,.42,.8],[1,-4,.36,3.3],[4,2,.28,2.7],[-2,-5,.22,5.9],[5,-3,.18,1.7],[6,2,.13,4],[-4,6,.1,.1],[7,-4,.075,3.8],[3,8,.065,2.2]],dh=`
const float TILE = 5.6;
// The surface is at this height.
const float TOP = 6.2;
const vec4 WAVES[${uh.length}] = vec4[](${uh.map(e=>`vec4(${e.map(e=>e.toFixed(3)).join(`, `)})`).join(`, `)});
vec2 slope(vec2 at) {
  vec2 sum = vec2(0.0);
  for (int i = 0; i < ${uh.length}; i++) {
    vec4 w = WAVES[i];
    // Short waves are slower than long waves, but their height changes more often.
    sum += w.xy * w.z * cos(6.2831853 * dot(w.xy, at) + w.w + tide * 0.62 * sqrt(length(w.xy)));
  }
  return sum;
}
`,eg=`${I}
${dh}
out vec2 from;
void main() {
  // The net is a little larger than the tile, so that light can come in from the sides.
  from = vec2(gl_VertexID % 321, gl_VertexID / 321) / vec2(320, 280) * 1.3 - 0.15;
  vec2 to = from - slope(from) * 0.0155;
  gl_Position = vec4(to * 2.0 - 1.0, 0.0, 1.0);
}`,tg=`#version 300 es
precision highp float;
in vec2 from;
out vec4 result;
void main() {
  vec2 a = dFdx(from), b = dFdy(from);
  float bright = abs(a.x * b.y - a.y * b.x) * ${G}.0 * ${G}.0;
  result = vec4(vec3(bright * 0.2), 1.0);
}`,K=`${R}
${dh}
uniform sampler2D ripples;
// The strength and the size of the light on the ground.
uniform vec2 glints;
vec3 linear(int i) { return power(colors[i], vec3(2.2)); }
// The sun is high. This is the place where a ray of the sun comes through the surface.
vec2 entry(vec3 p) { return p.xz + sun.xz / sun.y * (TOP - p.y); }
// Two layers with another size hide that the pattern repeats.
float caustic(vec2 p, float soft) {
  p /= glints.y;
  float a = textureLod(ripples, p / TILE, soft).r, b = textureLod(ripples, TURN * p / (TILE * 1.37) + 0.37, soft).r;
  return mix(a, b, smoothstep(0.35, 0.65, noise(p * 0.23 + 7.0))) * 5.0;
}
// Without a fixed detail, the graphics card chooses it. This prevents noise far away.
vec3 sunlight(vec2 p) {
  p /= glints.y;
  float w = smoothstep(0.35, 0.65, noise(p * 0.23 + 7.0));
  vec2 u = p / TILE, v = TURN * p / (TILE * 1.37) + 0.37;
  // The water bends each color a little differently.
  vec2 e = vec2(0.0011, 0.0006);
  vec3 a = vec3(texture(ripples, u + e).r, texture(ripples, u).r, texture(ripples, u - e).r);
  vec3 b = vec3(texture(ripples, v + e).r, texture(ripples, v).r, texture(ripples, v - e).r);
  return mix(a, b, w) * 5.0;
}
// The color of the water itself in one direction.
vec3 water(vec3 d) {
  float s = max(dot(d, sun), 0.0);
  return mix(horizon, zenith, smoothstep(-0.25, 0.75, d.y)) + sunColor * (0.05 * s * s + 0.2 * power(s, 8.0)) * (0.6 + 0.6 * level);
}
// Water takes away red light first.
vec3 through(vec3 color, vec3 d, float far) {
  color *= exp(-far * vec3(0.105, 0.042, 0.034));
  return mix(water(d), color, exp(-power(far * haze, 1.35)));
}
`,ng=`${K}
in vec2 at;
out vec4 result;
void main() {
  vec3 d = direction(at);
  vec3 color = water(d);
  if (d.y > 0.01) {
    float far = (TOP - eye().y) / d.y;
    vec2 p = eye().xz + d.xz * far;
    vec2 s = (slope(p / TILE) + 0.7 * slope(TURN * p / (TILE * 1.37) + 0.37)) * 0.05 / (1.0 + far * 0.035);
    vec3 n = normalize(vec3(s.x, -1.0, s.y));
    // Light from the air comes only through steep parts. Other parts are a mirror.
    vec3 out_ = refract(d, n, 1.33);
    float open = dot(out_, out_) > 0.0 ? 1.0 - power(1.0 - max(dot(out_, -n), 0.0), 3.0) : 0.0;
    vec3 back = reflect(d, n);
    vec3 mirrored = mix(horizon * 0.8, zenith * 0.9, smoothstep(-0.7, 0.1, back.y));
    vec3 sky = sunColor * (0.55 + 6.0 * power(max(dot(normalize(out_ + 0.0001), sun), 0.0), 12.0)) + zenith * 1.2;
    vec3 top = mix(mirrored, sky, open);
    top += sunColor * 0.35 * power(max(0.0, dot(n.xz, normalize(sun.xz)) * 3.0 + 0.2), 2.0);
    color = mix(color, top * (0.8 + 0.35 * level), exp(-far * haze * 1.1));
  }
  result = shown(color);
}`,rg=`${K}
in vec3 place;
in vec3 normal;
in float shade;
out vec4 result;
// Small ridges in the sand, made by the waves.
float ridges(vec2 p) {
  float x = p.y * 5.2 + p.x * 1.4 + 2.6 * noise(p * 0.55) + 0.9 * noise(p * 1.7 + 30.0);
  float w = 0.5 + 0.5 * sin(x * 1.6);
  return w * w * (0.45 + 0.55 * noise(p * 0.7 + 12.0)) * 0.05;
}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec2 p = place.xz;
  float near = 1.0 / (1.0 + far * far * 0.012);
  float flat_ = normalize(normal).y;
  float stone = smoothstep(0.32, 0.5, rocks(p) + 0.12 * noise(p * 3.0));
  float e = 0.03;
  vec2 bump = (vec2(ridges(p + vec2(e, 0)), ridges(p + vec2(0, e))) - ridges(p)) * (1.0 - stone);
  float r0 = noise(p * 4.0 + place.y * 2.0) * 0.07 + noise(p * 11.0 + place.y * 5.0) * 0.025;
  bump += (vec2(noise((p + vec2(e, 0)) * 4.0 + place.y * 2.0) * 0.07 + noise((p + vec2(e, 0)) * 11.0 + place.y * 5.0) * 0.025,
    noise((p + vec2(0, e)) * 4.0 + place.y * 2.0) * 0.07 + noise((p + vec2(0, e)) * 11.0 + place.y * 5.0) * 0.025) - r0) * stone;
  vec3 n = normalize(normalize(normal) - vec3(bump.x, 0.0, bump.y) / e * near);
  float broad = noise(p * 0.31 + 3.0), fine = noise(p * 3.3), grain = mix(0.5, noise(p * 37.0) * 0.6 + noise(p * 71.0) * 0.4, near);
  vec3 sand = mix(vec3(0.5, 0.41, 0.27), vec3(0.74, 0.63, 0.45), broad * 0.6 + fine * 0.4) * (0.78 + 0.44 * grain);
  float holes = noise(p * 9.0 + place.y * 6.0) * 0.6 + noise(p * 23.0 - place.y * 14.0) * 0.4;
  vec3 rock = mix(vec3(0.07, 0.065, 0.05), vec3(0.27, 0.23, 0.17), fine) * (0.25 + 1.4 * holes * holes);
  // Weed and pink chalk grow on the rocks.
  rock = mix(rock, vec3(0.1, 0.13, 0.03) * (0.3 + 1.4 * holes), smoothstep(0.45, 0.75, noise(p * 1.3 + place.y + 50.0)) * smoothstep(0.35, 0.8, flat_));
  rock = mix(rock, vec3(0.34, 0.15, 0.17) * (0.4 + holes), smoothstep(0.6, 0.72, noise(p * 2.1 + place.y * 1.7 + 80.0)) * 0.6 * holes);
  vec3 color = mix(sand, rock, stone);
  float direct = max(dot(n, sun), 0.0) * mix(1.0, shade, 0.85);
  // At the normal strength, the light is calm.
  vec3 spots = max(1.0 + (sunlight(entry(place)) - 1.0) * 0.55 * glints.x, 0.0);
  // The breath gives the light more power.
  vec3 light = sunColor * direct * (0.12 + spots * spots * 0.3 + spots * 0.5) * (0.85 + 0.55 * level);
  light += mix(horizon, zenith, 0.5 + 0.5 * n.y) * (0.55 + 0.45 * shade);
  result = shown(through(color * light, d, far));
}`,ig=`${I}
out vec3 place;
out vec3 look;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  // Nine leaves grow from one plant.
  vec2 plant = vec2(gl_InstanceID / 9 % 256, gl_InstanceID / 2304);
  vec3 r = vec3(hash(plant + 0.5), hash(plant + 70.3), hash(plant + 151.7));
  float a = hash(id + 211.0), b = hash(id + 33.0);
  float deep = 34.0;
  float z = route + mod(r.z * deep - route, deep);
  float x = road(z) + (r.x - 0.5) * 34.0;
  vec2 p = vec2(x, z);
  float grows = smoothstep(0.42, 0.56, noise(p * 0.21 + 15.0)) * smoothstep(0.9, 2.2, abs(x - road(z))) * smoothstep(0.4, 0.2, rocks(p));
  p += (vec2(a, b) - 0.5) * 0.5;
  float tall = (0.55 + 0.85 * r.y) * (0.6 + 0.6 * b) * grows * smoothstep(deep, deep - 5.0, z - route);
  float v = float(gl_VertexID / 2) / ${ch.parts}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float turn = a * 6.28318;
  // The breath moves the water, so all plants go to and fro in its rhythm.
  float push = (level - 0.5) * 0.85 + 0.35 * (noise(p * 0.5 + vec2(flow * 0.3, 0.0)) - 0.5);
  vec2 lean = vec2(cos(turn), sin(turn)) * 0.3 * v * v + vec2(push, push * 0.3) * power(v, 1.6) + 0.07 * sin(flow * 1.1 + v * 4.0 + a * 9.0) * v;
  place = vec3(p.x + lean.x * tall, land(p) - 0.03 + tall * v * (1.0 - 0.22 * dot(lean, lean)), p.y + lean.y * tall);
  place += vec3(-sin(turn), 0.0, cos(turn)) * side * 0.018 * (1.0 - v * v * 0.85);
  look = vec3(v, a, r.y);
  gl_Position = project(place);
}`,ag=`${K}
in vec3 place;
in vec3 look;
out vec4 result;
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 color = mix(vec3(0.035, 0.075, 0.018), vec3(0.17, 0.25, 0.05), look.x * 0.75 + 0.25 * look.y) * (0.75 + 0.5 * look.z);
  float spots = max(1.0 + (caustic(entry(place), 1.0) - 1.0) * 0.6 * glints.x, 0.0);
  vec3 light = sunColor * (0.15 + 0.85 * look.x) * (0.3 + 0.9 * spots) + mix(horizon, zenith, 0.6) * (0.35 + 0.6 * look.x);
  result = shown(through(color * light * 1.3, way / far, far));
}`,og=`${K}
in vec2 at;
out vec4 result;
void main() {
  vec3 d = direction(at);
  vec3 from = eye();
  float end = d.y > 0.0 ? (TOP - from.y) / max(d.y, 0.001) : (from.y - 0.3) / max(-d.y, 0.001);
  end = min(end, 17.0);
  float sum = 0.0;
  const int STEPS = 18;
  float start = 0.3 + hash(gl_FragCoord.xy) * 0.3;
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + start) / float(STEPS) * end;
    vec3 p = from + d * t;
    // The rays are soft, so one layer without details is enough.
    float c = textureLod(ripples, entry(p) * 0.55 / TILE, 3.2).r * 5.0;
    sum += max(c - 0.75, 0.0) * exp(-t * 0.1) * smoothstep(-1.0, TOP, p.y);
  }
  float towards = 0.35 + 0.9 * power(max(dot(d, sun), 0.0), 2.0);
  vec3 light = sunColor * mix(vec3(0.5, 0.95, 1.0), vec3(1.0), 0.4) * sum * end / float(STEPS) * towards * 0.12 * (0.4 + 0.6 * min(glints.x, 1.0)) * (0.55 + 0.75 * level);
  result = vec4(1.0 - exp(-light), 1.0);
}`,sg=`
vec3 murk(vec3 d) {
  vec3 low = linear(2) * 0.1, high = mix(linear(2), linear(1), 0.55) * 0.55;
  float s = max(dot(d, sun), 0.0);
  return mix(low, high, smoothstep(-0.35, 0.8, d.y)) + linear(0) * power(s, 5.0) * (0.1 + 0.2 * level);
}
`,cg=`${K}
${sg}
in vec2 at;
out vec4 result;
void main() {
  vec3 d = direction(at);
  vec3 color = murk(d);
  // Wide curtains of light.
  float a = atan(d.x, d.z);
  float veil = noise(vec2(a * 5.0 + d.y * 1.2 + flow * 0.05, flow * 0.06)) * noise(vec2(a * 13.0 + d.y * 2.0 - flow * 0.04, 20.0 + flow * 0.05));
  color += mix(linear(1), linear(0), 0.4) * veil * 0.5 * smoothstep(-0.2, 0.7, d.y) * (0.5 + 0.7 * level);
  if (d.y > 0.02) {
    vec2 p = d.xz / (d.y + 0.04) * 1.1 + vec2(0.0, route * 0.3);
    float h = (noise(p * 0.55 + vec2(flow * 0.05, 0.0)) + 0.5 * noise(TURN * p * 1.1 - vec2(0.0, flow * 0.07))) * 9.0;
    float w = max(fwidth(h), 0.0001);
    float line = smoothstep(1.3, 0.3, abs(fract(h) - 0.5) / w) * smoothstep(0.55, 0.15, w);
    float fill = fract(h);
    float far = smoothstep(0.03, 0.4, d.y);
    color += (mix(linear(0), linear(3), 0.45) * line * 0.6 + linear(1) * fill * fill * 0.16) * far * (0.45 + 0.75 * level);
  }
  result = shown(color);
}`,lg=`${K}
${sg}
in vec3 place;
in vec3 normal;
in float shade;
out vec4 result;
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 n = normalize(normal);
  float up = clamp(place.y / 4.5, 0.0, 1.0);
  // The lines climb when you breathe in.
  float h = place.y * 4.2 - level * 0.9 - flow * 0.05;
  float w = max(fwidth(h), 0.0001);
  float line = smoothstep(1.5, 0.4, abs(fract(h) - 0.5) / w) * smoothstep(0.6, 0.2, w);
  float strong = mod(floor(h), 4.0) < 0.5 ? 1.0 : 0.45;
  float step_ = fract(h);
  vec3 base = mix(linear(2) * 0.16, mix(linear(1), linear(2), 0.3) * 0.6, up);
  vec3 color = base * (0.35 + 0.65 * step_) * (0.55 + 0.6 * max(dot(n, sun), 0.0) * shade);
  color += mix(linear(1), linear(0), smoothstep(0.1, 0.7, up)) * power(1.0 - max(dot(n, -d), 0.0), 3.0) * 0.35;
  color += mix(linear(0), linear(3), 0.3 + 0.4 * up) * line * strong * (0.55 + 0.6 * level);
  float x = far * haze * 1.1;
  result = shown(mix(murk(d), color, exp(-x * sqrt(x))));
}`,ug=`${I}
out vec3 place;
out vec4 look;
void main() {
  float total = floor(${lh.count}.0 * particles + 0.5);
  const float DEEP = 40.0;
  // Draw from far to near, because you can see through the ribbons.
  float gap = DEEP / total;
  float row = floor(route / gap) + total - float(gl_InstanceID);
  vec2 id = vec2(mod(row, 251.0), 5.0);
  float a = hash(id), b = hash(id + 41.0), c = hash(id + 83.0);
  float z = row * gap;
  float side = (a < 0.5 ? -1.0 : 1.0) * (1.5 + 11.0 * b * b);
  vec2 p = vec2(road(z) + side, z);
  float v = float(gl_VertexID / 2) / ${lh.parts}.0;
  float edge = float(gl_VertexID % 2) * 2.0 - 1.0;
  float tall = 2.6 + 4.2 * c;
  float open = smoothstep(0.0, 1.0, level);
  // Slow waves go up through each ribbon. The breath makes it wide.
  float wave = v * 4.5 - flow * 0.55 + a * 20.0;
  vec2 lean = vec2(sin(wave) * 0.42 + (level - 0.5) * 0.7 * v, cos(wave * 0.8 + 1.0) * 0.42) * v;
  float turn = b * 6.28318 + v * 2.6 + sin(flow * 0.21 + a * 9.0) * 0.6;
  float wide = (0.13 + 0.2 * c) * (0.6 + 0.8 * open) * sin(3.14159 * power(v * 0.96 + 0.04, 0.7));
  place = vec3(p.x + lean.x, land(p) - 0.1 + v * tall * (0.94 + 0.08 * open), p.y + lean.y) + vec3(cos(turn), 0.12 * edge * sin(wave), sin(turn)) * edge * wide;
  look = vec4(v, edge, c, smoothstep(DEEP, DEEP * 0.7, z - route) * smoothstep(0.7, 2.2, z - route));
  gl_Position = project(place);
}`,dg=`${K}
${sg}
in vec3 place;
in vec4 look;
out vec4 result;
void main() {
  vec3 way = place - eye();
  float far = length(way);
  float w = fwidth(look.y);
  float rim = smoothstep(1.0 - max(0.1, 2.2 * w), 1.0 - 0.4 * w, abs(look.y));
  // Thin lines run along the ribbon.
  float x = look.y * 3.0;
  float inner = smoothstep(1.6, 0.3, abs(fract(x) - 0.5) / max(fwidth(x), 0.0001)) * smoothstep(0.35, 0.1, fwidth(x));
  vec3 color = mix(linear(2) * 0.8 + linear(1) * 0.15, mix(linear(1), linear(0), look.z), look.x);
  float glow = 0.5 + 0.6 * level;
  vec3 light = color * (0.55 + 0.75 * look.x) * glow + mix(color, linear(0), 0.6) * 1.3 * (rim * 0.55 + inner * 0.2) * glow;
  float alpha = (0.42 + 0.28 * look.x + 0.3 * rim) * look.w * smoothstep(0.0, 0.08, look.x);
  float fog = far * haze * 1.1;
  result = vec4(shown(mix(murk(way / far), light, exp(-fog * sqrt(fog)))).rgb, alpha);
}`,e_={ripple:[eg,tg],ceiling:[z,ng],bed:[tu,rg],weed:[ig,ag],rays:[z,og],veil:[z,cg],chart:[tu,lg],ribbon:[ug,dg]},q={around:33,along:41,columns:17,rows:17},J={around:8,along:6,columns:40,rows:47},Y=`
vec3 linear(int i) { return power(colors[i], vec3(2.2)); }
`,t_=`${I}
out vec3 place;
out vec3 normal;
out vec3 look;
void main() {
  const int AROUND = ${J.around}, ALONG = ${J.along};
  vec2 cell = vec2(gl_InstanceID % ${J.columns} - ${J.columns/2}, float(gl_InstanceID / ${J.columns}) + floor(route / 0.8) - 3.0);
  float a = hash(cell + 3.0), b = hash(cell + 91.0), c = hash(cell + 17.0);
  vec2 p = (cell + 0.9 * vec2(a, b)) * vec2(0.85, 0.8);
  float side = p.x - road(p.y);
  // The path stays open. Near the path, there are fewer stems.
  float grows = step(1.7 + 0.8 * a, abs(side)) * step(hash(cell + 44.0), 0.45 + 0.1 * abs(side));
  // Far away, the stems become visible slowly.
  float seen = smoothstep(34.0, 27.0, p.y - route);
  int quad = gl_VertexID / 6, corner = gl_VertexID % 6;
  int right = corner == 1 || corner == 2 || corner == 4 ? 1 : 0;
  int up = corner == 2 || corner == 4 || corner == 5 ? 1 : 0;
  float angle = float(quad % AROUND + right) * 6.28318 / float(AROUND);
  float v = float(quad / AROUND + up) / float(ALONG);
  float tall = (9.0 + 5.0 * c) * grows;
  float wide = (0.045 + 0.06 * b * b) * (1.0 - 0.6 * v) * seen;
  normal = vec3(cos(angle), 0.0, sin(angle));
  // The stems bend a little over the path and move slowly in the wind.
  float bend = v * v;
  vec2 lean = vec2(-sign(side) * (0.5 + 1.3 * a) + sin(flow * 0.35 + p.x + p.y * 0.4) * 0.16 * wind.y, (b - 0.5) * 1.4) * bend;
  place = vec3(p.x + lean.x, land(p) - 0.1 + v * tall, p.y + lean.y) + normal * wide * grows;
  look = vec3(v * tall, a, c);
  gl_Position = project(place);
}`,n_=`${R}
in vec3 place;
in vec3 normal;
in vec3 look;
out vec4 result;
${Y}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 n = normalize(normal);
  // The rings of a bamboo stem.
  float part = look.x * (2.4 + 0.8 * look.y) + look.z * 7.0;
  float ring = abs(fract(part) - 0.5) * 2.0;
  float w = min(0.5, fwidth(part) * 2.0);
  float dark = smoothstep(0.93 - w, 0.98, ring);
  float pale = smoothstep(0.8 - w, 0.92, ring) * (1.0 - dark);
  vec3 color = mix(vec3(0.05, 0.11, 0.03), vec3(0.17, 0.2, 0.05), look.y);
  color = mix(color, linear(1) * 0.3, 0.35);
  color *= 0.75 + 0.5 * noise(vec2(look.x * 0.7, look.z * 90.0));
  color = mix(color, vec3(0.32, 0.36, 0.25), pale * 0.6) * (1.0 - 0.6 * dark);
  float behind = power(max(dot(d, sun), 0.0), 5.0);
  float rim = power(1.0 - max(dot(n, -d), 0.0), 2.5);
  vec3 light = sunColor * (max(dot(n, sun), 0.0) * 1.2 + rim * behind * 3.0) + mix(horizon, zenith, 0.4) * (0.5 + 0.35 * smoothstep(0.0, 9.0, look.x));
  result = shown(mist(color * light, d, far * 1.5));
}`,r_=`${I}
out vec3 place;
out vec3 look;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  // Each group of leaves hangs on one twig.
  vec2 twig = vec2(gl_InstanceID / 9 % 256, gl_InstanceID / 2304);
  vec3 t = vec3(hash(twig + 0.5), hash(twig + 70.3), hash(twig + 151.7));
  vec3 r = vec3(hash(id + 9.5), hash(id + 33.3), hash(id + 201.7));
  float z = route - 0.6 + mod(t.z * 34.0 - route, 34.0);
  float side = (t.x < 0.5 ? -1.0 : 1.0) * (0.6 + 9.0 * power(abs(t.x * 2.0 - 1.0), 1.3));
  // The leaves are high above the path, and lower at the sides.
  float low = mix(4.2, 1.7, smoothstep(0.8, 4.5, abs(side)));
  vec3 middle = vec3(road(z) + side, low + 6.5 * t.y * t.y, z);
  middle.xy += vec2(sin(flow * 0.5 + t.x * 40.0), cos(flow * 0.4 + t.y * 40.0) * 0.5) * 0.09 * wind.y;
  float k = float(gl_InstanceID % 9) / 8.0;
  float way = t.y * 6.28318;
  vec3 along = vec3(cos(way), -0.35, sin(way));
  float turn = way + (gl_InstanceID % 2 == 0 ? 0.75 : -0.75) + (r.x - 0.5) * 0.5;
  vec3 leaf = normalize(vec3(cos(turn), -0.75 - 0.5 * r.y - 0.15 * sin(flow * 0.7 + r.z * 6.0), sin(turn)));
  vec3 flat_ = normalize(cross(leaf, vec3(sin(turn), 0.3, -cos(turn)) + 0.4 * (r - 0.5)));
  int corner = gl_VertexID;
  float reach = 0.26 + 0.2 * r.x;
  vec3 v = corner == 0 ? vec3(0.0) : corner == 3 ? leaf * reach : leaf * reach * 0.33 + flat_ * (corner == 1 ? 1.0 : -1.0) * 0.026;
  place = middle + along * k * 0.8 + v;
  look = vec3(r.y, corner == 1 ? 1.0 : corner == 2 ? -1.0 : 0.0, t.z);
  gl_Position = project(place);
}`,i_=`${R}
in vec3 place;
in vec3 look;
out vec4 result;
${Y}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 color = mix(vec3(0.05, 0.12, 0.02), vec3(0.2, 0.24, 0.04), look.x) * (0.85 + 0.3 * smoothstep(0.0, 0.2, abs(look.y)));
  color = mix(color, linear(0) * 0.35, 0.25);
  // The sun shines through the leaves.
  float through = power(max(dot(d, sun), 0.0), 3.0);
  vec3 light = sunColor * (0.35 + 3.4 * through * (0.6 + 0.6 * level)) + mix(horizon, zenith, 0.5) * 0.55;
  result = shown(mist(color * light, d, far * 1.4));
}`,a_=`${R}
uniform float rays;
in vec2 at;
out vec4 result;
void main() {
  vec4 s = project(eye() + sun * 60.0);
  vec2 wide = vec2(size.x / size.y, 1.0);
  vec2 from = s.xy / s.w * wide + vec2(0.0, 0.35);
  vec2 p = at * wide - from;
  float r = length(p);
  float a = atan(p.x, -p.y);
  float x = a * 5.0 + route * 0.05;
  float beam = noise(vec2(x, flow * 0.05 + 7.0)) * 0.6 + noise(vec2(x * 2.7, flow * 0.08 + 50.0)) * 0.3 + noise(vec2(x * 7.0, flow * 0.1 + 90.0)) * 0.1;
  beam = smoothstep(0.42, 0.85, beam);
  // The beams are only visible if the sun is ahead.
  float mask = rays * smoothstep(0.0, 6.0, s.w) * smoothstep(1.9, 0.6, abs(a)) * exp(-r * 0.62) * smoothstep(0.0, 0.5, r);
  float dust = 0.75 + 0.5 * noise(at * wide * 2.5 + vec2(flow * 0.05, -flow * 0.03));
  vec3 light = mix(sunColor, horizon, 0.25) * (1.5 * beam * mask * dust * (0.22 + 0.55 * level) + 0.16 * exp(-r * r * 2.2) * (0.5 + level));
  result = vec4(1.0 - exp(-light), 0.0);
}`,o_=`${I}
out vec3 place;
out float layer;
void main() {
  vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2);
  layer = float(gl_InstanceID) / 15.0;
  // The sea of clouds becomes higher and lower with the camera.
  place = vec3((p.x - 0.5) * 320.0, 1.5 + 0.35 * lift + layer * 2.3, route - 1.0 + p.y * 155.0);
  gl_Position = project(place);
}`,s_=`${R}
in vec3 place;
in float layer;
out vec4 result;
float high(vec2 p) {
  p = p * 0.085 + vec2(flow * 0.012, -flow * 0.006);
  vec2 q = p + 0.35 * vec2(noise(p * 1.9 + 11.0), noise(p * 1.9 + 47.0));
  return noise(q) * 0.55 + noise(TURN * q * 2.3 + 5.0) * 0.26 + noise(q * 5.4 + flow * 0.02) * 0.13 + noise(TURN * q * 12.0) * 0.06;
}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  float h = high(place.xz);
  float full = h * 1.55 - 0.32 - layer;
  float alpha = smoothstep(0.0, 0.2, full) * 0.62;
  // The clouds are thin where they touch the rocks, so there is no hard edge.
  alpha *= smoothstep(0.0, 0.9, place.y - land(place.xz));
  if (alpha < 0.004) discard;
  // Less density in the direction of the sun gives more light.
  float to = high(place.xz + sun.xz * 1.6);
  float lit = clamp(0.5 + (h - to) * 3.2 + layer * 0.65 - 0.25, 0.0, 1.0);
  float s = max(dot(d, sun), 0.0);
  vec3 color = mix(mix(zenith, horizon, 0.45) * 0.75, horizon * 0.85 + sunColor * 0.75, lit) + sunColor * power(s, 10.0) * (0.25 + 0.5 * level) * lit;
  color = mist(color, d, far * 0.75);
  result = shown(color);
  result.a = alpha * smoothstep(0.6, 5.0, far);
}`,c_=`${I}
out vec3 place;
out vec3 normal;
// The part of the mushroom, the angle, and two random numbers.
out vec4 look;
// The height and the distance from the middle, both without the size of the mushroom.
out vec2 inner;
float r1, r2, r3, r4;
vec2 outline(float v) {
  float stem = kind == 6 ? 0.17 + 0.05 * r1 : kind == 7 ? 0.075 + 0.05 * r1 : 0.1 + 0.05 * r1;
  float cap = kind == 6 ? 0.52 + 0.2 * r2 : kind == 7 ? (r3 < 0.62 ? 0.6 + 0.35 * r2 : 0.4 + 0.12 * r2) : 0.36 + 0.16 * r2;
  float dome = kind == 6 ? 0.36 : kind == 7 ? (r3 < 0.62 ? 0.1 : 0.24) : 0.32;
  // The caps open with the inhalation.
  cap *= 0.94 + 0.12 * level;
  dome *= 1.06 - 0.12 * level;
  float droop = kind == 7 && r3 < 0.62 ? -0.07 : 0.09;
  if (v < 0.45) {
    float y = v / 0.45;
    return vec2(stem * (0.8 + (kind == 6 ? 0.55 : 0.9) * power(1.0 - y, 3.0) + 0.55 * power(y, 5.0)), y);
  }
  if (v < 0.7) {
    float t = (v - 0.45) / 0.25;
    return vec2(mix(stem * 1.35, cap, t), 1.0 - droop * t * t + 0.03 * sin(t * 3.14159));
  }
  float t = (v - 0.7) / 0.3;
  float a = t * 1.5708;
  float wide = cos(a);
  return vec2(cap * wide * (1.0 + 0.05 * sin(min(t * 6.0, 3.14159))), 1.0 - droop + dome * power(sin(a), kind == 8 ? 0.85 : 1.0) + (kind == 7 && r3 >= 0.62 ? 0.09 * power(1.0 - wide, 3.0) : 0.0));
}
vec3 body(float v, float a, vec2 lean) {
  vec2 o = outline(v);
  float wave = v > 0.5 ? 0.035 * sin(a * 3.0 + r1 * 9.0) * o.x * float(kind != 6) : 0.0;
  // The stem of a red mushroom is a twisted rope.
  if (kind == 7 && v < 0.45) o.x *= 1.0 + 0.1 * sin((a + o.y * 5.0) * 5.0);
  vec3 p = vec3(cos(a) * o.x, o.y + wave, sin(a) * o.x);
  p.xz += lean * p.y * p.y;
  return p;
}
void main() {
  const int AROUND = ${q.around}, ALONG = ${q.along};
  vec2 cell = vec2(gl_InstanceID % ${q.columns} - ${(q.columns-1)/2}, float(gl_InstanceID / ${q.columns}) + floor(route / 2.6) - 2.0);
  r1 = hash(cell + 3.0); r2 = hash(cell + 91.0); r3 = hash(cell + 17.0); r4 = hash(cell + 55.0);
  vec2 p = (cell + 0.15 + 0.7 * vec2(r1, r2)) * vec2(2.7, 2.6);
  float side = abs(p.x - road(p.y));
  float tall = kind == 6 ? 1.9 + 1.7 * r4 : 0.45 + 3.9 * r4 * r4;
  // Large mushrooms stay away from the route of the camera.
  float grows = step(1.1 + tall * 0.42, side) * step(hash(cell + 44.0), kind == 6 ? 0.75 : 0.8);
  // Far away, the mushrooms come out of the ground slowly, so they do not appear suddenly.
  tall *= grows * smoothstep(37.0, 29.0, p.y - route);
  float a = float(gl_VertexID % AROUND) / float(AROUND - 1) * 6.28318;
  float v = float(gl_VertexID / AROUND) / float(ALONG - 1);
  vec2 lean = kind == 6 ? vec2(0.0) : (vec2(r3, r1) - 0.5) * 0.45 + vec2(sin(flow * 0.3 + r1 * 9.0), cos(flow * 0.26 + r2 * 9.0)) * 0.025;
  vec3 at = body(v, a, lean);
  vec3 da = body(v, a + 0.02, lean) - body(v, a - 0.02, lean);
  vec3 dv = body(min(v + 0.006, 0.999), a, lean) - body(max(v - 0.006, 0.0), a, lean);
  normal = cross(dv, da);
  if (dot(normal, normal) < 1e-12) normal = vec3(0.0, 1.0, 0.0);
  look = vec4(v, a, r3, r2);
  inner = vec2(at.y, length(outline(v).x));
  place = vec3(p.x, land(p) - 0.03, p.y) + at * tall;
  gl_Position = project(vec3(place.x, place.y * mirror, place.z));
}`,l_=`${R}
in vec3 place;
in vec3 normal;
in vec4 look;
in vec2 inner;
out vec4 result;
${Y}
vec2 ray(float a) { return vec2(cos(a), sin(a)); }
float band(float x, float wide) {
  float w = fwidth(x);
  float away = abs(fract(x) - 0.5);
  return mix(1.0 - smoothstep(wide - w * 0.7, wide + w * 0.7, away), wide * 2.0, smoothstep(0.35, 0.8, w));
}
void main() {
  if (place.y * 1.0 < -0.2) discard;
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 n = normalize(normal);
  float v = look.x, a = look.y;
  bool isStem = v < 0.45, isGill = v >= 0.45 && v < 0.7, isCap = v >= 0.7;
  vec3 color, glow = vec3(0.0);
  float breath = 0.35 + 0.95 * level;
  float shine = 0.0;
  if (kind == 6) {
    // Smooth blue shapes with light stripes.
    float stripe = isStem ? band(inner.x * 5.5, 0.09) : isCap ? band((inner.x - 0.9) * 13.0 + 0.2, 0.1) : 0.0;
    color = mix(linear(2) * 0.9 + 0.004, linear(1) * 0.55, isGill ? 0.75 : 0.18 + 0.2 * look.w);
    vec3 pale = mix(colors[3], colors[0], 0.25);
    color = mix(color, pale * 0.8, stripe);
    glow = pale * stripe * 0.32 * breath;
    shine = 0.35;
  } else if (kind == 7) {
    bool isWarm = look.z >= 0.62;
    vec3 fire = isWarm ? mix(linear(0), vec3(1.0, 0.5, 0.06), 0.55) : mix(linear(1), linear(0), 0.35);
    if (isStem) {
      float twist = a + inner.x * 5.0;
      float streak = noise(ray(twist) * 3.5 + vec2(inner.x * 1.2, look.w * 40.0)) * 0.6 + noise(ray(twist) * 9.0 + vec2(inner.x * 2.0, look.w * 90.0)) * 0.4;
      color = fire * (0.12 + 0.75 * streak * streak);
      glow = fire * power(streak, 3.0) * (0.5 + 0.8 * smoothstep(0.3, 1.0, inner.x)) * breath;
    } else if (isGill) {
      // Light shines through the underside of the cap, between dark veins.
      float t = (v - 0.45) / 0.25;
      vec2 q = ray(a);
      float vein = abs(noise(q * 7.0 + vec2(t * 1.6, look.w * 50.0)) - 0.5) * 2.0;
      float fine = abs(noise(q * 19.0 + vec2(t * 2.4, look.w * 70.0)) - 0.5) * 2.0;
      float open = smoothstep(0.04, 0.4, vein) * (0.55 + 0.45 * smoothstep(0.0, 0.4, fine)) * smoothstep(-0.03, 0.2, t);
      color = fire * 0.2;
      glow = mix(fire, mix(linear(0), linear(3), 0.65), open * (1.0 - 0.45 * t)) * (0.12 + 1.25 * open) * breath * (1.0 - smoothstep(0.86, 1.0, t) * 0.85);
    } else {
      float t = (v - 0.7) / 0.3;
      float skin = noise(ray(a) * (6.0 * (1.0 - t)) + look.w * 30.0);
      color = isWarm ? fire * (0.35 + 0.5 * skin) : mix(linear(1) * 0.12, linear(1) * 0.4, skin);
      // Some caps have spots of light.
      if (look.w > 0.55 && !isWarm) {
        vec2 q = ray(a) * (1.0 - t) * 4.0 + look.w * 20.0;
        vec2 cell = floor(q);
        float spot = length(fract(q) - 0.5 - 0.25 * (vec2(hash(cell), hash(cell + 9.0)) - 0.5));
        glow = mix(linear(0), linear(3), 0.4) * smoothstep(0.34, 0.12, spot) * 1.3 * breath;
      } else if (isWarm) glow = fire * 0.18 * breath;
      shine = 0.2;
    }
  } else {
    bool isPale = look.z < 0.55;
    float skin = noise(ray(a) * 5.0 * inner.y * 4.0 + vec2(inner.x * 14.0, look.w * 60.0)) * 0.6 + noise(ray(a) * 40.0 * inner.y + inner.x * 32.0) * 0.4;
    vec3 cold = mix(linear(0), linear(3), 0.5);
    if (isPale) {
      color = mix(vec3(0.2, 0.17, 0.2), mix(linear(3), linear(1), 0.35), 0.4) * (0.4 + 0.75 * skin);
      if (isCap) {
        // Lamps along the edge of the cap.
        float t = (v - 0.7) / 0.3;
        float number = 15.0;
        vec2 q = vec2((fract(a / 6.28318 * number) - 0.5) * 6.28318 / number * max(inner.y, 0.05), (t - 0.24) * 0.42);
        float lamp = length(q);
        glow = mix(vec3(1.0, 0.62, 0.34), cold, 0.25) * (smoothstep(0.034, 0.018, lamp) * 2.4 + 0.35 * exp(-lamp * 20.0)) * breath;
      } else if (isGill) glow = cold * 0.1 * breath;
    } else {
      // Dark skin with a labyrinth of cold light.
      color = linear(2) * 0.25 + 0.005;
      vec2 q = isStem ? vec2(a * 2.2 / 6.28318 * 3.0, inner.x * 2.4) : ray(a) * inner.y * 9.0;
      if (isStem) q = ray(a) * 2.4 + vec2(0.0, inner.x * 3.2);
      float n1 = noise(q * 2.0 + look.w * 80.0 + vec2(0.0, flow * 0.02));
      // Far lines are thinner than a pixel. They become softer there, and then an even glow.
      float soft = fwidth(n1) * 0.8;
      float line = smoothstep(0.075 + soft, 0.03 - soft, abs(n1 - 0.5) - 0.015 * level);
      line = mix(line, 0.1, smoothstep(0.25, 0.9, max(length(dFdx(q)), length(dFdy(q))) * 2.0));
      glow = cold * line * (isStem ? 0.8 : 1.3) * breath + linear(0) * 0.08 * breath;
      if (isGill) glow = cold * (0.2 + 1.1 * mix(power(abs(sin(a * 24.0)), 3.0), 0.42, smoothstep(0.6, 1.8, fwidth(a) * 24.0))) * breath * 0.7;
    }
  }
  vec3 above = mix(horizon, zenith, 0.5);
  vec3 light = sunColor * max(dot(n, sun), 0.0) * 1.5 + above * (0.75 + 0.45 * n.y);
  // The light of the ground shines on the lower side.
  light += (kind == 7 ? linear(1) : linear(0)) * 0.25 * breath * max(-n.y, 0.0);
  vec3 h = normalize(sun - d);
  vec3 all = color * light + sunColor * shine * power(max(dot(n, h), 0.0), 40.0) + above * shine * 0.7 * power(1.0 - max(dot(n, -d), 0.0), 4.0) + glow;
  result = shown(mist(all, d, far));
  if (mirror < 0.0) result.a = 0.34 * exp(-max(place.y, 0.0) * 0.55);
}`,u_=`${I}
out vec3 place;
void main() {
  vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2);
  place = vec3((p.x - 0.5) * 200.0, 0.0, route - 1.0 + p.y * 100.0);
  gl_Position = project(place);
}`,d_=`${R}
in vec3 place;
out vec4 result;
${Y}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 color = mix(mix(linear(1), linear(0), 0.3), vec3(0.3), 0.45) * 0.34;
  color *= 0.75 + 0.35 * noise(place.xz * 0.35) + 0.25 * level;
  color *= 1.0 / (1.0 + far * 0.035);
  result = shown(mist(color, d, far));
}`,e1=`${I}
out vec3 place;
out vec2 look;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  vec3 r = vec3(hash(id + 0.5), hash(id + 70.3), hash(id + 151.7));
  float k = hash(id + 211.0);
  float deep = 26.0;
  float z = route + mod(r.z * deep - route, deep);
  float x = road(z) + (r.x - 0.5) * 30.0;
  float tall = (kind == 7 ? 0.2 : 0.16) * (0.5 + r.y) * (0.7 + 0.9 * noise(vec2(x, z) * 0.7));
  float a = k * 6.28318;
  int corner = gl_VertexID;
  vec3 v = corner == 2 ? vec3(cos(a) * 0.35 * tall + 0.06 * wind.y * sin(flow * 0.9 + x * 1.3 + z), tall, sin(a) * 0.35 * tall) : vec3(sin(a), 0.0, -cos(a)) * (corner == 0 ? 1.0 : -1.0) * (kind == 7 ? 0.013 : 0.028);
  place = vec3(x, land(vec2(x, z)) - 0.01, z) + v;
  look = vec2(corner == 2 ? 1.0 : 0.0, r.y);
  gl_Position = project(place);
}`,t1=`${R}
in vec3 place;
in vec2 look;
out vec4 result;
${Y}
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 color = kind == 7 ? mix(linear(1), linear(0), 0.25 * look.y) * 0.75 : mix(vec3(0.02, 0.045, 0.03), linear(1) * 0.16, 0.5);
  color *= 0.15 + 0.85 * look.x * (0.5 + look.y);
  vec3 light = mix(horizon, zenith, 0.4) * 1.4 + sunColor * 0.5 + (kind == 7 ? linear(0) : linear(3)) * 0.25 * level;
  result = shown(mist(color * light, d, far));
}`,n1=`${I}
out vec2 corner;
out vec3 middle;
out vec4 look;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  vec3 r = vec3(hash(id + 0.5), hash(id + 70.3), hash(id + 151.7));
  float k = hash(id + 33.0);
  float radius = 0.07 + 0.2 * k * k;
  float z = route + mod(r.z * 32.0 - route, 32.0);
  float side = (r.x < 0.5 ? -1.0 : 1.0) * (0.75 + 9.0 * power(abs(r.x * 2.0 - 1.0), 1.2));
  middle = vec3(road(z) + side, radius, z);
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec4 p = project(middle);
  p.xy += corner * radius * vec2(FOCUS * size.y / size.x, FOCUS);
  // Hide the balls that are almost at the camera.
  if (p.w < 0.8) p = vec4(0.0, 0.0, 2.0, 1.0);
  look = vec4(r.y, k, radius, 0.0);
  gl_Position = p;
}`,r1=`${R}
in vec2 corner;
in vec3 middle;
in vec4 look;
out vec4 result;
${Y}
void main() {
  float r = length(corner);
  float w = fwidth(r);
  float inside = smoothstep(1.0, 1.0 - 1.5 * w, r);
  if (inside < 0.01) discard;
  vec3 way = middle - eye();
  float far = length(way);
  vec3 d = way / far;
  float z = sqrt(max(0.0, 1.0 - r * r));
  vec3 right = normalize(cross(vec3(0, 1, 0), d)), up = cross(d, right);
  vec3 n = right * corner.x + up * corner.y - d * z;
  float edge = power(1.0 - z, 3.0);
  vec3 pink = mix(linear(0), linear(3), 0.4), cold = mix(linear(1), linear(3), 0.35);
  vec3 floor_ = mix(linear(1), linear(0), 0.2) * 0.5;
  float breath = 0.4 + 0.8 * level;
  vec3 h = normalize(sun - d);
  float point = power(max(dot(n, h), 0.0), 120.0);
  vec3 color;
  float alpha = inside;
  if (look.x < 0.5) {
    // A lamp of milk glass.
    color = pink * (0.45 + 0.35 * n.y + 0.25 * z) * (0.5 + 0.6 * breath) + pink * edge * 0.25;
  } else {
    // Clear glass shows the floor and the dark air upside down.
    vec3 seen = mix(floor_ * 1.3, linear(2) * 0.4, smoothstep(-0.35, 0.25, -n.y + 0.25 * sin(n.x * 6.0)));
    color = seen + cold * edge * 1.3 + cold * 0.1;
    alpha *= 0.55 + 0.45 * edge;
  }
  color += sunColor * point * 1.8 + vec3(1.0) * point * 0.4;
  result = shown(mist(color, d, far));
  result.a = alpha;
}`,i1={stem:[t_,n_],leaf:[r_,i_],beams:[z,a_],shell:[o_,s_],mushroom:[c_,l_],floor:[u_,d_],grass:[e1,t1],ball:[n1,r1]},a1={...lu,...i1,...ap,...e_,...sh,...tm,...um,...ef},X=[`hills`,`mountains`,`sea`,`sphere`,`bamboo`,`clouds`,`stripes`,`glow`,`lamps`,`globe`,`jellies`,`seabed`,`deep`,`stars`,`space`,`orbs`,`bubbles`,`medusas`,`lanterns`,`dust`,`beacon`,`beacons`],o1={hills:[`sky`,`land`,`tree`,`water`],mountains:[`sky`,`land`,`tree`,`water`],sea:[`sky`,`land`],sphere:[`sky`,`sphere`],bamboo:[`sky`,`land`,`stem`,`leaf`,`beams`],clouds:[`sky`,`land`,`tree`,`shell`],stripes:[`sky`,`floor`,`mushroom`,`ball`],glow:[`sky`,`land`,`grass`,`mushroom`],lamps:[`sky`,`land`,`grass`,`mushroom`],globe:[`sky`,`globe`],jellies:[`depth`,`aura`,`jelly`],seabed:[`ripple`,`ceiling`,`bed`,`weed`,`rays`],deep:[`veil`,`chart`,`ribbon`],stars:[`night`,`star`],space:[`nebula`,`star`,`galaxy`,`near`],orbs:[`sky`,`orb`],bubbles:[`sky`,`bubble`],beacon:[`sky`,`beacon`],beacons:[`sky`,`beacon`],medusas:[`depth`,`aura`,`skin`,`frill`,`thread`],lanterns:[`depth`,`aura`,`skin`,`frill`,`thread`]},s1={sphere:[`halo`,`sphere`],globe:[`halo`,`globe`],jellies:[`aura`,`jelly`],orbs:[`orb`],bubbles:[`bubble`],dust:[`mote`],beacon:[`beacon`],beacons:[`beacon`],medusas:[`aura`,`skin`,`frill`,`thread`],lanterns:[`aura`,`skin`,`frill`,`thread`]},c1=new Set(Object.values(s1).flat()),l1={lagoon:[[1,.96,.82],[.1,.5,.6],[.015,.24,.36]],dusk:[[1,.62,.42],[.42,.26,.42],[.09,.09,.25]],forest:[[.92,.95,.62],[.2,.42,.27],[.035,.19,.14]],night:[[.34,.46,.66],[.02,.055,.15],[.004,.018,.06]],ocean:[[.75,.93,.96],[.05,.3,.44],[.006,.1,.2]],ember:[[1,.58,.27],[.42,.24,.17],[.1,.085,.12]],coral:[[1,.72,.62],[.36,.33,.42],[.06,.14,.24]],cosmos:[[.85,.5,.95],[.18,.11,.45],[.035,.025,.17]],paper:[[.95,.96,.95],[.4,.6,.78],[.14,.32,.52]]},u1={lagoon:{sun:[-.55,.42,.75],sunColor:[1,.86,.64],zenith:[.09,.25,.56],horizon:[.5,.66,.78],night:0,haze:.019},dusk:{sun:[.3,.13,.95],sunColor:[1,.5,.22],zenith:[.1,.1,.32],horizon:[.72,.34,.27],night:0,haze:.021},forest:{sun:[-.35,.27,.9],sunColor:[.95,.85,.55],zenith:[.2,.37,.4],horizon:[.6,.68,.55],night:0,haze:.033},night:{sun:[-.3,.34,.9],sunColor:[.42,.52,.72],zenith:[.006,.012,.045],horizon:[.05,.085,.18],night:1,haze:.02},ocean:{sun:[.45,.3,.85],sunColor:[.72,.9,.95],zenith:[.03,.14,.27],horizon:[.3,.5,.56],night:0,haze:.026},ember:{sun:[-.25,.1,.96],sunColor:[1,.42,.12],zenith:[.16,.06,.16],horizon:[.8,.33,.14],night:0,haze:.024},coral:{sun:[.35,.16,.92],sunColor:[1,.52,.4],zenith:[.13,.13,.3],horizon:[.74,.38,.4],night:0,haze:.022},cosmos:{sun:[-.3,.2,.93],sunColor:[.85,.42,.95],zenith:[.035,.03,.16],horizon:[.3,.16,.48],night:.6,haze:.021},paper:{sun:[.4,.55,.7],sunColor:[.95,.94,.9],zenith:[.3,.44,.78],horizon:[.8,.85,.95],night:0,haze:.03}},d1=(e,t)=>t*.52*(e===13?.16:1)+20,Z={side:192,wide:130},e0=[0,1,2,4,5,6,7,8,11,12,13,14],Q=(e,t)=>(e-1)*(t-1)*6,$=(e,t,n)=>e.slice(t*3,t*3+3).map(e=>e**2.2*n),t0=(e,t)=>e.map((e,n)=>e+t[n]);function n0(e,t,n,r){let i=function(e,t,n,r){if(r!==null&&e<6){let{sun:e,share:t,night:n}=dl(r),i=ul(r,e=>{let t=u1[e];return[...t.sunColor,...t.zenith,...t.horizon,t.haze]});return{sun:e,sunColor:i.slice(0,3).map(e=>e*t),zenith:i.slice(3,6),horizon:i.slice(6,9),night:n,haze:i[9]}}if(e===11){let[e,n,r]=l1[t]??l1.lagoon;return{sun:[.3,.82,.5],sunColor:e,zenith:n,horizon:r,night:0,haze:.062}}if(e===12)return{sun:[-.3,.7,.65],sunColor:$(n,0,1),zenith:$(n,1,.5),horizon:$(n,2,.3),night:0,haze:.05};if(e>12)return{sun:[0,1,0],sunColor:$(n,0,.8),zenith:t0($(n,2,.045),[.001,.002,.006]),horizon:t0($(n,1,.13),$(n,2,.12)),night:1,haze:.03};let i=u1[t]??u1.lagoon;if(e<6)return i;let a=t0($(n,3,.35),$(n,0,.15));if(e===6)return{sun:[-.5,.75,-.35],sunColor:a,zenith:$(n,2,.02),horizon:t0($(n,2,.1),$(n,1,.03)),night:1,haze:.03};let o=e===7?1:.8,s=Math.max(...$(n,2,1)),c=e===8?Math.max(0,.1-s):0;return{sun:[.5,.6,-.5],sunColor:a,zenith:t0($(n,2,.45*o),$(n,1,.8*c)),horizon:t0($(n,2,.8*o),$(n,1,.1*o+2.4*c)),night:1,haze:.03}}(e,t,n,r?.hour??null),a=r?.sun;if(!a||e>5)return i;let[o,s,c]=a.place,l=(e,t,n)=>e.map((e,r)=>e*(.35+.65*Math.min(1.6,t[r]/n[r])));return{...i,sun:[o,s,-c],sunColor:i.sunColor.map((e,t)=>e*a.tint[t]),zenith:l(i.zenith,a.air.zenith,[.045,.115,.27]),horizon:l(i.horizon,a.air.horizon,[.36,.44,.5])}}const r0=[0,0,0,0];var i0=class{gl;plain;programs={};started=/* @__PURE__ */ new Map;locations=/* @__PURE__ */ new Map;shapes;mushroom;medusa;frill;grains=null;samples=null;flat=null;image=null;stores=[];ripples=null;copy=null;depths=null;hasDepths=!1;chart=null;world=null;choices=de(`globe`);glints=[1,1];scenery=null;spot=k;width=0;height=0;constructor(e,t){this.gl=e,this.plain=t,this.shapes=this.net(321,281),this.mushroom=this.net(q.around,q.along),this.medusa=this.net(W.around,W.along),this.frill=this.net(W.around,W.across)}net(e,t){let{gl:n}=this,r=n.createVertexArray();n.bindVertexArray(r);let i=new Uint32Array(Q(e,t)),a=0;for(let n=0;n<t-1;n++)for(let t=0;t<e-1;t++){let r=n*e+t;i.set([r,r+1,r+e,r+1,r+e+1,r+e],a),a+=6}return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ELEMENT_ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindVertexArray(this.plain),r}prepare(e,t=!1){let n=t?s1[e]:[...o1[e],`finish`];this.prepareNames(n)}isWarm(e){let t=this.start([...o1[e],`finish`]),n=t.find(e=>sa(this.gl,this.started.get(e)));return n&&(this.finish(n),this.at(n,`size`)),t.length===+!!n}start(e){let t=e.filter(e=>!this.programs[e]);for(let e of t)this.started.has(e)||this.started.set(e,A(this.gl,c1.has(e)?[na(a1[e][0]),a1[e][1]]:a1[e]));return t}finish(e){this.programs[e]=j(this.gl,this.started.get(e)),this.started.delete(e)}prepareNames(e){for(let t of this.start(e))this.finish(t)}at(e,t){let n=`${e}.${t}`,r=this.locations.get(n);return r===void 0&&(r=this.gl.getUniformLocation(this.programs[e],t),this.locations.set(n,r)),r}setSize(e,t){if(e===this.width&&t===this.height)return;let{gl:n}=this;this.width=e,this.height=t;for(let e of this.stores)n.deleteRenderbuffer(e);n.deleteFramebuffer(this.samples),n.deleteFramebuffer(this.flat),n.deleteTexture(this.image),this.depths&&=(n.deleteFramebuffer(this.depths.target),n.deleteTexture(this.depths.image),null),this.samples=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.samples),this.stores=[[n.RGBA8,n.COLOR_ATTACHMENT0],[n.DEPTH_COMPONENT24,n.DEPTH_ATTACHMENT]].map(([r,i])=>{let a=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,r,e,t),n.framebufferRenderbuffer(n.FRAMEBUFFER,i,n.RENDERBUFFER,a),a}),this.image=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.image),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t),this.flat=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.flat),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.image,0)}use(e,t,n,r,i,a,o,s,c=1,l=[0,1,0]){let{gl:u,world:d}=this,f=d?.kind??n,p=n0(f,r,i,this.scenery),m=Math.hypot(...p.sun);u.useProgram(this.programs[e]),u.uniform2f(this.at(e,`size`),o,s),u.uniform1i(this.at(e,`kind`),f),u.uniform1i(this.at(e,`self`),n),u.uniform1f(this.at(e,`travel`),d?.travel??0),u.uniform1f(this.at(e,`approach`),d?.approach??0),u.uniform1i(this.at(e,`depths`),1);let h=d||e0.includes(n)?this.scenery:null;if(u.uniform2f(this.at(e,`camera`),h?.rise??0,h?.gaze??0),u.uniform4fv(this.at(e,`fog`),h?.fog??ss),u.uniform2f(this.at(e,`wind`),h?.drift??0,h?.wind??1),u.uniform4fv(this.at(e,`weathered`),h?.weathered?.effect??r0),u.uniform4fv(this.at(e,`bow`),h?.weathered?.bow??r0),u.uniform1f(this.at(e,`overcast`),h?.weathered?.overcast??0),u.uniform1i(this.at(e,`dome`),4),u.uniform1i(this.at(e,`cloudShade`),5),u.uniform1f(this.at(e,`domed`),+!!h?.dome),h?.dome){let t=us(`hills`),[n,r,i,a]=h.dome.map;u.uniform4f(this.at(e,`cloudMap`),n/t,-r/t,i,a),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,h.dome.image),u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,h.dome.shade),u.activeTexture(u.TEXTURE0)}if(u.uniform1i(this.at(e,`fogCells`),3),h?.cells&&(u.uniformMatrix3fv(this.at(e,`fogCamera`),!1,h.cells.camera),u.uniform3fv(this.at(e,`fogUnit`),h.cells.unit),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,h.cells.image),u.activeTexture(u.TEXTURE0)),u.uniform1f(this.at(e,`waveSize`),h?.swell??1),u.uniform1f(this.at(e,`tide`),h?.tide??t.flow),u.uniform1f(this.at(e,`hiding`),d&&this.hasDepths?1:0),u.uniform2f(this.at(e,`dots`),this.choices.dot,+!!this.choices.even),u.uniform1f(this.at(e,`level`),t.level),u.uniform1f(this.at(e,`energy`),t.energy),u.uniform1f(this.at(e,`flow`),t.flow),u.uniform1f(this.at(e,`lift`),t.lift),u.uniform1f(this.at(e,`route`),d1(f,t.trip)),u.uniform1f(this.at(e,`trip`),(t.trip-t.own)*.52),u.uniform1f(this.at(e,`mirror`),c),u.uniform3fv(this.at(e,`sun`),p.sun.map(e=>e/m)),u.uniform3fv(this.at(e,`sunColor`),p.sunColor),u.uniform3fv(this.at(e,`zenith`),p.zenith),u.uniform3fv(this.at(e,`horizon`),p.horizon),u.uniform1f(this.at(e,`rays`),this.scenery?.rays??1),u.uniform1f(this.at(e,`night`),p.night),u.uniform1f(this.at(e,`haze`),p.haze),u.uniform3fv(this.at(e,`colors`),i),u.uniform1f(this.at(e,`particles`),a),u.uniform3fv(this.at(e,`ahead`),l),u.uniform1i(this.at(e,`ripples`),0),u.uniform1i(this.at(e,`grains`),2),u.uniform2fv(this.at(e,`glints`),this.glints),u.uniform4fv(this.at(e,`water`),this.spot.water),u.uniform2fv(this.at(e,`shift`),this.spot.shift),u.uniform4f(this.at(e,`beams`),t.turned,this.choices.beam,this.choices.beamLength,+!!this.choices.endless),u.uniform1f(this.at(e,`coloring`),t.colored),u.uniform1f(this.at(e,`holes`),this.holes(n,a)),!d||![10,17,18].includes(n))return;let{first:g,points:_,field:v,drift:y}=d.swim??=sf(t.own*.52,t.trip*.52,lf(a),this.choices.roam,this.choices.along,t.way);u.uniform4fv(this.at(e,`field`),v),u.uniform1f(this.at(e,`drift`),y),u.uniform1f(this.at(e,`first`),g),u.uniform3fv(this.at(e,`way`),_),u.uniform4fv(this.at(e,`trail`),t.trail)}drawFront(e,t,n,r,i,a,o,s,c=k){let{gl:l}=this;this.spot=c;let{image:u,size:d,strength:f,count:p,along:m}=r,h=w(u,r),g=[.12,h?1:.8*d,f];if(this.choices=r,h){let t=X.indexOf(s),n=e0.includes(t)?t:16,r=(e.way(`along`,e.trip,1-m)-e.own)*.52+20-d1(n,e.trip);this.world={kind:n,travel:d,approach:r}}let _=X.indexOf(u),v=_===17||_===18;this.prepare(u,!0),u===`bubbles`&&this.copyImage(i,a,o),l.bindVertexArray(this.shapes),l.bindFramebuffer(l.FRAMEBUFFER,o),l.viewport(0,0,i,a),l.enable(l.BLEND),l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ZERO,l.ONE);for(let r of s1[u])this.use(r,e,_,t,n,p,i,a,1,g),v&&r!==`aura`||(r===`halo`?l.drawArrays(l.TRIANGLES,0,3):l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,r===`aura`?lf(p):this.dots(_,p)));v&&this.drawMedusas(p),l.disable(l.BLEND),l.bindVertexArray(this.plain),this.world=null,this.spot=k}drawMedusas(e){let{gl:t}=this,n=(e,n,r)=>{t.useProgram(this.programs[e]),t.uniform1i(this.at(e,`who`),n),t.uniform1i(this.at(e,`layer`),r)},r=Q(W.around,W.along);t.activeTexture(t.TEXTURE2),this.grains?t.bindTexture(t.TEXTURE_2D,this.grains):(this.grains=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.grains),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,256,256,0,t.RED,t.UNSIGNED_BYTE,uo(256)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR)),t.activeTexture(t.TEXTURE0);for(let i=0;i<lf(e);i++)for(let e of[0,1,2])t.bindVertexArray(this.medusa),n(`skin`,i,e),t.drawElements(t.TRIANGLES,r,t.UNSIGNED_INT,0),e===1&&(n(`frill`,i,0),t.bindVertexArray(this.frill),t.drawElementsInstanced(t.TRIANGLES,Q(W.around,W.across),t.UNSIGNED_INT,0,W.arms),n(`thread`,i,0),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,W.parts*2+2,W.threads))}holes(e,t){return e===20?ud(t,!1):ud(this.choices.holes,!0)}dots(e,t){return e>19?(this.holes(e,t)*2+1)*(e===20?1:(e=>Math.max(1,Math.round(24*e)))(t)):e===15?op.count*Math.floor(op.dots*t+.5):e===16?(e=>Math.max(1,Math.floor(110*e+.5)))(t):e===19?Math.floor(3600*t+.5):e===10?lf(t)*cf:Math.floor((e===9?6e3:46e3)*t+.5)}copyImage(e,t,n){let{gl:r}=this;r.activeTexture(r.TEXTURE0),this.copy??=this.smallImage(sp.width,sp.height,sp.levels),r.bindFramebuffer(r.READ_FRAMEBUFFER,n),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,this.copy.target),r.blitFramebuffer(0,0,e,t,0,0,sp.width,sp.height,r.COLOR_BUFFER_BIT,r.LINEAR),r.bindTexture(r.TEXTURE_2D,this.copy.image),r.generateMipmap(r.TEXTURE_2D)}smallImage(e,t,n){let{gl:r}=this,i=r.createTexture(),a=r.createFramebuffer();return r.bindTexture(r.TEXTURE_2D,i),r.texStorage2D(r.TEXTURE_2D,n,r.RGBA8,e,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i,0),{image:i,target:a}}keepDepths(e,t){let{gl:n}=this;if(n.activeTexture(n.TEXTURE1),!this.depths){let r=n.createTexture(),i=n.createFramebuffer();n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.DEPTH_COMPONENT24,e,t);for(let[e,t]of[[n.TEXTURE_MIN_FILTER,n.NEAREST],[n.TEXTURE_MAG_FILTER,n.NEAREST],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,e,t);n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,r,0),this.depths={image:r,target:i}}n.bindTexture(n.TEXTURE_2D,this.depths.image),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.READ_FRAMEBUFFER,this.samples),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.depths.target),n.blitFramebuffer(0,0,e,t,0,0,e,t,n.DEPTH_BUFFER_BIT,n.NEAREST)}viewOf(e,t,n,r){let i=X.indexOf(e),a=this.scenery,o=d1(i,t.trip),[s,c,l,u]=i<4||i===5||i>13?[.043,.097,6.2,2.9]:[.083,.19,3.3,1.5],d=Math.sin(o*s)*l+Math.sin(o*c+1)*u,f=Math.atan(Math.cos((o+1.5)*s)*s*l+Math.cos((o+1.5)*c+1)*c*u),p=i>10?2:i===0?2.1:i===1?2.3:i===4?1.25:i===5?6.2:i>5?1:2.5,m=i===13?-.24-.12*t.lift:i===4?-.13:i===5?.12:i>5?-.13:.045,h=p+(i>10?.9:.55)*t.lift+a.rise,{sunColor:g,horizon:_}=n0(i,n,r,a),v=g.map((e,t)=>Math.min(1,.22+.4*e+.75*_[t]));return{x:d/.7,y:h/.7,z:o/.7,yaw:f,tilt:a.gaze-m,flow:t.flow,level:t.level,wind:a.wind,blown:t.blownAir,light:v,fog:tc(a.fog,h)*.7}}skyViewOf(e,t,n,r){let{x:i,y:a,z:o,yaw:s,tilt:c}=this.viewOf(e,t,n,r),l=.7/us(e),{sun:u,sunColor:d,zenith:f,horizon:p}=n0(X.indexOf(e),n,r,this.scenery),m=Math.hypot(...u),h=e=>[0,1,2].map(e);return{x:i*l,y:a*l,along:o*l,yaw:s,tilt:c,level:t.level,sun:[u[0]/m,u[1]/m,-u[2]/m],photo:null,air:{sunColor:d,zenith:f,horizon:p},direct:h(e=>d[e]*1.15+p[e]*.25),above:h(e=>.45*f[e]+.6*p[e]),below:h(e=>.2*f[e]+.36*p[e])}}fogViewOf(e,t,n,r){let{gl:i}=this,a=X.indexOf(e),{x:o,y:s,z:c,yaw:l,tilt:u}=this.viewOf(e,t,n,r),d=[o*.7,s*.7-ds(e),c*.7],f=Math.hypot(...n0(a,n,r,this.scenery).sun),p={eye:d,sun:n0(a,n,r,this.scenery).sun.map(e=>e/f),yaw:l,tilt:u,ahead:1,unit:us(e)};if(a===2||a===5||a===13)return{...p,ground:null,map:[0,0,0,0]};let m=[1/Z.wide,1/Z.wide,.5-d[0]/Z.wide,.1-d[2]/Z.wide];return this.chart??=this.bigNumbers(Z.side),this.prepareNames([`height`]),i.bindFramebuffer(i.FRAMEBUFFER,this.chart.target),i.viewport(0,0,Z.side,Z.side),this.use(`height`,t,a,n,r,1,Z.side,Z.side),i.uniform4fv(this.at(`height`,`map`),m),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null),{...p,ground:this.chart.image,map:m}}bigNumbers(e){let{gl:t}=this;t.getExtension(`EXT_color_buffer_float`),t.getExtension(`EXT_color_buffer_half_float`);let n=t.createTexture(),r=t.createFramebuffer();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,n),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA16F,e,e);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);return t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.bindTexture(t.TEXTURE_2D,null),{image:n,target:r}}forgetDepths(){this.hasDepths=!1}bindRipples(){let{gl:e}=this;return e.activeTexture(e.TEXTURE0),this.ripples??=this.smallImage(G,G,Math.log2(G)+1),e.bindTexture(e.TEXTURE_2D,this.ripples.image),this.ripples.target}draw(e,t,n,r,i,a,o,s,c,l,u,d){let{gl:f}=this;this.setSize(c,l),this.prepare(t);let p=Math.max(0,X.indexOf(t)),m=w(t,n);this.choices=n,this.glints=[n.glint,n.glintSize];let h=(t,n=1)=>this.use(t,e,p,i,a,o,c,l,n,[0,s,0]),g=e=>{h(`land`,e),f.drawElements(f.TRIANGLES,Q(321,281),f.UNSIGNED_INT,0),p>1&&p!==5||(h(`tree`,e),f.drawArraysInstanced(f.TRIANGLES,0,F.vertices,F.columns*F.rows))};f.bindVertexArray(this.shapes),p===11&&(f.bindFramebuffer(f.FRAMEBUFFER,this.bindRipples()),f.viewport(0,0,G,G),f.clearColor(0,0,0,1),f.clear(f.COLOR_BUFFER_BIT),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE),f.bindTexture(f.TEXTURE_2D,null),h(`ripple`),f.drawElements(f.TRIANGLES,Q(321,281),f.UNSIGNED_INT,0),f.disable(f.BLEND),this.bindRipples(),f.generateMipmap(f.TEXTURE_2D)),f.bindFramebuffer(f.FRAMEBUFFER,this.samples),f.viewport(0,0,c,l),f.clear(f.DEPTH_BUFFER_BIT),h(p===10||p===17||p===18?`depth`:p===11?`ceiling`:p===12?`veil`:p===13?`night`:p===14?`nebula`:`sky`),f.drawArrays(f.TRIANGLES,0,3);let _=()=>{f.enable(f.BLEND),f.blendFuncSeparate(f.SRC_ALPHA,f.ONE_MINUS_SRC_ALPHA,f.ONE,f.ONE)},v=e=>{f.bindVertexArray(this.mushroom),h(`mushroom`,e),f.drawElementsInstanced(f.TRIANGLES,Q(q.around,q.along),f.UNSIGNED_INT,0,q.columns*q.rows),f.bindVertexArray(this.shapes)};(p<2||p===6)&&(h(p===6?`floor`:`water`),f.drawArrays(f.TRIANGLE_STRIP,0,4),f.enable(f.DEPTH_TEST),_(),p===6?v(-1):g(-1),f.disable(f.BLEND),f.clear(f.DEPTH_BUFFER_BIT));let y=p===3||p===9||p===10||p===15;if(!y&&p<16&&f.enable(f.DEPTH_TEST),!y&&p<9&&p!==6&&g(1),p===13||p===14){let e=(e,t,n=1)=>{h(e,n),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,Math.round(t))};f.disable(f.DEPTH_TEST),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE),e(`star`,16e3*o),p===13?e(`star`,16e3*o,-1):(e(`galaxy`,dm.count*dm.dots),e(`near`,24e3*o))}if((p===11||p===12)&&(h(p===11?`bed`:`chart`),f.drawElements(f.TRIANGLES,Q(321,281),f.UNSIGNED_INT,0)),p===11&&(h(`weed`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,ch.parts*2+2,ch.count),f.disable(f.DEPTH_TEST),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_COLOR),h(`rays`),f.drawArrays(f.TRIANGLES,0,3)),p===12&&(_(),f.depthMask(!1),h(`ribbon`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,lh.parts*2+2,Math.floor(lh.count*o+.5)),f.depthMask(!0)),p===4&&(h(`stem`),f.drawArraysInstanced(f.TRIANGLES,0,J.around*J.along*6,J.columns*J.rows),h(`leaf`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,15e3)),(p===7||p===8)&&(h(`grass`),f.drawArraysInstanced(f.TRIANGLES,0,3,3e4)),p>5&&p<9&&v(1),p===6&&(_(),h(`ball`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,260)),p===5&&(_(),f.depthMask(!1),h(`shell`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,16),f.depthMask(!0)),p===4&&(f.disable(f.DEPTH_TEST),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_COLOR),h(`beams`),f.drawArrays(f.TRIANGLES,0,3),f.enable(f.DEPTH_TEST)),y&&!m&&(f.enable(f.BLEND),f.blendFuncSeparate(f.ONE,f.ONE_MINUS_SRC_ALPHA,f.ONE,f.ONE),h(p===3?`sphere`:p===9?`globe`:`orb`),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,this.dots(p,o))),f.disable(f.BLEND),f.disable(f.DEPTH_TEST),this.hasDepths=r&&e0.includes(p)&&p<13,this.hasDepths&&this.keepDepths(c,l),f.bindFramebuffer(f.READ_FRAMEBUFFER,this.samples),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,this.flat),f.blitFramebuffer(0,0,c,l,0,0,c,l,f.COLOR_BUFFER_BIT,f.NEAREST),f.invalidateFramebuffer(f.READ_FRAMEBUFFER,[f.COLOR_ATTACHMENT0,f.DEPTH_ATTACHMENT]),f.bindFramebuffer(f.FRAMEBUFFER,u),f.useProgram(this.programs.finish),f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,this.image),f.activeTexture(f.TEXTURE0),f.uniform1i(this.at(`finish`,`image`),2),f.uniform1f(this.at(`finish`,`calm`),e.calm),d<1&&(f.enable(f.BLEND),f.blendColor(0,0,0,d),f.blendFunc(f.CONSTANT_ALPHA,f.ONE_MINUS_CONSTANT_ALPHA)),f.drawArrays(f.TRIANGLES,0,3),f.disable(f.BLEND),f.bindVertexArray(this.plain),p<16&&!m)return;let b=ce(t)?s*1.4:m?s:s/.8;this.drawFront(e,i,a,{...n,image:t,size:b,strength:d,count:o,speed:1},c,l,u,t)}},a0=class{gl;source;image=null;hills=null;trees=null;target;started;made=null;sun=[0,0,0];constructor(e,t){this.gl=e,this.source=t,this.started={hills:A(e,[z,`#version 300 es
precision highp float;
uniform highp sampler2D heights;
// The way to the sun on the map for each metre, and how much higher the sun is after each metre.
uniform vec2 way;
uniform float rise;
in vec2 at;
out vec4 result;
void main() {
  vec2 p = at * 0.5 + 0.5;
  float from = textureLod(heights, p, 0.0).r, open = 1.0;
  for (float t = 2.0; t < 1300.0; t *= 1.13) {
    float high = textureLod(heights, p + way * t, 0.0).r;
    open = min(open, 0.5 + (from + rise * t - high) / (t * 0.05));
  }
  result = vec4(clamp(open, 0.0, 1.0));
}`]),light:A(e,[z,`#version 300 es
precision highp float;
uniform highp sampler2D heights;
uniform sampler2D hills, usual;
// The direction of the sun: to the side, up and ahead. The last value is 1.0 if the map contains the light on each slope.
uniform vec4 sun;
// The size of one point of the heights, in metres.
uniform float cell;
in vec2 at;
out vec4 result;
void main() {
  vec2 p = at * 0.5 + 0.5;
  float open = textureLod(hills, p, 0.0).r, facing = 1.0;
  if (sun.w > 0.0) {
    vec2 one = 1.0 / vec2(textureSize(heights, 0));
    float a = textureLod(heights, p + vec2(one.x, 0.0), 0.0).r - textureLod(heights, p - vec2(one.x, 0.0), 0.0).r;
    float b = textureLod(heights, p + vec2(0.0, one.y), 0.0).r - textureLod(heights, p - vec2(0.0, one.y), 0.0).r;
    facing = clamp(dot(normalize(vec3(-a, 2.0 * cell, -b)), sun.xyz) * 1.02, 0.0, 1.0);
  }
  result = vec4(open * facing, textureLod(usual, p, 0.0).gb, open);
}`]),trees:A(e,[`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D trees;
uniform vec4 sizes[8];
uniform float long_;
// The direction of the shadows on the map, and their length for each metre of height.
uniform vec3 falls;
out vec2 spot;
flat out vec3 form;
void main() {
  int id = gl_InstanceID / 3, wide = textureSize(trees, 0).x;
  // How far ahead, how far to the side, the type and the size.
  vec4 tree = texelFetch(trees, ivec2(id % wide, id / wide), 0);
  int type = int(tree.z + 0.5);
  vec2 size = sizes[type].xy * tree.w * vec2(0.36, 1.0);
  float length_ = size.y * falls.z, half_ = size.x * 1.25 + 1.5;
  vec2 corner = vec2(gl_VertexID % 2, gl_VertexID / 2);
  spot = vec2((corner.x * 2.0 - 1.0) * half_, corner.y * 1.05);
  form = vec3(size.x, float(type), length_);
  vec2 p = vec2(tree.y, tree.x) + falls.xy * spot.y * length_ + vec2(-falls.y, falls.x) * spot.x;
  gl_Position = vec4(vec2(p.x / long_ + 0.5, p.y / long_ + float(gl_InstanceID % 3) - 1.0) * 2.0 - 1.0, 0.0, 1.0);
}`,`#version 300 es
precision highp float;
in vec2 spot;
flat in vec3 form;
out vec4 result;
void main() {
  float u = spot.y, top = (u - 0.65) / 0.42;
  // A fir is a cone, and the other trees are round.
  float r = form.y < 5.5 ? form.x * pow(max(1.0 - u, 0.0), 0.6) * 1.25 + 0.5 : form.x * (1.25 * sqrt(max(0.0, 1.0 - top * top)) + 0.1);
  float low = form.y < 2.5 ? 0.33 : 0.25, crown = smoothstep(low - 0.06, low + 0.04, u);
  r = mix(0.35, r, crown);
  // A long shadow is softer at its end.
  float soft = 1.0 + 0.012 * form.z * u;
  float dark = smoothstep(r * 1.2 + 0.5 * soft, max(r * 0.55 - 0.4 * soft, 0.0), abs(spot.x)) * mix(0.55, 0.88, crown) * smoothstep(1.05, 0.97, u);
  result = vec4(1.0 - dark, 1.0, 1.0, 1.0);
}`])},this.target=e.createFramebuffer()}get programs(){let{gl:e,started:t}=this;return this.made??={hills:j(e,t.hills),light:j(e,t.light),trees:j(e,t.trees)}}makeTextures(){let{gl:e,source:t}=this,{size:n,trees:r}=t,i=r.length/4,a=Math.max(1,Math.ceil(i/128));e.activeTexture(e.TEXTURE0);let o=(t,n,r,i)=>{let a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),i();for(let[i,a]of[[e.TEXTURE_MIN_FILTER,t],[e.TEXTURE_MAG_FILTER,n],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,r]])e.texParameteri(e.TEXTURE_2D,i,a);return a};this.image=o(e.LINEAR_MIPMAP_LINEAR,e.LINEAR,e.REPEAT,()=>e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(n))+1,e.RGBA8,n,n)),this.hills=o(e.LINEAR,e.LINEAR,e.REPEAT,()=>e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,512,512));let s=new Float32Array(128*a*4);s.set(r),this.trees=o(e.NEAREST,e.NEAREST,e.CLAMP_TO_EDGE,()=>{e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,128,a,0,e.RGBA,e.FLOAT,s)}),e.bindTexture(e.TEXTURE_2D,null)}update(e){if(this.image||this.makeTextures(),e.every((e,t)=>Math.abs(e-this.sun[t])<.002))return!1;this.sun=[...e];let{gl:t,programs:n,source:r}=this,{long:i,size:a}=r,o=Math.max(1e-4,Math.hypot(e[0],e[2])),s=[e[0]/o,-e[2]/o],c=(e,n)=>(t.useProgram(e),Object.entries(n).forEach(([n,r],i)=>{t.activeTexture(t.TEXTURE0+i),t.bindTexture(t.TEXTURE_2D,r),t.uniform1i(t.getUniformLocation(e,n),i)}),n=>t.getUniformLocation(e,n)),l=(e,n)=>{t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.viewport(0,0,n,n)};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindFramebuffer(t.FRAMEBUFFER,this.target),l(this.hills,512);let u=c(n.hills,{heights:r.heights});t.uniform2f(u(`way`),s[0]/i,s[1]/i),t.uniform1f(u(`rise`),Math.max(.03,e[1])/o),t.drawArrays(t.TRIANGLES,0,3),l(this.image,a),u=c(n.light,{heights:r.heights,hills:this.hills,usual:r.usual}),t.uniform4f(u(`sun`),e[0],e[1],-e[2],+!!r.facing),t.uniform1f(u(`cell`),i/1024),t.drawArrays(t.TRIANGLES,0,3),u=c(n.trees,{trees:this.trees}),t.uniform4fv(u(`sizes`),r.sizes),t.uniform1f(u(`long_`),i),t.uniform3f(u(`falls`),-s[0],-s[1],o/Math.max(e[1],.14)),t.enable(t.BLEND),t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.ONE),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,r.trees.length/4*3),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,null);for(let e of[2,1])t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,null);return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.image),t.generateMipmap(t.TEXTURE_2D),t.bindTexture(t.TEXTURE_2D,null),!0}};const o0=`
float streakGrain(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float streakNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(streakGrain(i), streakGrain(i + vec2(1.0, 0.0)), f.x), mix(streakGrain(i + vec2(0.0, 1.0)), streakGrain(i + 1.0), f.x), f.y);
}
float streakAt(vec3 d, vec3 sun, vec2 moved, out vec3 aside) {
  aside = d - sun * dot(d, sun);
  aside /= max(length(aside), 0.0001);
  vec3 right = normalize(cross(sun, vec3(0.0, 1.0, 0.0001))), top = cross(right, sun);
  vec2 turn = vec2(dot(aside, right), dot(aside, top));
  float streak = 0.55 * streakNoise(turn * 5.0 + moved + vec2(0.0, 3.0)) + 0.3 * streakNoise(turn * 13.0 + moved.yx * 1.6 + 7.0) + 0.15 * streakNoise(turn * 31.0 - moved * 2.0);
  return smoothstep(0.3, 0.72, streak);
}
`,s0=`#version 300 es
precision highp float;
uniform sampler2D shade, light, sky;
uniform highp sampler2D ground;
// From a place to the maps of the clouds and of the land. The last value is one metre in the map of the heights.
uniform vec4 cloudMap, map;
uniform float metre;
uniform vec3 eye, sun, color;
uniform mat3 fromScreen;
// The strength of the rays through the clouds and between the trees, the lower side of the clouds, and the light on flat land.
uniform vec4 strong;
uniform float clock;
in vec2 at;
out vec4 result;
const float FAR_STEPS = 40.0, NEAR_STEPS = 26.0;
float power(float x, float y) { return pow(max(x, 0.0), y); }
vec2 onMap(vec2 p) { return p * map.xy + map.zw; }
float groundAt(vec2 p) { return textureLod(ground, onMap(p), 0.0).r / metre; }
${o0}// The part of the sky that is open, in this direction.
float openAt(vec3 d) {
  float high = degrees(asin(clamp(d.y, -1.0, 1.0))), turn = degrees(atan(d.x, -d.z));
  return textureLod(sky, vec2((turn + 93.0) / 186.0, (high + 3.0) / 73.0), 2.0).a;
}
void main() {
  vec3 d = normalize(fromScreen * vec3(at, 1.0));
  float own = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float toSun = dot(d, sun), sum = 0.0;
  // The air sends most of the light ahead.
  float ahead_ = 0.16 + 0.6 * power(toSun, 2.0) + 0.7 * power(toSun, 9.0);
  vec3 aside;
  float streak = streakAt(d, sun, vec2(clock * 0.05, clock * 0.03), aside);
  // The rays are longer when the sun is low, but the maps have an end.
  vec2 back = sun.xz / max(sun.y, 0.25);
  float low = d.y < -0.0005 ? eye.y / -d.y : 1.0e6;
  if (strong.x > 0.0) {
    float first = 60.0, last = min(low, min(8000.0, d.y > 0.0 ? max(strong.z - eye.y, 1.0) / d.y : 8000.0));
    if (last > first) {
      float all = 0.0, open = 0.0, grow = pow(last / first, 1.0 / FAR_STEPS), t = first * pow(grow, own), seen = 0.0;
      for (float i = 0.0; i < FAR_STEPS; i++) {
        vec3 p = eye + d * t;
        if (map.x != 0.0 && t < 2600.0 && p.y < groundAt(p.xz)) break;
        float part = t * (grow - 1.0) * exp(-p.y / 1100.0) * exp(-t / 5200.0);
        vec2 q = p.xz - back * p.y;
        vec2 place = q * cloudMap.xy + cloudMap.zw, edge = min(place, 1.0 - place);
        // At the end of the map, the light is even.
        open += part * mix(0.5, textureLod(shade, place, 0.0).r, smoothstep(0.0, 0.08, min(edge.x, edge.y)));
        all += part;
        t *= grow;
      }
      if (all > 0.0) {
        // The rays stand out against the parts in the shadow.
        float clear = open / all;
        // The holes between the clouds that are on the way from the sun to this pixel.
        float away = acos(clamp(toSun, -1.0, 1.0)), holes = 0.0, whole = 0.0;
        for (float i = 0.0; i < 14.0; i++) {
          float x = (i + own) / 14.0, part = 1.0 - 0.6 * x, a = 0.02 + x * min(away, 0.75);
          holes += part * openAt(sun * cos(a) + aside * sin(a));
          whole += part;
        }
        holes = smoothstep(0.02, 0.6, holes / whole);
        float ray = (0.45 + 0.55 * holes) * (0.08 + 0.92 * streak) * (0.65 + 0.35 * smoothstep(0.05, 0.7, clear));
        sum += strong.x * ray * (1.0 - exp(-all / 700.0)) * smoothstep(0.05, 0.36, away) * ahead_ * (3.4 - 1.6 * holes);
      }
    }
  }
  if (strong.y > 0.0 && map.x != 0.0) {
    float last = min(low, 190.0), step_ = last / NEAR_STEPS, open = 0.0;
    vec2 to = sun.xz / max(sun.y, 0.14);
    for (float i = 0.0; i < NEAR_STEPS; i++) {
      float t = (i + own) * step_;
      vec3 p = eye + d * t;
      float high = p.y - groundAt(p.xz);
      if (high < -0.4) break;
      vec2 q = onMap(p.xz - to * max(high, 0.0));
      // Between trees, there are rays. In an open field, there is only light.
      float around = 1.0 - textureLod(light, q, 5.0).r / strong.w;
      float here = min(textureLod(light, q, 0.5).r / strong.w, 1.0);
      open += step_ * here * here * smoothstep(0.08, 0.4, around) * smoothstep(26.0, 9.0, high) * exp(-t / 120.0);
    }
    sum += strong.y * (1.0 - exp(-open / 30.0)) * (0.25 + 1.2 * streak) * ahead_ * 1.1;
  }
  result = vec4(1.0 - exp(-color * sum), 1.0);
}`,c0=`#version 300 es
precision highp float;
uniform sampler2D rays;
uniform float amount;
in vec2 at;
out vec4 result;
void main() {
  vec2 one = 1.0 / vec2(textureSize(rays, 0)), p = at * 0.5 + 0.5;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 4; i++) c += textureLod(rays, p + (vec2(i % 2, i / 2) * 2.0 - 1.0) * one, 0.0).rgb * 0.25;
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  result = vec4(c * amount + grain / 255.0 * step(0.002, c.r), 1.0);
}`,l0=[`sky`,`clock`,`shade`,`light`,`ground`,`cloudMap`,`map`,`metre`,`eye`,`sun`,`color`,`fromScreen`,`strong`,`rays`,`amount`];var u0=class{gl;rays;add;image;target;flat;size=``;static async prepare(e){await Promise.all([s0,c0].map(t=>la(e,z,t)))}constructor(e){this.gl=e;let t=t=>{let n=M(e,z,t);return{program:n,at:Object.fromEntries(l0.map(t=>[t,e.getUniformLocation(n,t)]))}};this.rays=t(s0),this.add=t(c0),this.image=e.createTexture(),this.flat=e.createTexture(),this.target=e.createFramebuffer(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.flat),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,/* @__PURE__ */ new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST)}draw(e,t,n,r,i){let{gl:a,rays:o,add:s}=this,{unit:c,ahead:l,map:u}=e,d=Math.ceil(n/4),f=Math.ceil(r/4),p=`${d} ${f}`;if(a.activeTexture(a.TEXTURE0),p!==this.size){this.size=p,a.bindTexture(a.TEXTURE_2D,this.image),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,d,f,0,a.RGBA,a.UNSIGNED_BYTE,null);for(let[e,t]of[[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR],[a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE]])a.texParameteri(a.TEXTURE_2D,e,t)}let m=Math.sin(e.yaw),h=Math.cos(e.yaw),g=Math.sin(e.tilt),_=Math.cos(e.tilt),v=1.3168724279835389,y=1/1.35;a.disable(a.BLEND),a.disable(a.DEPTH_TEST),a.bindFramebuffer(a.FRAMEBUFFER,this.target),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.image,0),a.viewport(0,0,d,f),a.useProgram(o.program),[e.dome?.shade,e.light,e.ground,e.dome?.image].forEach((e,t)=>{a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,e??this.flat)});let{at:b}=o;a.uniform1i(b.shade,0),a.uniform1i(b.light,1),a.uniform1i(b.ground,2),a.uniform1i(b.sky,3),a.uniform1f(b.clock,e.clock),a.uniform4fv(b.cloudMap,e.dome?.map??[0,0,0,0]),a.uniform4f(b.map,u[0]*c,-l*u[1]*c,u[2],u[3]),a.uniform1f(b.metre,c),a.uniform3f(b.eye,e.eye[0]/c,e.eye[1]/c,-l*e.eye[2]/c),a.uniform3f(b.sun,e.sun[0],e.sun[1],-l*e.sun[2]),a.uniform3fv(b.color,e.color),a.uniformMatrix3fv(b.fromScreen,!1,[h*v,0,m*v,-g*m*y,_*y,g*h*y,_*m,g,-_*h]),a.uniform4f(b.strong,e.dome?e.clouds:0,e.light?e.trees:0,e.high,e.sunny),a.drawArrays(a.TRIANGLES,0,3);for(let e of[3,2,1])a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,null);a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,t),a.viewport(0,0,n,r),a.bindTexture(a.TEXTURE_2D,this.image),a.useProgram(s.program),a.uniform1i(s.at.rays,0),a.uniform1f(s.at.amount,i),a.enable(a.BLEND),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND),a.bindTexture(a.TEXTURE_2D,null)}};function d0(e,t,n){let r=e.get(t);return r||(r=n(),e.set(t,r),r.catch(()=>e.delete(t))),r}const ev={rain:{kind:4,most:26e3},snow:{kind:0,most:24e3},fireflies:{kind:1,most:480},leaves:{kind:2,most:520},birds:{kind:3,most:24}},tv=[`size`,`kind`,`eye`,`now`,`blown`,`fog`,`sunlight`,`share`,`flakes`,`way`];var nv=class{gl;program;rain;places;constructor(e){this.gl=e,this.program=M(e,`#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;
uniform int kind;
uniform vec4 eye;
// The angle that the camera looks up, the clock, the breath and the wind.
uniform vec4 now;
// How far the wind moved the air, and the size of the flakes.
uniform vec2 blown;
uniform float flakes;
uniform float fog;
uniform vec3 sunlight;
out vec2 at;
out vec4 light;
flat out vec3 own;
const float FOCUS = 1.35;
float power(float x, float y) { return pow(max(x, 0.0), y); }
vec4 hash(float n) { return fract(sin(vec4(n, n + 71.3, n + 157.1, n + 311.7) * vec4(12.9898, 78.233, 37.719, 9.131)) * 43758.5453); }
vec3 leaf(float n) { return n < 0.35 ? vec3(0.62, 0.2, 0.03) : n < 0.7 ? vec3(0.75, 0.42, 0.05) : vec3(0.42, 0.36, 0.08); }
void main() {
  int which = gl_InstanceID;
  // Birds come in groups of six.
  float group = float(which / 6);
  vec4 h = hash(float(which) + 0.5), g = hash(group * 3.7 + 9.1);
  vec2 corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  float flow = now.y, wind = now.w;
  own = h.xyz;
  vec3 p, room;
  float wide;
  float turn = 0.0;
  if (kind == 0) {
    // Three spaces inside each other: few flakes just before the camera, more behind them, and very many small ones far away.
    int shell = which % 12;
    room = shell == 0 ? vec3(9.0, 7.0, 8.0) : shell < 5 ? vec3(27.0, 17.0, 25.0) : vec3(80.0, 36.0, 62.0);
    p = h.xyz * room;
    // Large flakes fall a little faster. Each flake swings in its own way, and now and then a gust moves many flakes together.
    p.y -= flow * (0.75 + 0.65 * h.w);
    vec2 gust = 0.35 * wind * vec2(sin(flow * 0.31 + p.z * 0.12) + sin(flow * 0.83 + p.y * 0.3), cos(flow * 0.27 + p.x * 0.1));
    p.x += blown.x * (0.8 + 0.4 * h.z) + gust.x + 0.22 * sin(flow * (0.8 + h.y) + h.w * 40.0) + 0.08 * sin(flow * (2.1 + h.x) + h.z * 50.0);
    p.z += blown.y * (0.8 + 0.4 * h.z) + gust.y + 0.22 * cos(flow * (0.7 + h.x) + h.x * 30.0);
    p.y += 0.1 * sin(flow * (1.7 + h.z) + h.x * 50.0);
    wide = (0.008 + 0.014 * h.w * h.w * h.w) * flakes;
  } else if (kind == 1) {
    room = vec3(30.0, 5.0, 34.0);
    p = h.xyz * room;
    p += vec3(1.3 * sin(flow * 0.21 + h.w * 40.0) + 0.5 * sin(flow * 0.53 + h.x * 60.0), 0.0, 1.3 * cos(flow * 0.17 + h.y * 50.0));
    wide = 0.2;
  } else if (kind == 2) {
    room = vec3(30.0, 13.0, 30.0);
    p = h.xyz * room;
    p.y -= flow * (0.55 + 0.35 * h.w);
    p.x += blown.x * 0.9 + 0.8 * sin(flow * 0.8 + h.w * 30.0);
    p.z += blown.y * 0.9 + 0.5 * cos(flow * 0.66 + h.x * 30.0);
    wide = 0.09 + 0.06 * h.w;
    turn = flow * (0.6 + h.x) + h.y * 6.0;
  } else {
    // A group crosses the sky. It stays far ahead of the camera.
    room = vec3(230.0, 1000.0, 1000.0);
    float side = g.x < 0.5 ? -1.0 : 1.0;
    float place = float(which % 6);
    p = vec3(g.y * room.x + side * (flow * (3.2 + 1.2 * g.z) - place * 2.6), 17.0 + 22.0 * g.w, 62.0 + 45.0 * g.z);
    p += vec3(0.8 * sin(flow * 0.4 + h.x * 20.0), (h.y - 0.5) * 3.0 + 0.7 * sin(flow * 0.5 + h.z * 20.0), abs(place - 2.0) * 2.0);
    wide = 1.0 + 0.3 * h.w;
  }
  vec3 d;
  if (kind == 3) d = vec3(mod(p.x, room.x) - 0.5 * room.x, p.y, p.z);
  else {
    // The space around the camera repeats.
    d.x = mod(p.x - eye.x + 0.5 * room.x, room.x) - 0.5 * room.x;
    d.z = mod(p.z - eye.z, room.z);
    // Snow is everywhere around the camera. Fireflies and leaves stay near the ground.
    d.y = kind == 0 ? mod(p.y - eye.y + 0.5 * room.y, room.y) - 0.5 * room.y : kind == 1 ? 0.35 + p.y + 0.4 * sin(flow * 0.4 + h.z * 40.0) - eye.y : mod(p.y, room.y) - eye.y;
  }
  float d0y = d.y, s = sin(eye.w), c = cos(eye.w);
  if (kind != 3) d = vec3(d.x * c - d.z * s, d.y, d.x * s + d.z * c);
  s = sin(now.x);
  c = cos(now.x);
  vec3 q = vec3(d.x, d.y * c - d.z * s, d.z * c + d.y * s);
  float seen = kind == 3 ? smoothstep(0.5, 0.42, abs(d.x) / room.x) : smoothstep(0.5, 2.0, q.z) * smoothstep(room.z * 0.95, room.z * 0.65, length(d.xz));
  seen *= exp(-fog * q.z);
  float scale = wide * FOCUS / max(q.z, 0.3);
  // A point that is smaller than one pixel becomes less bright instead.
  float least = 1.3 / size.y;
  seen *= kind == 0 ? min(1.0, scale / least) : 1.0;
  if (kind == 0) {
    // The camera is sharp at 6 metres. Flakes just before it are large and soft.
    float blur = 0.011 * max(0.0, 1.0 / max(q.z, 0.4) - 0.17);
    seen *= mix(1.0, 0.75 * power(scale / (scale + blur), 1.3), step(0.0001, blur));
    scale += blur;
    // Flakes do not go through the ground.
    seen *= step(0.0, d0y + eye.y);
  }
  scale = max(scale, kind == 3 ? 0.0 : least);
  at = corner;
  vec2 reach = corner * scale;
  // Snow is always lighter than the sky behind it, also at night.
  if (kind == 0) light = vec4(max(sunlight, vec3(0.62, 0.67, 0.78)), 0.85 * seen);
  else if (kind == 1) {
    float blink = power(0.5 + 0.5 * sin(flow * (0.7 + h.w) + h.x * 50.0), 3.0);
    light = vec4(vec3(1.0, 0.86, 0.36), seen * (0.12 + 0.88 * blink) * (0.55 + 0.45 * now.z));
  } else if (kind == 2) {
    // The leaf turns around, so it becomes thin and wide again.
    reach *= vec2(1.0, 0.25 + 0.75 * abs(cos(turn * 1.3)));
    reach = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * reach;
    light = vec4(leaf(h.z) * sunlight * (0.7 + 0.5 * abs(sin(turn))), seen);
  } else {
    float beat = sin(flow * (4.6 + h.w) + h.x * 6.0);
    // Now and then, a bird does not move its wings.
    own.x = mix(0.25, beat, smoothstep(-0.2, 0.3, sin(flow * 0.35 + h.y * 6.0)));
    light = vec4(vec3(0.05, 0.055, 0.07) + 0.1 * sunlight * fog * q.z, 0.85 * seen);
  }
  gl_Position = q.z < 0.3 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4((q.xy * FOCUS / q.z + reach) * vec2(size.y / size.x, 1.0), 0.0, 1.0);
}`,`#version 300 es
precision highp float;
precision highp int;
uniform int kind;
uniform float share;
in vec2 at;
in vec4 light;
flat in vec3 own;
out vec4 result;
float power(float x, float y) { return pow(max(x, 0.0), y); }
void main() {
  float r = length(at), a, glow = 1.0;
  if (kind == 0) {
    // A flake is a group of crystals, so it is not round.
    float turn = atan(at.y, at.x);
    r *= 1.0 + 0.1 * sin(turn * 3.0 + own.x * 40.0) + 0.1 * sin(turn * 5.0 + own.y * 40.0);
    a = 1.0 - smoothstep(0.3, 1.0, r);
  }
  else if (kind == 1) {
    a = exp(-r * r * 90.0) + 0.38 * power(max(1.0 - r, 0.0), 2.5);
    glow = 0.25;
  } else if (kind == 2) {
    // A leaf with two points and a line in the middle.
    float edge = 0.55 * (1.0 - at.x * at.x) * (1.0 - 0.25 * at.x);
    a = smoothstep(0.06, -0.06, abs(at.y) - edge);
    glow = 1.0;
  } else {
    // Two wings and a small body.
    float x = abs(at.x), bend = own.x * (0.95 * x - 0.45 * x * x) - 0.15 * x * x;
    float thick = 0.1 * (1.0 - x) * (0.4 + x) + 0.012;
    float w = fwidth(at.y);
    a = smoothstep(thick + w, thick - w, abs(at.y - bend)) * step(x, 0.98);
    a = max(a, smoothstep(0.1 + w, 0.1 - w, length(at * vec2(1.0, 1.4))));
  }
  a *= light.a * share;
  vec3 color = kind == 2 ? light.rgb * (1.0 - 0.3 * smoothstep(0.08, 0.0, abs(at.y))) : light.rgb;
  // Fireflies give light, so they cover less of the image behind them.
  result = vec4(color * a, a * glow);
}`),this.rain=M(e,`#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;
uniform vec4 eye;
uniform vec4 now;
uniform vec2 blown, way;
uniform float fog;
uniform vec3 sunlight;
out vec2 at;
out vec4 light;
const float FOCUS = 1.35;
vec4 hash(float n) { return fract(sin(vec4(n, n + 71.3, n + 157.1, n + 311.7) * vec4(12.9898, 78.233, 37.719, 9.131)) * 43758.5453); }
// The place as the camera sees it: right, up and forward.
vec3 inView(vec3 d) {
  float s = sin(eye.w), c = cos(eye.w);
  d = vec3(d.x * c - d.z * s, d.y, d.x * s + d.z * c);
  s = sin(now.x);
  c = cos(now.x);
  return vec3(d.x, d.y * c - d.z * s, d.z * c + d.y * s);
}
void main() {
  int which = gl_InstanceID, shell = which % 10;
  vec4 h = hash(float(which) + 0.5);
  // Three spaces inside each other. Drops that are farther away are more and smaller.
  vec3 room = shell == 0 ? vec3(7.0, 6.0, 6.0) : shell < 4 ? vec3(20.0, 12.0, 17.0) : vec3(56.0, 28.0, 44.0);
  float falls = 6.2 + 2.2 * h.w;
  // The wind moves the drops, so the lines lean in the same direction as the drops move.
  const float DRIFT = 3.2;
  vec3 speed = vec3(way.x * now.w * 0.611 * DRIFT, -falls, way.y * now.w * 0.611 * DRIFT);
  vec3 p = h.xyz * room;
  p.y -= now.y * falls;
  p.xz += blown * DRIFT;
  vec3 d;
  d.x = mod(p.x - eye.x + 0.5 * room.x, room.x) - 0.5 * room.x;
  d.y = mod(p.y - eye.y + 0.5 * room.y, room.y) - 0.5 * room.y;
  d.z = mod(p.z - eye.z, room.z);
  // The lower end stops at the ground.
  float long_ = 0.03, up = max(d.y, -eye.y);
  vec3 a = inView(vec3(d.x, up, d.z)), b = inView(vec3(d.x, up, d.z) - speed * long_);
  float near = min(a.z, b.z);
  float seen = smoothstep(0.6, 1.5, near) * smoothstep(room.z, room.z * 0.6, length(d.xz)) * exp(-fog * a.z) * step(-eye.y - 0.1, d.y);
  vec2 from = a.xy * FOCUS / max(a.z, 0.3), to = b.xy * FOCUS / max(b.z, 0.3), line = to - from;
  float wide = (0.0011 + 0.0007 * h.w) * FOCUS / max(near, 0.3), least = 0.9 / size.y;
  // Just before the camera the line is wide and soft.
  float blur = 0.0035 * max(0.0, 1.0 / max(near, 0.5) - 0.3);
  seen *= min(1.0, (wide / (wide + blur)) * 1.3) * min(1.0, (wide + blur) / least);
  wide = max(wide + blur, least);
  vec2 side = normalize(vec2(line.y, -line.x) + vec2(0.00001, 0.0));
  at = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec2 q = mix(from, to, at.y * 0.5 + 0.5) + side * at.x * wide;
  // A drop shows the sky above it, so it is lighter than the land and as light as the sky.
  light = vec4(mix(vec3(0.5, 0.55, 0.62), vec3(1.0), 0.35 + 0.4 * h.z) * max(sunlight, vec3(0.2, 0.22, 0.28)), 0.8 * seen);
  gl_Position = near < 0.3 ? vec4(2.0, 2.0, 0.0, 1.0) : vec4(q * vec2(size.y / size.x, 1.0), 0.0, 1.0);
}`,`#version 300 es
precision highp float;
uniform float share;
in vec2 at;
in vec4 light;
out vec4 result;
void main() {
  // The line is brightest in the middle and has soft ends.
  float a = light.a * share * (1.0 - at.x * at.x) * smoothstep(1.0, 0.3, abs(at.y));
  result = vec4(light.rgb * a, a);
}`),this.places=new Map([this.program,this.rain].map(t=>[t,Object.fromEntries(tv.map(n=>[n,e.getUniformLocation(t,n)]))]))}draw(e,t,n,r,i,a){let{gl:o}=this,{kind:s,most:c}=ev[e],l=e===`rain`?this.rain:this.program,u=this.places.get(l);o.useProgram(l),o.uniform2f(u.size,i,a),o.uniform1i(u.kind,s),o.uniform4f(u.eye,r.x,r.y,r.z,r.yaw),o.uniform4f(u.now,r.tilt,r.flow,r.level,r.wind),o.uniform2fv(u.blown,r.blown),o.uniform2fv(u.way,r.way),o.uniform1f(u.flakes,r.flakeSize),o.uniform1f(u.fog,r.fog),o.uniform3fv(u.sunlight,r.light),o.uniform1f(u.share,n),o.enable(o.BLEND),o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Math.max(1,Math.round(c*t*.5))),o.disable(o.BLEND)}},rv=class{canvas;gl;flats=/* @__PURE__ */ new Map;textProgram;textAt;label;shapes;spatial=null;points=null;weather=null;fog=null;dome=null;rays=null;noise=null;valley=null;warm=/* @__PURE__ */ new Set;valleyLoads=/* @__PURE__ */ new Map;realLoads=/* @__PURE__ */ new Map;valleyFinish=null;textCanvas=new OffscreenCanvas(2,2);text=null;way=tf;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is not available.`);this.gl=t,this.textProgram=M(t,ai,`#version 300 es
precision highp float;
uniform vec2 size;
uniform sampler2D label;
out vec4 result;
void main() { result = texture(label, vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size); }`),this.textAt={size:t.getUniformLocation(this.textProgram,`size`),label:t.getUniformLocation(this.textProgram,`label`)},this.shapes=t.createVertexArray(),t.bindVertexArray(this.shapes),this.label=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.label);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)}refreshText(){this.text=null}drawText(e,t,n,r,i){if(!e&&!t)return;let{gl:a}=this,{width:o,height:s}=this.canvas,c=n.isPaper&&!N(r.image)&&!T(r.image)?n.text:`#ffffff`,l=[e,t,c,o,s].join(`
`);if(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.label),l!==this.text){this.text=l,this.textCanvas.width=o,this.textCanvas.height=s;let n=this.textCanvas.getContext(`2d`);n.clearRect(0,0,o,s),n.font=`500 ${Math.round(s*.052)}px Poppins, sans-serif`,n.fillStyle=c,c===`#ffffff`&&(n.shadowColor=`rgba(2, 30, 170, 0.45)`,n.shadowBlur=s*.02),n.fillText(e,s*.075,s*.925),n.font=`500 ${Math.round(s*.036)}px Poppins, sans-serif`,n.textAlign=`right`,t.split(`
`).forEach((e,t)=>n.fillText(function(e,t,n){let r=t;for(let i=t.length-1;i>8&&e.measureText(r).width>n;i--){let e=Math.min(12,i>>1);r=`${t.slice(0,i-e)}…${t.slice(-e)}`}return r}(n,e,o*.8),o-s*.055,s*(.085+.052*t))),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,this.textCanvas)}a.bindFramebuffer(a.FRAMEBUFFER,i),a.viewport(0,0,o,s),a.useProgram(this.textProgram),a.uniform2f(this.textAt.size,o,s),a.uniform1i(this.textAt.label,0),this.blend(),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND)}blend(){let{gl:e}=this;e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}flat(e){let t=this.flats.get(e);if(!t){let n=M(this.gl,ai,(e=>`#version 300 es
precision highp float;
uniform vec4 water;
uniform vec2 shift;
uniform vec2 size;
// The breath (0 to 1), the loudness of the music, the rest (0 to 1) and a clock.
uniform float level, energy, calm, flow;
// The height of the camera (0 to 1).
uniform float lift;
// The number of lines, leaves or hills. 1.0 is normal.
uniform float count;
// The size of the image, and its share in front of another image. With a share of 0.0, the image is the background.
uniform vec2 layer;
// 1.0 for dark lines on a light background.
uniform float paper;
uniform vec3 colors[4];
out vec4 result;

// pow() with a number below 0 has no result, and some graphics cards then draw a black dot.
// Rounding can put a value just below 0, so these shaders use only this function.
float power(float x, float y) { return pow(max(x, 0.0), y); }
vec3 power(vec3 x, vec3 y) { return pow(max(x, 0.0), y); }
// Smooth noise with a period of 256.
float hash(vec2 p) {
  p = mod(p, 256.0);
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 ramp(float x) {
  x = clamp(x, 0.0, 1.0);
  return x < 0.5 ? mix(colors[0], colors[1], smoothstep(0.0, 0.5, x)) : mix(colors[1], colors[2], smoothstep(0.5, 1.0, x));
}
// The length of one pixel.
float pixel() { return 2.0 / size.y / layer.x; }
// A quiet background for a shape. It becomes lighter with the breath.
vec3 ground(vec2 p) {
  float t = flow * 0.03;
  float n = noise(p * 0.55 + vec2(t, 9.0 - t)) - 0.5;
  float r = length(p - vec2(0.25 * sin(t * 2.0), 0.18 * cos(t * 1.7)));
  if (paper > 0.5) return mix(colors[0], colors[2], clamp(r * 0.4 - 0.12 + n * 0.3 - 0.1 * level, 0.0, 1.0));
  vec3 color = ramp(0.46 + 0.36 * r + 0.42 * n - 0.14 * level);
  return color * (0.78 + 0.14 * level);
}
// A dark sky for light lines and points.
vec3 dark(vec2 p) {
  if (paper > 0.5) return mix(colors[2], colors[0], smoothstep(1.0, -0.4, p.y));
  vec3 color = mix(colors[2] * 0.34, colors[2] * 0.1, smoothstep(-0.6, 1.0, p.y));
  float r = length((p - vec2(0.0, 0.3)) * vec2(0.6, 1.0));
  return color + colors[1] * (0.1 + 0.2 * level) * exp(-r * r * 2.6);
}
`+ci[e]+`
void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - size) / size.y;
  // The mirror image in the water of a realistic landscape.
  if (water.x > 0.5) p.y = 2.0 * water.w - p.y;
  if (layer.y > 0.0) p -= shift + vec2(0.0, 0.06);
  p /= layer.x;
  float solid = 1.0;
  vec3 color = image(p, solid) * (1.0 - 0.14 * calm * (1.0 - paper));
  if (layer.y > 0.0) {
    solid = min(solid, 1.0) * layer.y;
    result = vec4(color * solid, solid);
    return;
  }
  // Noise of less than one step prevents bands in the gradients.
  result = vec4(color + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}`)(e));t={program:n,at:new Map(oi.map(e=>[e,this.gl.getUniformLocation(n,e)]))},this.flats.set(e,t)}return t}async load(e){for(let t of new Set(e))T(t)&&await d0(this.realLoads,t,()=>this.loadReal(t))}async loadReal(e){let t=await d0(this.valleyLoads,`valley`,async()=>{let{ValleyImage:e}=await import(`./valley-BsfRviWv.js`),t=new e(this.gl,{...rs,SunMap:a0,STREAKS:o0,grainsOf:uo,once:d0},()=>this.restore());return this.restore(),t});await t.add(e),D(e,`trees`)&&!this.rays&&(await u0.prepare(this.gl),this.rays??=new u0(this.gl)),this.valley=t}restore(){let{gl:e}=this;e.bindVertexArray(this.shapes),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0)}drawReal(e,t,n,r,i,a,o,s){let{gl:c,canvas:l}=this,u=this.valley.draw(e,t,n,l.width,l.height,function(e,t){return t.filter(t=>lt(e,t)).map(({image:e,size:t,away:n,high:r,strength:i})=>({size:t,away:n,high:r,strength:(iv[e]??0)*i})).sort((e,t)=>t.strength-e.strength)[0]??null}(e,n.layers),n.layers.length?e=>{this.restore(),a({...k,...e})}:null,o,s,nl(uc(n,t)));if(this.restore(),!this.valleyFinish){let e=M(c,z,`#version 300 es
precision highp float;
uniform sampler2D image;
uniform float amount, calm;
in vec2 at;
out vec4 result;
void main() {
  vec2 p = at * 0.5 + 0.5;
  vec3 color = textureLod(image, p, 0.0).rgb;
  vec3 glow = vec3(0.0);
  for (int i = 3; i < 7; i++) glow += pow(max(textureLod(image, p, float(i)).rgb, vec3(0.0)), vec3(5.0));
  color += (1.0 - color) * glow * 0.055;
  float corner = dot(at, at);
  color *= (1.0 - 0.1 * calm) * (1.0 - 0.07 * corner);
  result = vec4(color, amount);
}`);this.valleyFinish={program:e,amount:c.getUniformLocation(e,`amount`),calm:c.getUniformLocation(e,`calm`)}}c.bindFramebuffer(c.FRAMEBUFFER,r),c.viewport(0,0,l.width,l.height),c.bindTexture(c.TEXTURE_2D,u),c.useProgram(this.valleyFinish.program),c.uniform1f(this.valleyFinish.amount,i),c.uniform1f(this.valleyFinish.calm,t.calm),c.enable(c.BLEND),c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE),c.drawArrays(c.TRIANGLES,0,3),c.disable(c.BLEND)}isWarm(e){let t=[...new Set(e)].filter(N).filter(e=>!this.warm.has(e));if(!t.length)return!0;this.spatial??=new i0(this.gl,this.shapes);for(let e of t)this.spatial.isWarm(e)&&this.warm.add(e);return t.every(e=>this.warm.has(e))}prepare(e){for(let t of new Set(e))T(t)||(N(t)?(this.spatial??=new i0(this.gl,this.shapes)).prepare(t):ra(t)?((this.points??=new oa(this.gl,this.shapes)).prepare(t),this.flat(av(t))):this.flat(t))}draw(e,t=null){this.drawLook(e,e.look,e.index,t,1),e.next&&this.drawLook(e,e.next,e.index+1,t,e.mix);let n=e.next&&e.mix>.5?e.next:e.look;this.drawText(e.text,e.caption,ie(n.palette),n,t)}drawLook(e,t,n,r,i){let{gl:a,canvas:o}=this,s=ie(t.palette),c=(r,i,a,o)=>{let s=(e,a,o)=>this.way(`${n}.${t.image}.${i}.${r}.${e}`,a,o);return{way:s,own:s(`own`,ce(r)?e.swim/.37:e.flow,at(t,o)/3.6),turned:s(`turn`,a,o.turn),colored:s(`colors`,a,o.coloring)}},l=(e,r,i)=>this.way(`${n}.${t.image}.${e}`,r,i),u=l(`flow`,e.flow,t.speed),[d,f]=ec(t.windWay),p=(t,n)=>[l(`${t}Right`,e.flow,n/3.6*d),l(`${t}Ahead`,e.flow,n/3.6*f)],m={...e,flow:u,trip:l(`trip`,e.flow,(t.cruise??it(t))/3.6),tide:l(`tide`,u,t.waveSpeed),blown:l(`wind`,u,t.wind),...c(t.image,`main`,u,t),blownFog:p(`fog`,t.fogSpeed),blownAir:p(`air`,2.2*t.wind),blownClouds:p(`clouds`,t.cloudSpeed),lift:.5+(e.level-.5)*t.rise+(t.image===`dots`||t.image===`dunes`?as(t):0)},h=t.image,g=this.drawSky(t,m,s),_=this.fillFog(t,m,s);this.setScenery(t,m,_,g);let v=st(h)?t.zoom:1,y=e=>{t.layers.forEach((n,r)=>{if(n.image===h)return;let a=l(`flow.${r}.${n.image}`,u,n.speed);ue(n).forEach((n,o)=>this.drawLayer({...m,flow:a,...c(n.image,`${r}.${o}`,a,n)},n,{look:t,flow:u},t.palette,s,e,e.water[0]?1:i))})};if(T(h)&&this.valley?.has(h))this.spatial?.forgetDepths(),this.drawReal(h,m,t,r,i,y,_,g);else if(N(h))this.prepare([h]),this.setScenery(t,m,_,g),this.spatial.draw(m,h,t,t.layers.some(e=>w(e.image,e)),t.palette,s.spatial,t.count,v,o.width,o.height,r,i);else if(this.spatial?.forgetDepths(),this.setFlat(m,ra(h)?av(h):T(h)?`plain`:h,s,{target:r,width:o.width,height:o.height,...k},t.count,ra(h)?1:v,0),i<1&&(a.enable(a.BLEND),a.blendColor(0,0,0,i),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA)),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND),h===`dust`&&w(h,t)){let[e,n]=ue({...t,image:h,size:v,strength:i,speed:1});this.drawField(m,e,{look:t,flow:m.flow},t.palette,s,{target:r,width:o.width,height:o.height,...k}),n&&this.drawPoints(m,h,s,{size:v,strength:n.strength,count:t.count},{width:o.width,height:o.height,...k})}else ra(h)&&this.drawPoints(m,h,s,{size:v,strength:i,count:t.count},{width:o.width,height:o.height,...k});if(this.drawRays(t,m,s,g,r,i),y({target:r,width:o.width,height:o.height,...k}),t.weather!==`none`&&D(h,`weather`)&&(N(h)||T(h)&&this.valley?.has(h))){let e=T(h)?this.valley.viewOf(h,t,m):this.spatial.viewOf(h,m,t.palette,s.spatial);a.bindFramebuffer(a.FRAMEBUFFER,r),a.viewport(0,0,o.width,o.height),(this.weather??=new nv(a)).draw(t.weather,t.weatherAmount,i,{...e,flakeSize:t.flakeSize,way:[d,f]},o.width,o.height)}}drawSky(e,t,n){let r=uc(e,t),i=e.image,a;if(!r)return null;if(T(i)){if(!this.valley?.has(i))return null;a=this.valley.skyViewOf(i,e,t)}else this.prepare([i]),this.setScenery(e,t),a=this.spatial.skyViewOf(i,t,e.palette,n.spatial);return(this.dome??=new ad(this.gl,this.noise??=uu(this.gl))).draw({...a,clouds:r},this.canvas.width)}fillFog(e,t,n){let r=cs(e,t),i=e.image,a;if(!r)return null;if(T(i)){if(!this.valley?.has(i))return null;a=this.valley.fogViewOf(i,e,t)}else this.prepare([i]),this.setScenery(e,t),a=this.spatial.fogViewOf(i,t,e.palette,n.spatial);return(this.fog??=new cd(this.gl,this.noise??=uu(this.gl))).draw({...a,fog:r})}drawRays(e,t,n,r,i,a){let o=e.image,s=uc(e,t),c={clouds:r?cc(e,s):0,trees:lc(e),clock:t.flow},l=s?.high??0;if(T(o)){if(!this.valley?.has(o))return;let n=this.valley.raysOf(o,e,t);if(!c.clouds&&!(c.trees&&n.light))return;(this.rays??=new u0(this.gl)).draw({...this.valley.fogViewOf(o,e,t),...n,...c,high:l,dome:r},i,this.canvas.width,this.canvas.height,a)}else if(c.clouds){let{air:s}=this.spatial.skyViewOf(o,t,e.palette,n.spatial),u=this.spatial.fogViewOf(o,t,e.palette,n.spatial);(this.rays??=new u0(this.gl)).draw({...u,...c,color:s.sunColor,light:null,sunny:1,high:l,dome:r},i,this.canvas.width,this.canvas.height,a)}}setScenery(e,t,n=null,r=null){if(!this.spatial)return;let i=as(e),a=T(e.image);this.spatial.scenery={rise:a?i*.52:i,gaze:os(e),fog:a?ls(e,t.level,.52,.4):ls(e,t.level),drift:t.blown*.045,wind:e.wind,swell:e.waves,tide:t.tide,hour:rl(e,t),sun:oc(e),rays:2*lc(e),cells:n,dome:r,day:nl(uc(e,t)),weathered:el(e)}}drawPoints(e,t,n,r,{width:i,height:a,...o}){this.points??=new oa(this.gl,this.shapes);let{level:s,energy:c,flow:l,lift:u}=e,d=e.trip*.52;this.points.draw(t,{level:s,energy:c,flow:l,trip:d,lift:u,...r,colors:n.colors,isPaper:n.isPaper},i,a,o)}drawField(e,t,n,r,i,{target:a,width:o,height:s,...c}){this.spatial??=new i0(this.gl,this.shapes),this.setScenery(n.look,{...e,flow:n.flow}),this.spatial.drawFront(e,r,i.isPaper&&t.image===`dust`&&!N(n.look.image)?[,,,,].fill(i.colors.slice(9)).flat():i.spatial,t,o,s,a,n.look.image,c)}drawLayer(e,t,n,r,i,a,o){let{gl:s}=this,{image:c}=n.look;if(T(c)&&lt(c,t)){if(this.valley?.has(c)){let{shift:r,line:i,clear:s}=this.valley.spot(c,n.look,{...e,flow:n.flow},t),[l,u,d]=a.water;a={...a,shift:r,water:[l*2,u,d,i]},o*=s}t={...t,size:t.size*8/t.away}}let l=t.strength*o;N(t.image)||w(t.image,t)?this.drawField(e,{...t,strength:l},n,r,i,a):ra(t.image)?(s.bindFramebuffer(s.FRAMEBUFFER,a.target),s.viewport(0,0,a.width,a.height),this.drawPoints(e,t.image,i,{...t,strength:l},a)):(this.setFlat(e,t.image,i,a,t.count,t.size*.85,l),this.blend(),s.drawArrays(s.TRIANGLES,0,3),s.disable(s.BLEND))}setFlat(e,t,n,{target:r,width:i,height:a,water:o,shift:s},c,l,u){let{gl:d}=this,{program:f,at:p}=this.flat(t);d.bindFramebuffer(d.FRAMEBUFFER,r),d.viewport(0,0,i,a),d.useProgram(f),d.uniform2f(p.get(`size`),i,a),d.uniform4fv(p.get(`water`)??null,o),d.uniform2fv(p.get(`shift`)??null,s);for(let[t,r]of[[`level`,e.level],[`energy`,e.energy],[`calm`,e.calm],[`flow`,e.flow],[`lift`,e.lift],[`count`,c],[`paper`,+!!n.isPaper]])d.uniform1f(p.get(t)??null,r);d.uniform2f(p.get(`layer`)??null,l,u),d.uniform3fv(p.get(`colors`)??null,n.colors)}};const iv={sphere:.75,globe:.75,beacon:.85,grain:.55,petals:.55,bloom:.65,folds:.5,contours:.4},av=e=>e===`grain`?`plain`:`dark`;async function ov(e,t){let n=t.reduce((e,t)=>e+24+t.data.length,4),r=new Uint8Array(n),i=new DataView(r.buffer),a=0;for(let e of t)i.setUint32(a,e.data.length),i.setUint32(a+4,+!!e.key),i.setFloat64(a+8,e.timestamp),i.setFloat64(a+16,e.duration),r.set(e.data,a+24),a+=24+e.data.length;i.setUint32(a,0xffffffff);let o=await ei(`render`,e);o.write(r),o.flush(),o.close()}var sv=class{track;key;from;frames;onFrames;packets=[];failure=null;stored=null;image;reader;canvas;encoder;constructor(e,t,{input:n,config:r},i,a,o,s){this.track=t,this.key=i,this.from=a,this.frames=o,this.onFrames=s,this.canvas=new OffscreenCanvas(r.width,r.height),this.image=new rv(this.canvas),this.image.prepare(t.images),this.reader=n===`canvas`?null:new ea(this.image.gl,n,r.width,r.height),this.encoder=new VideoEncoder({output:(e,t)=>{var n,r,i,a;let o=new Uint8Array(e.byteLength);e.copyTo(o),this.packets.push({data:o,key:e.type===`key`,timestamp:e.timestamp,duration:e.duration??1e6/30}),t?.decoderConfig&&(this.stored??=(n=t.decoderConfig,r=n.description,i=r&&(ArrayBuffer.isView(r)?new Uint8Array(r.buffer,r.byteOffset,r.byteLength):new Uint8Array(r)),a=n.colorSpace,{codec:n.codec,codedWidth:n.codedWidth,codedHeight:n.codedHeight,description:i&&[...i],colorSpace:a&&{primaries:a.primaries,transfer:a.transfer,matrix:a.matrix,fullRange:a.fullRange}}))},error:e=>this.failure=e}),this.encoder.configure(r)}async encode(e,t){let{encoder:n,canvas:r,track:i,reader:a,image:o}=this;await o.load(i.images);let s=e=>Math.round(e*1e6/30),c=async(e,t)=>{for(n.encode(t,{keyFrame:e%60==0}),t.close();n.encodeQueueSize>6&&!this.failure;)await new Promise(e=>{n.addEventListener(`dequeue`,e,{once:!0}),setTimeout(e,20)});if(this.failure)throw this.failure},l=0,u=0,d=async()=>{let t=e+u++;await c(t,await a.next(s(t),s(t+1)-s(t)))};for(;t(l);l++){let t=e+l,n=i.at(this.from+t/30);a?(a.isFull&&await d(),o.draw(n,a.target),a.start()):(o.draw(n),await c(t,new VideoFrame(r,{timestamp:s(t),duration:s(t+1)-s(t),alpha:`discard`})))}for(;a&&a.waiting>0;)await d();if(await n.flush(),this.failure)throw this.failure;return l}async make(e){let t=e*300,n=Math.min(this.frames,t+300)-t,r=0;if(await this.encode(t,e=>(e-r>=15&&(this.onFrames(e-r),r=e),e<n)),!this.stored)throw Error(`The video encoder gives no configuration.`);return await ov(((e,t)=>`${e}-${t}.part`)(this.key,e),this.packets),this.packets=[],this.onFrames(n-r),this.stored}async measure(e){await this.encode(0,e=>e<6);let t=performance.now(),n=await this.encode(60,n=>n<6||performance.now()-t<e*1e3);return this.packets=[],{count:n,seconds:(performance.now()-t)/1e3}}close(){this.encoder.state!==`closed`&&this.encoder.close(),this.image.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};const cv=e=>self.postMessage(e);let lv=null,uv;async function dv(e){if(e.type===`part`){cv({type:`part`,part:e.part,config:await lv.make(e.part)});return}if(e.type===`measure`){if(e.method.input!==`canvas`&&!function(e){let t=[20,60,110],n=1024,r=new Uint8Array(e===`NV12`?n*1.5:n*4);if(e===`NV12`){let e=.2126*t[0]+.7152*t[1]+.0722*t[2];r.fill(Math.round(16+219/255*e),0,n);for(let i=n;i<r.length;i+=2)r[i]=Math.round(128+224/255*(t[2]-e)/1.8556),r[i+1]=Math.round(128+224/255*(t[0]-e)/1.5748)}else for(let e=0;e<r.length;e+=4)r.set([...t,255],e);let i=ta(e,r,32,32,0,0),a=new OffscreenCanvas(32,32).getContext(`2d`);a.drawImage(i,0,0),i.close();let o=a.getImageData(16,16,1,1).data;return t.every((e,t)=>Math.abs(e-o[t])<=9)}(e.method.input))throw Error(`The colors are not correct.`);let t=uv(e.method);try{cv({type:`measured`,...await t.measure(e.seconds)})}finally{t.close()}return}await fetch(et).then(async e=>{let t=await new FontFace(`Poppins`,await e.arrayBuffer(),{weight:`500`}).load();self.fonts.add(t)}).catch(()=>void 0);let t=/* @__PURE__ */ new Map;for(let n of Object.keys(e.project.assets)){let e=await dr(`envelope`,n);e&&t.set(n,new Uint8Array(await e.arrayBuffer()))}let n=function(e){return nr(e,0)}(e.project),r=new oo(n,t);uv=t=>new sv(n,r,t,e.key,e.from,e.frames,e=>cv({type:`frames`,count:e})),e.method&&(lv=uv(e.method))}let ey=Promise.resolve();self.onmessage=({data:e})=>{ey=ey.then(()=>dv(e)).catch(e=>cv({type:`error`,name:e.name,message:e.message}))};