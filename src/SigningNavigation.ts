import { createContext, useContext } from 'react'
import { signingHref, signingPath, type StateCounter } from './signing.ts'

// Reused figures can also appear on the standalone building-block pages.
// Preserve the selected leaf or the reason for fallback across nested links.
export const SigningCounter = createContext<StateCounter | undefined>(undefined)

export function useSigningNavigation() {
  const counter = useContext(SigningCounter)
  if (counter===undefined) return
  const home=signingHref(counter)
  return {
    home,
    back:()=>{location.hash=home},
    fors:home+'/fors',
    hypertree:home+'/hypertree',
    verification:'#verification'+(signingPath(counter)==='stateless'?'/stateless':counter?'/'+counter:''),
  }
}
