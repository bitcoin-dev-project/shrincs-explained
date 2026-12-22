import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon } from './Icons.tsx'
import { BipCode } from './BipCode.tsx'
import { useMessageFamily } from './FunctionFamilies.tsx'
import { byteSize } from './signing.ts'
import type { FlowFormula, FlowTerm } from './signingTerms.ts'

export function previewNode<T extends string>(preview:((id?:T)=>void)|undefined,id:T){
  if(!preview)return
  return {
    onPointerMove:(e:React.PointerEvent)=>{if(e.pointerType==='mouse')preview(id)},
    onPointerLeave:()=>preview(),
    onFocus:(e:React.FocusEvent)=>{if(e.target.matches(':focus-visible'))preview(id)},
    onBlur:()=>preview()
  }
}

// Each column is one actual byte, with its high bit at the top.
export function HashPrint({value}:{value:string}){
  const width=value.length/2
  const paths=['','']
  for(let x=0;x<width;x++){
    const byte=parseInt(value.slice(x*2,x*2+2),16)
    for(let y=0;y<8;y++)paths[(byte>>(7-y))&1]+='M'+x+' '+y+'h.75v.75h-.75Z'
  }
  return <svg viewBox={'0 0 '+width+' 8'} preserveAspectRatio={width===1?"none":undefined} aria-hidden="true" className="sn-print">
    <path d={paths[0]}/><path d={paths[1]}/>
  </svg>
}

export function Hex({value}:{value:string}){
  return <code>{value?value.match(/.{1,8}/g)?.join(' '):'Empty'}</code>
}
function Bytes({values}:{values:{name:string,bytes:string}[]}){
  return <div className="sn-bytes" role="group" aria-label="Teaching values in hexadecimal">
    {values.map(({name,bytes},i)=><div key={i}>
      <span>{name}</span><small>{byteSize(bytes.length/2)}</small><Hex value={bytes}/>
    </div>)}
  </div>
}

// Tab enters a strip once. Arrow keys move within it and Enter selects
// the focused value, even when the strip wraps to a second line.
export function withinStrip(e:KeyboardEvent<HTMLDivElement>){
  if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||!(e.target instanceof HTMLButtonElement))return
  const row=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'))
  const i=row.indexOf(e.target)
  const n={Home:0,End:row.length-1,ArrowRight:i+1,ArrowLeft:i-1}[e.key]
  if(n===undefined||i<0)return
  e.preventDefault()
  row[Math.max(0,Math.min(row.length-1,n))]?.focus()
}

type Props<T extends string>={
  title:string, formula:FlowFormula<T>, selection:string, playing:boolean, pause:()=>void,
  preview:(id?:T)=>void, navigation:ReactNode, actions:(part:FlowTerm<T>)=>ReactNode,
  tools:ReactNode, bytes?:ReactNode|false, children:ReactNode
}

// Keep both sides of the same signature on one interaction model. The lesson
// owns the proof and navigation. This panel only exposes the selected inputs.
export function FlowReadout<T extends string>({title,formula,selection:key,playing,pause,preview,
  navigation,actions,tools,bytes,children}:Props<T>){
  const family=useMessageFamily(formula.family)
  const target=bytes===false
  const [expanded,show]=useState(false)
  const [chosen,select]=useState<{key:string,index:number}>()
  const at=chosen?.key===key?chosen.index:-1
  const active=formula.equation[at]
  const part=typeof active==='string'?undefined:active
  const panel=useRef<HTMLDivElement>(null)
  function toggle(i:number){
    pause()
    family.close()
    select(i===at?undefined:{key,index:i})
    if(i!==at)requestAnimationFrame(()=>panel.current?.querySelector('.sn-argument')?.scrollIntoView({block:'nearest'}))
  }
  function operand(p:FlowTerm<T>,i:number){
    return <button key={i} type="button" aria-pressed={i===at} onClick={()=>toggle(i)} title={p.label} data-key-term={family.highlight(p.name)}
      {...p.node?previewNode(preview,p.node):{}}>{p.name}</button>
  }
  return <section className="kf-readout sn-readout" id="sn-calculation" aria-label={title+" calculation"}
    onKeyDown={e=>{
      if(e.key!=='Escape'||e.defaultPrevented)return
      if(part){select(undefined);preview();e.preventDefault()}
      else if(expanded&&!target){
        e.currentTarget.querySelector<HTMLButtonElement>('.kf-bytes-toggle')?.focus({preventScroll:true})
        show(false)
        e.preventDefault()
      }
    }}>
    <div ref={panel} className="kf-meaning" tabIndex={-1}>
      <p aria-live={playing?'off':'polite'} aria-atomic="true">{formula.note}</p>
      <div className="sn-nav" role="group" aria-label={title+" steps"}>
        {navigation}
      </div>
      <div className="kf-equation sn-equation">
        <b>{formula.lhs}</b><span className="kf-equal">=</span>
        {formula.equation.map((piece,i)=>typeof piece==='string'
          ?<span key={i}>{piece}</span>:operand(piece,i))}
      </div>
      {part&&!family.open&&<div className="sn-argument">
        <span><b>{part.label}</b> {part.why}</span>
        {!!part.bytes&&part.bytes.length<=136&&<Hex value={part.bytes}/>}
        {actions(part)}
      </div>}
    </div>
    {children}
    <div className="kf-more sn-tools">
      {!target&&<button className="kf-bytes-toggle" aria-expanded={expanded} aria-controls="sn-bytes" onClick={()=>{
        pause();show(!expanded)
        if(!expanded)requestAnimationFrame(()=>document.getElementById('sn-bytes')?.firstElementChild?.scrollIntoView({block:'nearest'}))
      }}>{expanded?'Hide bytes':'Show bytes'} <Icon name={expanded?'minus':'plus'} size={14}/></button>}
      <BipCode steps={formula.steps} pause={pause}/>
      {family.trigger}
      {family.panel}
      {tools}
      <div id="sn-bytes" hidden={!expanded||target}>
        {expanded&&!target&&(bytes??<Bytes values={formula.values}/>)}
      </div>
    </div>
  </section>
}
