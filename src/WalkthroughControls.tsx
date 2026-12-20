import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import './walkthroughControls.css'

// One preference for this tab. Each diagram still owns its own step, speed
// and playing state, including when the reader goes inside a tree or a chain.
type Mode={
  guided:boolean
  setGuided:(value:boolean)=>void
  close:(keyboard:boolean)=>void
  nestedPause:RefObject<(()=>void)|null>
}
const ModeContext=createContext<Mode | null>(null)
export function WalkthroughProvider({children}:{children:ReactNode}) {
  const [guided,setGuided]=useState(false)
  const nestedPause=useRef<(()=>void)|null>(null)
  function close(keyboard:boolean) {
    setGuided(false)
    document.querySelector<HTMLElement>('.walk-toggle')?.focus({preventScroll:!keyboard})
  }
  return <ModeContext.Provider value={{guided,setGuided,close,nestedPause}}>{children}</ModeContext.Provider>
}

export function useWalkthrough() {
  const mode=useContext(ModeContext)
  if (!mode) throw new Error('Missing walkthrough provider')
  return mode
}

// In FXMSS and the message lesson the active player is below the header.
// Pause it when browsing lessons without hiding the controls or resetting it.
export function usePauseOnBrowse(playing:boolean,pause:()=>void) {
  const {nestedPause}=useWalkthrough()
  useLayoutEffect(()=>{
    if(!playing)return
    nestedPause.current=pause
    return ()=>{ if(nestedPause.current===pause)nestedPause.current=null }
  },[playing,pause,nestedPause])
}

export function WalkthroughButton() {
  const {guided,setGuided}=useWalkthrough()
  function toggle(keyboard:boolean) {
    setGuided(!guided)
    if (guided) return
    // Bring the controls within reach, even on a tall combined diagram.
    requestAnimationFrame(()=>{
      const bar=document.getElementById('walkthrough-controls')
      if (!bar || bar.hidden) return
      if (keyboard) {
        const current=bar.querySelector<HTMLElement>('[aria-current="step"]')
        const play=bar.querySelector<HTMLElement>('.trace-play')
        const target=current ?? play
        target?.focus({preventScroll:true})
      }
      bar.scrollIntoView({block:'nearest'})
    })
  }
  return <button type="button" className="walk-toggle" aria-controls="walkthrough-controls" aria-expanded={guided}
    aria-label="Walkthrough steps" title={guided?'Hide walkthrough controls':'Explore step by step or play the animation'}
    onClick={e=>toggle(e.detail===0)}>
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="4" cy="5" r="2"/><circle cx="16" cy="15" r="2"/>
      <path d="M6 5h8.5a2.5 2.5 0 0 1 0 5h-9a2.5 2.5 0 0 0 0 5H14"/>
    </svg>
    <span>Steps</span>
  </button>
}
