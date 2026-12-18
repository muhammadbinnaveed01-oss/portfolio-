import {test,expect} from 'vitest'
import {clearGroups,vault,createEngine} from '../games/engine'

test('all ten vaults have reachable sparks and an exit',()=>{
  for(let i=1;i<=10;i++){
    const {open,sparks}=vault(i)
    const seen=new Set([0])
    for(const pos of seen){
      const x=pos%11,y=Math.floor(pos/11)
      for(const [a,b] of [[x+1,y],[x-1,y],[x,y-1],[x,y+1]]){
        if(open(a,b))seen.add(b*11+a)
      }
    }
    for(const pos of [...sparks,120])expect(seen.has(pos)).toBe(true)
  }
})
test('gems connect by edges and settle after a match',()=>{
  const board=Array(84).fill(0)
  for(const i of [77,78,79,80,76])board[i]=1
  board[70]=3
  expect(clearGroups(board)).toBe(4)
  expect(board[77]).toBe(3)
  expect(board[83]).toBe(1)
})
test('the valley story can be completed by timed jumps',()=>{
  let x=500
  const ctx={beginPath(){},roundRect(){},fill(){},fillText(s,a){if(s==='♦'&&a>60)x=Math.min(a,x)}}
  const game=createEngine(4,ctx)
  for(let i=0;i<5000;i++){
    x=500;game.draw()
    if(x<110)game.input('act',true)
    const result=game.step()
    if(result){expect(result).toContain('sunrise');return}
  }
  throw Error('No ending')
})
