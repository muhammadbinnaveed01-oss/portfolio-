const colors=['#65ebfa','#ff829e','#ffd275','#ab93ff']
const rand=n=>Math.floor(Math.random()*n)
function brush(ctx){
  function box(x,y,w,h,color,r=4){
    ctx.fillStyle=color
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
  }
  function dot(x,y,r,color){box(x-r,y-r,r*2,r*2,color,r)}
  function label(text,x,y,size=16,color='white'){
    ctx.fillStyle=color;ctx.font='bold '+size+'px system-ui';ctx.textAlign='center';ctx.fillText(text,x,y)
  }
  return {box,dot,label}
}

function journey(id,{box,dot,label}){
  const jet=id===2, city=id===3, dawn=id===4, wind=id===5
  const runner=city||dawn
  const accent=colors[id-2]
  let y=runner?298:180, velocity=0, jumps=0, distance=0, cells=0, held=false
  const obstacles=[]
  let roofs=[{x:-10,w:330,h:310}]
  let delay=60
  function input(key,down){
    if(key!=='act')return
    held=down
    if(!down)return
    if(wind)velocity=-4.7
    if(runner&&jumps<(city?2:1)){velocity=-7.7;jumps++}
  }
  function step(){
    const speed=2+Math.min(1.6,distance/400)
    distance+=speed/12
    if(dawn&&distance>=600)return 'At sunrise, the last crystal lit the valley. The village woke to its first morning in a hundred years.'
    velocity=Math.min(7,velocity+(runner?.36:jet&&held?-.23:wind?.19:.14))
    velocity=Math.max(-6.8,velocity)
    const prev=y
    y+=velocity
    if(city){
      roofs.forEach(r=>r.x-=speed)
      roofs=roofs.filter(r=>r.x+r.w>0)
      const last=roofs.at(-1)
      if(last.x+last.w<380)roofs.push({x:last.x+last.w+52+rand(46),w:115+rand(100),h:275+rand(56)})
    }
    if(runner){
      for(const r of roofs){
        if(70>=r.x&&50<=r.x+r.w&&prev+12<=r.h&&y+12>=r.h){
          y=r.h-12;velocity=0;jumps=0
        }
      }
    }
    if(y>374||y<10)return 'Journey ended at '+Math.floor(distance)+' m'
    if(!city && --delay<=0){
      obstacles.push({x:385,y:dawn?292:72+rand(216),cell:jet&&rand(3)===0})
      delay=dawn?85+rand(40):wind?104:61
    }
    for(const o of obstacles){
      o.x-=speed
      if(Math.abs(o.x-60)>20)continue
      const dy=Math.abs(o.y-y)
      if(o.cell&&dy<23){cells++;o.x=-60}
      else if(!o.cell&&(wind?dy>60:dy<26))return 'Run ended · '+Math.floor(distance)+' m'+(jet?' · '+cells+' cells':'')
    }
    if(obstacles[0]?.x < -30)obstacles.shift()
  }
  function draw(){
    dot(274,dawn?239-distance*.27:81,39,accent+'99')
    for(let i=0;i<18;i++){
      const x=((i*33-distance*1.7)%594+594)%594-40
      const h=50+(i*73)%136
      box(x,360-h,32,h,'#292248')
      for(let j=0;j<h-14;j+=17)box(x+7,370-h+j,5,4,accent+'55')
    }
    if(runner)for(const r of roofs){
      box(r.x,r.h,r.w,90,'#15102c');box(r.x,r.h,r.w,4,accent)
    }
    for(const o of obstacles){
      if(wind){
        box(o.x-11,-10,22,o.y-60,accent);box(o.x-11,o.y+70,22,300,accent)
      }else if(o.cell){dot(o.x,o.y,10,colors[2]);label('+',o.x,o.y+5,16,'#161022')}
      else if(dawn)label('♦',o.x,o.y+16,42,colors[1])
      else {box(o.x-15,o.y-11,30,22,colors[1],9);box(o.x-9,o.y-4,18,6,'#261123')}
    }
    if(jet&&held)box(49,y+5,7,24,colors[2])
    if(wind)label('➤',44,y+6,27,accent)
    box(48,y-12,24,24,accent,9);box(56,y-6,17,10,'#151633');dot(67,y-1,2,'white')
    label(Math.floor(distance)+(dawn?' / 600 m':' m')+(jet?' · '+cells+' cells':''),180,26)
  }
  return {input,step,draw}
}

// Odd rows and columns form a connected network. Every gate opens onto a corridor.
export function vault(level){
  const open=(x,y)=>x>=0&&x<11&&y>=0&&y<11&&(!(x%2&&y%2)||(x*3+y+level)%5===0)
  const sparks=new Set()
  const corridors=Array.from({length:119},(_,i)=>i+1)
    .filter(pos=>open(pos%11,Math.floor(pos/11)))
  for(let i=0;i<5+level;i++)sparks.add(corridors[(i*13+level*7)%corridors.length])
  return {open,sparks}
}
function maze({box,dot,label}){
  let level=1,x=0,y=0,t=0
  let map=vault(level)
  function input(k,down){
    if(!down)return
    const nx=x+Number(k==='right')-Number(k==='left'),ny=y+Number(k==='down')-Number(k==='up')
    if(map.open(nx,ny)){x=nx;y=ny;map.sparks.delete(y*11+x)}
  }
  function guards(){
    return Array.from({length:1+Math.floor(level/3)},(_,i)=>{
      const pos=Math.abs(10-((Math.floor(t/(32-level))+i*5)%20))
      return i%2?[2+i*2,pos]:[pos,2+i*2]
    })
  }
  function step(){
    t++
    if(guards().some(([a,b])=>a===x&&b===y)){x=y=0}
    if(x===10&&y===10&&!map.sparks.size){
      if(level===10)return 'All ten vaults restored!'
      map=vault(++level);x=y=t=0
    }
  }
  function draw(){
    label('Vault '+level+' / 10 · '+map.sparks.size+' sparks left',180,22)
    for(let j=0;j<11;j++)for(let i=0;i<11;i++){
      box(27+i*28,35+j*28,26,26,map.open(i,j)?'#201837':'#7552ae')
      if(map.sparks.has(j*11+i))dot(40+i*28,48+j*28,5,colors[2])
    }
    box(310,318,20,20,map.sparks.size?'#697082':'#4ef998')
    guards().forEach(([i,j])=>label('✦',40+i*28,55+j*28,22,colors[1]))
    dot(40+x*28,48+y*28,10,colors[0])
  }
  return {input,step,draw}
}

export function clearGroups(board){
  const seen=new Set(),remove=[]
  for(let i=0;i<84;i++){
    if(!board[i]||seen.has(i))continue
    const group=[i];seen.add(i)
    for(const j of group){
      for(const n of [j-7,j+7,j%7?j-1:-1,j%7<6?j+1:-1]){
        if(board[n]===board[i]&&!seen.has(n)){seen.add(n);group.push(n)}
      }
    }
    if(group.length>=4)remove.push(...group)
  }
  for(const i of remove)board[i]=0
  for(let x=0;x<7;x++){
    let write=11
    for(let y=11;y>=0;y--)if(board[7*y+x])board[7*write--+x]=board[7*y+x]
    while(write>=0)board[7*write--+x]=0
  }
  return remove.length
}
function prism({box,label}){
  const board=Array(84).fill(0)
  let x,y,dir,pair,score=0,t=0,end
  function spawn(){x=3;y=0;dir=0;pair=[1+rand(4),1+rand(4)]}
  spawn()
  function points(a=x,b=y,d=dir){return [[a,b],[a+[1,0,-1,0][d],b+[0,1,0,-1][d]]]}
  function fits(...args){return points(...args).every(([i,j])=>i>=0&&i<7&&j>=0&&j<12&&!board[i+j*7])}
  function drop(){
    if(fits(x,y+1)){y++;return}
    points().forEach(([i,j],n)=>board[i+j*7]=pair[n])
    // Settle unsupported halves before scoring a horizontal pair.
    if(dir%2===0){
      for(const [i,j] of points()){
        let row=j
        while(row<11&&!board[i+(row+1)*7])row++
        if(row!==j){board[i+row*7]=board[i+j*7];board[i+j*7]=0}
      }
    }
    let cleared
    do{cleared=clearGroups(board);score+=cleared}while(cleared)
    spawn()
    if(!fits())end='Board full · '+score+' gems cleared'
  }
  function input(k,down){
    if(!down||end)return
    const dx=k==='left'?-1:k==='right'?1:0
    if(dx&&fits(x+dx,y))x+=dx
    if(k==='up'&&fits(x,y,(dir+1)%4))dir=(dir+1)%4
    if(k==='down')drop()
  }
  function draw(){
    label(score+' gems cleared',180,25)
    function gem(i,j,v){
      box(90+i*26,38+j*26,24,24,v?colors[v-1]:'#252039',7)
      if(v)box(95+i*26,42+j*26,10,3,'#ffffff99')
    }
    board.forEach((v,i)=>gem(i%7,Math.floor(i/7),v))
    points().forEach(([i,j],n)=>gem(i,j,pair[n]))
  }
  return {input,draw,step(){if(!end&&++t%36===0)drop();return end}}
}
export function createEngine(id,ctx){
  const tools=brush(ctx)
  return id===6?maze(tools):id===7?prism(tools):journey(id,tools)
}
