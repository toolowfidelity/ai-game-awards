class GenesisView {
 render(p,l,t,voted,current){
  document.body.classList.add('gie')
  const section=(label,title,text)=>`<div class="eyeg">${label}</div><h2>${title}</h2><p>${text}</p>`
  const layers=[l.biome,l.temp,l.humidity,l.elevation,l.continental]
  $('#project').innerHTML=`
  <section class="landscape"><div class="wrap">
   <a class="back" href="${home()}#nominees">← &nbsp; ${t.nominees}</a>
   <div class="eyeg"><i></i> GIE &nbsp; / &nbsp; ${l.prototype}</div>
   <h1>GENESIS<br><span>INFINITY ENGINE</span></h1>
   <p lang="en">We don't generate worlds.<br>We generate the rules that create them.</p>
   <div class="actions"><a class="primary" href="#lab">${l.explore} ↓</a><button id="vote">${voted?t.withdraw:current===undefined?t.vote:t.change} ${voted?'✓':'→'}</button></div>
   ${current!==undefined?`<small>${t.current} · ${projects[current].title}</small>`:''}
   <a class="photog" href="${p.credit}" target="_blank" rel="noopener">© Jerry Kavan / Unsplash ↗</a></div></section>
  <div class="wrap awards"><div class="eyeg">${l.nominations}</div><div>${p.nominations.map(n=>'<span>'+n+'</span>').join('')}</div></div>
  <div class="wrap">
   <section class="gstory"><img src="canyon.jpg" loading="lazy" alt=""><div>${section('01 / '+l.challenge,l.cost,l.problem)}${section('02 / '+l.concept,l.world,l.desc)}</div></section>
   <section class="thesis">${section('03 / '+l.hybrid,l.thesis,l.idea)}</section>
   <section id="lab">${section('04 / '+l.prototype,l.atlas,l.tip)}
    <div class="laboratory"><div class="layerbar">${layers.map((label,i)=>`<button data-layer="${['world','t','h','e','c'][i]}">${label}</button>`).join('')}</div>
    <div class="labgrid"><div>
     <div class="maparea"><canvas id="terrain" tabindex="0" aria-label="${l.atlas}" width="512" height="512"></canvas><span id="pin"></span><span id="center"></span><span class="scale">256 m</span></div>
     <div id="key"></div>
    </div><div class="instrument">
     <form id="seedForm"><label>SEED <input required id="seed" type="number" step="1" min="-2147483648" max="2147483647"></label><button>${l.apply} ↻</button></form>
     <div class="pan">${['-1,0','0,-1','0,1','1,0'].map((v,j)=>`<button data-pan="${v}">${['←','↑','↓','→'][j]}</button>`).join('')}<button id="resetLab">${l.reset}</button></div>
     <label><input type="checkbox" id="grid"> ${l.grid} · 64 × 64 m</label>
     <div class="eyeg">${l.inspect}</div><strong id="selectedBiome" aria-live="polite"></strong><div id="coords"></div><div id="chunkId"></div>
     <div id="readings"></div>
    </div></div>
    <details class="raw"><summary>${l.data} · JSON</summary><div class="gpair"><div>${l.context}<pre id="context"></pre></div><div>${l.result}<pre id="recipe"></pre><small id="checks"></small></div></div></details>
    </div>
   </section>
   <section class="gpair formula"><div>${section('05 / '+l.profiles,l.math,l.maths)}<div class="equation">D² = 1.9 ΔT² + 1.6 ΔH² + 0.45 ΔE²</div></div><div id="ranking"></div></section>
   <section class="arch"><div class="eyeg">06 / GIE</div><h2>${l.architecture}</h2>
    <div class="pipeline">${[l.coordinates,l.climate,l.biome,l.content,l.validation].map((x,j)=>`<div style="--n:${j}"><small>0${j+1}</small>${x}</div>`).join('')}</div>
    <div class="gthree">${[l.noise,l.chunk,l.recipe].map((x,i)=>`<div><h3>${[l.climate,l.chunks,l.content][i]}</h3><p>${x}</p></div>`).join('')}</div>
   </section>
   <section class="gpair usage"><div>${section('07 / '+l.uses,l.genres,l.use)}</div><div>${l.cases.split(',').map((x,i)=>`<div><small>0${i+1}</small> ${x}</div>`).join('')}</div></section>
   <section class="road"><div class="eyeg">08 / GIE</div><h2>${l.plan}</h2><div class="gthree">${[l.ready,l.format,l.learn].map((x,i)=>`<div><h3>${[l.done,l.experiment,l.next][i]}</h3><p>${x}</p></div>`).join('')}</div></section>
   <section class="gpair author"><div><div class="eyeg">09 / ${l.author}</div><h2>${p.studio}</h2><small>Technical Game Designer / Systems Designer</small></div><p>${l.bio}</p></section>
  </div>
  <div class="end"><div class="wrap"><div class="eyeg">GENESIS INFINITY ENGINE</div>We don't generate worlds.<br>We generate the rules that create them.</div></div>
  <div class="wrap credits">${l.photos} · ${external(p.credit,'Jerry Kavan')} · ${external('https://unsplash.com/photos/4RoLPz1cP8M','Austin Guhl')} · ${external('https://unsplash.com/photos/c6-GNTADCUw','Ed Wingate')}</div>
  <a class="wrap next" href="${href(1)}"><span class="tag">${t.next}</span><strong>Genie 3 →</strong></a>`
  GIE.mount(l,this)
 }
}
