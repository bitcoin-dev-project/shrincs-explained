import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { exampleSelection, exampleUrl } from '../src/exampleRoute.ts'
import { createStatefulExample, hex } from '../src/wots.ts'
import { createFxmssExamples, keySlot } from '../src/fxmss.ts'
import { fxSketch } from '../src/fxSketch.ts'
import { keyLayout, publicKeyFields } from '../src/generationPlan.ts'
import { callAt, evaluate, start, type Location } from '../src/hashLesson.ts'
import { locate } from '../src/addressNavigation.ts'
import { nextHash, pathHeight } from '../src/addressFlow.ts'
import { loadHypertree } from '../src/hyperPath.ts'
import { signingSamples, signingHref, signingLocation } from '../src/signing.ts'
import { signFormula } from '../src/signingEquations.ts'
import { verificationExamples, receivedSignature } from '../src/verification.ts'
import { verifyExample } from '../src/walkthrough.ts'
import { verificationHref, verificationLocation } from '../src/VerificationNavigation.ts'
import { verificationData, verificationPlan } from '../src/verificationFlow.ts'
import { verifyFormula } from '../src/verificationEquations.ts'

// SHA-256 of the complete reference signatures, in state counter order 0–7
// then None. Generated independently with the bundled BIP Python reference,
// seed 00..1f || zeros(16), structures 0103 / 0007, "Meet at 5", ctx=b'',
// opt_rand=None. Keeping the hashes avoids storing 16 more signatures.
const reference={
  balanced: {
    pk:'000000000000000000000000000000001d635d2a1d62252684e1b21dd3768137598d5c683766b6c209faaf5ca6f6fc96',
    hashes:[
      '700e429d4d311e86694c2b13a787793058f84d5f82fb998e9086014cb74789cb',
      'd7482c04af481026ade2c547e8b19fc2914d0a6395ef0b279cf3d04a3d4d75a4',
      '08edcd63d36f96d208b50ec5ba99d5fd4621dcbafddffbcbdf03aff628550ec2',
      'bcefde2ceb6d598cfd1e532ec8c80464ea6fcd556b0f52e69ea72f14d31fc450',
      '4cbffe3f2d4ac33c33c92684c6a5231e4037dd36580fe7466acaa4a437b73c62',
      'a449fd8ddd3ed819d39fcbec14bd01813a752e6752e457b175adc6887db2418a',
      '3ccbd9cef85d0ac2bd2ee580d61d60357fdea6932910ea8e6800c53245bc7d44',
      '6ab6a563dce1715bfd329475e26922c62153fb0a4a0e9731d7c9bf019c8e1219',
      'e379975d0185b322261e20870cbc696ede67cefe1b34ff437469edc9980e2bf6',
    ],
  },
  unbalanced: {
    pk:'000000000000000000000000000000001d635d2a1d62252684e1b21dd376813785936c54f19866cc0e4c06f2c8643976',
    hashes:[
      '390127f9a4fc610809115d4ed45cfdb1500e0f02bd4a270c9a1112a049c92715',
      '1079540ba33cb4ae2e2961d7ac52b01eccb84ce9931d515db000f4182a358323',
      '818e837de8b8c0b9d2a7d9e6d603265a0dc1c0218acdb70a7bbd59d46da89ec1',
      '0a9e9bb6498fda5ac3ac9c95ef33b8b0afc9cce09f4cf0bb4ff94f88e2ec29eb',
      'bbc08f637463b863157ce6dc71ad460e72a3113abd4c0890961d764d98bb3193',
      '1dcf8116341ac08ffbf11172d4965eff4aa6e1ecf43fff41702a9bbe74aa7349',
      '3ad1dd38c39ddb27bd51374e2c9290880721c18f776b00e3ab6f4ea99d551155',
      'c6414c23c334376a482a4047d43aab7b6b372ea2ddc9a5e601d25dc76e2dbe7e',
      '338c4bf9385f04d33a7cd40208bbe58d809085ce7f5bd78adec1aa28de47c7a3',
    ],
  },
}

const {example,chains}=await createStatefulExample()
const trees=await createFxmssExamples(example,chains)
const sha=(sig:Uint8Array)=>createHash('sha256').update(sig).digest('hex')

for(const shape of ['balanced','unbalanced'] as const) {
  const tree=trees[shape]
  const layout=keyLayout(tree)
  const samples=await signingSamples(tree,loadHypertree(tree))
  const verify=verificationExamples(tree)

  test(shape+' • all nine signatures agree with the BIP and reconstruct the roots',async()=>{
    assert.equal(layout.public.hex,reference[shape].pk)
    assert.deepEqual([...samples.stateful,samples.stateless].map(s=>sha(s.bytes)),reference[shape].hashes)
    const sl=samples.stateless
    assert.equal(sl.inputs.bound,'0000'+tree.root.digest+sl.inputs.message)
    assert.equal(sl.inputs.digest,sl.data.original.digest)
    assert.equal(sl.data.keys.at(-1)!.publicKey,hex(sl.data.original.proof.layers.at(-1)!.path[0]))
    for (const signer of samples.stateful) {
      const {slot,proof,inputs,bytes,chains}=signer
      assert.equal(chains,proof.chains)
      assert.equal(chains.digest,inputs.digest)
      assert.equal(chains.publicKey,proof.leaf.digest)
      const {stateful,stateless}=await verify(slot,'none')
      assert.equal(stateful.valid,true)
      assert.equal(stateless.valid,true)
      assert.equal(stateful.digest,inputs.digest)
      assert.equal(stateful.proof.root,tree.root.digest)
      // Verification has only the public key and signature, without a
      // counter or a secret-key structure field.
      const received=await verifyExample(publicKeyFields(tree),bytes,'none')
      assert.equal(received.valid,true)
      assert.equal(received.proof.root,stateful.proof.root)
      assert.deepEqual(receivedSignature(stateful).bytes,bytes)
      assert.deepEqual(receivedSignature(stateless).bytes,sl.bytes)
      assert.ok(stateful.proof.kind==='stateful'&&stateful.proof.chains)
      assert.equal(stateful.proof.slot,slot)
      assert.equal(stateful.proof.chains.keyIndex,proof.leaf.index)
      assert.deepEqual(stateful.proof.hashes,proof.hashes)
      assert.deepEqual(stateful.proof.positions,chains.rows.map(r=>r.start))
      for(const edit of ['message','signature'] as const){
        const changed=await verify(slot,edit)
        assert.equal(changed.stateful.valid,false)
        assert.equal(changed.stateless.valid,false)
      }
    }
  })

  test(shape+' • the diagram, equations, packet targets and address links agree at every level',async()=>{
    for(const sample of samples.stateful) {
      const {slot,proof}=sample
      const sketch=fxSketch(shape,slot)
      assert.equal(keySlot(shape,proof.leaf.depth,proof.leaf.index),slot)
      const trace=(await verify(slot,'none')).stateful
      const data=verificationData(tree,trace)
      const levels=verificationPlan(trace).filter(s=>s.focus==='second')
      assert.equal(levels.length,proof.siblings.length)
      assert.equal(sketch.depth,proof.siblings.length)
      const leaf:Location={...start,slot,shape,node:'tips'}
      assert.equal(pathHeight(leaf),proof.siblings.length)
      for (const node of ['chain','tips','grind'] as const) {
        const at:Location={...leaf,node,scene:node==='grind'?'message-sf':'wots-c'}
        const original=callAt(samples,at)
        const found=locate(samples,original.terms[2].bytes)
        assert.ok(found.matched)
        assert.equal(found.at.slot,slot)
        assert.equal(callAt(samples,found.at).result,original.result)
      }
      let current=leaf
      for(const [i,sibling] of proof.siblings.entries()){
        const target=sketch.siblings[i]
        assert.deepEqual([target.depth,target.index,target.sibling],[sibling.depth,sibling.index,i])
        const link=nextHash(samples,current)!
        assert.equal(link.operand,3+(proof.path[i].index&1))
        current=link.to
        const call=callAt(samples,current)
        assert.equal(call.result,proof.hashes[i+1])
        assert.equal((await evaluate(call)).slice(0,32),call.result)
        const found=locate(samples,call.terms[2].bytes,slot)
        assert.ok(found.matched)
        assert.deepEqual([found.at.slot,found.at.height],[slot,i+1])
        const args={focus:'second' as const,first:1,second:i}
        const sign=signFormula({...args,sample,counter:slot,secret:layout.secret})
        assert.equal(sign.values[0].bytes,sibling.digest)
        const read=verifyFormula({...args,data})
        assert.ok(read.values.some(t=>t.bytes===call.result))
        const href=signingHref(slot,'fxmss',i)
        assert.equal(signingLocation(href,shape)?.value,i)
        const route={slot,path:'stateful',edit:'signature',view:'fxmss',value:i} as const
        assert.deepEqual(verificationLocation(verificationHref(route),shape),route)
      }
      assert.equal(nextHash(samples,current),undefined)
      assert.equal(signingLocation(signingHref(slot,'fxmss',sketch.depth),shape),undefined)
    }
  })
}

test('shareable links keep shape and signing order across pages, including the old FXMSS route',()=>{
  const base='http://127.0.0.1:5173/'
  const selected={shape:'unbalanced',slot:6} as const
  assert.deepEqual(exampleSelection(new URL(base+'#fxmss/6/unbalanced')),selected)
  for(const hash of ['#key-generation','#adrs','#wots-tw','#fxmss/0','#wots-c/0','#signing/0',
    '#verification/0/signature/fxmss/value/6','#signing/stateless','#verification/stateless','#adrs/message/0/digest']){
    const url=exampleUrl(new URL(base+hash),selected)
    assert.deepEqual(exampleSelection(url),selected)
  }
  assert.equal(exampleSelection(new URL(base+'?leaf=6#signing')).slot,0)
  assert.equal(exampleSelection(new URL(base+'?leaf=6#verification/message')).slot,0)
  assert.equal(exampleSelection(new URL(base+'?leaf=9#key-generation')).slot,0)
})
