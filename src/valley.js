import * as T from 'three'

const {sin,cos,abs,min,max,round,exp,PI,floor}=Math
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
// Keep detail variation independent from the placement of landmarks.
let detailSeed=935
const noise=()=>((detailSeed=Math.imul(detailSeed,1664525)+1013904223>>>0)/4294967296)
const shade=(color,factor)=>new T.Color(color).multiplyScalar(factor)
let seed=71
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const pick=a=>a[Math.floor(random()*a.length)]

const scene=new T.Scene()
const camera=new T.PerspectiveCamera(48,1,.25,160)
const canvas=document.querySelector('canvas')
let renderer
try{
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
}catch{document.body.classList.add('still')}
const sun=new T.DirectionalLight('#fff0ce',2.45)
const ambient=new T.HemisphereLight('#fffaff','#b5a2c5',1.67)
sun.position.set(-29,36,3)
sun.target.position.set(0,0,-6)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-28,right:28,top:25,bottom:-25,near:1,far:90})
sun.shadow.mapSize.set(2048,2048)
sun.shadow.bias=-.00015
sun.shadow.normalBias=.018
sun.shadow.radius=2
scene.add(ambient,sun,sun.target)
scene.fog=new T.FogExp2('#a2e3ff',.015)
const cube=new T.BoxGeometry()
const solid=new T.MeshLambertMaterial()
const glowing=new T.MeshBasicMaterial({fog:false})
const glass='#375474'
const gold='#ffad17', tile='#e14922', cream='#fff4c9', green='#368050', dark='#343655', brown='#793c29'
const panes=[]
const paneDay=new T.Color(glass)
const paneNight=new T.Color('#ffbf56')
let items=[]
function block(x,y,z,w,h,d,c,rot=0,light=false){
  const box={x,y:y+h/2,z,w,h,d,c,rot,light}
  if(c===glass)panes.push(box)
  else items.push(box)
}
function batch(parent=scene,shadow=true){
  // Let frustum culling skip distant scenery during the close-up shots.
  if(parent===scene && items.length>1200){
    const tiles=new Map()
    for(const box of items){
      const key=floor(box.x/10)+','+floor(box.z/10)
      if(!tiles.has(key))tiles.set(key,[])
      tiles.get(key).push(box)
    }
    for(const group of tiles.values())drawBatch(parent,shadow,group)
  }else drawBatch(parent,shadow,items)
  items=[]
}
function drawBatch(parent,shadow,items){
  // Instance the geometry once per independently moving object.
  const transform=new T.Object3D()
  for(const light of [false,true]){
    const boxes=items.filter(i=>i.light===light)
    if(!boxes.length)continue
    const mesh=new T.InstancedMesh(cube,light?glowing:solid,boxes.length)
    mesh.receiveShadow=mesh.castShadow=shadow&&!light
    boxes.forEach(({x,y,z,w,h,d,c,rot},i)=>{
      transform.position.set(x,y,z)
      transform.scale.set(w,h,d)
      transform.rotation.set(0,rot,0)
      transform.updateMatrix()
      mesh.setMatrixAt(i,transform.matrix)
      mesh.setColorAt(i,new T.Color(c))
    })
    parent.add(mesh)
  }
}
function moving(){
  const obj=new T.Group()
  batch(obj,false)
  scene.add(obj)
  return obj
}
const treeColors=['#84bd22','#98cd30','#5db438','#70be26','#b2d735']
function tree(x,y,z,k=1,pine=false){
  const c=pick(treeColors)
  const near=abs(x)<17 && z>-14
  block(x,y,z,.22*k,1.52*k,.24*k,brown)
  if(pine){
    for(let i=0;i<8;i++){
      const side=(1.59-.19*i+(i%2?.02:-.18))*k
      const color=['#116250','#207850','#278448','#4ba837'][floor(i/2)]
      block(x,y+(.42+i*.31)*k,z,side,.37*k,side,color)
      if(near && i%2===0){
        block(x,y+(.38+i*.31)*k,z,side*1.22,.19*k,side*.54,color)
        block(x,y+(.38+i*.31)*k,z,side*.54,.19*k,side*1.22,color)
      }
    }
  }else{
    const top=pick(['#b2da38',c])
    const crown=[1.05,1.53,1.86,1.95,1.74,1.58,1.18,.73]
    crown.forEach((v,i)=>{
      const w=v*k,xx=x+sin(i*.67)*k*.12
      const color=i<2?'#399131':i<4?'#5ea526':i<7?c:top
      block(xx,y+(.78+i*.26)*k,z,w,.27*k,w*.7,color)
      block(xx,y+(.78+i*.26)*k,z,w*.67,.27*k,w,color)
      if(!near)return
      for(let j=0;j<4;j++){
        const side=j%2?1:-1
        const dx=(j<2?.36:noise()*.6-.3)*side
        const dz=(j<2?noise()*.65-.32:.39*side)
        block(xx+w*dx,y+(.84+i*.26)*k,z+w*dz,.32*k,.29*k,.34*k,shade(color,.74+.6*noise()))
      }
    })
  }
}
function garden(x,y,z){
  for(let i=0;i<10;i++){
    let a=x+random()*1.25-.6,b=z+random()*.6
    y=ground(round(a*2)/2,round(b*2)/2)
    if(!y||abs(a)<8.4&&abs(b-3.3)<1.02)continue
    block(a,y,b,.028,.23,.028,'#399136')
    block(a,y+.2,b,.14,.12,.13,pick(['#fff9d6','#ffce21','#ff623d','#f495d2']))
  }
}
const reserved=[]
function house(x,y,z,w=2,h=1.65,d=1.7,col=cream,roof=tile,special=false){
  reserved.push([x,z,w/2+.24,d/2+.18])
  block(x,y,z,w,h,d,col)
  block(x,y,z,w+.06,.17,d+.06,'#cf9870')
  const steps=12
  const ridge=(w+.42)/steps
  for(let i=0;i<steps;i++){
    const span=(steps-i)*ridge
    const base=y+h+i*w*.0325
    block(x,base,z,span,w*.0327,d+.39,i===0?'#9b3c23':shade(roof,.9+.14*noise()))
    // Rounded courses of tiles leave a small shadow line at each eave.
    if(z>-12){
      block(x,base,z+d*.5+.197,span+.025,.035,.04,shade(roof,.68))
      if(w>3)for(let j=0;j<10;j++){
        const side=j%2?1:-1
        block(x+side*(span-ridge*.55)*.5,base+w*.032,z-d*.44+noise()*d*.88,ridge*.5,.014,.14,shade(roof,.72+noise()*.64))
      }
    }
  }
  block(x,y+h+.39*w,z,.17,.085,d+.46,shade(roof,1.25))
  block(x+w*.28,y+h+w*.15,z-d*.22,.28,.7,.33,cream)
  block(x+w*.28,y+h+w*.15+.67,z-d*.22,.36,.1,.39,roof)
  const front=z+d/2
  block(x,y,front,.48,.96,.05,brown)
  block(x+.12,y+.43,front+.04,.055,.055,.055,gold)
  block(x,y+.58,front+.04,.29,.26,.033,glass)
  block(x,y+.97,front,.62,.08,.19,'#a35b36')
  block(x,y,front+.1,.66,.08,.24,'#c5906a')
  if(w>3){
    for(let l=0;l<4;l++){
      block(x-.185+l*.122,y+.09,front+.031,.009,.42,.015,'#54312f')
    }
    for(const s of [-1,1])for(let i=0;i<7;i++){
      block(x+s*(w/2-.083),y+.21+i*.28,front,.2,.11,.08,'#ffe3ab')
    }
    block(x,y+.17,front,.99*w,.095,.07,roof===tile?'#328592':'#266999')
  }
  for(const s of [-1,1]){
    for(let j=0;j<(h>2.15?2:1);j++){
      const wy=y+.58+j*1.03
      const wx=x+s*w*.31
      block(wx,wy,front,.36,.5,.055,'#375474')
      block(wx,wy-.08,front,.51,.09,.16,'#efa873')
      block(wx,wy,front+.031,.045,.5,.04,cream)
      block(wx,wy+.28,front+.032,.38,.04,.05,cream)
      const shutter=w>3?'#1e8482':'#397b90'
      for(const f of [-1,1]){
        block(wx+f*.245,wy,front+.04,.104,.5,.08,shutter)
        block(x+s*w/2,wy,z+f*d*.255,.05,.52,.33,glass)
        block(x+s*w/2,wy-.06,z+f*d*.255,.14,.08,.48,cream)
        block(x+s*(w/2+.03),wy+.25,z+f*d*.255,.04,.035,.36,cream)
      }
      if(w>3 || j===1){
        block(wx,wy-.11,front+.12,.57,.13,.16,'#a85334')
        for(let i=0;i<7;i++){
          const fx=wx-.235+i*.075
          block(fx,wy+.01,front+.14,.086,.055+noise()*.08,.1,green)
          block(fx,wy+.085+noise()*.06,front+.15,.061,.045,.065,i%2?'#ff5362':'#ffce17')
        }
      }
    }
    block(x+s*(w/2-.06),y+.14,front,.11,h-.14,.035,'#edb681')
  }
  if(special){
    for(let j=0;j<9;j++){
      const sx=x+(j-4)*.26,c=j%2?cream:'#e83f21'
      for(let k=0;k<6;k++)block(sx,y+1.36-k*.049,front+.055+k*.097,.261,.067,.1,c)
      block(sx,y+1.01,front+.58,.26,.16,.08,c)
      block(sx,y+.97,front+.58,.173,.05,.08,c)
    }
  }
}
function crate(x,y,z){
  block(x,y,z,.473,.44,.47,'#9b5027')
  for(let i=0;i<5;i++){
    block(x,y+.02+.083*i,z,.481,.072,.479,i%2?'#cb7a34':'#e58c38')
    block(x-.17+i*.085,y+.438,z,.079,.016,.43,i%2?'#d78532':'#ed9a46')
  }
  for(const s of [-1,1]){
    block(x+s*.19,y,z,.05,.455,.493,'#f8ae55')
    block(x,y+.208+s*.174,z,.496,.056,.503,'#ffc471')
    block(x+s*.177,y+.195,z+.245,.035,.035,.015,'#683a24')
  }
  block(x,y+.17,z+.243,.16,.11,.012,'#ffe8b9')
  block(x,y+.192,z+.251,.093,.017,.007,brown)
  block(x,y+.23,z+.251,.12,.019,.007,brown)
}

const windmills=[]
function mill(x,y,z){
  for(let i=0;i<8;i++)block(x,y+i*.4,z,2-i*.08,.42,2-i*.08,cream)
  for(let i=0;i<10;i++)block(x,y+3.2+i*.095,z,1.9-i*.17,.1,1.9-i*.17,tile)
  block(x,y,z+.99,.56,1,.085,brown)
  batch()
  const rotor=new T.Group()
  for(let i=0;i<4;i++){
    block(0,0,0,.1,2.1,.1,brown)
    for(let j=0;j<8;j++){
      block(.2,.6+j*.18,0,.34+j*.016,.169,.065,cream)
    }
    block(.42,.6,0,.035,1.44,.04,'#b57644')
    const blade=moving()
    blade.rotation.z=i*PI/2
    rotor.add(blade)
  }
  rotor.position.set(x,y+2.85,z+1.05)
  scene.add(rotor)
  windmills.push(rotor)
  block(x,y+2.68,z+1.1,.36,.36,.32,brown)
}
// A stepped river basin. The quays stay level so the buildings and paths meet.
const cell=.5, riser=.23
const bank=z=>3.4+max(0,z+2)*.49+.42*cos(z*.7)+.46*sin(z*1.2)*smooth(8,18,-z)
function ground(x,z){
  const offset=abs(x)-bank(z)
  if(offset<0)return 0
  const slope=max(0,offset-6)*.62+max(0,-z-7)*.4+max(0,z-4)*.25
  return .72+floor(slope*2)*riser
}
// Emit just the exposed faces of the half-unit terrain instead of thousands
// of overlapping cubes. Each corner has a small amount of baked occlusion.
function landscape(){
  const pos=[],rgb=[],indices=[]
  const corner=new T.Color()
  function quad(a,b,c,d,color,occlusion){
    const first=pos.length/3
    pos.push(...a,...b,...c,...d)
    indices.push(first,first+1,first+2,first,first+2,first+3)
    for(let n=0;n<4;n++){
      corner.copy(color).multiplyScalar(occlusion?.[n]??1)
      rgb.push(corner.r,corner.g,corner.b)
    }
  }
  const r=cell/2
  for(let x=-28;x<=28;x+=cell)for(let z=-27;z<17;z+=cell){
    const y=ground(x,z)
    if(!y)continue
    const corners=[[x-r,y,z-r],[x-r,y,z+r],[x+r,y,z+r],[x+r,y,z-r]]
    const adjacent=[ground(x-cell,z),ground(x,z+cell),ground(x+cell,z),ground(x,z-cell)]
    const occlusion=adjacent.map((v,k)=>v>y||adjacent[(k+3)%4]>y?.72:1)
    const path=abs(z+3)<1.17 || (abs(x)<9.5 && z>=-1.6 && z<=3 && abs(x)>6)
    const turf=path?'#e1ba76':abs(x)-bank(z)<.58?'#abd746':'#91c83b'
    quad(...corners,shade(turf,.91+.19*noise()),occlusion)
    adjacent.forEach((level,k)=>{
      if(level>=y)return
      const a=corners[k],b=corners[(k+1)%4]
      const strip=(high,low,col)=>quad([a[0],high,a[2]],[a[0],low,a[2]],[b[0],low,b[2]],[b[0],high,b[2]],col,[1,.86,.86,1])
      strip(y,y-.115,shade(turf,.82))
      strip(y-.115,level,shade(level?'#b47f55':'#bc8358',.8+noise()*.34))
    })
    if(!path&&z>-12&&abs(x)<16&&noise()<.23){
      block(x,y,z,.042,.08+noise()*.09,.042,'#79ab2a')
      block(x+.062,y,z+.03,.045,.064,.043,'#60962d')
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const terrain=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true}))
  terrain.castShadow=terrain.receiveShadow=true
  scene.add(terrain)
}
landscape()

const sites=[[-7,1,3.8,2.65,2.9,'#ffb335',tile,true],[7,-7.55,4.35,2.65,3.2,'#ffedd1','#2166a0'],[8,2,3.5,2.14,2.5,'#ffda67','#da3221',true]]
for(const [x,z,...dims] of sites)house(x,ground(x,z),z,...dims)
for(const [x,z] of [[-8,-6],[-5,-8],[-11,0],[-13,-5],[-10,-10],[-5,-13],[-8,-15],[6,-11],[10,-9],[11,-2],[14,2],[13,-6],[8,-15],[12,-16],[5,-18],[-13,-16]]){
  const y=ground(x,z)
  house(x,y,z,1.95+random()*.54,random()<.58?2.45:1.55,1.97,pick([cream,'#ffc844','#fff0e0','#ffd3a0','#fffbdc']),pick(['#ea431f','#f26127','#db321b']))
}
mill(-14,ground(-14,-8),-8)
mill(15,ground(15,-13),-13)
function free(x,z){
  return !reserved.some(([a,b,w,d])=>abs(a-x)<w+.72&&abs(b-z)<d+.77)
}
for(let i=0;i<930;i++){
  const x=round(random()*48-24),z=round(random()*35-26),y=ground(x,z)
  if(!y||!free(x,z)||abs(z+3)<1.6||abs(x)<9&&z>-8||abs(x-15)<2&&abs(z+13)<2||abs(x+14)<2&&abs(z+8)<2)continue
  tree(x,y,z,.57+random()*.69,random()<.53)
  reserved.push([x,z,.56,.63])
}
for(const [x,z] of [[-11,4],[-11,1],[-8,6],[9,6],[11,4],[12,7],[-12,8],[-5,-5],[10,-5],[5,-8]]){
  tree(x,ground(x,z),z,1.1+random()*.42,random()>.55)
}
for(let i=0;i<190;i++){
  const x=round(random()*29-14),z=round(random()*19-12),y=ground(x,z)
  if(!y||!free(x,z)||abs(z+3)<1.5)continue
  garden(x,y,z-.3)
}
// The station and loading docks.
for(const s of [-1,1]){
  const x=s*5
  for(let i=0;i<30;i++){
    block(x+i*.107*s,.75,3.3,.101,.12,1.53,shade('#ce8343',.78+noise()*.38))
    if(i%3===0)for(const dz of [2.73,3.9])block(x+i*.107*s,.87,dz,.026,.008,.024,dark)
  }
  for(const dz of [2.64,4])block(x+1.5*s,.61,dz,3.22,.16,.12,'#844828')
  for(let i=0;i<3;i++)for(const dz of [2.64,4])block(x+i*1.45*s,-.2,dz,.16,1.32,.16,brown)
  for(let i=0;i<4;i++)crate(x+s*(.42+.54*(i%2)),.88+.47*Math.floor(i/2),3.36)
}
for(let j=0;j<2;j++)for(let i=0;i<10;i++)crate(5.35+i%5*.53,.72+Math.floor(i/5)*.46,-4.96-j*.5)
batch()
const people=[]
function person(x,y,z,color,heading){
  const skin='#ffb77a'
  for(const side of [-1,1]){
    block(side*.081,.05,0,.146,.3,.2,'#304675')
    block(side*.081,0,.024,.153,.104,.263,'#462c2b')
  }
  block(0,.32,0,.35,.34,.264,color)
  block(0,.293,0,.35,.048,.278,brown)
  block(0,.30,.15,.071,.044,.02,gold)
  block(0,.54,.138,.093,.076,.02,cream)
  block(0,.61,0,.23,.12,.2,skin)
  const body=moving()
  body.position.set(x,y,z)
  body.rotation.y=heading
  const arms=[]
  for(const side of [-1,1]){
    block(0,-.17,0,.108,.223,.201,color)
    block(0,-.27,0,.096,.116,.147,skin)
    block(0,-.34,.02,.119,.105,.15,skin)
    const arm=moving()
    arm.position.set(.225*side,.59,0)
    body.add(arm)
    arms.push(arm)
  }
  block(0,.01,0,.39,.353,.36,skin)
  block(0,.077,-.114,.406,.28,.198,brown)
  block(0,.277,0,.41,.097,.385,brown)
  block(0,.352,0,.443,.113,.423,color)
  block(0,.33,.2,.447,.038,.201,shade(color,.76))
  block(0,.386,.216,.073,.059,.02,cream)
  block(0,.071,.184,.078,.017,.011,brown)
  for(const side of [-1,1]){
    block(side*.158,.113,.18,.05,.029,.012,'#fa8353')
    block(side*.2,.125,0,.048,.079,.08,skin)
  }
  const head=moving()
  head.position.y=.657
  body.add(head)
  for(const side of [-1,1])block(side*.089,-.035,0,.042,.071,.015,dark)
  const eyes=moving()
  eyes.position.set(0,.18,.184)
  head.add(eyes)
  people.push({arms,head,eyes})
}
person(-6.64,.88,3.54,'#3789e7',.56)
person(8.27,.72,-5.09,'#ffce17',-.55)
person(6.7,.88,3.83,'#e84433',-.72)

// The railway crosses a stone viaduct with three stepped arches.
const stone=['#dda574','#e1b080','#edbb88','#f7c997']
for(let i=-108;i<=108;i++){
  let x=i*.14
  let u=abs(x-round(x/3.92)*3.92)
  const gap=abs(x)<5.5?round(Math.sqrt(max(0,1.62**2-u*u))*12)/12:0
  block(x,gap-.18,-3,.141,2.31-gap,1.21,pick(stone))
  block(x,gap-.21,-3,.142,.31,1.27,'#b07554')
  if(i%2===0)block(x,2.19,-3,.142,.09,1.16,brown)
  if(i%4===0){
    block(x,2.21,-2.36,.055,.39,.058,'#4e4650')
    block(x,2.21,-3.64,.055,.39,.058,'#4e4650')
  }
  for(let j=0;j<7;j++){
    if(i%3 || gap+.2*j>1.92)continue
    block(x,gap+.2*j,-2.39,.13,.024,.024,'#b98261')
  }
}
block(0,2.05,-3,31,.18,1.38,'#ffdda0')
for(const z of [-2.36,-3.64])block(0,2.58,z,30.4,.046,.054,brown)
for(const s of [-1,1])block(0,2.28,-3+s*.38,31,.09,.09,dark)
const lanterns=[]
function lampPost(x,y,z,height){
  block(x,y,z,.075,height,.075,dark)
  block(x,y,z,.147,.21,.147,dark)
  block(x,y+height,z,.211,.065,.211,dark)
  block(x,y+height+.065,z,.166,.22,.166,glass)
  block(x,y+height+.285,z,.245,.056,.245,dark)
  block(x,y+height+.34,z,.125,.082,.125,dark)
  lanterns.push([x,y+height+.18,z])
}
for(const side of [-1,1]){
  for(const x of [1.96,5.88,9.8])lampPost(x*side,2.2,-2.36,.74)
  lampPost(5.04*side,.88,2.7,.89)
  lampPost(4.8*side,ground(4.8,-7),-7,1.3)
}
// The lanterns bloom on the same staggered clock as the shop windows.
const halos=new T.BufferGeometry()
halos.setAttribute('position',new T.Float32BufferAttribute(lanterns.flat(),3))
const glow=new T.ShaderMaterial({
  uniforms:{amount:{value:0},resolution:{value:1}},
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`
    uniform float resolution;
    void main(){
      vec4 v=modelViewMatrix*vec4(position,1.);
      v.z+=.16;
      gl_Position=projectionMatrix*v;
      gl_PointSize=1.75*resolution/max(1.,-v.z);
    }`,
  fragmentShader:`
    uniform float amount;
    void main(){
      float r=length(gl_PointCoord-.5);
      float intensity=exp(-r*10.)+.65*exp(-r*4.);
      gl_FragColor=vec4(1.,.51,.1,amount*intensity*smoothstep(0.,.16,.5-r));
    }`
})
const lightsOnBridge=new T.Points(halos,glow)
scene.add(lightsOnBridge)
batch()
for(let i=-2;i<=1;i++){
  const x=i*1.62
  const c=i===1?'#e83317':i===0?gold:'#145db6'
  block(x,.18,0,1.5,.16,.91,dark)
  block(x,.34,0,1.46,.75,.9,c)
  block(x,.48,0,1.465,.062,.924,cream)
  block(x,1.09,0,1.54,.085,1,'#243359')
  block(x,1.17,0,1.49,.056,.77,'#3f527b')
  block(x,1.22,0,.6,.046,.33,'#697c94')
  block(x-.76,.26,0,.16,.074,.4,dark)
  for(let j=-1;j<2;j++){
    block(x+.42*j,.65,0,.355,.355,.924,'#152c50')
    block(x+.42*j,.69,0,.288,.287,.937,'#8bd6ef')
    block(x+.42*j,.87,0,.289,.027,.946,'#fff2bf')
  }
}
block(2.65,.32,0,.81,.49,.83,tile)
block(2.65,.3,0,.89,.12,.87,'#7f1e2d')
block(2.65,.81,0,.81,.075,.65,'#bf3322')
for(const x of [2.41,2.88])block(x,.4,0,.063,.49,.84,gold)
block(2.78,.76,0,.23,.49,.23,dark)
block(2.78,1.23,0,.32,.1,.34,dark)
block(3.08,.54,0,.09,.21,.23,'#ffe976',0,true)
block(3.11,.22,0,.21,.115,1,'#23304e')
const train=moving()
const wheels=[]
for(const x of [-3.67,-2.81,-2.05,-1.19,-.43,.43,1.19,2.05,2.74]){
  for(let j=0;j<3;j++){
    const span=j===1?.289:.213
    block(0,j*.096-.144,0,span,.097,1.01,'#162447')
  }
  block(0,-.037,0,.074,.074,1.051,'#c7def3')
  block(.073,-.015,0,.093,.03,1.055,gold)
  const wheel=moving()
  wheel.position.set(x,.145,0)
  train.add(wheel)
  wheels.push(wheel)
}

const puffs=[]
for(let i=0;i<14;i++){
  block(0,0,0,.29,.26,.24,'#fff9e7')
  block(.1,.072,.036,.159,.248,.18,'#fff7dd')
  puffs.push(moving())
}
// The water shader snaps waves to a fine pixel grid in world space so the
// ripples stay attached to the river while the camera moves.
const water=new T.ShaderMaterial({
  uniforms:{clock:{value:0},night:{value:0},vessel:{value:new T.Vector2()},heading:{value:0}},
  vertexShader:`
    varying vec3 pos;
    void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
  fragmentShader:`
    varying vec3 pos;
    uniform float clock;
    uniform float night;
    uniform vec2 vessel;
    uniform float heading;
    float hash(vec2 p){
      vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    void main(){
      vec2 uv=floor(pos.xz*22.)/22.;
      float t=clock;
      float bank=3.4+max(0.,uv.y+2.)*.49+.42*cos(uv.y*.7);
      float depth=bank-abs(uv.x);
      float phase=sin(uv.y*4.-t*1.4+uv.x)+sin(uv.x*3.+t*.65+uv.y);
      float bands=hash(floor((uv-vec2(.07,.31)*t)*vec2(2.,11.)));
      float waves=phase*.28+bands;
      vec3 col=mix(vec3(.015,.51,.79),vec3(.07,.84,.86),.56+.145*floor(waves*2.));
      col=mix(col,vec3(.22,.91,.84),.8*(1.-smoothstep(.0,1.15,depth+waves*.19)));
      float bridge=abs(uv.y+3.)+.09*phase;
      col*=.73+.27*smoothstep(.35,1.2,bridge);
      float glint=step(1.11,hash(floor(uv*vec2(3.5,23.)))+.17*sin(phase*4.+uv.y*6.-t*2.));
      vec2 boat=mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*(uv-vessel);
      float wake=abs(abs(boat.y)-(.41-boat.x*.21));
      float wash=(1.-smoothstep(.03,.16,wake))*(1.-smoothstep(.15,1.,boat.x))*smoothstep(-3.,-.3,boat.x);
      col*=1.-.44*(1.-smoothstep(.65,1.04,length(boat*vec2(.85,1.95))));
      col=mix(col,vec3(.04,.18,.39)+.052*waves,night);
      float pools=exp(-pow(abs(abs(uv.x)-1.96)*2.6,2.))*exp(-abs(uv.y+1.6)*.92);
      col+=night*vec3(.91,.42,.09)*pools*bands;
      col+=vec3(.83,.89,.9)*(glint*.68+wash*(bands+.23)*.46);
      col=mix(col,mix(vec3(.58,.87,1.),vec3(.22,.23,.45),night),smoothstep(20.,69.,distance(pos,cameraPosition))*.77);
      gl_FragColor=vec4(col,1.);
    }`
})
const river=new T.Mesh(new T.PlaneGeometry(64,78),water)
river.rotation.x=-PI/2
river.position.z=-15
scene.add(river)
for(let i=0;i<4;i++){
  block(0,.025+i*.072,0,1.54+i*.12,.073,.59+i*.068,i===3?'#e73825':'#1d3265')
}
block(0,.31,0,1.94,.09,.88,cream)
block(.29,.38,0,.63,.45,.68,gold)
block(.29,.5,0,.66,.23,.71,'#337092')
block(.28,.82,0,.82,.09,.81,tile)
block(.1,.91,0,.1,.26,.11,dark)
for(const s of [-1,1]){
  block(.29,.48,.36*s,.053,.29,.045,cream)
  block(.1,.38,.432*s,1.15,.048,.04,brown)
}
crate(-.44,.38,0)
const boat=moving()

// A low rail follows each quay. Citrus trees and flowers frame the river.
for(const s of [-1,1]){
  for(let i=0;i<4;i++){
    const x=(6+i*.5)*s,z=5+i
    const y=ground(x,z)
    if(!y)continue
    garden(x,y,z)
    block(x,y,z,.12,.58,.12,brown)
    block(x+s*.23,y+.35,z+.48,.1,.115,1.2,'#de8737',s*.46)
  }
  for(const z of [-18,-14,-9,-6,-2,0,1]){
    const x=(Math.ceil(bank(z))+.16)*s
    if(z!==-6)tree(x,ground(x,z),z,.55+random()*.2,true)
  }
  for(let z=0;z<6;z++)for(let i=0;i<4;i++){
    const x=(7.5+i*.64)*s
    if(z<4&&i<3)continue
    garden(x,ground(round(x),z),z)
  }
}
for(const [x,z] of [[-11,4],[11,4],[-8,6],[9,6]]){
  const y=ground(x,z)
  block(x,y+1.35,z+.31,1.58,1.05,1.12,'#52a537')
  for(let n=0;n<11;n++)
    block(x+random()*1.3-.6,y+1.6+random()*.7,z+.9,.21,.23,.22,'#ff8521')
}
batch()

// Small signs mark the letter, warehouse inventory and dispatcher.
const markers=[]
for(const picture of [
 ['bbbbbbbbb','bwwwwwwwb','bbwwwwwbb','bwbwwwbwb','bwwbwbwwb','bwwwbwwwb','bbbbbbbbb'],
 ['bbbbbbbbb','byyybyyyb','bbyybyybb','bybybybyb','byybbbyyb','byyybyyyb','bbbbbbbbb'],
 [' bbbbbb  ','byyyyyyb ','bybbbbbyb',' b   byyb','    byyb ','   byyb  ','    bb   ','   byyb  ','    bb   ']
]){
 const px=.091
 picture.forEach((row,j)=>[...row].forEach((ch,k)=>{
   if(ch!==' ')block((k-4)*px,(picture.length-j)*px,0,px,px,.11,({b:'#0e203b',y:'#ffcc33',w:'#fffedd'})[ch],0,true)
 }))
 markers.push(moving())
}
// Balloons and clouds are also made of boxes.
function balloon(c1,c2){
  const widths=[.85,1.25,1.8,2.35,2.85,3.12,3.25,3.25,3.14,2.93,2.44,1.85,1.1]
  const slices=widths.flatMap((w,i)=>[w,(w+(widths[i+1]??.36))/2])
  slices.forEach((w,i)=>{
    const step=w/21
    for(let j=-10;j<=10;j++){
      const d=round(Math.sqrt(1-(j/10.7)**2)*12)/12
      block(j*step,i*.1325,0,step+.001,.133,d*w,i===0?brown:abs(j)%8<4?c1:c2)
    }
  })
  block(0,-1.03,0,.75,.55,.69,'#97512a')
  block(0,-.59,0,.81,.15,.75,'#df8b35')
  for(const x of [-.32,.32])block(x,-.46,0,.057,.56,.057,brown)
  return moving()
}
const air=balloon('#f5391a','#fff3c9'), air2=balloon('#0075da','#ffcb17')
for(let j=0;j<3;j++){
  const x0=[-37,33,1][j]
  for(let i=0;i<55;i++){
    const x=x0+(random()-.5)*53,z=-30-random()*45
    const peak=7+random()*12-8*exp(-x*x/240)
    const w=4+random()*9
    for(let h=0;h<peak;h+=.65){
      const size=w*(1-.86*h/peak)
      block(x,h,z,size,.66,size,h>peak-3&&peak>16?'#d8f6ff':pick(['#398b98','#418399','#328c87']))
    }
  }
}
batch(scene,false)
for(let i=0;i<54;i++){
  const x=random()*160-80,y=12+random()*20,z=-50-random()*24
  const size=random()*1.1+.44
  if(abs(x)<19)continue
  for(let j=-2;j<=2;j++){
    block(x+j*2.7*size,y,z,3.5*size,(1.5+random()*3)*(1-.24*abs(j))*size,4*size,'#ffffff',0,true)
  }
}
const clouds=moving()

for(let i=0;i<110;i++){
  const x=random()*155-77,y=11+random()*28
  block(x,y,-65,.21,.21,.24,'#ffffce',0,true)
}
const skyLights=moving()
const cloudSurface=new T.MeshBasicMaterial({transparent:true,opacity:1,depthWrite:false,fog:false})
const starSurface=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,fog:false})
clouds.children[0].material=cloudSurface
skyLights.children[0].material=starSurface

// Pairs of articulated wings move around the bird's body.
const birds=Array.from({length:6},()=>{
  block(0,-.06,0,.46,.115,.15,cream)
  block(.23,-.025,0,.13,.057,.086,gold)
  const body=moving()
  const wings=[-1,1].map(s=>{
    block(-.02,0,s*.19,.22,.059,.35,cream)
    block(-.12,.025,s*.41,.16,.048,.16,dark)
    const wing=moving()
    body.add(wing)
    return wing
  })
  return {body,wings}
})

const views=[
  [[0,10.5,23],[0,5.25,-3]],
  [[-1.6,4.4,8.2],[-6.58,2,1.85]],
  [[5.17,5.25,-3.47],[6.88,1.43,-5.34]],
  [[1.12,4.6,9.52],[7.6,1.73,2.52]],
  [[-4.9,6.6,9.7],[.3,1.33,-2.16]],
  [[2,13,22],[0,4.12,-4]]
]
// Each leg has its own turning point. Lift clear of the viaduct on the
// way to the warehouse, then swing back downstream along the right bank.
const bends=[
  [[-2.7,1.1,.6],[-1.3,-1,0]],
  [[-.43,3.8,1.65],[-.83,-1.08,-1.55]],
  [[-2.18,3.4,.74],[-1,-1.2,.7]],
  [[.27,1.8,1.94],[.32,.46,.85]],
  [[-2.4,1.4,0],[.5,.4,-1]]
]
const desktopStart=views[0],portraitStart=[[4.8,13.3,30],[-1.2,6.4,-3]]
const focus=new T.Vector3()
function frameCamera(progress,dt,paused){
  const i=min(4,floor(progress))
  const t=smooth(0,1,progress-i)
  const curve=t*(1-t)*4
  const portrait=camera.aspect<.86
  views[0]=portrait?portraitStart:desktopStart
  for(const [key,vector] of [[0,camera.position],[1,focus]]){
    const start=views[i][key],end=views[i+1][key]
    for(let n=0;n<3;n++)vector.setComponent(n,mix(start[n],end[n],t)+curve*bends[i][key][n])
  }
  if(portrait)focus.x+=.6*(1-smooth(0,1,abs(progress-2)))
  const station=min(1,smooth(0,1,progress),1-smooth(4,5,progress))
  const truck=sin(PI*t)*.045*(i%2?1:-1)
  drift+=((paused?0:drag)-drift)*(1-exp(-dt*5))
  camera.position.x+=drift*.51
  camera.lookAt(focus)
  if(portrait)camera.rotateX(-station*(.18-.09*(1-smooth(0,1,abs(4-progress)))))
  else camera.rotateY(.21*station+truck)
  camera.rotateZ(.012*curve*(i%2?-1:1))
  const fov=48+curve*3+smooth(0,1,1-abs(progress-2))*(portrait?12:3)
  if(fov!==camera.fov){
    camera.fov=fov
    camera.updateProjectionMatrix()
  }
}
let frame=0,progress=0,elapsed=0,prev=0,drag=0,drift=0
let slowFrames=0,lowPower=false
let dusk=0,duskTarget=0,lightingState=-1
const daySun=new T.Color('#fff0ce'),evening=new T.Color('#ff9f4b'),nightSun=new T.Color('#869fff')
const daySky=new T.Color('#fffaff'),nightSky=new T.Color('#7292ff')
const dayFog=new T.Color('#a2e3ff'),nightFog=new T.Color('#42428a')
// Only update window instances at sunset, leaving static terrain on the GPU.
const windows=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),panes.length)
panes.forEach(({x,y,z,w,h,d},i)=>{
  const matrix=new T.Matrix4().makeScale(w,h,d)
  windows.setMatrixAt(i,matrix.setPosition(x,y,z))
  panes[i].delay=noise()*.3
})
scene.add(windows)
const lamp=new T.Color()
function lights(){
  const night=smooth(0,1,dusk)
  if(night===lightingState)return
  lightingState=night
  const sunset=4*night*(1-night)
  sun.color.copy(daySun).lerp(nightSun,night).lerp(evening,sunset*.77)
  sun.intensity=mix(2.45,.64,night)
  ambient.color.copy(daySky).lerp(nightSky,night)
  ambient.intensity=mix(1.67,.81,night)
  scene.fog.color.copy(dayFog).lerp(nightFog,night)
  starSurface.opacity=smooth(.3,.94,night)
  cloudSurface.opacity=1-smooth(.22,.94,night)
  skyLights.visible=night>.3
  clouds.visible=night<.94
  water.uniforms.night.value=night
  glow.uniforms.amount.value=smooth(.56,.82,night)
  lightsOnBridge.visible=night>.56
  document.documentElement.style.setProperty('--dusk',night)
  document.documentElement.style.setProperty('--sunset',sunset*.57)
  panes.forEach(({delay},i)=>{
    lamp.copy(paneDay).lerp(paneNight,smooth(.46+delay,.65+delay,night))
    windows.setColorAt(i,lamp)
  })
  windows.instanceColor.needsUpdate=true
}
let trainX=-.65,trainVelocity=1.05,staged=false
const positions=[[-6.6,2.24,3.54],[7,1.96,-4.94],[6.7,2.32,4.19]]
function animateTown(p,dt,paused){
  const time=elapsed
  markers.forEach((sign,index)=>{
    const at=positions[index]
    const distance=abs(p-index-1)
    const pop=1-smooth(.10,.51,distance)
    sign.visible=pop>.01
    sign.position.set(at[0],at[1]+.066*sin(time*2.7)+(1-pop)*.32,at[2])
    sign.quaternion.copy(camera.quaternion)
    sign.scale.setScalar((index===1?.7:.95)*pop*(1+.18*sin(PI*pop)))
    const {head,arms,eyes}=people[index]
    const wave=pop*(.55+.45*sin(time*2.4))
    head.rotation.y=.23*sin(time*1.35+index*2)
    head.rotation.x=.066*sin(time*2.35+index)-pop*(index===1?.49:.11)
    eyes.scale.y=1-.95*smooth(.976,.999,cos(time*1.86+index+1.3))
    const hand=index===0?0:1
    arms[1-hand].rotation.x=-.14+.14*sin(time*2.4)
    arms[hand].rotation.x=-.35*wave
    arms[hand].rotation.z=(hand?1:-1)*(.12+pop*1.82+wave*.58)
  })
  // Slow as the train reaches the station. Cross the viaduct in one
  // direction, wrapping only beyond both ends of the visible track.
  // The train enters from the west. Stage the next delivery while
  // the camera faces the dispatcher and the west track is out of view.
  const choice=document.body.dataset.choice
  if(!paused&&p>2.78&&p<3.26&&!staged){
    trainX=-4.6
    trainVelocity=0
    staged=true
  }
  if(p<2.6||p>4.8)staged=false
  if(!paused){
    let targetSpeed=1.28
    if(staged){
      const loading=smooth(3.13,3.8,p)
      const stop=choice==='partial'?2.65:choice==='wait'?.55:-.95
      targetSpeed=loading*min(3.2,max(0,(stop-trainX)*.87))
    }
    trainVelocity+=(targetSpeed-trainVelocity)*(1-exp(-dt*4.6))
    trainX+=dt*trainVelocity
    if(trainX>19)trainX=-19
  }
  const x=paused?(choice==='partial'?.52:-.65):trainX
  train.position.set(x,2.37,-3)
  wheels.forEach(w=>w.rotation.z=-x/.145)
  puffs.forEach((item,j)=>{
    const u=(time*.48+j/puffs.length)%1
    item.position.set(x+2.78-u*(trainVelocity+.65)+.18*sin(u*7+time*2),3.7+u*1.94,-3+.11*sin(time+u*9))
    item.scale.setScalar((.35+u*1.45)*(1-smooth(.58,1,u)))
    item.rotation.y=time*.44+j*.67
  })
  windmills.forEach((rotor,i)=>rotor.rotation.z=time*(.51+i*.12)+.14*sin(time*.8))
  const arc=time*.246+.72
  const boatX=3.16*sin(arc), boatZ=1.53+1.42*cos(arc)
  boat.position.set(boatX,.032*sin(time*2.33),boatZ)
  boat.rotation.set(.044*sin(time*1.87),Math.atan2(1.42*sin(arc),3.16*cos(arc)),.035*sin(time*2.23))
  water.uniforms.heading.value=boat.rotation.y
  water.uniforms.clock.value=time
  water.uniforms.vessel.value.set(boatX,boatZ)
  const aspect=min(2,camera.aspect),mobile=aspect<.86
  air.position.set((mobile?-2-12.6*aspect:-10.32*aspect)+.56*sin(time*.34),(mobile?9.6:10.4)+sin(time*.66)*.34,-9+sin(time*.23)*.46)
  air.scale.setScalar(mobile?.56:1)
  air.rotation.y=.21*sin(time*.33)
  air.rotation.z=.055*sin(time*.76)
  air2.position.set((mobile?-4+16.9*aspect:13.8*aspect)+.7*cos(time*.26),(mobile?7.4:11)+cos(time*.38)*.44,-24)
  air2.scale.setScalar(.74)
  air2.rotation.z=.06*cos(time*.43)
  clouds.position.x=sin(time*.06)*5
  birds.forEach(({body,wings},index)=>{
    const flight=time*.235+.035*index
    body.position.set(12*sin(flight+.55)-index*.84,6.46+sin(time*.87+index*.8)*.21+index*.26,-11+6.6*cos(flight+.55)+.65*(index%2))
    body.rotation.y=Math.atan2(6.6*sin(flight+.55),12*cos(flight+.55))
    body.rotation.z=.08*cos(time+index)
    wings.forEach((wing,i)=>wing.rotation.x=(i?1:-1)*(.73*sin(time*7.6+index)+.16))
  })
}
function render(now){
  frame=0
  const paused=document.body.classList.contains('paused')
  const target=min(5,max(0,scrollY/(document.documentElement.scrollHeight-innerHeight)*5))
  if(!paused&&!document.hidden)frame=requestAnimationFrame(render)
  if(!paused&&now-prev<(lowPower?35:14))return
  const dt=prev?min(.12,(now-prev)/1000):0
  if(!paused&&!lowPower&&prev){
    slowFrames=now-prev>85?slowFrames+1:max(0,slowFrames-1)
    if(slowFrames>4){
      lowPower=true
      renderer.shadowMap.enabled=false
      resize()
    }
  }
  prev=now
  if(!paused)elapsed+=dt
  progress=paused||lowPower?target:mix(progress,target,1-exp(-dt*13))
  if(abs(target-progress)<.0008)progress=target
  dusk=paused?duskTarget:dusk+Math.sign(duskTarget-dusk)*min(abs(duskTarget-dusk),dt/1.65)
  lights()
  frameCamera(progress,dt,paused)
  animateTown(progress,dt,paused)
  renderer.render(scene,camera)
  if(!canvas.classList.contains('ready'))canvas.classList.add('ready')
}
function wake(){if(!frame)frame=requestAnimationFrame(render)}
function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(min(devicePixelRatio,1.5,Math.sqrt((lowPower?580000:2200000)/(innerWidth*innerHeight))))
  renderer.setSize(innerWidth,innerHeight,false)
  glow.uniforms.resolution.value=canvas.height
  wake()
}
if(renderer){
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  resize()
  addEventListener('resize',resize)
  addEventListener('scroll',wake,{passive:true})
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse')drag=e.clientX/innerWidth-.5})
  document.addEventListener('visibilitychange',wake)
  new MutationObserver(()=>{
    duskTarget=Number(document.body.classList.contains('night'))
    wake()
  }).observe(document.body,{attributes:true})
  canvas.addEventListener('webglcontextlost',()=>document.body.classList.add('still'))
}
