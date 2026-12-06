---
title: "Ethereum Foundation says BN254 is insecure: what Tornado Cash users should do, and what isn't confirmed"
date: 2026-12-06
slug: ethereum-bn254-warning-dec-2026
summary: "The Ethereum Foundation says the BN254 curve behind Tornado Cash and other privacy tools should now be treated as insecure, even against ordinary computers, and tells Tornado Cash users to withdraw calmly over the coming weeks. No attack, cost estimate, or theft has been published, and no lab or agency has confirmed an elliptic-curve weakness."
youtube: "https://youtu.be/5QqTGb6-SkQ"
tags:
  - ethereum
  - bn254
  - tornado-cash
  - zk-proofs
  - cryptography
  - privacy
cve: []
severity: High
status: advisory
episode: "IA-018"
pillar: AI and security
updated: 2026-12-06
draft: false
corrections:
  - date: 2026-12-06
    change: Page created for breaking Short IA-018, with the YouTube link.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the Ethereum Foundation's own post, the affected projects' statements, and published cryptography research. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** On Dec 6, 2026, the Ethereum Foundation said BN254, the elliptic curve that Tornado Cash and other SNARK-based privacy tools use to check proofs, "should now be treated as insecure, including against classical, non-quantum attackers." It told Tornado Cash users to "calmly withdraw their funds in the coming weeks."
- **Status:** This is a warning, not a disclosed attack. No attack method, cost estimate, exploit, or stolen funds had been published as of Dec 6, 2026, about 17:45. Vitalik Buterin says the reasoning rests on "whisper networks" pointing to weakened elliptic curves. No lab or agency has confirmed that.
- **Do this now:** If you have a Tornado Cash deposit, plan to withdraw it over the coming weeks, one transaction per deposit, to a wallet you control. Never share your note, and only enter it in an interface you trust. If you use RAILGUN or Privacy Pools, follow those projects' own guidance.
- **The contrast:** people may read "elliptic curves weakened" as "my crypto wallet is at risk." The Foundation says Ethereum L1, and ETH and tokens in ordinary wallets, are not affected and need no action.

| 1 curve | 306,483 ETH | 0 |
| --- | --- | --- |
| BN254, used to verify SNARK proofs on Ethereum since 2017 | In Tornado Cash's four ETH pools around 17:00, Dec 6, 2026 (The Block, onchain data) | Published attacks, exploits, or reported thefts as of 17:45, Dec 6, 2026 |

## Am I affected?

You may be affected if any of these are true:

- You have an unwithdrawn deposit in Tornado Cash, on any chain. The curve is hardcoded in its contracts, so it cannot be upgraded.
- You hold funds in RAILGUN or Privacy Pools. Both depend on BN254. Both say there is no known exploit and both have an upgrade path for their current versions. Privacy Pools says its v1 cannot be upgraded.
- You run or build a rollup, bridge, or app that verifies BN254 proofs (for example Groth16 or PLONK verifiers on the 2017 precompiles). The Foundation says you should "re-examine" your defense in depth.

You are not affected, according to the Foundation, if you simply hold ETH or tokens in an ordinary wallet. The Foundation also says most Ethereum applications remain unaffected. Normal Ethereum accounts and transactions do not depend on BN254. Nobody official has said that secp256k1, the curve behind ordinary Ethereum and Bitcoin signatures, is affected, and we do not claim it is.

## What happened

The Ethereum Foundation published the warning on its blog on Dec 6, 2026, signed by researchers Justin Drake and Antonio Sanso, and linked it from its X account at 14:12. The post is short. It says BN254 should now be treated as insecure even against classical computers, that Tornado Cash users should withdraw calmly, that RAILGUN and Privacy Pools also depend on the curve, and that rollups, bridges, and apps using BN254 proofs on any chain should review their defenses.

The post does not say how the weakness was found, how large it is, or what an attack would cost. Decrypt and crypto.news both noted that no technical details were published.

Drake's own longer post went further. He wrote that practical attacks are "within reach of well-resourced adversaries" and that there is "a material chance" that draining Tornado Cash with one forged proof "costs far less in compute than the hundreds of millions of dollars it currently secures." He also linked the warning to "cryptanalytic discoveries by Anthropic and OpenAI." Those are his claims. The labs' Dec 5 statement names no algorithm or curve.

Buterin then posted the reasoning: people "with direct knowledge" are not yet speaking, but "whisper networks" point "strongly toward elliptic curves having been significantly weakened." His summary: "not laptop-attackable but also no longer 128-bit."

The projects named in the warning responded the same day. RAILGUN said "no specific vulnerabilities have been detailed or proven." Linea said it is not aware of any exploit and that "a forged proof alone cannot finalise state." 0xbow, which runs Privacy Pools, said there is no known exploit and no unusual onchain activity.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 2, 2026 | Time of day not published. Bochum and MPI-SP researchers post an elliptic-curve preprint; it is not tied to BN254. | The paper |
| Dec 5, 2026, 17:21 | Anthropic and OpenAI say they found weaknesses in some internet cryptography; no algorithm named. | Anthropic, OpenAI |
| Dec 6, 2026, 14:12 | The Ethereum Foundation says BN254 should be treated as insecure and links its blog warning. | Ethereum Foundation |
| Dec 6, 2026, 14:12 | Justin Drake posts a longer call to action, including his own cost and attribution claims. | Justin Drake |
| Dec 6, 2026, 14:46 | Linea says it knows of no exploit and that a forged proof alone cannot finalize state. | Linea |
| Dec 6, 2026, 15:38 | RAILGUN says no specific vulnerability has been detailed or proven. | RAILGUN |
| Dec 6, 2026, 16:50 | Vitalik Buterin says the warning rests on whisper networks, not a published attack. | Vitalik Buterin |
| Dec 6, 2026, 17:00 | About 5,150 ETH has left Tornado Cash's two largest ETH pools since the warning. | The Block |
| Dec 6, 2026, 17:30 | 0xbow says there is no known exploit affecting Privacy Pools. | 0xbow |

## Scope and impact

This is a change in how one curve should be trusted, not a confirmed break. The table separates what is reported from what is unknown.

| Item | State | Who says so |
| --- | --- | --- |
| BN254 should be treated as insecure against classical attackers | Advisory (inference, method not disclosed) | Ethereum Foundation |
| Tornado Cash's four ETH pools: 306,483 ETH, about $444 million | Reported, onchain data around 17:00 | The Block |
| About 5,150 ETH withdrawn from the two largest pools in under three hours | Reported | The Block |
| RAILGUN holds roughly $100 million and can upgrade in about 7 days | Claimed | Justin Drake; RAILGUN confirms an upgrade path |
| Ethereum L1, ETH and tokens in ordinary wallets | Not affected | Ethereum Foundation |
| A published attack method, runtime, or cost | None published | No source |
| Stolen funds or forged proofs | None reported | RAILGUN, 0xbow, Linea, The Block |
| Which lab or agency, if any, found a curve weakness | Not confirmed | Labs name no algorithm |
| secp256k1 or other non-pairing curves | Not named as affected | No official source |

What this means: the money in Tornado Cash is not known to be at risk today, but the people who maintain Ethereum's cryptography say they would no longer bet on it. Because Tornado Cash cannot be upgraded, the only defense its users have is to leave.

## Technical breakdown

BN254 (also called alt_bn128) is a pairing-friendly elliptic curve. Ethereum added precompiled contracts for it in 2017 (EIP-196 and EIP-197) so smart contracts could verify zkSNARK proofs cheaply. Tornado Cash uses those proofs to show that a withdrawal matches some earlier deposit without revealing which one.

What a break would mean, per the projects:

1. A forged proof could convince a contract that a withdrawal is valid when no matching deposit exists. That is the theft risk Drake describes.
2. A break would not reveal who deposited or withdrew in the past, according to 0xbow. Privacy of past activity is not the risk named here.
3. Systems that add other checks, such as permissioned provers, settlement delays, security councils, or multiple proof systems, have more room. Drake says every rollup he reviewed had such defense in depth, and Linea says a forged proof alone cannot finalize its state.

Known background, not new: BN254 was chosen as a 128-bit curve, but published estimates have put it near 100 bits since a 2016 improvement to number field sieve attacks (the IRTF pairing-curves draft and Barbulescu and Duquesne). Buterin cites a lower figure, about 78 bits, and guesses a new weakness could push it to about 60 bits. Those figures are his estimates, not published results.

How this relates to recent research: a Dec 2, 2026 preprint from Ruhr University Bochum and the Max Planck Institute for Security and Privacy describes a subexponential classical algorithm for elliptic-curve discrete logs, built on an OpenAI algorithm. The authors write that their estimated crossover "lies far beyond" deployed curves such as P-256, P-521, and Ed25519. Nothing public ties that paper to the labs' findings or to this warning.

We are not describing how to forge a proof. No method has been published, and we would not walk through one if it had.

## Detection and indicators

There are no published indicators of compromise, because no attack has been published. What can be watched:

- **Unusual withdrawals.** A forged-proof theft would show up as withdrawals that drain a pool faster than normal user exits. 0xbow and The Block both describe watching onchain flows. Normal user withdrawals after the warning are expected and are not a sign of attack.
- **Project announcements.** Watch the official channels of Tornado Cash interfaces you already trust, RAILGUN, Privacy Pools, Linea, and any rollup or bridge you use.
- **Scam sites.** The Foundation expects fake sites and fake "recovery services." Anyone asking for your Tornado Cash note can take your deposit.

> **Where guidance comes from.** The Ethereum Foundation blog (blog.ethereum.org) and its X account, then each project's own site and verified account. No legitimate party will ask for your note or seed phrase.

> **Builders.** If your contracts call the BN254 precompiles (addresses 0x06, 0x07, and 0x08) or embed a Groth16 or PLONK verifier over BN254, list them and note what else stands between a forged proof and user funds.

## Protect yourself roadmap

### Individuals and families

1. If you have a Tornado Cash deposit, plan to withdraw it over the coming weeks. The Foundation says not to panic or rush: it is one transaction per deposit.
2. Withdraw to a wallet you control. For privacy, the Foundation suggests a fresh address for each withdrawal.
3. Never share your note. It is the key to your deposit. Only enter it into a Tornado Cash interface you trust, and ignore anyone offering to "recover" or "migrate" funds for you.
4. If you use RAILGUN or Privacy Pools, read their own announcements. Privacy Pools recommends v2 going forward, because v1 cannot be upgraded.
5. If you only hold ETH or tokens in a normal wallet, you do not need to do anything, according to the Foundation.

### Small business

1. If your business treasury used a BN254-based privacy tool, follow the same withdrawal steps and record each transaction for your accountant.
2. Brief staff that "Tornado Cash recovery" or "BN254 migration" messages are likely scams.
3. Check any vendor, wallet, or payment tool you depend on for a statement on BN254 exposure.

### Enterprise

1. Inventory every contract and service that verifies BN254 proofs, including rollups, bridges, and zk apps on any chain.
2. For each, document the defense in depth: permissioned proving, delays, monitoring, security councils, or multi-proof setups. The Foundation asks for exactly this review.
3. Plan a move to hash-based proof systems or other post-quantum options "in due course," as Drake puts it. Do not rush contract changes in a way that adds new risk.
4. Set alerts for abnormal outflows from pools or bridges you operate, and know who you would call. Drake says SEAL 911 has been briefed.
5. Track the IRTF and NIST guidance on pairing-friendly and post-quantum cryptography, and the Ethereum Foundation's roadmap updates.

### What not to panic about

- Ethereum itself is not at risk, per the Foundation, and ordinary wallets need no action.
- No attack has been published and no theft has been reported as of Dec 6, 2026, 17:45.
- This warning is about BN254 specifically. It does not say P-256, Ed25519, secp256k1, or the web's HTTPS certificates are broken.
- The Dec 2 preprint's authors say their analysis gives no improvement over the standard attack for curves such as P-256 and Ed25519.

## Broader context and lessons learned

This is the first warning on a named, deployed scheme from a major crypto organization that we have seen since the AI labs' Dec 5 statement, which we covered on the [IA-010](https://intelligenceadjacent.com/episodes/ai-cracked-encryption-rumor/) and [IA-013](https://intelligenceadjacent.com/episodes/chrome-p256-ca-key-distrust/) notes. But the connection is an inference. The labs named no algorithm, and the Foundation did not say what it knows.

What people assume vs what the record shows: many readers will hear "elliptic curves were weakened" and assume everything is broken. The record shows one curve, already below its original security target, losing the trust of the people who maintain it, with no public attack.

Lessons that hold either way:

- Immutable contracts cannot take a crypto upgrade. Tornado Cash's only fix is for users to leave.
- Defense in depth matters. Systems with delays, councils, and multiple checks have time to react.
- Calm, specific guidance beats silence. The Foundation told users exactly what to do and what not to do, and said what it did not know.

## Free tools, trainings, and runbooks

- [Ethereum Foundation Blog, BN254 security warning](https://blog.ethereum.org/2026/12/06/bn254-security-warning). The primary guidance, including the safe-withdrawal steps.
- [ethereum.org, "Zero-knowledge proofs"](https://ethereum.org/en/zero-knowledge-proofs/). A plain explanation of what SNARK proofs do.
- [EIP-196](https://eips.ethereum.org/EIPS/eip-196) and [EIP-197](https://eips.ethereum.org/EIPS/eip-197). The BN254 precompiles, for builders checking exposure.
- [EIP-2537](https://eips.ethereum.org/EIPS/eip-2537). The BLS12-381 precompiles that many newer systems use.
- [IRTF CFRG, "Pairing-Friendly Curves"](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves). Background on pairing-curve security levels.
- [Security Alliance (SEAL 911)](https://securityalliance.org/). The crypto security response group Drake says has been briefed.
- [Privacy Pools v2 announcement](https://0xbow.io/blog/privacy-pools-v2-is-live). How v2 differs from v1, for Privacy Pools users.

## Sources

### Cited and authoritative

1. [Ethereum Foundation Blog, Justin Drake and Antonio Sanso, "A security warning about the BN254 curve"](https://blog.ethereum.org/2026/12/06/bn254-security-warning), Dec 6, 2026. Used for: the warning text, the withdrawal advice and safety steps, RAILGUN and Privacy Pools named, the rollup and bridge advice, and that Ethereum L1 and ordinary wallets are not affected.
2. [Ethereum Foundation on X](https://x.com/ethereumfndn/status/2129579712187949567), Dec 6, 2026, 14:12. Used for: the time of the announcement and its plain-language summary.
3. [Justin Drake on X](https://x.com/drakefjustin/status/2129579814008893844), Dec 6, 2026, 14:12. Used for: his claims on attack reach and cost, the hardcoded curve in Tornado Cash, RAILGUN's size and upgrade window, rollup defense in depth, SEAL 911, and his link to the labs, all attributed to him.
4. [Vitalik Buterin on X](https://x.com/VitalikButerin/status/2129619575419617493), Dec 6, 2026, 16:50. Used for: the stated reasoning (whisper networks, "significantly weakened", "not laptop-attackable") and his security-level estimates, attributed to him.
5. [RAILGUN on X](https://x.com/RAILGUN_Project/status/2129601273343402406), Dec 6, 2026, 15:38, and [a follow-up](https://x.com/RAILGUN_Project/status/2129618103109587330) at 16:44. Used for: no specific vulnerability detailed or proven, and its upgrade path.
6. [0xbow (Privacy Pools) on X](https://x.com/0xbowio/status/2129629596723151160), Dec 6, 2026, 17:30. Used for: no known exploit, no unusual onchain activity, forged withdrawals as the theoretical risk, past activity not exposed, v2 upgradeable and v1 not.
7. [Linea on X](https://x.com/LineaBuild/status/2129588252923277581), Dec 6, 2026, 14:46. Used for: no known exploit and that a forged proof alone cannot finalize state.
8. [The Block, "Ethereum Foundation says widely used cryptography is weak, urges Tornado Cash users to withdraw funds"](https://www.theblock.co/news/ecosystems/2026-12-06-ethereum-foundation-says-widely-used-cryptography-is-weak-urges-tornado-cash-users-to-withdraw-funds-450811), Dec 6, 2026. Used for: pool balances, withdrawals after the warning, and that neither post said who found the weakness.
9. [Anthropic, "Joint statement from Anthropic and OpenAI on recent advances in cryptography"](https://www.anthropic.com/news/joint-statement-cryptography), Dec 5, 2026. Used for: what the labs confirmed, and that they named no algorithm and did not publish methods.
10. [OpenAI, joint statement on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/), Dec 5, 2026. Used for: the same statement on OpenAI's site.
11. [Akshima et al., "A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm"](https://raw.githubusercontent.com/bochum-crypto/subexponential-ecdl/main/subexponential-ecdl.pdf), Dec 2, 2026. Used for: the preprint context and its statement that the crossover lies far beyond deployed curves.
12. [IRTF CFRG, "Pairing-Friendly Curves" draft 16](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves), Nov 16, 2026. Used for: BN254's estimated security of about 100 bits after the 2016 exTNFS work.
13. [EIP-196](https://eips.ethereum.org/EIPS/eip-196) and [EIP-197](https://eips.ethereum.org/EIPS/eip-197), 2017. Used for: the alt_bn128 precompiles and their purpose of verifying zkSNARKs.
14. [Decrypt, "Tornado Cash Users Told to 'Calmly' Withdraw Funds as Ethereum Foundation Flags BN254 Flaw"](https://decrypt.co/384656/tornado-cash-users-told-to-calmly-withdraw-as-ethereum-foundation-flags-bn254-flaw), Dec 6, 2026. Used for: independent confirmation of the warning's wording and that it did not say how the weakness was found.

### Research and inspiration

- [crypto.news, "Ethereum Foundation declares BN254 insecure, urges Tornado Cash withdrawals"](https://crypto.news/ethereum-foundation-bn254-security-warning-tornado/). Notes that no attack details or compute cost were published.
- [TokenPost, "RAILGUN Says Funds Are Safe After Ethereum Flags BN254 Risk"](https://www.tokenpost.com/news/technology/69899). Summary of RAILGUN's response.
- [BlockTempo, RAILGUN and Linea respond to the BN254 warning](https://www.blocktempo.com/railgun-linea-respond-bn254-warning-say-funds-safe-no-exploit/). Chinese-language roundup of project responses.
- [The Defiant, "Ethereum Foundation Urges Tornado Cash Withdrawals"](https://thedefiant.io/news/security/ethereum-foundation-urges-tornado-cash-withdrawals). Another same-day report.
- [0xbow, "Privacy Pools v2 is live"](https://0xbow.io/blog/privacy-pools-v2-is-live). Background on Privacy Pools v1 and v2.
- [Linea, "Linea proved the EVM the hard way. Here's what comes next"](https://linea.build/blog/linea-proved-the-evm-the-hard-way-heres-what-comes-next). Linea's move to a hash-based prover.
- [Barbulescu and Duquesne, "Updating Key Size Estimations for Pairings"](https://link.springer.com/article/10.1007/s00145-018-9280-5). The 100-bit estimate for BN curves.
- [Aranha, El Housni, and Guillevic, "A survey of elliptic curves for proof systems"](https://eprint.iacr.org/2022/586). Refined BN254 estimates and curve choices for SNARKs.
- [EIP-2537](https://eips.ethereum.org/EIPS/eip-2537). BLS12-381 precompiles.
- [ethereum.org, "Zero-knowledge proofs"](https://ethereum.org/en/zero-knowledge-proofs/). Plain-language background.
- [Security Alliance (SEAL 911)](https://securityalliance.org/). Crypto incident response group.
- [Intelligence Adjacent, IA-010 notes](https://intelligenceadjacent.com/episodes/ai-cracked-encryption-rumor/). Our running coverage of the AI-cryptography claims.
- [Intelligence Adjacent, IA-013 notes](https://intelligenceadjacent.com/episodes/chrome-p256-ca-key-distrust/). The Chrome P-256 distrust and the labs' statement.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 6, 2026 | Page created for breaking Short episode IA-018, with the YouTube link. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-018. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is financial, legal, or investment advice, or exploit guidance.
