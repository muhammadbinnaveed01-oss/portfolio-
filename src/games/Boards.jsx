import { useState } from 'react'
import { Chess } from 'chess.js'

const order = Array.from({length:9},(_,i)=>i)
function shuffle(){
  const tiles=[...order]
  for(let i=8;i>0;i--){
    const j=Math.floor(Math.random()*i)
    ;[tiles[i],tiles[j]]=[tiles[j],tiles[i]]
  }
  return tiles
}
function Puzzle(){
  const [photo,setPhoto]=useState('/studio/discover-mountain-path.webp')
  const [tiles,arrange]=useState(shuffle)
  const [first,pick]=useState(null)
  const [count,setCount]=useState(0)
  const [error,setError]=useState('')
  const [peek,setPeek]=useState(false)
  const won=tiles.every((v,i)=>v===i)
  function reset(){arrange(shuffle());pick(null);setCount(0);setPeek(false)}
  async function upload(e){
    const file=e.target.files[0]
    if(!file)return
    e.target.value=''
    try{
      const img=await createImageBitmap(file)
      const c=document.createElement('canvas')
      c.width=c.height=900
      const size=Math.min(img.width,img.height)
      c.getContext('2d').drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,900,900)
      img.close()
      setPhoto(c.toDataURL('image/jpeg',.92));reset();setError('')
    }catch{setError('Choose a readable JPG, PNG or WebP image.')}
  }
  function swap(i){
    if(first===null)return pick(i)
    pick(null)
    if(i===first)return
    const next=[...tiles]
    next[i]=tiles[first];next[first]=tiles[i]
    arrange(next);setCount(count+1)
  }
  return <>
    <div className="controls"><label>Upload photo<input type="file" accept="image/*" onChange={upload}/></label>
    <button onClick={()=>setPeek(!peek)}>{peek?'Back':'Preview'}</button><button onClick={reset}>Shuffle</button></div>
    <p role="status">{error || (won?'Solved! ':'') + count+' swaps'}</p>
    <div className="board puzzle">{(peek?order:tiles).map((v,i)=>
      <button key={i} aria-label={'Tile '+(i+1)} disabled={peek||won} aria-pressed={first===i} onClick={()=>swap(i)}
      style={{backgroundImage:'url("'+photo+'")',backgroundPosition:(v%3*50)+'% '+Math.floor(v/3)*50+'%'}}/>)}</div>
  </>
}
const pieces={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}
function Match(){
  const [game,setGame]=useState(()=>new Chess())
  const [from,select]=useState(null)
  const [promotion,promote]=useState('q')
  const moves=from?game.moves({square:from,verbose:true}):[]
  const white=game.turn()==='w'
  const status=game.isCheckmate()?(white?'Black':'White')+' wins by checkmate':game.isDraw()?'Draw':(white?'White':'Black')+' to move'+(game.isCheck()?' · Check':'')
  function play(square,piece){
    if(game.isGameOver())return
    if(moves.some(m=>m.to===square)){
      game.move({from,to:square,promotion})
      select(null)
    }else select(piece?.color===game.turn() && square!==from?square:null)
  }
  return <>
    <p role="status">{status}</p>
    <div className="board chess">{game.board().flat().map((piece,i)=>{
      const sq='abcdefgh'[i%8]+(8-Math.floor(i/8))
      return <button key={sq} aria-label={sq+(piece?' '+piece.color+piece.type:'')} aria-pressed={sq===from}
        className={((i+Math.floor(i/8))%2?'dark ':'')+(piece?.color==='w'?'white ':'')+(moves.some(m=>m.to===sq)?'legal':'')}
        onClick={()=>play(sq,piece)}>{piece&&pieces[piece.type]}</button>
    })}</div>
    <div className="controls">Promote to <select value={promotion} aria-label="Promote to" onChange={e=>promote(e.target.value)}>
      {['Queen','Rook','Bishop','Knight'].map((n,i)=><option key={n} value={'qrbn'[i]}>{n}</option>)}</select>
      <button onClick={()=>{setGame(new Chess());select(null)}}>New match</button></div>
  </>
}
export default function Boards({id}){return id===0?<Puzzle/>:<Match/>}
