const $=s=>document.querySelector(s)
const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(pt,english)=>en?english:pt
document.documentElement.lang=en?'en':'pt-PT'
if(en){
  document.title='2Rivr — Custom software and AI integration | Rivr Valley'
  $('meta[name="description"]').content='Explore Pedorido in Rivr Valley and discover how 2Rivr builds custom software and integrates AI into everyday workflows.'
}
const icons={
 next:'M4 1h3v2h2v2h2v2h2v2h-2v2H9v2H7v2H4v-3h2v-2h2V6H6V4H4z',
 down:'M1 1h3v2h2v2h4V3h2V1h3v4h-2v2h-2v1H5V7H3V5H1zm0 7h3v2h2v2h4v-2h2V8h3v4h-2v2h-2v1H5v-1H3v-2H1z',
 close:'M2 1h2v2h2v2h4V3h2V1h2v4h-2v2h-2v2h2v2h2v4h-2v-2h-2v-2H6v2H4v2H2v-4h2V9h2V7H4V5H2z',
 letter:'M0 2h16v12H0zm2 3v7h12V5h-2v2h-2v2H6V7H4V5zm3-1v1h2v2h2V5h2V4z',
 world:'M5 0h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1H5v-1H3v-2H1v-2H0V5h1V3h2V1h2zm2 2L6 7h4L9 2zM4 3L2 7h2zm8 0v4h2zM6 9l1 5h2l1-5zm-4 0 2 4V9zm10 0v4l2-4z',
 map:'M0 3h2V2h2V1h2v1h3v1h2V2h2V1h3v12h-2v1h-2v1h-2v-1H7v-1H5v1H3v1H0zm2 2v7l2-1V4zm4-1v7l4 2V5zm6 1v7l2-1V4z',
 sun:'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zm13 0h3v2h-3zM2 2h2v2H2zm10 0h2v2h-2zM2 12h2v2H2zm10 0h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z',
 moon:'M5 1h4v1H7v5h2v2h2v1h4v2h-2v2h-2v1H5v-1H3v-2H1V5h1V3h3z',
 on:'M1 6h3V4h2V2h2v12H6v-2H4v-2H1zM10 5h2v6h-2zm2-3h2v2h1v8h-1v2h-2v-2h1V4h-1z',
 off:'M0 6h3V4h2V2h2v12H5v-2H3v-2H0zm9-1h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2H9V9h2V7H9z'
}
const icon=id=>`<svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="${icons[id]}"/></svg>`
const labels={village:t('Visitar Pedorido','Tour Pedorido'),scroll:t('ou faça scroll','or scroll down'),talk:t('Vamos falar','Let’s talk'),start:t('Explorar o vale','Explore the valley'),subtitle:t('Software à medida e integração de IA','Custom software and AI integration'),map:t('Mapa','Map')}
for(const el of document.querySelectorAll('[data-copy]'))el.textContent=labels[el.dataset.copy]
for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon)
$('#locale').textContent=t('PT','EN')
$('#lang').ariaLabel=t('Mudar para inglês','Switch to Portuguese')
$('#map').ariaLabel=labels.map
$('#close').ariaLabel=t('Fechar','Close')
$('#lang').onclick=()=>{location.search='?lang='+t('en','pt')}
// Custom stepped lettering. The front faces and the shadow use the same outlines.
const glyphs={
 R:[9,'M0 0H8V1H9V6H7V7H8V9H9V11H6V9H5V7H3V11H0ZM3 2V5H6V2Z'],
 i:[3,'M0 0H3V2H0ZM0 3H3V11H0Z'],
 v:[9,'M0 3H3V8H4V9H5V8H6V3H9V8H8V9H7V10H6V11H3V10H2V9H1V8H0Z'],
 r:[7,'M0 3H3V4H4V3H7V6H4V7H3V11H0Z'],
 V:[11,'M0 0H3V5H4V8H5V9H6V8H7V5H8V0H11V5H10V8H9V9H8V10H7V11H4V10H3V9H2V8H1V5H0Z'],
 a:[8,'M1 3H7V4H8V11H1V10H0V7H1V6H5V5H1ZM3 8V9H5V8Z'],
 l:[3,'M0 0H3V11H0Z'],
 e:[8,'M1 3H7V4H8V8H3V9H8V11H1V10H0V4H1ZM3 5V6.4H5V5Z'],
 y:[8,'M0 3H3V8H5V3H8V13H7V14H1V12H5V10H1V9H0Z']
}
function title(){
 let x=0,out='',front=''
 for(const char of 'Rivr Valley'){
  if(char===' '){x+=4;continue}
  const [width,d]=glyphs[char]
  const path=`<path transform="translate(${x} 0)" fill-rule="evenodd" d="${d}"`
  out+=path+'/>'
  front+=path+' fill="url(#'+('Rivr'.includes(char)?'cream':'gold')+')"/>'
  x+=width+1
 }
 $('h1').innerHTML=`<svg role="img" aria-label="Rivr Valley" viewBox="-1 -1 ${x+1} 16">
 <defs>
 <linearGradient id="cream" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".74" stop-color="#fffdf1"/><stop offset=".75" stop-color="#ffe4a6"/></linearGradient>
 <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff282"/><stop offset=".28" stop-color="#ffdf4e"/><stop offset=".73" stop-color="#ffca22"/><stop offset=".74" stop-color="#ffae15"/></linearGradient>
 </defs>
 <g fill="#13294d" stroke="#13294d" stroke-width="1.46">${out}<g transform="translate(0 1.15)">${out}</g></g>
 <g fill="#975122" transform="translate(0 .9)">${out}</g>${front}</svg>`
}
title()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
document.body.classList.toggle('paused',reduced)
let current=-1, partial=null
const names=t(['Vale Rivr','A encomenda','O armazém','A decisão','A entrega','A 2Rivr'],['Rivr Valley','The order','The warehouse','The decision','The delivery','Meet 2Rivr'])
// Programmatic travel uses a time-based flight. Wheel, touch and keyboard
// navigation can take over at any point without fighting a pending scroll.
let flight=0, destination=null
const paused=()=>document.body.classList.contains('paused')
const distance=()=>Math.max(1,(document.documentElement.scrollHeight-innerHeight)/5)
function cancelFlight(){
  if(!flight)return
  cancelAnimationFrame(flight)
  flight=0
  destination=null
  document.documentElement.classList.remove('travelling')
  scrollUpdate()
}
for(const type of ['wheel','touchstart','keydown'])addEventListener(type,cancelFlight,{passive:true})
function go(n){
  leaveVillage()
  $('dialog').close()
  cancelFlight()
  if(n===0){
    partial=null
    delete document.body.dataset.choice
    // Reset navigation in one step. The renderer handles the direct flight.
    window.scrollTo({top:0,behavior:'instant'})
    window.dispatchEvent(new Event('valley-home'))
    scrollUpdate()
    return
  }
  const start=scrollY,delta=n*distance()-start
  if(paused()||Math.abs(delta)<3){
    window.scrollTo(0,n*distance())
    scrollUpdate()
    return
  }
  // The farther round the village we are, the longer the turn into the shop.
  const turn=start===0?Number($('canvas').dataset.turn||0):0
  const duration=1090+turn*7.5+Math.min(3,Math.max(0,Math.abs(delta)/distance()-1))*245
  destination=n
  document.documentElement.classList.add('travelling')
  const begin=performance.now()
  function advance(now){
    const t=Math.min(1,Math.max(0,(now-begin)/duration))
    const fraction=t*t*(3-2*t)
    window.scrollTo(0,start+delta*fraction)
    if(t<1 && !paused()){
      flight=requestAnimationFrame(advance)
    }else{
      window.scrollTo(0,n*distance())
      cancelFlight()
    }
  }
  flight=requestAnimationFrame(advance)
}
function arrive(el,forward){
  if(paused())return
  const mobile=matchMedia('(max-aspect-ratio: 1/1), (max-width: 800px)').matches
  const x=mobile?0:(forward?-24:24)
  const y=mobile?(forward?28:-28):10
  el.getAnimations().forEach(a=>a.cancel())
  el.animate([{opacity:0,translate:x+'px '+y+'px',scale:.97},{opacity:1,translate:'0px 0px',scale:1}],
    {duration:420,easing:'cubic-bezier(.15,.83,.26,1)'})
}
function chapter(n){
  const forward=current<n
  current=n
  $('#village').hidden=$('#cover').hidden=$('#start').hidden=n!==0
  $('article').hidden=n===0
  $('#dots').innerHTML=n?names.map((name,i)=>`<button aria-label="${name}" data-go="${i}" ${n===i?'aria-current="step"':''}></button>`).join(''):''
  if(!n){
    arrive($('#cover'),false)
    arrive($('#start'),false)
    return
  }
  const story=[
   [],
   [t('Uma mensagem, 60 caixas.','One email, 60 crates.'),t('“Conseguem entregar 60 caixas de laranjas amanhã?” Na loja da Ana, a IA lê o email, identifica o produto, a quantidade e a data e prepara a encomenda.','“Can you deliver 60 crates of oranges tomorrow?” At Ana’s shop, AI reads the email and fills in the product, quantity and deadline.'),t('Consultar stock','Check stock')],
   [t('Faltam 12 caixas.','12 crates short.'),t('O armazém tem 48. O software que criámos para esta loja liga o email ao inventário e à agenda de entregas. O próximo lote chega sexta-feira.','There are 48 in stock. We built a tool for this shop that connects email, inventory and delivery schedules. The next batch arrives on Friday.'),t('Ver opções','Review options')],
   [t('Quando enviamos?','When do we ship?'),t('A IA prepara duas respostas. A Ana escolhe qual propõe ao cliente. Experimente decidir por ela.','AI drafts two replies. Ana decides which offer to make to the customer. Try making the call for her.')],
   [partial?t('48 a caminho.','48 on their way.'):t('60 na sexta-feira.','All 60 on Friday.'),partial?t('O cliente aceitou duas entregas. O sistema reservou 48 caixas para amanhã e agendou as restantes 12 para sexta-feira.','The customer accepted two deliveries. The system reserved 48 crates for tomorrow and scheduled the last 12 for Friday.'):t('O cliente aceitou esperar. O sistema reservou as 48 caixas e juntou as 12 do próximo lote numa só entrega.','The customer agreed to wait. The system reserved the 48 crates and added 12 from the next batch to a single delivery.'),t('Conhecer a 2Rivr','Meet 2Rivr')],
   [t('E na sua empresa?','What about your team?'),t('Somos a 2Rivr, uma consultora portuguesa de software e IA. Mostre-nos uma tarefa que demora demasiado tempo. Desenhamos consigo uma solução ligada às suas ferramentas.','We’re 2Rivr, a Portuguese software and AI consultancy. Show us a task that takes too long. We’ll design a solution together and connect it to the tools you use.')]
  ]
  if(n===4 && partial===null)story[n]=[t('A aguardar a Ana.','Waiting for Ana.'),t('A encomenda fica em espera até a Ana escolher uma proposta. Pode voltar à decisão ou conhecer a equipa que desenvolve estas ferramentas.','The order stays on hold until Ana selects an offer. Go back to make the decision or meet the people who build these tools.'),t('Conhecer a 2Rivr','Meet 2Rivr')]
  const [h,p,b]=story[n]
  $('article').innerHTML=`<small>${n<5?t('Simulação','Simulation')+' · ':''}${names[n]}</small><h2>${h}</h2><p>${p}</p>`+
   (n===3?`<button class="key primary" data-choose="partial">${t('Dividir a entrega','Split delivery')}</button><button class="key" data-choose="wait">${t('Esperar','Wait')}</button>`:
    n===5?`<button class="key primary" id="talk">${labels.talk}</button><button class="key" data-go="0">${t('Recomeçar','Restart')}</button>`:
    `<button class="key primary" data-go="${n+1}">${b}</button>${n===4?`<button class="key" data-go="3">${partial===null?t('Decidir','Decide'):t('Mudar','Change')}</button>`:''}`)
  $('article').scrollTop=0
  arrive($('article'),forward)
}
for(let n=0;n<6;n++)document.body.insertAdjacentHTML('beforeend',`<i class="stop" style="top:${n*100}vh"></i>`)
function scrollUpdate(){
  const position=Math.max(0,Math.min(5,scrollY/distance()))
  const n=Math.round(position)
  const inFlight=destination!==null && Math.abs(position-destination)>.38
  if(inFlight && n!==current){
    document.body.classList.add('between')
    return
  }
  const leaving=n===current && Math.abs(position-current)>.27
  document.body.classList.toggle('between',inFlight && leaving && !paused())
  if(n!==current)chapter(n)
}
// The local tour never changes the scroll position or the order simulation.
const places=[
 ['Ponte Velha',t('A ponte de ferro liga as duas margens do Arda.','The iron bridge connects the two banks of the Arda.')],
 [t('Igreja de Santa Eulália','Santa Eulália Church'),t('Do adro vê-se a foz do Arda, junto ao Douro.','The churchyard overlooks the mouth of the Arda.')],
 [t('Locomotiva Pedorido','Pedorido locomotive'),t('Uma memória do transporte de carvão das minas do Pejão.','A reminder of the trains that carried coal from the Pejão mines.')],
 ['Praia dos Tesos',t('À sombra do Choupal das Concas, na margem do Douro.','On the Douro, in the shade of the poplars at Choupal das Concas.')]
]
const visit=$('#visit')
$('#village').ariaLabel=t('Visitar Pedorido, Castelo de Paiva','Tour Pedorido, Castelo de Paiva')
$('#previousView').ariaLabel=t('Vista anterior','Previous view')
$('#nextView').ariaLabel=t('Vista seguinte','Next view')
$('#exitVisit').ariaLabel=t('Voltar ao vale','Back to the valley')
function visitPlace(index){
  const n=(index+places.length)%places.length
  const [name,info]=places[n]
  document.body.dataset.place=n
  $('#visit div').innerHTML=`<small>Pedorido · ${n+1}/${places.length}</small><h2>${name}</h2><p>${info}</p>`
  visit.hidden=false
  $('#village').hidden=$('#cover').hidden=$('#start').hidden=true
}
function leaveVillage(){
  if(visit.hidden)return
  visit.hidden=true
  delete document.body.dataset.place
  $('#village').hidden=$('#cover').hidden=$('#start').hidden=current!==0
  if(!current)$('#village').focus({preventScroll:true})
}
$('#village').onclick=()=>{
  cancelFlight()
  visitPlace(0)
  $('#nextView').focus({preventScroll:true})
}
$('#nextView').onclick=()=>visitPlace(Number(document.body.dataset.place)+1)
$('#previousView').onclick=()=>visitPlace(Number(document.body.dataset.place)-1)
$('#exitVisit').onclick=leaveVillage
addEventListener('keydown',e=>{
  if(visit.hidden||$('dialog').open)return
  if(e.key==='Escape')leaveVillage()
  if(e.key==='ArrowRight')$('#nextView').click()
  if(e.key==='ArrowLeft')$('#previousView').click()
})
addEventListener('scroll',()=>{leaveVillage();scrollUpdate()})
addEventListener('resize',scrollUpdate)
scrollUpdate()
document.addEventListener('click',e=>{
  const action=e.target.closest('button')
  if(!action)return
  if('go' in action.dataset)go(+action.dataset.go)
  if('choose' in action.dataset){
    partial=action.dataset.choose==='partial'
    document.body.dataset.choice=action.dataset.choose
    go(4)
  }
  if(action.id==='talk'||action.id==='contact')show('contact')
})
$('#home').onclick=()=>go(0)
$('#begin').onclick=()=>go(1)
$('#map').onclick=()=>show('map')
$('#close').onclick=()=>$('dialog').close()
function show(kind){
 leaveVillage()
 const map=kind==='map'
 $('#contents').innerHTML=map?`<h2>${labels.map}</h2>${names.map((name,i)=>`<button data-go="${i}" class="place"><b>0${i}</b>${name}</button>`).join('')}<button class="key" id="pause"></button>`:
 `<small>2Rivr · Portugal</small><h2>${labels.talk}</h2><p>${t('Criamos software à medida e integramos IA nos processos da sua empresa. Conte-nos o que gostaria de simplificar.','We build custom software and integrate AI into your existing processes. Tell us what you’d like to simplify.')}</p>
  <details><summary>${t('Software à medida','Custom software')}</summary><p>${t('Precisa de um portal para clientes, de uma aplicação para a equipa ou de ligar a loja ao armazém? Testamos um protótipo consigo antes de desenvolver o sistema.','Need a customer portal, an app for your team or a link between the shop and the warehouse? We test a prototype with you before building the system.')}</p></details>
  <details><summary>${t('Consultoria e integração de IA','AI consulting and integration')}</summary><p>${t('Escolhemos uma tarefa, testamos a IA com exemplos reais e medimos tempo e erros. Integramos o que funciona nas ferramentas da equipa, com aprovação humana quando necessário.','We pick one task, test AI on real examples and track time and errors. We integrate what works into your team’s tools, keeping people in control of approvals.')}</p></details>
  <a class="key primary" href="mailto:geral@2rivr.pt">${icon('letter')} geral@2rivr.pt</a>`
 if(map){
  const btn=$('#pause')
  const sync=()=>btn.textContent=document.body.classList.contains('paused')?t('Ativar movimento','Enable motion'):t('Pausar movimento','Pause motion')
  btn.onclick=()=>{document.body.classList.toggle('paused');sync()}
  sync()
 }
 $('dialog').showModal()
}
const light=$('#light'),audio=$('#audio')
function time(){
 const night=document.body.classList.contains('night')
 light.innerHTML=icon(night?'sun':'moon')
 light.ariaLabel=night?t('Dia','Day'):t('Noite','Night')
}
light.onclick=()=>{document.body.classList.toggle('night');time()}
time()
let music
audio.innerHTML=icon('off')
audio.ariaLabel=t('Música','Music')
audio.ariaPressed='false'
audio.onclick=async()=>{
 if(!music){
  music=new AudioContext()
  const notes=[60,64,67,71,69,67,64,62,57,60,64,67,69,64,60,55]
  let index=0
  const play=()=>{
   if(music.state!=='running')return
   const osc=music.createOscillator(),gain=music.createGain(),now=music.currentTime
   osc.type='triangle'
   osc.frequency.value=440*2**((notes[index++%notes.length]-69)/12)
   gain.gain.setValueAtTime(.0001,now)
   gain.gain.exponentialRampToValueAtTime(.055,now+.03)
   gain.gain.exponentialRampToValueAtTime(.0001,now+1.5)
   osc.connect(gain).connect(music.destination);osc.start();osc.stop(now+1.6)
  }
  setInterval(play,360)
 }
 const on=audio.ariaPressed!=='true'
 if(on)await music.resume()
 else await music.suspend()
 audio.ariaPressed=String(on)
 audio.innerHTML=icon(on?'on':'off')
}

function openContactLink(){
  if(location.hash==='#contact' && !$('dialog').open)show('contact')
}
addEventListener('hashchange',openContactLink)
openContactLink()
