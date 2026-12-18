// Generation core from Arsenii Yurkov’s Genesis_Infinity_Engine.html.
const GIE=(()=>{

const $=id=>document.getElementById(id), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t);
let seed=482917,cx=0,cz=0,px=0,pz=0;const span=2048;
function hash(x,z,s){let n=Math.imul(x,374761393)^Math.imul(z,668265263)^Math.imul(s,1446648777);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function noise(x,z,size,s){x/=size;z/=size;let ix=Math.floor(x),iz=Math.floor(z),u=smooth(x-ix),v=smooth(z-iz);return lerp(lerp(hash(ix,iz,s),hash(ix+1,iz,s),u),lerp(hash(ix,iz+1,s),hash(ix+1,iz+1,s),u),v);}
function fbm(x,z,size,s){let total=0,weight=0,a=1;for(let i=0;i<5;i++){total+=a*noise(x,z,size/(2**i),s+i*193);weight+=a;a*=.52;}return total/weight;}
const biomeDefs=[
{name:'Ocean',color:[36,99,127],key:'ocean'},
{name:'Beach',color:[201,184,130],key:'beach'},
{name:'Grassland',color:[136,160,79],key:'grassland',t:.63,h:.40,e:.44},
{name:'Temperate forest',color:[68,119,70],key:'forest',t:.52,h:.70,e:.48},
{name:'Rainforest',color:[33,102,76],key:'rainforest',t:.83,h:.84,e:.48},
{name:'Desert',color:[201,162,94],key:'desert',t:.86,h:.19,e:.45},
{name:'Tundra',color:[164,177,160],key:'tundra',t:.16,h:.40,e:.53},
{name:'Mountain',color:[140,143,139],key:'mountain'},
{name:'Snow peak',color:[220,229,224],key:'snow'}
];
function fields(x,z){let c=clamp(.5+(fbm(x,z,1500,seed+11)-.5)*2.05);
let relief=fbm(x+1900,z-510,390,seed+719);
let ridge=1-Math.abs(2*fbm(x,z,610,seed+91)-1);
let e=clamp(c*.75+relief*.37-.075+Math.max(0,c-.48)*ridge*.38);
let t=clamp(.53+(fbm(x-490,z+120,1000,seed+158)-.5)*1.95-.32*Math.max(0,e-.52)-.14*Math.sin(z/1500));
let h=clamp(.5+(fbm(x+340,z-760,750,seed+482)-.5)*2.35+.10*(.52-e));
return {t,h,e,c};}
function resolveFast(f){if(f.e<.40)return 0;if(f.e<.429)return 1;if(f.e>.84||f.e>.75&&f.t<.25)return 8;if(f.e>.73)return 7;let best=Infinity,id=2;for(let i=2;i<=6;i++){let b=biomeDefs[i],dt=b.t-f.t,dh=b.h-f.h,de=b.e-f.e,d=1.9*dt*dt+1.6*dh*dh+.45*de*de;if(d<best){best=d;id=i;}}return id;}
function resolve(f){if(f.e<.40)return {id:0,rule:'Elevation < 0.40'};if(f.e<.429)return {id:1,rule:'0.40 ≤ elevation < 0.429'};if(f.e>.84||f.e>.75&&f.t<.25)return {id:8,rule:'High / cold elevation'};if(f.e>.73)return {id:7,rule:'Elevation > 0.73'};let scores=biomeDefs.map((b,i)=>({i,d:b.t===undefined?Infinity:1.9*(b.t-f.t)**2+1.6*(b.h-f.h)**2+.45*(b.e-f.e)**2})).sort((a,b)=>a.d-b.d);return {id:scores[0].i,rule:'Nearest climate profile',scores:scores.filter(s=>isFinite(s.d))};}
const ramps={t:[[28,65,113],[46,139,160],[237,208,116],[213,82,65]], h:[[172,112,69],[215,189,117],[76,171,146],[30,78,129]],e:[[26,48,74],[55,112,125],[126,153,103],[192,167,119],[242,241,221]],c:[[25,41,79],[52,104,130],[112,159,139],[210,221,169]]};
function colorRamp(r,v){let q=clamp(v)*(r.length-1),i=Math.min(r.length-2,Math.floor(q)),t=q-i;return r[i].map((x,j)=>Math.round(lerp(x,r[i+1][j],t)));}
function map(canvas,type,centerX=cx,centerZ=cz,range=span,marker=false){const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h),seen=new Set();for(let j=0;j<h;j++)for(let i=0;i<w;i++){let x=centerX+(i/(w-1)-.5)*range,z=centerZ+(j/(h-1)-.5)*range,f=fields(x,z),rgb;if(type==='world'){let id=resolveFast(f);seen.add(id);rgb=biomeDefs[id].color.slice();let next=fields(x+8,z-8),shade=(f.e-next.e)*340,tex=(hash(Math.floor(x/3),Math.floor(z/3),seed+7)-.5)*9;if(id===0){let shallow=clamp((f.e-.15)/.25);rgb=[lerp(19,53,shallow),lerp(49,112,shallow),lerp(82,137,shallow)];shade*=.18;}else{if(id!==8&&id!==1){shade+=(f.e-.48)*17;}if(id===7)shade+=12*(f.e-.73)/.11;}rgb=rgb.map(v=>clamp(v+shade+tex,0,255));}else{rgb=colorRamp(ramps[type],f[type]);}let idx=(j*w+i)*4;im.data[idx]=rgb[0];im.data[idx+1]=rgb[1];im.data[idx+2]=rgb[2];im.data[idx+3]=255;}ctx.putImageData(im,0,0);if(marker){const xx=(px-centerX)/range*w+w/2,yy=(pz-centerZ)/range*h+h/2;ctx.strokeStyle='rgba(255,255,255,.82)';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(xx,0);ctx.lineTo(xx,h);ctx.moveTo(0,yy);ctx.lineTo(w,yy);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(xx,yy,6,0,Math.PI*2);ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.stroke();}
return seen;}
function choosePoint(){let pick=null;for(let z=-700;z<=700;z+=32)for(let x=-700;x<=700;x+=32){let f=fields(cx+x,cz+z),r=resolve(f);if(r.id===3){let score=Math.abs(f.t-.52)+Math.abs(f.h-.72)+Math.abs(x/1700)+Math.abs(z/1700);if(!pick||score<pick.s)pick={x:cx+x,z:cz+z,s:score};}}if(pick){px=pick.x;pz=pick.z;}else{px=cx;pz=cz;}}
const fmt=v=>v.toFixed(2);
const recipes={ocean:['kelp','reef'],beach:['dune_grass','driftwood'],grassland:['grass','wildflower','shrub'],forest:['oak','fern','moss'],rainforest:['kapok','vine','orchid'],desert:['cactus','dry_shrub'],tundra:['lichen','dwarf_shrub'],mountain:['rock','alpine_grass'],snow:['rock','snow_drift']};
function sample(){let f=fields(px,pz),r=resolve(f),b=biomeDefs[r.id], assets=recipes[b.key],density=clamp((.25+f.h*.55)*(r.id===0?.6:r.id>=6?.45:1)),variant=Math.floor(hash(px,pz,seed)*8);const input={seed,position:[px,pz],biome:b.key,temperature:+fmt(f.t),humidity:+fmt(f.h),elevation:+fmt(f.e),continentalness:+fmt(f.c),allowed:assets};const output={asset_set:assets,density:+fmt(density),variant,placement:'seeded_scatter'};return {input,output,f,r,b}}

choosePoint()
const keys=['t','h','e','c']
function validate(input,output){
 return [output.asset_set.every(a=>input.allowed.includes(a)),Number.isFinite(output.density)&&output.density>=0&&output.density<=1]
}
function mount(l,state){
 const names=l.biomes.split(','),labels=[l.temp,l.humidity,l.elevation,l.continental]
 const canvas=$('terrain'),grid=$('grid')
 grid.checked=!!state.grid
 $('seed').value=seed
 function inspect(){
  const {f,r,input,output}=sample()
  const check=validate(input,output)
  $('selectedBiome').textContent=names[r.id]
  $('coords').textContent='X '+px+'   Z '+pz
  $('chunkId').textContent='CHUNK  '+Math.floor(px/64)+' / '+Math.floor(pz/64)
  $('readings').innerHTML=keys.map((k,i)=>`<div><span>${k.toUpperCase()} · ${labels[i]}</span><b>${f[k].toFixed(4)}</b><i style="width:${f[k]*100}%;background:rgb(${colorRamp(ramps[k],f[k])})"></i></div>`).join('')
  $('context').textContent=JSON.stringify(input,null,2)
  $('recipe').textContent=JSON.stringify(output,null,2)
  $('checks').textContent=(check[0]?'✓ ':'× ')+l.allowed+' · '+(check[1]?'✓ ':'× ')+l.density+' [0,1]'
  const rule={0:'E < 0.400',1:'0.400 ≤ E < 0.429',7:'E > 0.730',8:'E > 0.840 ∨ (E > 0.750 ∧ T < 0.250)'}
  const scores=r.scores
  $('ranking').innerHTML=`<div class="eyeg">${scores?l.profiles:l.threshold}  /  X ${px}   Z ${pz}</div>`+
   (scores?scores.map(({i,d},n)=>`<div class="rank ${n===0?'win':''}"><span>${names[i]}</span><i style="width:${100*d/scores.at(-1).d}%"></i><b>${d.toFixed(5)}</b></div>`).join(''):`<p>${rule[r.id]}</p>`)+
   `<div class="winner">→ ${names[r.id]}</div>`
  $('pin').style.left=(50+(px-cx)/span*100)+'%'
  $('pin').style.top=(50+(pz-cz)/span*100)+'%'
 }
 function draw(){
  const layer=state.layer||'world'
  map(canvas,layer)
  const ctx=canvas.getContext('2d'),w=canvas.width
  if(grid.checked){
   ctx.strokeStyle='#fff5'
   ctx.beginPath()
   for(let v=0;v<=w;v+=w/32){ctx.moveTo(v,0);ctx.lineTo(v,w);ctx.moveTo(0,v);ctx.lineTo(w,v)}
   ctx.stroke()
  }
  document.querySelectorAll('[data-layer]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layer===layer))
  $('key').innerHTML=layer==='world'?biomeDefs.map((b,i)=>`<span><i style="background:rgb(${b.color})"></i>${names[i]}</span>`).join(''):`0 <b style="background:linear-gradient(90deg,${ramps[layer].map(c=>'rgb('+c+')')})"></b> 1`
  $('center').textContent='X '+cx+'   Z '+cz
  inspect()
 }
 $('seedForm').onsubmit=e=>{e.preventDefault();seed=Number($('seed').value);choosePoint();draw()}
 $('resetLab').onclick=()=>{seed=482917;cx=cz=0;state.layer='world';grid.checked=state.grid=false;$('seed').value=seed;choosePoint();draw()}
 grid.onchange=()=>{state.grid=grid.checked;draw()}
 document.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>{state.layer=b.dataset.layer;draw()})
 document.querySelectorAll('[data-pan]').forEach(b=>b.onclick=()=>{const [dx,dz]=b.dataset.pan.split(',').map(Number);cx+=512*dx;cz+=512*dz;choosePoint();draw()})
 canvas.onclick=e=>{
  const rect=canvas.getBoundingClientRect()
  px=Math.round(cx+span*((e.clientX-rect.left)/rect.width-.5))
  pz=Math.round(cz+span*((e.clientY-rect.top)/rect.height-.5))
  inspect()
 }
 canvas.onkeydown=e=>{
  const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!move)return
  e.preventDefault()
  px=clamp(px+move[0]*16,cx-1024,cx+1024);pz=clamp(pz+move[1]*16,cz-1024,cz+1024)
  inspect()
 }
 draw()
}
return {mount,sample,validate}
})()
