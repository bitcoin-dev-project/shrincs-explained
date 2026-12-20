import type { Chapter } from './course.ts'
import { questions } from './questions.ts'
import { revealPanel, useDemo, useDisclosure } from './useDemo.ts'
import { Icon } from '../Icons.tsx'

export function CheckUnderstanding({chapter}:{chapter:Exclude<Chapter['id'],'complete'>}){
  const {ask,options,answer,why}=questions[chapter]
  const [open,toggle]=useDisclosure('show-check-'+chapter,'lr-check')
  const [choice,pick]=useDemo<number|null>('check-'+chapter,null)
  const correct=answer===choice
  return <>
    <button className="lr-open-check" aria-expanded={open} aria-controls="lr-check" onClick={toggle}>
      Quick check <Icon name={open?'minus':'plus'} size={15}/>
    </button>
    <section id="lr-check" className="lr-self-check" aria-label="Check your understanding" hidden={!open}>
      <div>
        <p id="lr-ask">{ask}</p>
        <div role="group" aria-labelledby="lr-ask">
          {options.map((label,i)=><button key={i} aria-pressed={choice===i} data-ok={answer===i}
            onClick={()=>{pick(i===choice?null:i);revealPanel('lr-check')}}>{label}</button>)}
        </div>
      </div>
      <p role="status" aria-atomic="true">{choice!==null&&<>
        <strong data-ok={correct}>{correct?'That’s right.':'Take another look.'}</strong> {why}
      </>}</p>
    </section>
  </>
}
