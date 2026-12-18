import { lazy, Suspense, useRef, useState } from 'react'
import { Crown, Rocket, Building2, Sunrise, Feather, CircuitBoard, Blocks, Play, X } from 'lucide-react'
import SEO from '../Component/SEO'
import './games.css'

const Boards = lazy(() => import('../games/Boards'))
const Arcade = lazy(() => import('../games/Arcade'))
const titles = [
  ['Photo Shuffle','Swap two tiles at a time to rebuild a photo.',null,'#a6f4ff'],
  ['Chess for Two','Take turns with a friend on this device.',Crown,'#ffcf81'],
  ['Ion Courier','Hold to thrust, release to drift. Gather energy cells and dodge drones.',Rocket,'#60e2ff'],
  ['Midnight Skyline','Jump between rooftops. Save a second jump for wide gaps.',Building2,'#fa98ca'],
  ['Last Light','Leap over crystals for 600 m to bring daylight back to the valley.',Sunrise,'#ffae6f'],
  ['Cloud Sail','Tap to lift your glider through the storm gates.',Feather,'#85f4cc'],
  ['Circuit Vault','Collect every spark and reach the green exit in ten vaults. Avoid the sentries.',CircuitBoard,'#b69aff'],
  ['Prism Drop','Rotate falling gems. Connect four of one color to clear a cluster.',Blocks,'#ff92a1']
]
export default function Games(){
  const [id,setId]=useState(null)
  const dialog=useRef(null)
  const Game=id<2?Boards:Arcade
  return <section className="games">
    <SEO page="games"/>
    <h1>Mini <span>games</span></h1>
    <p>Pick a game to play in your browser. No sign-up needed.</p>
    <div className="shelf">{titles.map(([name,desc,Icon,color],i)=>
      <button key={name} style={{'--tone':color}} onClick={()=>{setId(i);dialog.current.showModal()}}>
        <span className="cover">{Icon?<Icon size={74} strokeWidth={1.4}/>:<img src="/studio/discover-mountain-path.webp" width="480" height="240" alt="Mountain puzzle" />}
        <b>0{i+1}</b></span>
        <strong>{name}<Play size={17}/></strong><span>{desc}</span>
      </button>)}</div>
    <dialog ref={dialog} data-lenis-prevent="" aria-labelledby="gameTitle" onClose={()=>setId(null)}>
      {id!==null && <><header><h2 id="gameTitle">{titles[id][0]}</h2><button aria-label="Close game" onClick={()=>dialog.current.close()}><X/></button></header>
      <p>{titles[id][1]}</p>
      <Suspense fallback={<p>Loading game…</p>}><Game id={id}/></Suspense></>}
    </dialog>
  </section>
}
