import { FamilyButton, FunctionFamilies } from './FunctionFamilies.tsx'
import { addressedFunction } from './hashFamilies.ts'
import { useCodeInput } from './CodeScope.tsx'
import { DetailName, Name, useBipNames } from './BipNames.tsx'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { AddressView, type AddressKind } from './AddressView.tsx'
import { Icon } from './Icons.tsx'
import { FormulaLink, useFormulaDisclosure, type FormulaChoice } from './FormulaLink.tsx'
import { hex, sha256 } from './wots.ts'
import './hashFlow.css'

// Use the diagram's names in the same order as the two inputs to H.
export function pathLabels(height: number, leaf: number, siblingFirst: boolean): [string,string] {
  const child = height === 1 ? 'Leaf ' + leaf : 'H' + (height - 1)
  const sibling = 'S' + height
  return siblingFirst ? [sibling,child] : [child,sibling]
}

type Topic = {
  label: string
  symbol?: string
  preview?: string
  meta: string
  content: ReactNode
}

// A diagram can expose the same input twice, as a node and as a term
// in the equation. Both controls can then open or close one explanation.
export const HashChoice=createContext<FormulaChoice|undefined>(undefined)

type HashProps = {
  initialTopic?: number
  parts: Uint8Array[]
  address: Topic & {kind:AddressKind}
  input: Topic
  method: { name: ReactNode, message: string, operand?: string, explanation: string, digest?: string }
  result: string
  caption: string
  notice?: ReactNode
}

export function addressTopic(bytes: Uint8Array, kind: AddressKind, preview: string): HashProps['address'] {
  return {
    kind, label: 'Address', symbol:'ADRS', preview, meta: kind + (bytes.length === 10 ? ' · 10-byte prefix' : ' · 22 bytes'),
    content: <AddressView bytes={bytes} kind={kind} />,
  }
}

// Chain steps retain the full digest. Other operations store only the
// first half, so recover the rest from the same inputs on demand.
function DigestSplit({ parts, digest }: { parts: Uint8Array[], digest?: string }) {
  const [computed, setComputed] = useState<string | null>()
  useEffect(() => {
    if (digest) return
    let active = true
    sha256(...parts).then(bytes => { if (active) setComputed(hex(bytes)) },
      () => { if (active) setComputed(null) })
    return () => { active = false }
  }, [digest, parts])
  const full = digest ?? computed
  if (full === null) return <p>Couldn’t load the full digest.</p>
  if (!full) return null
  return <dl className="digest-split">
    <dt>Keep</dt><dd><code>{full.slice(0, 32)}</code></dd>
    <dt>Discard</dt><dd><s><code>{full.slice(32)}</code></s></dd>
  </dl>
}

// The first two inputs are always the padded public seed and the address.
// The final operand groups the remaining bytes in their actual hashing order.
export function HashFlow({ parts, address, input, method, result, caption, notice, initialTopic }: HashProps) {
  const {bip}=useBipNames()
  const choice=useContext(HashChoice)
  const {id, selected, disclosure: control, onKeyDown} = useFormulaDisclosure('hash/'+address.kind+'/'+(initialTopic??''),initialTopic ?? null,choice)
  useCodeInput(selected===0||(selected!==null&&selected>=3)?'hash':undefined)
  const publicSeed: Topic = {
    label: 'Public seed', symbol:'pk_seed', preview: '16 B + padding', meta: '16 bytes',
    content: <>
      <p>The signer and verifier share this value. It stays the same for every chain and step. Both add 48 zero bytes after it.</p>
      <code>{hex(parts[0].slice(0, 16))}</code>
    </>,
  }
  const padding: Topic = {
    label: 'Padding', meta:'48 zero bytes',
    content: <>
      <p>Append 48 zero bytes to the 16-byte public seed to fill one 64-byte SHA-256 block.</p>
      <code>{hex(parts[0].slice(16))}</code>
    </>,
  }
  const operation=addressedFunction(address.kind,parts.length-2)
  const hash: Topic = {
    label: 'SHA-256', meta: parts.reduce((sum, part) => sum + part.length, 0) + ' bytes in · 16 kept',
    content: <>
      <p>∥ joins the bytes from left to right. {method.explanation}</p>
      <code className="hash-formula">{method.name}<br />
        = SHA-256(pk_seed ∥ zeros(48) ∥ {parts[1].length === 10 ? 'ADRS.serialize()[:10]' : 'ADRS.serialize()'} ∥ {method.message})[:16]</code>
      <DigestSplit key={result} parts={parts} digest={method.digest} />
    </>,
  }
  const cutoff: Topic = {
    label: 'Keep the first 16 bytes', meta:'32 bytes → 16 bytes',
    content: <>
      <p><code>[:16]</code> selects bytes 0 through 15 of the SHA-256 digest.</p>
      <DigestSplit key={result} parts={parts} digest={method.digest} />
    </>,
  }
  const output: Topic = {
    label: caption, meta: '16 bytes', content: <code>{result}</code>,
  }
  const inputs = [publicSeed, address, input, hash, padding, cutoff, output]
  const comparing = selected === inputs.length
  const familyControl = control(inputs.length)
  const active = selected === null || comparing ? null : inputs[selected]
  function disclosure(index: number) {
    const topic = inputs[index]
    return {
      'aria-label': topic === output ? caption + ', 16-byte result' : topic.symbol ? topic.label+', '+topic.symbol : topic.label,
      'data-key-term': comparing && (operation==='PRF'?index===2:index===1) || undefined,
      ...control(index),
    }
  }
  function term(topic: Topic) {
    if (topic.symbol && !topic.symbol.startsWith('M_')) return <Name bip={bip} symbol={topic.symbol} label={topic.label} />
    return method.operand ?? topic.label
  }
  return <div className="hash-flow" onKeyDown={onKeyDown}>
    <FamilyButton name={operation} open={comparing} controls={id} toggle={familyControl.onClick}/>
    {notice}
    <div className="hf-operation" data-linked={comparing||!!active}>
      <div className="formula-expression hf-equation">
        <span className="hf-function"><button type="button" className="fn-symbol" {...familyControl}
          title={'Compare '+operation+' with other functions'}>{operation}</button> =</span>
        <span><button type="button" {...disclosure(3)}>SHA-256</button>(</span>
        <span className="hf-operand"><button type="button" {...disclosure(0)} title={publicSeed.preview}>{term(publicSeed)}</button></span>
        <span className="hf-operand"><span className="hf-join" title="Concatenate the bytes">∥</span><button type="button" {...disclosure(4)}>zeros(48)</button></span>
        <span className="hf-operand"><span className="hf-join" title="Concatenate the bytes">∥</span><button type="button" {...disclosure(1)} title={address.preview}>{term(address)}{parts[1].length===10?'[:10]':''}</button></span>
        <span className="hf-tail">
          <span className="hf-operand"><span className="hf-join" title="Concatenate the bytes">∥</span><button type="button" {...disclosure(2)} title={input.preview}>{term(input)}</button>)<button type="button"
            {...disclosure(5)}>[:16]</button></span>
          <span className="hf-result">
            <span aria-hidden="true">→</span>
            <button type="button" {...disclosure(6)}>
              {caption}<Icon name={active === output ? 'minus' : 'plus'} size={14}/>
            </button>
          </span>
        </span>
      </div>
      <FormulaLink target={selected ?? undefined}/>
    </div>
    <div id={id} className="hash-explanation" hidden={!active&&!comparing} aria-live={comparing?undefined:'polite'} aria-atomic="true">
      {comparing ? <FunctionFamilies key={operation} name={operation}/> : active === output ? <div className="hf-bytes">
        <span>{output.meta}</span>{output.content}
      </div> : active && <>
        <div className="topic-title">
          <h3>{active.symbol ? <DetailName label={active.label} symbol={active.symbol}/> : active.label}</h3>
          <span>{active.meta}</span>
        </div>
        {active.content}
      </>}
    </div>
  </div>
}
