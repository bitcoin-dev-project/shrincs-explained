import type { Chapter } from './course.ts'

type Check={ask:string,options:[string,string],answer:0|1,why:string}

export const questions:Record<Exclude<Chapter['id'],'complete'>,Check>={
  signatures:{
    ask:'Can Bob use Alice’s public key to sign a new time for her?',
    options:['Yes','No'],answer:1,
    why:'Bob can check Alice’s signature with her public key. Signing a new time as Alice requires her secret key.'
  },
  hashes:{
    ask:'What happens if Alice hashes the exact same text again?',
    options:['Same fingerprint','New fingerprint'],answer:0,
    why:'SHA-256 gives the same result for the same input. Anyone can hash a message, so Bob still needs a signature to check who signed it.'
  },
  chains:{
    ask:'Alice reveals position 6. How many hashes take Bob to the tip?',
    options:['6 hashes','9 hashes'],answer:1,
    why:'Bob starts at 6 and moves forward to 15. That leaves 15 − 6 = 9 hashes.'
  },
  addresses:{
    ask:'Alice makes the start of chain 1 after chain 0. Which input changes?',
    options:['The address','The secret seed'],answer:0,
    why:'Alice keeps the seed and changes the chain number in the address. That gives chain 1 its own starting value.'
  },
  'one-time':{
    ask:'Bob calculates position 4 on chain 0. What does he read from the signature for this chain?',
    options:['The number 4','The value at 4'],answer:1,
    why:'The digest and trial number give Bob the position. Alice sends the value at that position. Bob hashes it 11 times to reach the tip.'
  },
  trees:{
    ask:'What connects all eight one-time keys to the public key Alice gave Bob?',
    options:['One root','Eight signatures'],answer:0,
    why:'Each leaf has a path to the same root. That root is one part of Alice’s public key.'
  },
  fxmss:{
    ask:'What does Bob need to climb the tree from one leaf?',
    options:['The parents','The siblings'],answer:1,
    why:'Alice sends the missing half of each pair, called a sibling. Bob hashes each pair to make its parent.'
  },
  state:{
    ask:'Alice restores her secret key without the counter. How many old keys can she safely pick?',
    options:['None','All eight'],answer:0,
    why:'The secret key can recreate the tree, but it can’t tell Alice which keys she spent. She can still sign on the separate stateless path.'
  },
  fors:{
    ask:'How does Bob find the same FORS leaves without Alice’s counter?',
    options:['Read her seed','Use the digest'],answer:1,
    why:'Each tree reads its own 13 bits of the digest. Bob hashes the revealed secret for each chosen leaf. Alice keeps her seed private.'
  },
  'wots-tw':{
    ask:'For the tree root, the first 32 positions total 226. What does WOTS-TW do next?',
    options:['Record 254 steps left','Retry until 240'],answer:0,
    why:'WOTS-TW uses the root or FORS key directly. The three extra chains encode 480 − 226 = 254. WOTS+C searches for a trial that gives 240.'
  },
  stateless:{
    ask:'What does the WOTS-TW key at layer 1 sign?',
    options:['The message','The layer 0 root'],answer:1,
    why:'The bottom layer signs the FORS key. Each higher layer signs the root just below it.'
  },
  shrincs:{
    ask:'When Alice switches paths, what does Bob need to replace?',
    options:['His copy of the key','Nothing'],answer:1,
    why:'The same public key holds both roots. Bob uses whichever root matches the path Alice took.'
  },
  'key-generation':{
    ask:'Which part of Alice’s public key does Bob use on both paths to repeat the hashes?',
    options:['The public seed','The saved counter'],answer:0,
    why:'Both paths use the public seed. Alice keeps the counter separately to track her unused keys.'
  },
  signing:{
    ask:'Alice signs with WOTS+C. Which number must travel with the chain values?',
    options:['The trial number','The next unused key'],answer:0,
    why:'Bob uses the trial number to recover the 32 positions. Alice saves the next unused key number locally.'
  },
  verification:{
    ask:'Bob has rebuilt the FORS key. Can he accept the signature yet?',
    options:['Yes','No'],answer:1,
    why:'He still has to follow all five layers and match the stateless root in Alice’s public key.'
  }
}
