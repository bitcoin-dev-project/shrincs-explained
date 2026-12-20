# SHRINCS Explained

A local interactive introduction to the [SHRINCS proposal](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#overview). The visualizations use React, TypeScript, SVG and plain CSS. The fonts ship with the app.

## Run locally

Use Node.js 24 and pnpm 11. Open the folder containing `package.json` in VS Code and choose **Terminal → New Terminal**.

On macOS or Linux, run `sh start.sh`. It installs the dependencies on first use and starts Vite. If another project is using port 5173, Vite picks another local port.

Alternatively, run `pnpm install --frozen-lockfile` once, then `pnpm dev` to use port 5173. This works on Windows too.

Open the URL printed in the terminal, usually [http://127.0.0.1:5173/](http://127.0.0.1:5173/). If a server is already running for this folder, both commands print its address and return to the shell. Save edits in VS Code to see them in the browser. Press **Ctrl+C** in the terminal that started the server to stop it. Vite binds to the loopback interface only. The browser uses Web Crypto, which is available on loopback.

**Explore the playground** opens the interactive [Key generation](http://127.0.0.1:5173/#key-generation) diagram. Jump to any building block, signing or verification from the header. **Learn from scratch** starts the guided lessons.

Run `pnpm test` for the math and navigation tests. Run `pnpm build` for a TypeScript check and local production build in `dist/`.

## Learn from scratch

[Start the ten lessons](http://127.0.0.1:5173/#learn) with Alice’s signed message, “Meet at 5”. Change the time Bob receives, compare the [fingerprints](http://127.0.0.1:5173/#learn/hashes) and follow a [hash chain](http://127.0.0.1:5173/#learn/chains). In [One-time signatures](http://127.0.0.1:5173/#learn/one-time), pick any of the 32 numbers to see the corresponding value. **Sum 240** explains how the positions are chosen.

[Build a Merkle tree](http://127.0.0.1:5173/#learn/trees), [prove one leaf](http://127.0.0.1:5173/#learn/fxmss) and [try the counter](http://127.0.0.1:5173/#learn/state). Lose count to see why Alice might need [stateless signing](http://127.0.0.1:5173/#learn/stateless). [Compare both paths](http://127.0.0.1:5173/#learn/shrincs), then [put it together](http://127.0.0.1:5173/#learn/complete) by helping Alice sign and Bob check a message.

Open the lesson title to jump anywhere in the sequence. The left and right arrow keys turn pages when focus is outside the controls. The **Explore** link below each diagram opens its full playground example. Use the browser’s Back button to return to the lesson with your choices intact.

The lessons use a fixed, balanced eight-leaf tree and a simulated counter. The fingerprint comparison uses plain SHA-256 of the text. Signature checks use the full verification examples, including the message context. Each terminal dot in a hypertree layer groups 128 leaves. No personal keys or wallets are needed.

Saved links to the supplementary examples for [addresses](http://127.0.0.1:5173/#learn/addresses), [FORS](http://127.0.0.1:5173/#learn/fors), [WOTS-TW](http://127.0.0.1:5173/#learn/wots-tw), [key generation](http://127.0.0.1:5173/#learn/key-generation), [signing](http://127.0.0.1:5173/#learn/signing) and [verification](http://127.0.0.1:5173/#learn/verification) still work. **Back to lessons** returns to the related chapter.

## Suggested reading order

1. [Home](http://127.0.0.1:5173/#overview) compares two ways to sign the same message. Select **Stateful** or **Stateless**, open **Public key** to inspect the corresponding root, or choose **Trace signing** to follow the selected path. The diagrams are schematics. Each group in the five-layer drawing represents 128 XMSS leaves. The sizes come from the two example signatures.
2. [ADRS & hashes](http://127.0.0.1:5173/#adrs) connects the bytes of an address to a particular hash. Pick a chain step, leaf or parent to compare two calls.
3. [WOTS+C](http://127.0.0.1:5173/#wots-c) shows how 32 chains give one public key. Try the counter, then follow a signature value to position 15.
4. [WOTS-TW](http://127.0.0.1:5173/#wots-tw) adds three checksum chains. Edit one message digit and watch which positions change.
5. [FXMSS](http://127.0.0.1:5173/#fxmss) connects eight WOTS+C keys to a root. Trace a leaf, change one bit and compare the roots.
6. [FORS](http://127.0.0.1:5173/#fors) splits 130 digest bits into ten leaf choices. Follow a single proof or change one bit to see how the public key changes.
7. [Hypertree](http://127.0.0.1:5173/#hypertree) follows a FORS public key through five XMSS layers. Open a tree to trace its nine hashes or a dashed link to inspect its 35 chains.

Select the **SHRINCS Explained** logo to return home. Open **Building blocks** to see the six lessons in the same order as the home page. Inside a lesson, its icon and name replace **Building blocks**. Select them to reopen the list. A checkmark identifies the current lesson. Use ↑ and ↓ to move through the list, Enter to open a lesson and Escape to close the menu. The examples use “Meet at 5” with an empty context. Start on **Balanced** with leaf 0, or choose a different leaf in the tree. The lessons share the selected FXMSS shape and leaf through the URL. The numbers in this guide use the balanced example unless a section says otherwise.

On the home page, hover over a lesson or focus it with Tab to locate that component in the diagram. Two background lessons remain available by direct link.

- [Merkle trees](http://127.0.0.1:5173/#merkle) show how one leaf and three siblings let you check a root.
- [Two paths](http://127.0.0.1:5173/#paths) compares a known counter, a lost counter and an exhausted tree. The stateless side is a schematic.

## Compare two hashes

Open [ADRS & hashes](http://127.0.0.1:5173/#adrs). The WOTS+C example starts at **PRF** on chain 0. Follow the arrows from **Secret** to **FXMSS root** or select a destination to jump there. Open the result and choose **Use value[0] in F** to see the same bytes enter the next hash. **See how it was made** returns to the calculation that produced an input.

Select chain 2, position 5. Press the right arrow to move one step. Byte 21 changes from `04` to `05` because the [address](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#adrs) records the input position. Press the down arrow to move to chain 3 and only byte 17 changes. Select the change count to line up the previous and current bytes. Pick **Height** to see the tree level, **Index** to locate a node at that level, or **Type** to compare the [twelve address types](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#adrs-types).

Under **FORS**, select tree 5, then **Root 5**. Open the result and choose **Use as root 5 in T_k**. The highlighted 16 bytes are the sixth input in the list of ten roots. Select any other root and trace it back to its own tree. Striped siblings come from the signature.

Select **2¹³ leaves** in a FORS path or **512 leaves** in WOTS-TW to see the selected branch in a balanced tree. Click a height or focus the diagram and use the up and down arrow keys. The leaf range and address calculation update as you move. Choose **Show hash** to return to that calculation. The map groups very dense levels into horizontal bands. Every point on the selected path stays at its true position.

**Keep input fixed** reuses the same 16 bytes for subsequent `F` calls. The new hash is an experiment. It leaves the signing example unchanged. Switch it off to return to the actual chain values.

[**Compare functions**](http://127.0.0.1:5173/#adrs/functions) groups the eleven functions by [their role in the draft](https://github.com/SHRINCS/shrincs-bip/blob/c0cccc61c02ab0973f7e33aa88db2a12091b5439/SHRINCS.md#hash-and-pseudorandom-functions). Compare `PRF` with `F` on one chain. Both use an address. Only `PRF` needs the secret seed. Then choose `PRF_msg_sl` to make `R` and `H_msg_sl` to see how the verifier uses it. Each choice updates the diagram and equation. In other lessons, select the family label to compare functions while keeping your place. **Explore** opens the matching example in ADRS & hashes.

Select a formula term for its exact input or the result for the full digest. Under **Message**, the HMAC result also shows the inner and outer SHA-256 calls.

The lesson uses the selected FXMSS tree and its matching stateless signature. Links from other hash inspectors carry the public address and the example selection. If that node falls outside these example paths, the page flags the substitution. Counter values, message edits and changed signature bytes stay in their original lessons.

## From a message to a digest

In [**ADRS & hashes → Message**](http://127.0.0.1:5173/#adrs/message), follow the numbered headings from **1 Contextualize** to **2 Randomizer** and **3 Digest**. Both SHA-256 calls belong to step 3. Stateful signing adds **4 Grinding** for WOTS+C. On the stateless path, **Split digest** shows which bits choose the FORS leaves and hypertree address.

Edit “Meet at 5” inside **Contextualize** or choose **Flip one bit**. Hover over a step title or focus it with Tab to see what belongs to that step. Select either SHA-256 block under **Digest** to inspect its equation. The first result, `inner`, feeds the second call. Select `00 00`, the root or `msg` in the diagram to inspect the corresponding bytes of `M`. Each column of the randomizer and hash diagrams is one byte, read from top to bottom. **Changed bits only** shows the differences against the indicated input. The equation always uses the actual bytes.

- On the [stateful path](http://127.0.0.1:5173/#adrs/message/5), change the FXMSS leaf. Select **Randomizer** to see the first 16 HMAC bytes become `R`. Follow `R` into both SHA-256 calls. Use the arrows above the WOTS+C bars to try neighboring counters. Select the counter number to return to the first sum of 240.
- On the [stateless path](http://127.0.0.1:5173/#adrs/message/stateless), **Fresh randomness** replaces `opt_rand` with 16 random bytes. The message stays the same. **Use pk_seed** returns to deterministic mode.
- Select **R in signature** (the **R** branch on phones), choose a byte and flip one bit. The signer’s HMAC stays fixed. The two hashes use the edited signature value `R′`. A stateful check keeps the original WOTS+C counter. **Restore R** reverses the edit.

The experiments compute hashes and positions locally using teaching data. They do not sign new messages. Signing and Verification link to the matching sample path. The stateless digest explorer follows experimental bits, and **Restore the sample proof** reconnects it to the bundled authentication paths.

### Explore WOTS+C grinding

Select **4 Grinding** or the WOTS+C bars to open a closer view of the same message. **Search from 0** replays the counter search. With reduced motion enabled, step through the counters manually. Select a dot or use the arrow keys on the plot to inspect a single attempt. Select a pair of bars to trace their positions to the two halves of one byte.

With “Meet at 5” and balanced FXMSS leaf 5, counter 74 gives 248. Counter 75 is the first to give 240, on the 76th try. It occupies the first two WOTS+C signature bytes, `00 4b`. Open **Why 240?** to see how advancing one chain would force another backward. The [WOTS+C section of the draft](https://github.com/SHRINCS/shrincs-bip/blob/c0cccc61c02ab0973f7e33aa88db2a12091b5439/SHRINCS.md?plain=1#L1362-L1384) explains the fixed sum and the signing rule.

**Back to message** returns to your original counter. Change the text to “Meet at 52” on leaf 5 for a first-try match. Flip a bit of the received `R` to see the verifier check the signed counter just once.

## Trace a leaf to the digest

[Open the digest diagram](http://127.0.0.1:5173/#adrs/digest) or choose **Message → Stateless → 10 FORS leaves** in ADRS & hashes. Bit 0 is the high bit of byte 0. Select **FORS tree 1**. Its 13 bits run from bit 13 through bit 25, crossing bytes 1, 2 and 3. Select the result to see why `1010101001110` gives leaf 5454. Select bit 12 to see which other leaf uses the same byte.

The [draft's digest split](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#slh_dsa_digest_message) starts each field on a byte boundary. Select **Tree** to see the 36 bits that select the layer 0 tree. Read these as four nine-bit groups from left to right for layers 4, 3, 2 and 1. The separate **Leaf** field supplies nine bits for layer 0. **Unused bits** shows the gaps and the final eight bytes.

## Look up a parameter

[Parameters](http://127.0.0.1:5173/#parameters) follows the [draft parameter tables](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#parameters) and [derived constants](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#derived-constants). Search both lists by BIP name or FIPS 205 symbol. On a phone, select **Browse** to see the list and search. The address for each entry is shareable with anyone running the site locally.

Try [SPHX_LAYER_COUNT](http://127.0.0.1:5173/#parameters/SPHX_LAYER_COUNT) and select a tree. Choose **9 levels per tree** to see what the height counts. In [HYPERTREE_SIGNATURE_SIZE](http://127.0.0.1:5173/#parameters/HYPERTREE_SIGNATURE_SIZE), select a layer to locate its 704 bytes. Follow the names in the formula to explore how those sizes are calculated.

The base values are fixed by the draft. Their equations show what the values imply. Changing a digit or moving the example depth slider changes the diagram only. The tree miniatures show a path and fold large subtrees. The full lessons use the same teaching data.

## Explore a diagram

The site follows your device’s light or dark appearance until you choose one with the moon or sun in the header. The browser saves only the theme choice under `shrincs-theme` in local storage. If storage is unavailable, the switch still works while the page stays open.

Select a field, chain or tree directly. In **Building blocks**, the diagram keeps the relevant inputs and output in focus. Click or tap empty space in the diagram to restore full contrast without changing the calculation. With the diagram focused, Escape also clears the fade. Open panels handle Escape first.

For a guided tour, open **Steps** in the header. Choose a stage, advance one step or press **Play**. Close the controls to pause. Reopen them to continue from the same step. With focus on the page, Space starts or pauses the walkthrough. The background Merkle lesson has its own controls.

## Read a calculation

The WOTS+C and WOTS-TW grids open with the first hash after the signature value on a longest chain. Click or drag along a row to update the equation below it. This pauses playback and leaves the other chains in place. The highlighted pair shows which value goes into the hash and which one comes out.

Choose a stripe to see the signature slice that supplies the value. Select the slice for its byte offset or the position for its 16 bytes. Choose **First hash** to follow the next step. A striped tip needs no more hashes.

With the grid or equation focused, use Left and Right to move along a row and Up and Down to switch chains. Home and End select the first and last available positions. Press Enter on the grid to focus the equation. Escape closes the selected input, then returns focus to the grid.

The symbol `∥` joins byte strings in order. In either chain lesson, select **Public key** for the final calculation. The short hashes shown in the diagram are prefixes. Comparisons use all 16 bytes of each SHRINCS node.

Select the signature size above a diagram to examine the supplied bytes. Drag across the strip or use the arrow keys to select a field. Offsets start at zero within each signature. A WOTS+C signature has a two-byte counter and 32 chain values. A WOTS-TW signature has 35 chain values. FXMSS includes the WOTS+C signature followed by one sibling per level.

Select a parent hash or signature field for its calculation. Choose a different node to update the same area. For FORS and XMSS proofs, choose a height beside the title to move the highlight on the path. With a height focused, use the left and right arrows, Home or End.

The arrow at the end of a hash equation names the result. Select **Position 5** to see its 16 bytes. Step to position 6 and select **Position 5** in the inputs to see those same bytes again. Select **ADRS** to inspect the address fields, **SHA-256** for the complete digest or **[:16]** to see which bytes are kept. Selecting a different hash of the same kind keeps the open term in view. **BIP code** shows the matching Python alongside the calculation on wider screens and below it on smaller screens.

## Read the BIP code

Open **BIP code** beside a calculation. The function name appears above the highlighted lines. Reveal up to six lines above or below the excerpt at a time, or choose **Full function** to read from the definition. ADRS methods offer **Full class**. For long code, **Go to L…** jumps back to the active line. Choose **Excerpt** to return to the short view.

In [FORS](http://127.0.0.1:5173/#fors), choose tree 1 and switch from **Read bits** to **Forest index**. The first excerpt shows how bits 13–25 select leaf 5454. The second shows why that leaf has index 13646 across all ten trees. Change trees to update the example, or open a tree and change the hash height to follow the order of each pair.

The optional panel shows local excerpts from the [BIP 363 draft v0.2.0](https://github.com/SHRINCS/shrincs-bip/blob/c0cccc61c02ab0973f7e33aa88db2a12091b5439/SHRINCS.md#reference-implementation) under CC0-1.0. Line numbers link to the matching [Python reference](https://github.com/SHRINCS/shrincs-bip/blob/c0cccc61c02ab0973f7e33aa88db2a12091b5439/impl/shrincs.py#L1528-L1537). The browser loads the [local copy of the reference](src/reference/shrincs.py.txt) as plain text when you open a source view. The diagram calculates the values shown under **Example** separately.

When updating the pinned revision, refresh the local text from `impl/shrincs.py`, verify its SHA-256 in `tests/bipCode.test.ts` and match the excerpts against the Python blocks in `SHRINCS.md`. Update the function boundaries and ranges in `src/bipPython.ts`, check the highlights in `src/bipSteps.ts` and run `pnpm test`.

## WOTS+C

Choose **Try the counter**, then **Search from 0**. For [balanced leaf 5](http://127.0.0.1:5173/#wots-c/5) the first counter that gives a sum of 240 is 75. For [unbalanced leaf 5](http://127.0.0.1:5173/?tree=unbalanced#wots-c/5) it is 16. Select a point on the plot to inspect that counter’s [digest mapping](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#wots_c_map_digest). The signer searches. The verifier only checks the supplied counter.

Open [the chain lesson](http://127.0.0.1:5173/#wots-c). Each row is one chain with 16 positions. A stripe marks the value in the signature. Dashes mark positions that the verifier skips. All unfinished rows advance together until they reach position 15. The diagram follows a longest chain by default. Select a row number to inspect that chain. The walkthrough follows the row you selected when you resume playback.

In the walkthrough, choose **Start positions** and drag across the mapped hash. Each hex digit highlights the corresponding stripe. Step forward to check that the 32 starts add up to 240. Choose **Hash chains** for the first hash round or scrub the timeline to reach a later round. For a guided walkthrough, press **Play** and choose half, normal or double speed.

The diagram shows the final hash from the start. A path lights up as each chain reaches position 15. A value supplied at position 15 counts immediately. Select **Finish chains** to reach all 32 tips. The same button then offers **Hash**.

Choose **Public key** in WOTS+C or **Leaf** in an expanded FXMSS proof. Step back once to inspect the tips. Drag across the strip or use its arrow keys to trace each 16-byte block back to its row. The 32 blocks in chain order make 512 bytes. Select **Hash** where the paths meet to see one WOTS+C public key become a leaf. Select it again to replay the hash. The equation appears below the diagram. Select **32 tips** to inspect the inputs in order.

Open **Key generation** on the left edge of the grid. The proof pauses and the 32 lines trace the signer’s PRF calls to position 0. Choose a line or change **Address** to see a different chain’s starting value. Select any position 0 rectangle for its PRF equation. Play follows all 32 chains through 15 hashes each, then combines the tips. Close key generation or press Escape to return to the same verification round.

The [WOTS+C key generation algorithm](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#wots_c_pubkey_gen) derives each start with a [pseudorandom function (PRF)](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#prf). The example uses 16 zero bytes for `pk_seed` and a fixed public sequence, `00 01 … 0f`, for the normally private `sk_seed` field. The address includes the leaf height, leaf index, tree shape, whole tree depth and chain number. Each subsequent step applies F to the preceding value with the input position in its address. Both operations keep the first 16 bytes of SHA-256.

Follow the fields in the SHA-256 expression from left to right. Select an input to highlight its place in the formula, or **SHA-256** to compare both halves of the digest.

Open **ADRS** and select a field such as **Height** or **Index**. Its decimal value, hexadecimal encoding and byte positions appear together. Byte numbering starts at zero. In the PRF view, **Padding** highlights both runs of zeros. The [SHRINCS address layout](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#stateful-adrs-format) defines the fields for each operation. Switch chains or use the right arrow with the address open to see the bytes change.

Use the left arrow to retrace a row. The signer computes all 15 steps per row during key generation. Verification begins at each striped value. In the FXMSS bit-flip exercise the key generation diagram keeps the original values while verification follows the edited input.

The 32 tips determine the WOTS+C public key before signing. After building the stateful root, the example computes `H_msg_sf` and finds the first matching search counter. The chain diagram, FXMSS proof, signing view and message inspector use the same positions. Select the message or leaf in the WOTS+C introduction to follow the example.

## WOTS-TW

Open [the 35 chains](http://127.0.0.1:5173/#wots-tw). This view follows the final WOTS-TW signature in the selected stateless proof. The message is the previous layer’s 16-byte root. Each hexadecimal digit chooses one of the 16 positions in its row. The [checksum](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#wots_tw_message_to_indexes) is 480 − 226 = 254. Write it as `0x0fe` to see why chains 32, 33 and 34 start at 0, 15 and 14.

Choose **Message** to trace the digits to their rows. Choose **Checksum** to focus on the three extra rows, then drag across the final digits to see their starts. Choose **Try the checksum** and increase digit 0 by one. Its chain moves forward one position, but chain 34 would now need an earlier value. The experiment changes the required positions and leaves the original signature intact.

At position 15, the 35 tips make 560 bytes. The [public key calculation](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#wots_tw_pubkey_from_sig) combines them into leaf 2 of layer 4, tree 0. The result is `349e6dac18b146c067aac2a135418887`. With the unbalanced FXMSS key, the corresponding stateless proof uses leaf 406 and a checksum of 244.

## FXMSS

[Open the tree](http://127.0.0.1:5173/#fxmss). The equation starts with the 32 tips that form the selected leaf. Choose any leaf to trace its proof. The striped nodes are the sibling hashes in the signature. Choose **Check root** to compare the hashes directly. In the walkthrough, press **Play** or choose **S1**, **S2** and the remaining siblings to reconstruct the root. Select any parent or the root to inspect the [ordered pair](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fxmss_pubkey_from_sig) used in its hash. For leaf 5 in the balanced tree, the first pair is `S1 ∥ Leaf 5`. The result is **Parent 1** on this path. Its address has height 253 and index 2. **Proof only** hides unrelated branches.

Select the active leaf again or use **32 chains** to open its WOTS+C diagram. Collapse the grid to return to the proof. At **Check**, try **Flip bit** on a sibling and compare the roots. Select **Restore original** to undo the edit. This experiment changes the supplied proof and leaves the reference key intact.

**Use key 0** begins a simulation. The signer advances the counter and shows the proof. With the walkthrough open, the proof animates unless you prefer reduced motion. **Spent** marks keys already used and **Next** identifies the next available key. Select the spent count for the counter calculation. Selecting leaves, replaying the proof and building the tree leave this count unchanged. After eight messages, only the stateless path is available to the signer. **Reset example** starts over with the same public teaching values. The demo never signs real messages. **Manage state** opens [the counter simulation](#managing-state) at the next unused key, even when you are inspecting an older proof.

[Build tree](http://127.0.0.1:5173/#fxmss/keygen) shows construction on the same diagram. Select a parent to jump to its hash or choose **Walkthrough** to see the full sequence. Select **Address** at the PRF step to compare the inputs for two leaves or chains. Each ring tracks the 32 parallel chains for one leaf. Select a numbered leaf to see its chains at the current round, then use **Back to tree**. At **Leaves**, the equation shows how 32 tips form one key. Pairs are hashed from the bottom up. **Back to proof** returns to the selected leaf and step.

Jump to **Root** and switch tree shapes. Select **48 B public key** to examine the three fields of the [SHRINCS public key](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_keygen). Only the last 16 bytes change with the shape. The stateless root is precomputed for the fixed example seeds. A test rebuilds it from the 512 WOTS-TW leaves of the top XMSS tree.

Both examples have eight keys. Choose **Balanced** or **Unbalanced** directly above the diagram to compare independent trees at the same point in the simulation. Each has its own fixed root. Use the arrow keys to explore leaves, or Home and End to visit the first and last keys in signing order. Direct links can select a specific key, such as [leaf 5](http://127.0.0.1:5173/#fxmss/5) or [unbalanced leaf 2](http://127.0.0.1:5173/#fxmss/2/unbalanced).

| Tree | Numbering in order of use | Sibling hashes | FXMSS bytes |
| --- | --- | --- | --- |
| Balanced | Left to right, all at depth 3 | 3 for every key | 562 |
| Unbalanced | Shallowest first, ending at the leftmost leaf | 1, 2, 3, 4, 5, 6, 7, 7 | 530 to 626 |

The signature-size display counts the 514 WOTS+C bytes and 16 bytes per sibling. In these examples the full SHRINCS encoding adds 18 more bytes. The reset control only replays the illustration. A real signer must never roll back its usage record. See the draft’s [tree shapes](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#tree-shapes), [leaf selection](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_sf_leaf_select) and [state management](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#on-managing-state).

## FORS

[Open the forest](http://127.0.0.1:5173/#fors). The example uses the same public inputs and stateless signature as the hypertree lesson. Choose **Digest** to inspect how the verifier hashes “Meet at 5”. Select **Show leaves and address** to trace ten consecutive 13-bit groups, most significant bit first. The last six bits of byte 16 are unused.

Each group selects one of 8,192 leaves. The overview groups the leaves into four triangles per tree. Narrow screens show one tree per row. Choose a leaf square or its number to see its source bits. Choose the bit range for the complete digest. The branches open the full authentication path.

- Open [tree 0](http://127.0.0.1:5173/#fors/0) and follow leaf 1541. The equation under the path shows how the example signer derives the selected secret with a [PRF](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fors_sk_gen). The verifier reads the value from the signature and applies F at the leaf address.
- Walk up from the bottom. The least significant bit comes first. A zero puts the current node on the left and a one puts it on the right. Select a bit to jump to that pair, a parent to inspect H, or a striped sibling to reconstruct its [subtree](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fors_node) from the public demo seeds.
- Select **2,240 bytes** to inspect the [signature](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fors_sign). Each tree contributes one 16-byte secret and thirteen 16-byte siblings. Byte offsets count from zero in the complete stateless signature.
- **All roots** returns to the forest and combines the ten roots with [T_k](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fors_pubkey_from_sig). The resulting 16 bytes, `a75488376b974c4d64171d5908dce1f8`, are the input to WOTS-TW at leaf 414 in layer 0.

At **Digest**, flip a bit to try a different leaf with the same signature and hypertree address. The experiment edits one bit after hashing. **Compare keys** shows how the change propagates through each layer. **Restore bit** returns to the signed example.

## Hypertree

[Open the five layers](http://127.0.0.1:5173/#hypertree). Each balanced XMSS tree splits in two nine times, giving 2⁹ = 512 WOTS-TW leaves. Each leaf above layer 0 signs one child tree’s root. Starting with a single tree in layer 4, four steps down give 512⁴ trees in layer 0.

Select a leaf square or the leaf number on the right to see the nine bits that chose it. The left column counts the trees in each layer. Choose **× 512** to explore how [the draft](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#hypertree-signing) assigns each parent a block of 512 child trees. For example, leaf 187 in tree 619,779 of layer 1 signs the root of tree 619,779 × 512 + 187 = 317,327,035 in layer 0. Indices start at zero.

The right column identifies the one tree used per layer in this signature. Follow the highlighted path up from the FORS public key to the stateless root. The small tree symbols compress the lower levels. Pale neighbors illustrate other possible paths. **Path only** hides them.

Choose **Show FORS** beside the key below layer 0, or [open the combined diagram](http://127.0.0.1:5173/#hypertree/fors). A single timeline goes from the digest through the ten FORS proofs and all five XMSS layers to the root check. Select a FORS tree to inspect its 13 hashes. **Hypertree** returns to the selected tree and **Hide FORS** folds the diagram back up. The combined view keeps the signed digest fixed.

- Choose a layer number to trace that step. Each dashed arrow represents a WOTS-TW signature. Select it to open the actual 35 chains and their addresses.
- Select a central tree or its label to see the full balanced tree. Try [layer 0](http://127.0.0.1:5173/#hypertree/0). Select a height to see how many nodes share that level and which leaves the current node covers. The initial equation combines 35 tips into the selected leaf. Select a highlighted parent to see its two inputs in order.
- Drag along the base or select one of the enlarged leaf numbers. With the slider focused, use the arrow keys to move one leaf and Home or End to jump to either edge. Other indices preview the structure only. **Return to leaf** restores the signed example.
- Inside a tree, **Path only** isolates the same leaf and its nine sibling hashes. Each striped circle stands for a supplied sibling. Choose a circle to advance to that pair and select the two inputs in the equation to see their bytes in left-to-right order. Escape returns one level.
- Select **How leaves are chosen** to split the 45 address bits into five groups of nine. At the next layer the low nine bits of the preceding tree number select the leaf.
- Select **3,520 bytes** to explore the five blocks in signature order. Each contains 560 bytes of WOTS-TW values and 144 bytes of sibling hashes. The offsets in this view count from byte zero of the full 5,777-byte stateless signature.
- At **Check**, change one bit of the top tree’s last sibling and compare the rebuilt root with the fixed public key. Reset restores the original signature.

The browser follows the [hypertree verification procedure](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#hypertree_verify) for the public example below. Only the selected paths are reconstructed. To see how the public root is generated, open **Stateless root** and choose **Build the top XMSS tree**.

## Merkle proof controls

Select a leaf and use Play or Next. Stripes identify the three supplied hashes. The dashed path fills in as each pair is hashed. Reset keeps the selected leaf. Select any internal node, or the selected leaf again, for its complete digest.

With focus on the page, Space controls playback and the left and right arrows step through the proof. Tab into the diagram to explore nodes with the arrows. Press Enter to select or inspect and Escape to dismiss. On a focused control, Space activates that control.

## Merkle tree construction

The linked example uses eight WOTS+C public keys as leaves in a balanced FXMSS tree. It uses a 16-byte zero public seed, structured hash addresses and 16-byte nodes. Leaf 5 is `9171ca8d7f2413a2ff13320dbc4c6fef`. Every path leads to `598d5c683766b6c209faaf5ca6f6fc96`.

The introduction and the [plain SHA-256 example](http://127.0.0.1:5173/#merkle-simple) use simpler hashing. Each leaf hashes one UTF-8 input. Each parent hashes the 32 raw bytes of its left child followed by the 32 bytes of its right child. The introduction uses individual letters. For the fixed strings `Leaf 0` through `Leaf 7`, the reference root is

```text
6ab1c9154d12e52bb63fc6fabb078ee6ba8a0d94e65b1d6c01922501bf57335c
```

Reconstruction takes a leaf index, its hash and three sibling hashes in bottom-up order. Playback steps through the precomputed trace. The final comparison uses the full digest. For leaf 5 the siblings cover leaf 4, leaves 6–7 and leaves 0–3. The proof needs no other inputs from those branches.

Both constructions check leaf inclusion only. Neither signs a message or verifies a complete SHRINCS signature. Compare the [draft’s root reconstruction](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#fxmss_pubkey_from_sig) and [reference hash function](https://github.com/SHRINCS/shrincs-bip/blob/main/impl/shrincs.py#L425-L438).

## Full scheme examples

1. [Key generation](http://127.0.0.1:5173/#key-generation) follows a 48-byte demo seed through two trees into an 82-byte secret key and a 48-byte public key. Open [Top XMSS](http://127.0.0.1:5173/#key-generation/stateless) or [FXMSS](http://127.0.0.1:5173/#key-generation/fxmss) to follow the two seeds all the way to a root. **Find in both keys** highlights that root in the secret key and public key.
2. [Signing](http://127.0.0.1:5173/#signing) follows “Meet at 5” from the same teaching key to a signature. Choose **Stateful** or **Stateless** to compare the same step. Both paths start with the message, context, key and state counter.
3. [Verification](http://127.0.0.1:5173/#verification) checks the signature against the public key. Flip one bit in the message or the last sibling. Compare where the checks stop. **Restore** brings back the original bytes.

In **Key generation**, follow **Split the seed**, **Build two roots** and **Assemble the keys**. Pick a field in the diagram or its equation to trace the same bytes across the keys. Other branches fade so you can follow the selected path. Click empty space in the diagram to restore full contrast without changing the calculation. A dashed line shows a direct copy into the secret key. Try `sk_prf` and then `pk_seed` to see which enters the trees. Click a number in a root equation to identify its argument. **Show bytes** reveals the fixed values and their positions. **BIP code** opens the corresponding lines of the reference implementation.

Switch between **Balanced** and **Unbalanced** under **FXMSS settings**. The shape and depth bytes change from `01 03` to `00 07`. Both choices give eight one-time keys. Only the last 16 public key bytes change. The shape follows you into Signing and Verification. You can switch shapes on either page to compare the same operation at the same leaf. See [public key extraction](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_pubkey_from_seckey).

Key generation, Signing and Verification use the draft’s **BIP names** by default. Hover over a field or focus it with Tab for its other name. Select it to see its calculation. Choose **Plain names** to put descriptions first, or **BIP names** to switch back. The three lessons share the choice until you reload. The complete 82-byte secret key is `shrincs_seckey`. Its first two fields are `sk_seed` for the chain starts and `sk_prf` for the message randomizer.

### Compare the two FXMSS shapes

Open [unbalanced leaf 5](http://127.0.0.1:5173/?tree=unbalanced#signing/5), choose the state counter and compare the two shapes. The leaf number is its turn in signing order, starting at zero. The address uses the index at that particular height. Each additional sibling adds 16 bytes. These examples use a one-byte height, 16-byte randomizer and one-byte index before the FXMSS portion.

| Tree and leaf | Index | Height | Siblings | FXMSS | Full signature |
| --- | ---: | ---: | ---: | ---: | ---: |
| Balanced 5 | 5 | 252 | 3 | 562 B | 580 B |
| Unbalanced 0 | 1 | 254 | 1 | 530 B | 548 B |
| Unbalanced 5 | 1 | 249 | 6 | 610 B | 628 B |
| Unbalanced 6 | 1 | 248 | 7 | 626 B | 644 B |
| Unbalanced 7 | 0 | 248 | 7 | 626 B | 644 B |

Open [Verification at leaf 6](http://127.0.0.1:5173/?tree=unbalanced#verification/6) and choose **Signature**. Switch to leaf 7. The size stays fixed and the first sibling moves to the other side. The verifier uses the received height and index to order the hashes.

Both public keys contain the same `sl_root`. Stateless signing binds `sf_root` into the message, so each shape has its own 5,777-byte example. The two proofs use different FORS leaves and hypertree paths. The tests in [sharedExample.test.ts](tests/sharedExample.test.ts) compare both public keys and all 18 complete signature hashes with the bundled Python reference.

### Managing state

Choose **Manage state** under `state_ctr` in Signing or in the FXMSS toolbar. Try [unbalanced leaf 5](http://127.0.0.1:5173/?tree=unbalanced#signing/5/state). Select **Save 6 first**. The signer holds leaf 5 for this attempt while storage already points to 6.

- **Sign with leaf 5** issues the 628-byte example. Choose **Verify signature** to check it, then use Back to return to the same point.
- **Crash now** skips leaf 5 without issuing a signature. The signer restarts at 6. Select a crossed-out leaf to see why it cannot sign again.
- **Lose counter** and **Restore backup** leave the signer without a trusted counter. The 82-byte secret key has no counter field. Select **Saved counter** before reserving a leaf to try an unconfirmed write.
- **Exhaust tree** uses the remaining leaves. You can also start at [leaf 7](http://127.0.0.1:5173/#signing/7/state) and save 8 before completing the last stateful signature. The next call uses the 5,777-byte stateless path under the same public key.

**Reset example** replays the fixed illustration. The browser history holds only the choices made for that illustration. A signer must never restore or reset its live counter. See [BIP 363 on managing state](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#on-managing-state).

### Following a signature

The numbered headings take you to **Inputs**, **Hash the message**, **Sign the digest** and **Assemble**. On narrow screens, use them to switch between stages. The arrow beside the explanation advances one calculation. Use the left and right arrow keys to step through the path, or choose **Steps** for playback.

Pick any input or operation to highlight its connections and update the equation. Select an underlined term for its meaning. **Show bytes** reveals the values and **BIP code** opens the corresponding source. Press Escape to close a detail or restore contrast.

You can also work backwards. Choose a signature field, move through its values and follow **Trace** to the exact chain, sibling, FORS tree or XMSS layer. The wider diagrams are optional. Their **Signing** link returns to the selected example.

- [Stateful signing with leaf 5](http://127.0.0.1:5173/#signing/5) uses a balanced depth-three tree. The state counter reserves the one-time key. A separate two-byte WOTS+C search counter makes the 32 digits sum to 240. Select **Grinding** and **Try counter 0** to compare earlier attempts with the first match. Pick a digit to see its chain, then select position 0 for the PRF or a later position for the next hash. Add the three FXMSS siblings to get the 580-byte signature. Choose **Next leaf** under the state counter to change the example.
- [Stateless signing](http://127.0.0.1:5173/#signing/stateless) works with the same public key if the counter is missing or [all eight leaves are spent](http://127.0.0.1:5173/#signing/stateless/exhausted). Select **Split digest** and choose a FORS leaf to see its 13 bits. Inspect the secret and the siblings, then follow the FORS public key into layer 0. Each layer signs the root produced by the layer below it, starting with layer 1. Each WOTS-TW signature has 32 message values and three checksum values. The complete SHRINCS signature is 5,777 bytes.

The example uses an empty context, `sk_seed = 00 01 … 0f`, `sk_prf = 10 11 … 1f` and sixteen zero bytes for `pk_seed`. The browser derives the randomizer and both digest hashes locally. It assembles each of the eight stateful signatures from the same chain values used in Key generation. For the stateless path it uses `opt_rand = pk_seed`, derives the ten FORS secrets and the five sets of chain values, and uses precomputed sibling hashes for the large subtrees. It checks the resulting bytes against the stateless example for that shape. Verification follows the selected path and leaf and compares all 16 bytes of the corresponding root.

These are fixed public teaching values. The counter is a simulation. The site accepts no user messages or keys for signing. See the draft’s [key generation](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_keygen), [signing](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_sign) and [verification](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_verify) procedures.

### Decoding a signature

Choose **Decode** next to **Signature** in Signing or Verification. The top strip shows the bytes to scale. Select a field below it, move along the strip, or enter a byte number. Offsets start at zero. The inspector shows the selected value in hex and the selected byte in binary and decimal.

- [Stateful leaf 5](http://127.0.0.1:5173/#verification/5/decode) starts with `fc`. Its value is 252, so the depth is 255 − 252 = 3. After the 16-byte randomizer, one byte holds the leaf index. The WOTS+C field contains a two-byte search counter and 32 chain values. Select **Show 32 digits** or jump to [chain 12](http://127.0.0.1:5173/#verification/5/decode/212). Three sibling hashes bring the total to 580 bytes.
- [Stateless](http://127.0.0.1:5173/#verification/stateless/decode) starts with `ff`. The randomizer is followed by ten FORS proofs and five XMSS signatures. Choose a tree or layer, then a value within it. [Byte 5,776](http://127.0.0.1:5173/#verification/stateless/decode/5776) ends the ninth sibling in layer 4.

Use **Test format** to see where the [initial verification checks](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_verify) stop. Try the [edited last byte](http://127.0.0.1:5173/#verification/5/signature/decode/579) for a different case. Its layout still fits. **Verify signature** shows why the reconstructed root fails to match.

**Paste hex** decodes a public signature locally in memory. Pasted bytes stay out of the URL and browser storage. Only the built-in examples include the matching message and public key for the verification diagrams.

### Rebuilding a root

Open **Verification** from Signing to keep the same example. The four headings lead from the inputs through the two message hashes to reconstruction and comparison. Select a field, follow the next step beside the equation, or turn on **Steps** for playback. Changing paths keeps you at the corresponding operation.

Select **Signature** to read its fields and choose an example leaf. Select a field to see its byte range. For a long field, move through the values and use **Trace** to locate one in the diagram. **Read R** copies bytes 1–16. **First hash** and **Digest** show the two SHA-256 inputs in order. Select an operand for its meaning and bytes, or open **BIP code** for the reference function.

- [Stateful verification](http://127.0.0.1:5173/#verification/5) checks the supplied WOTS+C counter once. If the sum is 240, each of the 32 digits locates a received chain value. Follow it to the tip, then hash all 32 tips into the FXMSS leaf. Select a striped sibling or its parent to inspect the ordered inputs at each level.
- [Stateless verification](http://127.0.0.1:5173/#verification/stateless) rebuilds ten FORS roots and hashes them into one public key. Pick a tree to follow its revealed value through thirteen siblings. Then follow the FORS key through all five hypertree layers. Each layer lets you inspect its 35 WOTS-TW chains, the resulting leaf and the nine parent hashes.

The upper row of the comparison shows the public key root. The lower row shows the reconstructed root. Each column represents one byte, with its high bit at the top. Select a column to compare that byte, or the verdict for all 16 pairs. Try the [changed message at leaf 0](http://127.0.0.1:5173/#verification/message) to see the WOTS+C sum check stop before FXMSS. Try the [changed stateless signature](http://127.0.0.1:5173/#verification/stateless/signature) to see how one bit in the last sibling changes the final root. Both experiments keep the original example available through **Restore**. These demonstrations use fixed examples and an empty context.

## Stateless key generation and signing

[Open the hypertree in Signing](http://127.0.0.1:5173/#signing/stateless/hypertree) to see all five layers. Choose **Show FORS** to add the ten trees below layer 0. Select a dashed link for its WOTS-TW signature or open a tree and select a parent to see the ordered inputs to each hash. **Path only** hides the other branches.

[Build the top tree](http://127.0.0.1:5173/#key-generation/stateless) follows the [key generation procedure](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#shrincs_keygen) through the top XMSS tree at layer 4, tree 0. The browser computes all 512 leaves and 511 parents from the fixed example seeds in a local worker. It checks the result against bytes 16–31 of the public key. Other lessons use the same precomputed reference root.

Top XMSS opens at the same leaf as the sample stateless signature and WOTS-TW. This is leaf 2 with the balanced example and leaf 406 with the unbalanced example. Both top trees have exactly the same 512 public keys. The signed message binds a different stateful root, so the digest selects a different path. FXMSS opens at the selected one-time key. For each chain, the PRF combines `pk_seed`, the chain address and `sk_seed` to derive a 16-byte secret. Fifteen applications of F produce a tip. The diagram shows five example chains at first. Select **All 35 chains** for a [WOTS-TW key](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#wots_tw_pubkey_gen) or **All 32 chains** for a WOTS+C key. Select **T_sl** or **T_sf** to see the tips hashed in order into one 16-byte leaf.

Select any **H** to inspect its [pair of children](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md#xmss_node) in left-to-right order. The top XMSS tree shows all nine hashes on the selected path. Hover over a triangle to see which leaves it groups. Select the branch to see how its two children combine. Type a leaf number or use the arrows to follow a different path. Leave **ADRS** open while selecting steps to see how the address changes.
