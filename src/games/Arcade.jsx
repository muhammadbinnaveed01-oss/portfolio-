import {useEffect,useRef,useState} from 'react'
import { createEngine } from './engine'

export default function Arcade({id}){
  const canvas=useRef(null)
  const control=useRef(null)
  const [status,setStatus]=useState('Start')
  const [result,setResult]=useState('')
  const directional=id>=6
  const action=['Hold to fly','Jump','Jump','Lift'][id-2]
  useEffect(()=>{
    const ctx=canvas.current.getContext('2d')
    ctx.scale(2,2)
    const bg=ctx.createLinearGradient(0,0,0,360)
    bg.addColorStop(0,'#09071b');bg.addColorStop(1,'#452660')
    let game=createEngine(id,ctx),frame,last,time=0,running=false,ended=false
    function paint(){
      ctx.fillStyle=bg;ctx.fillRect(0,0,360,360)
      ctx.fillStyle='#ddd8ff88'
      for(let i=0;i<65;i++)ctx.fillRect((i*1297)%359,(i*i*73)%337,1.5,1.5)
      game.draw()
    }
    function loop(now){
      time+=Math.min(80,now-last);last=now
      while(time>=1000/60){
        time-=1000/60
        const message=game.step()
        if(message){
          ended=true;running=false;setResult(message);setStatus('Replay');paint();return
        }
      }
      paint();frame=requestAnimationFrame(loop)
    }
    function pause(){
      if(!running)return
      running=false;cancelAnimationFrame(frame);game.input('act',false);setStatus('Resume')
    }
    function send(key,down){
      if(key==='toggle'){
        if(running)return pause()
        if(ended){game=createEngine(id,ctx);ended=false;time=0;setResult('')}
        last=performance.now();running=true;setStatus('Pause');frame=requestAnimationFrame(loop)
      }else if(running)game.input(key,down)
    }
    function keyboard(e){
      const k=directional?({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'})[e.code]:e.code==='Space'?'act':null
      if(!k)return
      e.preventDefault()
      if(!directional&&e.repeat)return
      if(!running&&e.type==='keydown'&&!e.repeat&&!ended)send('toggle')
      send(k,e.type==='keydown')
    }
    control.current=send;paint()
    window.addEventListener('keydown',keyboard)
    window.addEventListener('keyup',keyboard)
    window.addEventListener('blur',pause)
    return ()=>{
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown',keyboard)
      window.removeEventListener('keyup',keyboard)
      window.removeEventListener('blur',pause)
      ctx.resetTransform()
    }
  },[id,directional])
  function press(e){
    const key=e.currentTarget.dataset.key
    if(!key)return
    if(e.type==='click'){
      if(!e.detail){control.current(key,true);control.current(key,false)}
      return
    }
    if(e.type==='pointerdown')e.currentTarget.setPointerCapture(e.pointerId)
    control.current(key,e.type==='pointerdown')
  }
  const pad={onPointerDown:press,onPointerUp:press,onPointerCancel:press,onClick:press}
  return <>
    <canvas ref={canvas} width="720" height="720" aria-label="Game board" data-key={directional?undefined:'act'} {...pad}/>
    <p role="status">{result||(id===7?'← → Move · ↑ Rotate · ↓ Drop':directional?'Use arrow keys or tap a direction.':'Space or touch · '+action)}</p>
    <div className="controls">
      <button onClick={()=>control.current('toggle')}>{status}</button>
      {directional?['left','up','down','right'].map((k,i)=><button key={k} aria-label={k} data-key={k} {...pad}>{'←↑↓→'[i]}</button>):<button data-key="act" {...pad}>{action}</button>}
    </div>
  </>
}
