const $ = s => document.querySelector(s)
const modal = $('dialog'), panel = $('article')
const params = new URLSearchParams(location.search)
const local = location.protocol === 'file:' || location.hostname.endsWith('.github.io')
let language = params.get('lang') || localStorage.getItem('awardsLanguage')
if (!Object.hasOwn(languages,language)) language = 'en'
let t = languages[language]
const group = i => categories[i] ? t.characters : t.tech
const href = i => 'project.html?id='+projects[i].slug+'&lang='+language
const home = () => 'index.html?lang='+language
const total = i => projects[i].demoVotes + (state.counts[i] || 0)
const formatted = i => total(i).toLocaleString(language)
const tally = i => `<span class="tally"><span>${t.demo}</span><b>${formatted(i)}</b></span>`
const selected = i => state.mine.includes(i)
const external = (url,label) => `<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`
let state={mine:[],counts:{}}
function show(html,zoom=false){
 modal.classList.toggle('zoom',zoom)
 panel.innerHTML=html
 if(!modal.open) modal.showModal()
 modal.scrollTop=0
}
function header(){
 document.documentElement.lang=language
 document.title='AI Game Awards 2026 — '+t.subtitle
 const nav=$('nav').children
 ;[t.home,t.nominees,t.results,t.about].forEach((label,i)=>nav[i].textContent=label)
 $('.logo').href=nav[0].href=home()
 nav[1].href=home()+'#nominees'
 $('.mine').textContent=t.mine
 $('.outline').setAttribute('aria-label',t.mine)
 $('footer button').textContent=t.rules+' ↗'
 $('#menu').setAttribute('aria-label',t.menu)
 $('#close').setAttribute('aria-label',t.close)
 const flag=x=>`<img src="flag${x.flag}.png" alt="" width="24" height="16">`
 $('#language summary').innerHTML=flag(t)+language.toUpperCase()+' ⌄'
 $('#language summary').setAttribute('aria-label',t.language+' · '+t.name)
 $('#language div').innerHTML=['en','de','es','fr','pl','ru','uk','ja'].map(code=>languages[code]).map(x=>`<button lang="${x.code}" data-language="${x.code}" aria-pressed="${x===t}">${flag(x)}${x.name}</button>`).join('')
}
const eventPhotos = [
 [2,'The Game Awards 2026','Scott Duwe','The_Game_Awards_2026_stage.jpg'],
 [0,'GDC Main Stage · 2019','Conables','GDC_Main_Stage_2019.jpg'],
 [3,'Beat Games · Game Developers Choice Awards 2019','Official GDC','Beat_Games_-_19th_Game_Developers_Choice_Awards_(cropped).jpg'],
 [1,'Amy Hennig · Game Developers Choice Awards 2019','Official GDC','Amy_hennig_GDCA_2019.jpg']
]
function renderEvents(){
 $('#events').innerHTML=`<h2>${t.events}</h2><p>${t.archive}</p><div class="eventsGrid">${eventPhotos.map(([id,title,author,file])=>{
  const share=id===0||id===2
  const license=share?'by-sa/4.0':'by/2.0'
  return `<figure><a href="event${id}.jpg" target="_blank" rel="noopener"><img src="event${id}.jpg" loading="lazy" alt="${title}"></a>
  <figcaption>${title}<small>${external('https://commons.wikimedia.org/wiki/File:'+file,author)} · ${external('https://creativecommons.org/licenses/'+license+'/',share?'CC BY-SA 4.0':'CC BY 2.0')}</small></figcaption></figure>`
 }).join('')}</div>`
}
class NomineesPage {
 constructor(){
  this.filter=Number(params.get('filter'))||0
  this.filters=[...document.querySelectorAll('.filters button')]
  this.filters.forEach((b,i)=>b.onclick=()=>{this.filter=i;this.render()})
 }
 render(){
  $('.status').textContent=t.demo
  renderEvents()
  $('.hero p').textContent=t.subtitle
  $('.hero a').innerHTML=t.vote+' <span>→</span>'
  $('.hero a').href='#nominees'
  $('#nominees h2').innerHTML=t.nominees+' <sup>'+projects.length+'</sup>'
  this.filters.forEach((b,i)=>{
   b.textContent=[t.all,t.tech,t.characters][i]
   b.setAttribute('aria-pressed',i===this.filter)
  })
  $('#cards').innerHTML=projects.map((p,i)=>this.filter&&categories[i]!==this.filter-1?'':`
   <a class="card" href="${href(i)}">
    ${p.cover?`<img class="art" alt="" src="${p.cover}" loading="lazy">`:'<span class="art genesis">GENESIS<br>INFINITY ENGINE</span>'}
    <span class="caption"><span class="tag">${group(i)}</span><strong>${p.title}</strong><small>${p.studio||t.indie} ↗</small>${tally(i)}</span>
    ${selected(i)?'<span class="chosen">✓ '+t.chosen+'</span>':''}
   </a>`).join('')
 }
}
class ProjectPage {
 constructor(slug){
  this.index=projects.findIndex(p=>p.slug===slug)
  this.project=projects[this.index]
  if(!this.project) location.replace(home()+'#nominees')
  document.body.classList.add('detail')
 }
 render(){
  const p=this.project,i=this.index
  if(!p)return
  const {description,features,innovation}=p.text[language] || p.text.en
  const next=(i+1)%projects.length
  const current=state.mine.find(j=>categories[j]===categories[i])
  document.title=p.title+' — AI Game Awards 2026'
  if(p.slug==='genesis-infinity-engine'){
   this.view ??= new GenesisView()
   this.view.render(p,gieText[language],t,selected(i),current)
  }else $('#project').innerHTML=`
    <section class="banner">
     ${p.hero?`<img src="${p.hero}" alt="" fetchpriority="high">`:''}
     <div class="wrap"><a href="${home()}#nominees">← ${t.nominees}</a>
      <div class="tag">${group(i)}</div><h1>${p.title}</h1>
      <div class="byline">${p.studio||t.indie}</div>
     </div>
    </section>
    <div class="wrap projectBody">
     <div class="intro"><section><h2>${t.overview}</h2><p>${description||t.pending}</p></section>
      <aside><button class="primary" id="vote">${selected(i)?t.withdraw:current===undefined?t.vote:t.change} <span>${selected(i)?'✓':'→'}</span></button>
       ${current===undefined?'':`<p>${t.current} · ${projects[current].title}</p>`}
       ${p.url?`<div class="sources">${external(p.url,t.source)} ${external(p.credit,t.cover)}</div>`:''}
      </aside>
     </div>
     ${p.gallery.length?`<section><h2>${t.gallery}</h2><div class="gallery">
      ${p.gallery.map(([file],n)=>`<button data-photo="${n}" aria-label="${t.gallery} ${n+1}"><img src="${file}" alt="${p.title} · ${n+1}"><span>⤢</span></button>`).join('')}
     </div></section>`:''}
     <div class="facts">
      ${[[t.features,features],[t.innovation,innovation]].map(([label,value])=>`<section><h2>${label}</h2><p>${value||t.pending}</p></section>`).join('')}
     </div>
     <a class="next" href="${href(next)}"><span class="tag">${t.next}</span><strong>${projects[next].title} →</strong></a>
    </div>`
  const voteButton=$('#vote')
  const target=i===0?$('.actions'):voteButton
  target.insertAdjacentHTML('beforebegin',tally(i))
  voteButton.onclick=async e=>{
   e.currentTarget.disabled=true
   if(await sync(selected(i)?'remove'+categories[i]:i))summary('mine')
   else $('#vote').disabled=false
  }
 }
 photo(n){
  const images=this.project.gallery
  this.focus=(n+images.length)%images.length
  const [file,source]=images[this.focus]
  show(`<img src="${file}" alt="${this.project.title}"><div class="row"><button data-photo="${this.focus-1}">←</button>${this.focus+1} / ${images.length} · ${external(source,t.original)}<button data-photo="${this.focus+1}">→</button></div>`,true)
 }
}
const page=$('#project')?new ProjectPage(params.get('id')):new NomineesPage()
async function sync(project){
 try{
  if(local){
   let mine=JSON.parse(localStorage.getItem('aiGameVotes')||'[]')
   if(project!==undefined){
    mine=mine.filter(i=>categories[i]!==(typeof project==='number'?categories[project]:+project.at(-1)))
    if(typeof project==='number')mine.push(project)
    localStorage.setItem('aiGameVotes',JSON.stringify(mine))
   }
   state={mine,counts:Object.fromEntries(mine.map(i=>[i,1]))}
  }else{
   const r=await fetch('/votes',project===undefined?{}:{method:'POST',headers:{project:String(project)}})
   if(!r.ok)throw Error()
   state=await r.json()
  }
  $('#counter').textContent=state.mine.length+'/2'
  page.render()
  return true
 }catch{show('<p>'+t.error+'</p>')}
}
function summary(action){
 const all=action==='results'
 let html='<h2>'+(all?t.results:t.mine)+'</h2><p>'+(local?t.local:all?t.provisional:t.limit)+'</p>'
 if(all)html='<h2>'+t.results+'</h2><h3>'+t.demo+'</h3><p>'+t.disclaimer+' '+(local?t.local:t.limit)+'</p>'
 for(let c=0;c<2;c++){
  html+='<h3>'+(c?t.characters:t.tech)+'</h3>'
  const list=projects.map((_,i)=>i).filter(i=>categories[i]===c&&(all||selected(i)))
  list.sort((a,b)=>total(b)-total(a))
  html+=list.map(i=>`<a class="row" href="${href(i)}">${projects[i].title}<b>${all?formatted(i):'✓'}</b></a>`).join('')||`<a href="${home()}&filter=${c+1}#nominees">${t.choose} →</a>`
 }
 show(html)
}
$('#close').onclick=()=>modal.close()
function toggleMenu(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>toggleMenu(!$('nav').classList.contains('open'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){ $('#language').open=false; toggleMenu(false) }
 if(modal.open&&modal.classList.contains('zoom')&&['ArrowLeft','ArrowRight'].includes(e.key))
  page.photo(page.focus+(e.key==='ArrowLeft'?-1:1))
})
document.addEventListener('click',async e=>{
 if(!e.target.closest('#menu'))toggleMenu(false)
 if(!e.target.closest('#language'))$('#language').open=false
 const button=e.target.closest('button')
 if(!button)return
 const {action,language:code,photo,id}=button.dataset
 if(code){
  language=code
  t=languages[code]
  localStorage.setItem('awardsLanguage',code)
  const url=new URL(location.href)
  url.searchParams.set('lang',code)
  history.replaceState(null,'',url)
  $('#language').open=false
  header()
  page.render()
 }
 if(id!==undefined)location.href=href(+id)
 if(photo!==undefined)page.photo(+photo)
 if(action==='about')show(`<h2>${t.about}</h2><p>${t.info}</p><p>${t.limit} ${local?t.local:''}</p><p>${t.disclaimer}</p><p><a href="${home()}#events">${t.events} ↗</a> · ${external('https://flagcdn.com/','Flagcdn')}</p>`)
 else if(action&&await sync())summary(action)
})
header()
sync()
window.addEventListener('pageshow',e=>{if(e.persisted)sync()})


