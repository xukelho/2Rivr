// A miniature of the Arda riverfront. Local coordinates face +Z at the
// church door and -X at the engine's front buffer.
export function buildLandmarks({block,glass,shade,noise}) {
  const white='#fff9ea', limestone='#b5afa1', stone='#817e7e', slate='#3d495b'
  const tile='#df4821', teal='#007461', iron='#213447', red='#f3311b'
  function place(cx,cy,cz,angle) {
    const s=Math.sin(angle),c=Math.cos(angle)
    return (x,y,z,w,h,d,color)=>block(cx+c*x+s*z,cy+y,cz-s*x+c*z,w,h,d,color,angle)
  }
  function church() {
    const put=place(-10.35,1.32,-6.27,.91)
    function cross(x,y,z,k) {
      put(x,y,z,.082*k,.72*k,.082*k,slate)
      put(x,y+.4*k,z,.43*k,.082*k,.082*k,slate)
    }
    function arch(x,y,z,w,h,color,side=false){
      const strip=(base,width,height)=>put(x,y+base,z,side?.06:width,height,side?width:.06,color)
      strip(0,w,h-w*.42)
      for(let i=0;i<5;i++)strip(h-w*.42+i*w*.084,w*[.96,.89,.76,.61,.38][i],w*.085)
    }
    // Raised forecourt, granite steps and low parapet under the nave.
    put(.5,-.61,0,5.1,.61,6.42,limestone)
    put(.5,-.14,0,5.2,.14,6.52,'#e8d9bc')
    for(let i=0;i<6;i++)put(0,-.6,3.32+i*.134,1.94,.6-.1*i,.135,limestone)
    for(const s of [-1,1]){
      const x=s>0?3:-2
      put(x,0,0,.13,.24,6.36,white)
      put(x,.24,0,.16,.054,6.4,stone)
      put(s>0?2:-1.5,0,3.16,s>0?2:1,.24,.14,white)
      put(s>0?2:-1.5,.24,3.16,s>0?2:1,.054,.155,stone)
    }
    put(0,0,0,3.24,2.77,4.76,white)
    put(0,0,0,3.29,.21,4.81,limestone)
    put(0,2.67,0,3.36,.1,4.85,limestone)
    for(let i=0;i<17;i++){
      const span=3.24-i*.19
      put(0,2.77+i*.073,0,span,.074,4.76,white)
      for(const s of [-1,1]){
        const x=s*(span*.5+.016)
        put(x,2.78+i*.073,0,.25,.115,5.01,shade(tile,.84+.29*noise()))
        put(x,2.74+i*.073,2.51,.225,.086,.07,limestone)
      }
    }
    put(0,4.052,0,.15,.1,5.07,'#ff8141')
    cross(0,4.14,2.45,.8)
    for(const s of [-1,1]){
      for(let i=0;i<6;i++){
        const z=1.77-i*.71
        arch(s*1.63,1.18,z,.46,1.17,limestone,true)
        arch(s*1.66,1.27,z,.29,.98,glass,true)
        put(s*1.68,1.16,z,.13,.087,.57,stone)
        put(s*1.698,1.86,z,.024,.048,.3,white)
      }
      for(let i=0;i<13;i++)put(-1.56,i*.207,2.32*s,i%2?.24:.17,.196,.24,limestone)
    }
    arch(0,.1,2.4,.95,1.62,limestone)
    arch(0,.11,2.44,.68,1.42,'#124339')
    put(0,.1,2.48,.022,1.41,.016,iron)
    put(0,0,2.52,1.13,.11,.34,stone)
    for(let i=-4;i<=4;i++){
      const w=[.74,.72,.64,.5,.28][Math.abs(i)]
      put(0,2.39+i*.08,2.41,w,.082,.08,limestone)
      if(Math.abs(i)<4)put(0,2.39+i*.08,2.46,w-.18,.083,.045,glass)
    }
    put(0,2.15,2.49,.045,.56,.035,white)
    put(0,2.4,2.49,.56,.045,.035,white)
    for(const s of [-1,1]){
      for(let i=1;i<5;i++)put(.045*i*s,2.4+i*.045,2.49,.06,.06,.04,white)
      for(let i=1;i<5;i++)put(.045*i*s,2.4-i*.045,2.49,.06,.06,.04,white)
    }
    // Single square bell tower with alternating granite quoins.
    const tx=2.06,tz=1.71
    put(tx,0,tz,1.39,5.23,1.42,white)
    for(const s of [-1,1])for(const f of [-1,1]){
      for(let i=0;i<22;i++)put(tx+.63*s,i*.235,tz+.64*f,i%2?.18:.29,.226,i%2?.29:.18,limestone)
    }
    for(const s of [-1,1])for(const side of [true,false]){
      const dx=side?s:0,dz=side?0:s
      const window=(r,y,w,h,color)=>arch(tx+r*dx,y,tz+r*dz,w,h,color,side)
      window(.721,3.52,.8,1.27,stone)
      window(.755,3.63,.57,1.02,iron)
      window(.788,3.85,.29,.44,'#ec9025')
      put(tx+.8*dx,3.81,tz+.8*dz,.39,.066,.39,'#ffc446')
      for(let i=0;i<2;i++)window(.719,.89+1.32*i,.18,.43,glass)
    }
    put(tx,5.12,tz,1.58,.15,1.62,stone)
    put(tx,5.27,tz,1.69,.13,1.71,white)
    for(let i=0;i<15;i++){
      const w=1.86-.12*i
      put(tx,5.4+i*.095,tz,w,.097,w,shade(tile,.86+noise()*.3))
    }
    put(tx,6.81,tz,.19,.16,.19,'#ffb121')
    cross(tx,6.94,tz,1)
  }

  function bridge(){
    // The three continuous blue-grey lattice spans rest on two granite piers.
    const steel='#496b89', edge='#98b4ca'
    for(const x of [-5.4,-1.8,1.8,5.4]){
      const w=Math.abs(x)>2?.91:.54
      for(let i=0;i<10;i++){
        block(x,i*.203,-3,w,.205,1.33,shade(limestone,.73+noise()*.31))
        for(let j=-1;j<2;j++)block(x+j*w/3,i*.203,-2.324,w*.32,.195,.031,shade(limestone,.75+noise()*.34))
      }
      block(x,1.93,-3,w+.19,.14,1.45,'#e0cba6')
      block(x,-.04,-3,w+.11,.23,1.51,stone)
    }
    block(0,2.07,-3,10.8,.14,1.22,slate)
    block(0,2.21,-3,10.8,.04,1.06,'#c7c7bc')
    for(const side of [-1,1]){
      const z=-3+side*.581
      for(const y of [2.09,2.69])block(0,y,z,10.8,.091,.11,steel)
      block(0,2.78,z,10.82,.044,.135,edge)
      for(let i=0;i<18;i++){
        const x=-5.4+i*.6
        block(x,2.13,z,.057,.59,.1,steel)
        for(let j=0;j<9;j++)for(const f of [-1,1]){
          block(x+.3+f*(j-4)*.063,2.15+j*.061,z+.022*f,.09,.078,.054,f>0?edge:steel)
        }
      }
      for(let i=0;i<10;i++){
        const h=1.53-i*.153
        block(side*(5.49+i*.172),.72,-3,.174,h,1.24,limestone)
        block(side*(5.49+i*.172),.72+h-.056,-3,.175,.057,1.26,'#eee0c5')
      }
    }
    // Road bridge nearer the mouth of the Arda.
    for(const x of [-10,-6,-2,2,6,10]){
      for(const s of [-1,1])block(x,0,-10+s*.46,.23,2.13,.26,limestone)
      block(x,1.96,-10,.38,.28,1.59,white)
    }
    block(0,2.22,-10,25,.24,1.7,limestone)
    block(0,2.46,-10,25,.045,1.68,slate)
    for(let i=-12;i<=12;i++)block(i,2.51,-10,.53,.013,.044,white)
    for(const s of [-1,1]){
      block(0,2.44,-10+s*.84,25,.14,.12,white)
      block(0,2.76,-10+s*.84,25,.039,.047,stone)
      for(let i=-24;i<=24;i++)block(i*.51,2.5,-10+s*.84,.03,.26,.04,stone)
      for(let i=0;i<16;i++){
        const x=s*(12.75+i*.5),h=2.51-.102*i
        block(x,0,-10,.5,h,1.68,limestone)
        block(x,h,-10,.5,.05,1.68,slate)
      }
    }
  }

  function engine(){
    const put=place(9.4,.742,-3,0)
    put(0,-.023,0,4.8,.085,2.25,'#d7c6a9')
    for(let i=-10;i<=10;i++)put(i*.206,.062,0,.117,.075,1.18,'#734734')
    for(const s of [-1,1])put(0,.13,s*.38,4.27,.07,.07,slate)
    for(const x of [-.99,-.22,.55,1.24]){
      for(let i=-3;i<=3;i++){
        const w=[.63,.6,.51,.28][Math.abs(i)]
        put(x,.46+i*.085,0,w,.086,.97,iron)
        put(x,.46+i*.085,0,w*.7,.086,.994,slate)
      }
      put(x,.425,0,.145,.145,1.05,red)
    }
    put(0,.52,0,2.54,.063,1.075,red)
    put(0,.69,0,3.4,.15,1.16,iron)
    put(.3,.84,0,2.7,.45,1.1,teal)
    put(.34,1.14,0,2.6,.049,1.13,white)
    for(let j=-4;j<=4;j++){
      const w=[.88,.86,.78,.62,.34][Math.abs(j)]
      put(-.52,1.24+j*.099,0,2.27,.1,w,teal)
      put(-1.69,1.24+j*.099,0,.11,.1,w,iron)
      put(-1.75,1.24+j*.099,0,.05,.1,w*.86,teal)
    }
    put(-1.79,1.21,0,.073,.15,.15,red)
    put(-1.72,.55,0,.14,.32,1.29,red)
    put(-1.83,.26,0,.18,.41,.76,red)
    for(const s of [-1,1])put(-1.86,.57,s*.51,.17,.22,.21,iron)
    for(let i=0;i<7;i++)put(-1.31,1.65+i*.093,0,.18+i*.033,.095,.18+i*.033,teal)
    put(-1.31,2.3,0,.44,.066,.44,iron)
    put(-.56,1.64,0,.45,.34,.45,teal)
    put(-.56,1.98,0,.36,.052,.36,'#ffb526')
    put(-.56,2.03,0,.11,.125,.11,red)
    put(1.05,1.26,0,1.21,.23,1.16,teal)
    for(const x of [.48,1.6])for(const s of [-1,1])put(x,1.48,s*.52,.14,.79,.13,teal)
    put(.48,1.48,0,.12,.79,.14,teal)
    put(1.04,2.17,0,1.43,.15,1.32,teal)
    for(let i=0;i<3;i++)put(1.04,2.32+i*.055,0,1.49,.056,1.47-.35*i,'#77c3b0')
    for(const s of [-1,1]){
      put(1.06,1.04,s*.587,.61,.27,.04,iron)
      put(1.06,1.1,s*.61,.44,.14,.02,'#ffc745')
    }
  }

  church()
  bridge()
  engine()
}
