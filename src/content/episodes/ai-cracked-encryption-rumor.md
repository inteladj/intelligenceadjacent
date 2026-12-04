---
title: "The rumor said AI cracked encryption. The paper's first word was Galactic."
date: 2026-12-01
slug: ai-cracked-encryption-rumor
summary: "On Nov 30, 2026, Anthropic published theoretical papers on lattice cryptography, and the Cryptography Incident Review Group issued its first assessment. The result is a quantum algorithm against certain post-quantum lattice problems. CIRG says the cost against current ML-KEM and ML-DSA parameter sets is galactic. Anthropic said the findings do not have practical, real-world consequences for today's security systems. No RSA-2048 break was shown."
youtube: "https://youtu.be/WFsqwPXwUqQ"
tags:
  - encryption
  - post-quantum
  - lattice-cryptography
  - anthropic
  - cirg
  - ml-kem
  - ml-dsa
  - ai-security
cve: []
severity: Informational
status: assessed
episode: "IA-010"
pillar: AI and security
updated: 2026-12-04
draft: false
corrections:
  - date: 2026-12-01
    change: Page created
    reason: Initial publication
  - date: 2026-12-01
    change: "Replaced the long-form and both Shorts. This page now links https://youtu.be/e3ITDsA4xfc (e3ITDsA4xfc), https://youtu.be/R8LKVfSXoI8 (R8LKVfSXoI8), and https://youtu.be/G8dkVm1Apow (G8dkVm1Apow)."
    reason: The first public uploads pronounced AI too slowly and left long gaps in the opener.
  - date: 2026-12-01
    change: "Replaced the long-form and both Shorts again. This page now links https://youtu.be/WFsqwPXwUqQ (WFsqwPXwUqQ), https://youtu.be/FcRo0P6dI54 (FcRo0P6dI54), and https://youtu.be/5hCLX1iNJ-M (5hCLX1iNJ-M)."
    reason: "Re-voiced with fewer repeated names and steadier name pronunciation; replaced e3ITDsA4xfc, R8LKVfSXoI8, and G8dkVm1Apow."
  - date: 2026-12-02
    change: "Logged the Dec 2, 2026 US agency and eight-company post-quantum statements, the Cloudflare CEO's remark that the briefing is separate from the Nov 30 papers, and Cloudflare's move of its full post-quantum target from 2029 to 2027. As of Dec 3, 2026, no public working attack has been shown, and NIST has made no statement."
    reason: Official statements dated Dec 2, 2026, and Dec 3 UTC follow-ups
  - date: 2026-12-03
    change: "Noted that OpenSSL 3.5 uses hybrid post-quantum TLS key exchange by default, and that the OpenSSL FIPS Provider 3.5.9 holds NIST CMVP certificate #5586, issued Nov 13, 2026, covering ML-KEM, ML-DSA, and SLH-DSA. OpenSSL 3.0 reached end of life on Sep 7, 2026."
    reason: Official CMVP certificate and OpenSSL Corporation announcement, verified Dec 3, 2026
  - date: 2026-12-03
    change: "Logged Dec 3, 2026 remarks by UK NCSC CTO Ollie Whitehouse, as reported by The Record and The Register: a separate, undisclosed discovery affecting algorithms currently in use; not in the same ballpark as Anthropic's research; the discovery is new and valid; no immediate threat; it stays the domain of national security; the public should not worry about their bank account security; PQC deadlines are not optional; about 70% of UK internet traffic is already post-quantum protected; the highest-priority-systems deadline is unchanged. He said the NCSC learned of it from its US partner via classified channels, declined to name the algorithms or say whether quantum is involved, and said questions about who made the discovery were for NSA. No written NCSC statement was published for Dec 3, 2026."
    reason: Remarks reported by The Record and The Register, verified Dec 3, 2026. No written NCSC statement for that day.
  - date: 2026-12-04
    change: "Logged Dec 3, 2026 follow-ups: Chrome intends to stop trusting CA keys using ECDSA P-256 as of Mar 15, 2027; Mozilla says it understands there has been a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem, without naming it; NIST issued its first statement; Google Trust Services and Let's Encrypt changed issuance defaults and guidance. Softened the elliptic-curve line in What not to panic about. No algorithm or technique has been publicly disclosed."
    reason: Official Chrome, Mozilla, NIST, Google Trust Services, and Let's Encrypt posts, verified Dec 4, 2026
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Anthropic published four theoretical papers on lattice cryptography, and the Cryptography Incident Review Group (CIRG) issued an initial assessment. The most prominent claim is a quantum, quasi-polynomial algorithm against certain module-lattice problems, including some versions of Ring-LWE and Module-LWE, which underpin NIST's post-quantum standards ML-KEM and ML-DSA.
- **Status:** Anthropic said the results "do not have practical, real-world consequences for today's security systems." CIRG says the cost against current parameter sets is "galactic," and that even 2^1000 quantum operations would be far below the cost for the smallest sets, ML-KEM-512 and ML-DSA-44. The papers and the assessment are dated Nov 30, 2026. Anthropic's official post went out at 23:01 UTC that day.
- **Do this now:** Do not panic, and do not move cryptocurrency or change everyday passwords because of a headline. Watch for "quantum-safe wallet" and "move your coins now" pitches riding this news. If you run cryptography for an organization, keep the post-quantum transition going, choose the highest security level you can support, and prefer hybrids and agile designs.
- **The contrast:** a lot of people heard that an AI had cracked the encryption that protects the internet, or had broken RSA or Bitcoin. What was published is a theoretical quantum speedup against certain structured lattice problems, with a galactic cost, and with no practical break of today's systems. No RSA-2048 break was shown. Bitcoin and Ethereum do not use these lattices.
- **Update (Dec 3, 2026):** The UK NCSC's CTO, Ollie Whitehouse, told journalists of a separate, undisclosed discovery affecting algorithms "currently in use." He said it was "not in the same ballpark" as Anthropic's research, that "there is no immediate threat," and that the public "should not worry about their bank account security." There is no written NCSC statement for Dec 3, 2026; these are remarks reported by The Record and The Register.
- **Update (Dec 4, 2026):** On Dec 3, 2026, Chrome said it intends to stop trusting certificate authority keys that use ECDSA P-256 as of Mar 15, 2027, citing "increased urgency." Mozilla said the discoveries have not been disclosed to it, but that it understands there has been "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem." Neither names the algorithm or the technique, and nobody has publicly shown that P-256 is broken. This is separate from the Nov 30 lattice papers covered here.

| Galactic | No practical break | Nov 30, 2026 |
| --- | --- | --- |
| CIRG's word for the cost against current ML-KEM and ML-DSA parameter sets | Anthropic's official wording on today's security systems | Date of the CIRG assessment and the paper release (23:01 UTC) |

## Am I affected?

If you are asking whether this paper opened your bank app, your HTTPS sessions, or your Bitcoin wallet today, the public record says no. Anthropic, CIRG, and Cloudflare all say the work does not have practical consequences for deployed systems at current parameter sizes.

You may still be affected in two narrower ways. First, you may see phishing or "move your crypto now" scams that ride the headlines. Treat those as untrusted, even if they mention Anthropic, CIRG, lattices, or post-quantum wallets. Second, if you are already migrating to post-quantum cryptography, CIRG's advice is to continue that work, not pause it. Delaying the transition, the group says, would leave you on older systems that a future quantum computer could break with far fewer resources than this new attack requires.

This page is not a notice that a particular product or wallet was compromised. There is no CVE, and as of Dec 1, 2026, we have not found a public statement from NIST about these papers.

## What happened

For about a week before the papers, rumors spread that an AI lab had made a major cryptography breakthrough, including a separate claim that RSA-2048 had been cracked. Scott Aaronson wrote on Nov 25, 2026, that he was virtually certain labs were sitting on cryptography "bombshells," and that he was much less confident about their specific nature. He said he did not want to spread unverified rumors. Nature published a rumor explainer the next day.

In the background was MIT's Lattice Frontier workshop, held Nov 16 and Nov 17, 2026. Public GitHub history of the schedule, documented by Chip Dispatch, shows a Nov 17 noon slot titled "Understanding the Anthropic results," added on Nov 16 at 15:20 UTC, then renamed "Discussion" on Nov 29 at 15:33 UTC. The listing did not name a speaker and did not describe the results. A panel title is not a paper, and this page does not treat it as proof that Anthropic presented on stage.

CIRG's site went live around the same time with 21 well-known cryptographers. The group says it advises on how to disclose a break and plan for cryptographic resilience. At first, its only public page was a forthcoming-statement placeholder. Steve Weis, an engineer at Anthropic, shared the site, then said CIRG is an independent review group, not an Anthropic group.

On Nov 29 at 17:40 UTC, Elon Musk replied that he had "heard this from a few people" to a separate RSA-2048 rumor, not to the later lattice post. At 19:49 UTC, Andrew Curran posted that Anthropic had presented a theoretical lattice-cryptanalysis result at the workshop, and that a statement could come as early as Monday. That post spread widely. Coinbase, in a Nov 28 blog post, said it had seen no specific, actionable information showing an immediate practical threat.

The documents landed on Nov 30, 2026. CIRG published "Initial Assessment of Anthropic's Findings on Lattice Cryptography," saying Anthropic had shared the results with several of its members on Nov 16. At 23:01 UTC, Anthropic posted that it had released four theoretical papers, found using unreleased Claude models, with drafts previously shared with outside cryptographers and the U.S. government. The company said the results do not have practical, real-world consequences for today's security systems.


| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| 2026-11-16 | Anthropic shares draft lattice results with several CIRG members, and (per Anthropic) with outside cryptographers and the U.S. government | CIRG assessment; Anthropic official X post, Nov 30, 2026, 23:01 UTC |
| 2026-11-16 15:20 | Workshop schedule slot for Nov 17, 12:00-12:30, set to "Understanding the Anthropic results" | Chip Dispatch, citing the zkpstandard/latticefrontier GitHub history |
| 2026-11-16 to 2026-11-17 | MIT Lattice Frontier workshop at MIT CSAIL | Chip Dispatch; workshop repository |
| 2026-11-25 | Scott Aaronson writes that he is virtually certain labs are sitting on cryptography "bombshells," and much less confident about their specific nature | Aaronson, Nov 25, 2026 post |
| 2026-11-26 | Nature publishes an explainer that treats an internet-encryption break as a rumor | Nature |
| 2026-11-28 | Coinbase blog: no specific, actionable practical threat seen; no demonstrated break of a major blockchain signature scheme | Coinbase |
| 2026-11-28 / 2026-11-29 | CIRG's site appears; Weis posts the link, then clarifies that the group is independent | CyberScoop, Nov 29; The Verge |
| 2026-11-29 15:33 | The workshop slot is renamed "Discussion" (commit fc671dd) | GitHub; Chip Dispatch |
| 2026-11-29 17:40:35 | Musk replies that he has heard a claim from a few people; The Verge places that reply on a separate RSA-2048 rumor | X post id 2127095392907248028; The Verge |
| 2026-11-29 19:49:39 | Andrew Curran posts that Anthropic presented a theoretical lattice result at the workshop; the post spreads widely | X post id 2127127873802911864; CyberScoop; The Verge |
| 2026-11-30 morning, before the papers | Coinbase CSO Jeff Lunglhofer writes that a leaked title pointed to a quantum module-lattice algorithm with no practical application | The Verge, quoting Lunglhofer |
| 2026-11-30 | CIRG publishes its initial assessment | cirg.org/statements/1/ |
| 2026-11-30 18:30 | The Guardian first publishes a headline that Anthropic "has cracked form of advanced data protection encryption" (13:30 EST); a later update quotes Anthropic's no-practical-consequences line | The Guardian |
| 2026-11-30 23:01:32 | Anthropic posts the official announcement and four papers on GitHub | X post id 2127538548119339339; github.com/anthropics/formal-math |
| 2026-12-01 | CoinDesk reports a bitcoin dip and rebound around the news; MIT Technology Review and Cloudflare publish follow-ups | those outlets |
| 2026-12-02 | NSA advises National Security Systems owners, operators, and vendors to immediately accelerate the transition to post-quantum cryptography, and releases advisory "Immediate Actions to Push Toward Post-Quantum" (PP-26-4956). The release says frontier SI companies disclosed discoveries that impact the security of some cryptographic systems currently in use, and that this "presents a significant threat." | NSA press release, Dec 2, 2026; NSA CSA PP-26-4956 |
| 2026-12-02 | The Office of the National Cyber Director, the NSA, and CISA issue a joint statement: "Recently, American SI companies have disclosed discoveries that impact the security of some cryptography currently in use. Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography." | CISA joint statement, Dec 2, 2026; White House PDF |
| 2026-12-02 | The UK National Cyber Security Centre says the NSA advisory "discusses a threat to certain forms of cryptographic systems currently in use," and that organizations should keep to the NCSC's post-quantum migration timelines, with a focus on completing the highest-priority actions by Jan 1, 2031. It also says that for most users and systems, a measured approach to migration should be taken. | NCSC, Dec 2, 2026 |
| 2026-12-03 03:18:54 | Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle publish a two-sentence joint statement supporting U.S. government guidance to move to the algorithms in the NIST Post-Quantum Cryptography standards "and to accelerate the migration as soon as possible." Official pages are dated Dec 2, 2026. Anthropic's official X post is at 03:18:54 UTC on Dec 3. | anthropic.com; openai.com; Anthropic X post id 2128328091781226844 |
| 2026-12-03 03:25:12 | Cloudflare CEO Matthew Prince writes that Cloudflare was briefed, that "it's a big deal," and that details cannot yet be shared, and that it is urgent to move encrypted systems to post-quantum standards. In a later reply the same day (04:24:45 UTC) he says what Cloudflare was briefed on is "siloed from what was announced yesterday" and "Two completely separate things." | X posts id 2128329678633287903 and 2128344665791598969 |
| 2026-12-03 | Cloudflare publishes "Project Quantum Leap," moving its target to be fully post-quantum from 2029 to 2027. | Cloudflare blog, Dec 3, 2026 |
| Dec 3, 2026 | NCSC CTO Ollie Whitehouse tells journalists of a separate, undisclosed discovery affecting algorithms in use, with no immediate threat. | The Record; The Register |
| Dec 3, 2026 | NIST says it remains confident in its PQC standards and urges organizations to "aggressively accelerate" migration. | NIST statement, Dec 3, 2026 |
| Dec 3, 2026 | Chrome says it intends to stop trusting CA keys using ECDSA P-256 as of Mar 15, 2027, citing increased urgency. | Chrome Security Team, Google |
| Dec 3, 2026 | Mozilla says it understands a classical advance hit at least one widely deployed public-key system; none named. | Mozilla blog |
| Dec 3, 2026 | Let's Encrypt recommends ACME clients default to ECDSA P-384, or RSA 3072, for new certificates. | Let's Encrypt |
| Dec 3, 2026, 23:49 | Google Trust Services discourages chains to GTSR4 and GlobalSign ECC Root CA - R4 and makes RSA (GTS R1) its default. | Google Trust Services status dashboard |

The Guardian's first version went out at 18:30 UTC, before Anthropic's 23:01 UTC post. The later update includes Anthropic's official wording, but the "cracked" headline stayed in place. We cite that headline as an example of overclaiming coverage, not as a source for the math.

> **Update (Dec 3, 2026):** Ollie Whitehouse, the UK NCSC's chief technology officer, spoke to journalists on Dec 3, 2026. There is no written NCSC statement for that day. The remarks below are as reported by Alexander Martin at The Record and by Connor Jones at The Register (The Register's article is timestamped 16:33 UTC). Whitehouse said the discovery was "related to other algorithms in use, currently in use," and was "not in the same ballpark" as Anthropic's research. He said, "There has been a discovery… that discovery is new, and that discovery is valid." He declined to name the algorithms or say whether quantum computers were involved. He said the NCSC learned of the discovery from its US partner through classified channels, and that questions about who made the discovery, and why details had not been made public, were "for NSA." This page does not guess at either. He stressed that "there is no immediate threat," that he did not expect criminals to be able to exploit it, that it would remain "the domain of national security," and that members of the public "should not worry about their bank account security." He said about 70% of UK internet traffic is already post-quantum protected, that the highest-priority-systems deadline is unchanged, and, of those deadlines, "These aren't optional." ([The Record](https://therecord.media/uk-cryptography-cyber-encryption); [The Register](https://www.theregister.com/security/2026/12/03/cto-at-uk-cyber-agency-there-is-an-undisclosed-issue-with-current-cryptography-but-no-immediate-threat/5314346))

## Technical breakdown

This is a high-level description, not an attack walkthrough, and it is not a recipe for running the algorithms.

A lattice, in this setting, is a grid that repeats in many dimensions. If you have the secret, you can find your way through it. If you do not, finding the hidden point is extremely hard, even for a future quantum computer. That hardness is why NIST chose lattice-based schemes as post-quantum standards. The two names you will see most often are ML-KEM, a key-encapsulation method standardized in FIPS 203, and ML-DSA, a digital signature method standardized in FIPS 204. They are meant to protect data against quantum computers that do not exist at the required scale yet, and to replace older public-key systems that a large quantum computer could break more easily.

Anthropic's lead paper is titled "Galactic quasi-polynomial quantum algorithms for integral and module lattices." The abstract says the algorithms are galactic: the bounds on their running times are asymptotic, and they are not practical for the parameter sets of ML-KEM and ML-DSA. The repository also includes a Lean 4 formalization. CIRG's most prominent-claim summary is a quantum, quasi-polynomial-time algorithm for attacking certain module-lattice problems, including some versions of Ring-LWE and Module-LWE.

When that algorithm is applied to the current NIST standards, CIRG says it requires vastly more computation than the best previously known attacks. Those earlier attacks were already far beyond practical reach, and CIRG calls the scale of the new attack galactic. The group also notes that the method requires large-scale quantum computation, which is more costly than classical computation of a comparable size. As a scale reference, CIRG says that even 2^1000 quantum operations would be far below the cost for ML-KEM-512 and ML-DSA-44, even under assumptions favorable to the attacker. That figure is about operations, not a claim that someone built a machine with that many qubits.

The part that matters to researchers is asymptotic. CIRG says that if these standards were scaled up in a certain way, by growing the ring degree n, their quantum security would increase much more slowly than previously believed. The actual standards do not scale that way. They keep n fixed at 256 and raise the security level by increasing the rank, meaning the number of components.

Anthropic reported no improvement in classical, meaning non-quantum, attacks on mainstream lattice systems, and no improvement in quantum attacks on unstructured lattices. Other papers in the same set, CIRG says, strengthen the theoretical case for unstructured lattices. Anthropic said it still believes ML-KEM and ML-DSA are among the strongest public-key algorithms available, but that these results lower its long-term confidence in structured lattices. CIRG says it is reasonable to expect the attack to be improved, and that the key question is whether those improvements will actually reduce the cost of breaking the current standards.

"Galactic" is a standard term in computer science for an algorithm that can look efficient in the math and still be useless at realistic sizes. Vinod Vaikuntanathan of MIT, a CIRG member, told NPR the attack is "very, very theoretical," and only relevant if quantum computers were "larger than the Earth or more." Cloudflare said the research does not impact the security of deployed cryptosystems, and that a future quantum computer would be more likely to break older systems such as RSA and elliptic curves first.

No RSA-2048 break was shown. Bitcoin and Ethereum do not use these lattices. Researchers told CoinDesk that both secure transactions with elliptic-curve signatures. CoinDesk also reported that bitcoin fell to an overnight low near $57,800, then rebounded to just above $61,000. Treat that move as coincident with the headlines, not as proof that the rumor caused it.

## Detection and indicators

There is no host compromise, malware family, or indicator-of-compromise list attached to this paper drop. You should not hunt for a "lattice exploit" in your logs on the basis of this research.

What you can watch for is the social layer that followed the rumor. Messages that tell you to move coins immediately, install a "quantum-safe wallet," or hand over a seed phrase "before encryption fails" should be treated as scams until proven otherwise. We did not independently confirm a specific live campaign in this pass, so this is a precaution, not a named incident.

If a future claim says encryption has actually been broken, these are the checks that would have caught this rumor cycle early:

- Who is the source?
- Is there a paper you can actually read?
- Is the claim practical, or only asymptotic, meaning it looks better as the numbers get huge?
- What do independent cryptographers say, especially people who have read the work?

If those answers are missing, you are looking at a rumor, not a break.

## Protect yourself roadmap

### Individuals and families

1. Do not panic, and do not move cryptocurrency, seed phrases, or everyday passwords because a headline said encryption was cracked.
2. Watch for messages that tell you to install a "quantum-safe wallet," send coins to a "safe" address, or hand over a seed phrase "before encryption fails." Treat those as scams until you prove otherwise through a channel you already trust.
3. If you want the primary record, read the CIRG assessment and the papers linked below. You do not need a new app to do that.
4. A reported bitcoin price swing around this news is coincident with the headlines, not proof that the rumor caused it, and not a reason to trade in a rush.

### Small business

1. Tell staff the same thing: this is a theoretical result with a galactic cost, not a reason to move funds or change vendor cryptography overnight because of a viral post.
2. Keep any already-planned post-quantum or crypto-agility work on the calendar. Do not cancel it, and do not invent an emergency cutover.
3. Point people who ask for "the paper" to the official CIRG assessment and the Anthropic GitHub papers, not to a screenshot of a headline.

### Enterprise

This tier is for teams that already own post-quantum migration, TLS, or key-management work.

1. Continue the move to post-quantum cryptography. CIRG's recommendation is to keep going, not to abandon the current standards.
2. Where you can support it, choose the highest security level of the current lattice standards, prefer hybrid classical-plus-post-quantum designs, and keep cryptographic agility so you can change algorithms later.
3. CIRG also recommends diversifying future standards, including continued work on unstructured lattices. That is a standards-planning point, not a "rip and replace today" order.
4. If a vendor or a news summary tells you to rotate everything immediately because "AI cracked encryption," ask for the paper and for an independent reading. The official record on Nov 30, 2026 was: no practical, real-world consequences for today's security systems, and a galactic cost against current ML-KEM and ML-DSA parameter sets.
5. OpenSSL 3.5, an LTS release from April 2025, uses hybrid post-quantum key exchange (X25519MLKEM768) by default for TLS. Upgrading moves connections to post-quantum key exchange wherever the peer supports it, while certificates and signatures stay classical for now.
6. Teams bound by FIPS 140-3 also now have a validated option: the OpenSSL FIPS Provider 3.5.9, NIST CMVP certificate #5586, issued Nov 13, 2026, which includes ML-KEM, ML-DSA, and SLH-DSA. OpenSSL 3.0 reached end of life on Sep 7, 2026.

### What not to panic about

You do not need to assume the encryption that protects the internet, or the signatures that move Bitcoin and Ethereum, were broken. No RSA-2048 break was shown. Bitcoin and Ethereum use elliptic-curve signatures, not these structured lattices (that point is about the Nov 30 lattice papers only; see the Dec 4 update below). Anthropic said the findings do not have practical, real-world consequences for today's security systems. CIRG called the cost against current parameter sets galactic.
On Dec 3, 2026, in remarks reported by The Record and The Register, NCSC CTO Ollie Whitehouse said of a separate, undisclosed discovery affecting algorithms currently in use that "there is no immediate threat," and that the public "should not worry about their bank account security."

Update (Dec 4, 2026): Elliptic curves are no longer something this page can describe as untouched by this week's news. On Dec 3, 2026, Mozilla said it understands there has been "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem," and Chrome said it intends to stop trusting CA keys using ECDSA P-256 as of Mar 15, 2027. Neither names the affected system or a technique, and the Dec 2 joint statement from the ONCD, the NSA, and CISA says the advances "do not present an immediate and widespread threat." Some practitioners read the NSA advisory as pointing at 256-bit elliptic curves; that is an inference, not a disclosure. Bitcoin and Ethereum sign with secp256k1, a different curve from P-256, and no official source has named it as affected or unaffected. You still do not need to move coins or change everyday passwords because of a headline.

You do not need to treat a workshop panel title as a paper, or a viral post as a substitute for the assessment. You do not need to invent a motive for Anthropic. The overclaim came from the rumor cycle: a closed workshop, a separate RSA rumor, a viral post, and some headlines.

A future improvement of this attack is an open research question. CIRG says it is reasonable to expect improvements, and that the key issue is whether those improvements will actually reduce the cost of breaking the current standards. That is a reason to keep watching official assessments, not a reason to panic today.

## Broader context and lessons learned

The useful habit is a four-part test for the next "X cracked encryption" headline: Who is the source? Is there a paper you can actually read? Is the claim practical, or only asymptotic, meaning it looks better as the numbers get huge? What do independent cryptographers say, especially people who have read the work?

"Galactic" is a standard computer-science term, not marketing. An algorithm can look efficient in the math and still be useless at realistic sizes. That is the gap this episode is about.

NIST had not published a statement on these papers as of the research pass for this episode. Absence of a comment is not a finding.

## Free tools, trainings, and runbooks

- [CIRG: Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/): the independent written assessment, including the galactic-cost reading and the continue-the-transition recommendations.
- [CIRG homepage](https://cirg.org/): the group's self-description and member list.
- [Anthropic formal-math lattices papers](https://github.com/anthropics/formal-math/tree/main/lattices): the four papers and the Lean 4 formalization, including the lead paper titled "Galactic quasi-polynomial quantum algorithms for integral and module lattices."
- [NIST Post-Quantum Cryptography project](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography): background on ML-KEM (FIPS 203) and ML-DSA (FIPS 204). This is the standards page, not a statement on these papers.
- [Cloudflare: Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/): a Dec 1, 2026 operator-facing reading that the research does not impact deployed cryptosystems.
- [Coinbase: AI and cryptography](https://www.coinbase.com/blog/ai-and-cryptography-what-we-know-and-how-we-protect-client-assets): a Nov 28, 2026 pre-drop official comment on the rumor week, including that RSA is not what blockchains use for signatures.
- [CISA: Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing): useful if scam messages start riding this news. This is general phishing guidance, not a CISA statement on the papers.
- [NIST CMVP certificate #5586, OpenSSL FIPS Provider](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5586): the FIPS 140-3 validation record, issued Nov 13, 2026. The approved algorithm list includes ML-KEM, ML-DSA, and SLH-DSA.
- [OpenSSL Corporation, "OpenSSL FIPS Provider 3.5.9: FIPS 140-3 validated, post-quantum included"](https://openssl-corporation.org/blog/fips-provider-3-5-9-validated-post-quantum-included.html) (Nov 20, 2026): the vendor announcement, including that OpenSSL 3.5 uses hybrid post-quantum TLS key exchange by default and that OpenSSL 3.0 reached end of life on Sep 7, 2026.

## Sources

### Cited and authoritative

1. [Cryptography Incident Review Group, "Initial Assessment of Anthropic's Findings on Lattice Cryptography"](https://cirg.org/statements/1/) (dated Nov 30, 2026). Used for: the Nov 16 share date; the description of a quantum, quasi-polynomial algorithm against certain module-lattice problems, including some Ring- and Module-LWE versions; the finding that the cost against current ML-KEM and ML-DSA parameter sets is vastly higher than already-impractical prior attacks, and is galactic; the 2^1000 quantum-operations scale footnote for ML-KEM-512 and ML-DSA-44; the point that the significance is asymptotic as ring degree n grows, while the standards keep n=256 and raise rank; no reported improvement in classical attacks on mainstream lattice systems, or in quantum attacks on unstructured lattices, plus support for unstructured lattices; the recommendation to continue the PQC transition, choose the highest practical security level, use hybrids, design for agility, and diversify future standards; and the expectation that the attack may be improved, with the open question of whether that will cut real-world cost.
2. [Cryptography Incident Review Group, homepage and member list](https://cirg.org/). Used for: CIRG's self-description; the 21-member list, including Dan Boneh, Matthew Green, Nadia Heninger, Chris Peikert, and Vinod Vaikuntanathan; and the statements index. Members serve in a personal capacity.
3. [Anthropic official X post](https://x.com/AnthropicAI/status/2127538548119339339) (Nov 30, 2026, 23:01:32 UTC, id 2127538548119339339). Used for: the public release of the theoretical lattice papers; the line that the results "do not have practical, real-world consequences for today's security systems"; work found using unreleased Claude models; drafts shared with outside cryptographers and the U.S. government; and links to the CIRG assessment and the GitHub papers. Exact wording of clauses not visible in a raw X fetch is taken from consistent quotations in NPR, MIT Technology Review, The Verge, The Guardian, and CyberScoop.
4. [Anthropic formal-math lattices README](https://github.com/anthropics/formal-math/blob/main/lattices/README.md) and [directory](https://github.com/anthropics/formal-math/tree/main/lattices). Used for: confirmation of four papers and a Lean 4 formalization; the lead paper title, "Galactic quasi-polynomial quantum algorithms for integral and module lattices"; and the line that the results are asymptotic and not practical for the parameter sets of ML-KEM and ML-DSA.
5. [Anthropic, "Galactic quasi-polynomial quantum algorithms for integral and module lattices"](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) (Nov 2026, PDF). Used for: verifying that the paper's title and abstract begin with Galactic, and that the algorithms are not practical for ML-KEM and ML-DSA parameter sets. Not used as an exploit or implementation guide.
6. [Geoff Brumfiel, NPR, "Anthropic has found a theoretical way to crack advanced encryption"](https://www.npr.org/2026/11/30/nx-s1-6058206/anthropic-ai-lattice-advanced-encryption) (published Nov 30, 2026, 3:10 p.m. ET; updated 9:57 p.m. ET). Used for: Vinod Vaikuntanathan's on-the-record quotes, including that the attack is "very, very theoretical" and "only relevant in a world where there are quantum computers larger than the Earth or more," and NPR's quotation of Anthropic's no-practical-consequences line. Not used for NPR's anonymous 2^1000 qubits paraphrase, which conflicts in units with CIRG's quantum operations footnote.
7. [Coinbase, "AI and cryptography: What we know and how we protect client assets"](https://www.coinbase.com/blog/ai-and-cryptography-what-we-know-and-how-we-protect-client-assets) (Nov 28, 2026). Used for: the pre-publication official posture that Coinbase had not seen specific, actionable information of an immediate practical threat, and that RSA is not what blockchains use for signatures. This post predates the Nov 30 papers.
8. [Mari Galicer, Christopher Patton, and Bas Westerbaan, Cloudflare, "Post-quantum cryptography is still safe"](https://blog.cloudflare.com/pq-is-still-safe/) (Dec 1, 2026). Used for: Cloudflare's official conclusion that the research does not impact the security of deployed cryptosystems, and that a future quantum computer would be more likely to break elliptic curves and RSA first. Cloudflare's own qubit-count estimate is not used in the long-form spine.
9. [Greg Otto, CyberScoop, "Cryptographers form review group in the midst of rumors over encryption discoveries"](https://cyberscoop.com/cryptography-incident-review-group-ai-encryption-rumors/) (Nov 29, 2026). Used for: contemporaneous coverage of CIRG's launch, and Steve Weis's clarification that CIRG is independent and not an Anthropic group.
10. [Greg Otto, CyberScoop, "Anthropic's quantum research is a reason to pay attention, not a reason to worry"](https://cyberscoop.com/anthropic-claude-post-quantum-encryption-research/) (Nov 30, 2026). Used for: contemporaneous coverage of the paper drop, CIRG's galactic cost language, and Anthropic's share-with-cryptographers-and-government timeline.
11. [Amit Katwala, MIT Technology Review, "Anthropic's bombshell cryptography breakthrough is kind of fine, actually"](https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/) (Dec 1, 2026). Used for: extended quotation of Anthropic's official statement and a clear summary of CIRG's galactic-cost and continue-the-transition recommendations.
12. [Hayden Field, The Verge, "Anthropic says its AI hasn't broken current encryption standards"](https://www.theverge.com/ai-artificial-intelligence/1047388/a-mystery-cybersecurity-paper-is-sowing-panic-in-the-ai-world) (Nov 30, 2026, 23:06 UTC, later updated). Used for: the rumor-week sequence, including that Musk's reply was to a separate RSA-2048 rumor rather than to Curran, and Coinbase CSO Jeff Lunglhofer's Monday-morning comment.
13. [Nathan Brooks, Chip Dispatch, "MIT Workshop Quietly Renamed Its 'Anthropic Results' Panel"](https://chipdispatch.com/articles/mit-workshop-quietly-renamed-its-anthropic-results-panel) (Nov 29, 2026). Used for: documenting the public GitHub history of the Lattice Frontier schedule: the Nov 16, 15:20 UTC retitle and the Nov 29, 15:33 UTC rename to "Discussion." A panel title is not a paper and lists no speaker.
14. [GitHub commit fc671dd0f4bb6ebe8156477cb852e426be9b2fe3](https://github.com/zkpstandard/latticefrontier/commit/fc671dd0f4bb6ebe8156477cb852e426be9b2fe3), zkpstandard/latticefrontier (Nov 29, 2026, 15:33:15 UTC). Used for: primary confirmation of the Nov 29 schedule rename from "Understanding the Anthropic results" to "Discussion."
15. [The Guardian, "Anthropic says it has cracked form of advanced data protection encryption"](https://www.theguardian.com/technology/2026/nov/30/anthropic-to-announce-it-has-cracked-encryption-designed-to-protect-against-quantum-computers) (first published Nov 30, 2026, 13:30 EST / 18:30 UTC; updated 19:00 EST / 00:00 UTC Dec 1). Used for: the published headline wording as an example of overclaiming coverage, and for later in-story quotations of Anthropic's no-practical-consequences line. Not used as a source for the mathematical claims.

16. [Chrome Security Team, Google, "Keeping HTTPS Connections Safe in Chrome"](https://blog.google/security/keeping-https-connections-safe-in-chrome/) (Dec 3, 2026). Used for: the intent to stop trusting CA keys using ECDSA P-256 (secp256r1) as of Mar 15, 2027, the full-page warning, the CNSA 1.0 replacement guidance, and the stated reason, "increased urgency."
17. [Dennis Jackson and John Schanck, Mozilla, "Accelerating our post-quantum transition"](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) (Dec 3, 2026). Used for: the discoveries "not been disclosed to Mozilla"; "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem"; Firefox preferring P-384 ahead of X25519 and P-256 when hybrid post-quantum key exchange is unavailable; evaluating moving the Web PKI away from P-256.
18. [NIST, "NIST Statement on Implications of Recent Research on Cryptographic Security"](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) (Dec 3, 2026). Used for: NIST's confidence in its post-quantum standards, "aggressively accelerate," and a coming revised deprecation timeline.
19. [Google Trust Services status dashboard, incident notice](https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG) (began Dec 3, 2026, 23:49 UTC). Used for: discouraging chains to GTSR4 and GlobalSign ECC Root CA - R4, and the RSA (GTS R1) default.
20. [Josh Aas, Let's Encrypt, "Cryptographic Algorithm Plans and Recommendations"](https://letsencrypt.org/2026/12/03/crypto-algorithms) (Dec 3, 2026). Used for: 384-bit ECDSA roots and intermediates, and the P-384 or RSA 3072 default recommendation for ACME clients.

### Research and inspiration

1. [Scott Aaronson, Nov 25, 2026 post](https://scottaaronson.blog/?p=10379). Used for: the pre-drop "bombshells" wording and his refusal to spread unverified specifics.
2. [Scott Aaronson, "Now It Can Be Told"](https://scottaaronson.blog/?p=10405) (Nov 30, 2026, with evening update). Used for: post-publication commentary. Not used as a substitute for CIRG or the papers.
3. [Davide Castelvecchi, Nature, "Has AI just cracked Internet encryption? Rumoured 'bombshell' stuns scientists"](https://www.nature.com/articles/d41586-026-03875-6) (Nov 26, 2026). Used for: a dated snapshot of the rumor period, including Nature's framing that the break claims were unconfirmed.
4. [Shaurya Malwa, CoinDesk, "Bitcoin reclaims $61,000, Zcash jumps 10% as Anthropic's encryption scare proves theoretical"](https://www.coindesk.com/tech/2026/12/01/bitcoin-reclaims-usd60-000-zcash-jumps-10-as-anthropic-s-encryption-scare-proves-theoretical) (published Dec 1, 2026, 1:35 a.m. EST / 06:35 UTC; updated 5:40 a.m. EST / 10:40 UTC). Used for: the reported overnight low near $57,800 and rebound to just above $61,000, treated as coincident; and comments that Bitcoin and Ethereum use elliptic-curve signatures, not these lattices.
5. [Andrew Curran, X post](https://x.com/AndrewCurran_/status/2127127873802911864) (Nov 29, 2026, 19:49:39 UTC, id 2127127873802911864). Used for: the viral rumor-cycle post. Not used as a source for the math.
6. [Elon Musk, X reply](https://x.com/elonmusk/status/2127095392907248028) (Nov 29, 2026, 17:40:35 UTC, id 2127095392907248028). Used for: the reply that he had heard the claim from a few people, which The Verge places on a separate RSA-2048 rumor.
7. [Ian Sample and Aisha Down, The Guardian explainer](https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer) (Nov 30, 2026). Used for: additional example of how the drop was framed for a general audience. Not used for technical claims.
8. [AP, "Anthropic says it found a theoretical way to crack encryption that protects the internet."](https://apnews.com/article/anthropic-encryption-cryptography-lattice-88c9148acb39fb23fc344f0f53cd1596). Used for: a wire-service retelling of the no-practical-consequences line. Secondary to the X post and CIRG.
9. [The Next Web, "Anthropic says Claude found theoretical attack on post-quantum encryption."](https://thenextweb.com/news/anthropic-claude-theoretical-attack-post-quantum-encryption). Used for: a block quotation of the Anthropic X post. Later third-party comments were not independently re-audited and stay out of the script.
10. [Chip Dispatch, "Anthropic's AI Cryptanalysis Result Targets Lattices, Not RSA."](https://chipdispatch.com/articles/anthropic-s-cryptography-result-targets-lattices-not-rsa). Used for: pre-drop reporting that the expected announcement concerned module lattices, not RSA-2048. Superseded by the papers themselves.
11. [Chris Peikert, X post after the papers](https://x.com/ChrisPeikert/status/2127543051232907656) (id 2127543051232907656). Used for: awareness that a CIRG member posted a technical thread after publication. The long-form does not quote this thread.
12. [IBM, "Claude helps probe the math behind quantum-safe security."](https://www.ibm.com/think/news/anthropic-claude-math-behind-quantum-safe-security). Used for: additional industry commentary. Not cited in the script.
13. [NIST Post-Quantum Cryptography project page](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography). Used for: background on ML-KEM (FIPS 203) and ML-DSA (FIPS 204). No NIST statement on these Anthropic papers was found on this pass.
14. [Hacker News thread on the CIRG assessment](https://news.ycombinator.com/item?id=50707834). Used for: a snapshot of practitioner discussion after the drop. Not used as a source for facts.
15. [NSA, "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) (Dec 2, 2026). Used for: the advice to National Security Systems owners, operators, and vendors to immediately accelerate the transition to post-quantum cryptography; the line that frontier SI companies disclosed discoveries that impact the security of some cryptographic systems currently in use; and the separate wording that this "presents a significant threat."
16. [NSA, Cybersecurity Advisory PP-26-4956, "Immediate Actions to Push Toward Post-Quantum"](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) (Ver 1.0, December 2026). Used for: the accompanying advisory named in the Dec 2, 2026 press release.
17. [Office of the National Cyber Director, NSA, and CISA, "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) (released Dec 2, 2026). Also published as a [White House PDF](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf). Used for: the exact wording that "American SI companies have disclosed discoveries that impact the security of some cryptography currently in use" and that "recent SI advances do not present an immediate and widespread threat to that cryptography." The documents use "SI" for Super Intelligence. They do not name a company or an algorithm.
18. [Anthropic, "Joint statement on transition to post-quantum cryptography"](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) (dated Dec 2, 2026) and [OpenAI's copy](https://openai.com/index/joint-statement-post-quantum-cryptography/). Used for: the two-sentence statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle supporting U.S. government guidance to move to the algorithms in the NIST Post-Quantum Cryptography standards "and to accelerate the migration as soon as possible."
19. [Anthropic official X post](https://x.com/AnthropicAI/status/2128328091781226844) (Dec 3, 2026, 03:18:54 UTC, id 2128328091781226844). Used for: the timestamp of Anthropic's public post of the joint statement.
20. [Matthew Prince, X posts](https://x.com/eastdakota/status/2128329678633287903) (Dec 3, 2026, 03:25:12 UTC, id 2128329678633287903) and [reply](https://x.com/eastdakota/status/2128344665791598969) (04:24:45 UTC, id 2128344665791598969). Used for: the CEO's wording that Cloudflare was briefed, that "it's a big deal," and that details cannot yet be shared; and the later replies that the briefing is "siloed from what was announced yesterday" and "Two completely separate things."
21. [JP Aumasson, Mari Galicer, Sharon Goldberg, and John Graham-Cumming, Cloudflare, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027"](https://blog.cloudflare.com/project-quantum-leap/) (Dec 3, 2026). Used for: Cloudflare moving its full post-quantum target from 2029 to 2027.
22. [Richard Horne, UK NCSC, "NCSC advises urgent action on migration to post-quantum cryptography"](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography) (Dec 2, 2026). Used for: the statement that the NSA advisory "discusses a threat to certain forms of cryptographic systems currently in use," the reminder of NCSC timelines with a focus on highest-priority actions by Jan 1, 2031, and the line that for most users and systems a measured approach to PQC migration should be taken.
23. [Alexander Martin, The Record, "UK cyber agency confirms new encryption threat, separate from Anthropic research"](https://therecord.media/uk-cryptography-cyber-encryption) (Dec 3, 2026). Used for: Ollie Whitehouse's on-record remarks to journalists on Dec 3, 2026, as reported by The Record, including that the discovery was "related to other algorithms in use, currently in use" and "not in the same ballpark" as Anthropic's research; "There has been a discovery… that discovery is new, and that discovery is valid"; that he declined to name the algorithms or say whether quantum was involved; that the NCSC learned of it from its US partner through classified channels; that questions about who made the discovery were "for NSA"; "there is no immediate threat"; that it would remain "the domain of national security"; that the public "should not worry about their bank account security"; that about 70% of UK internet traffic is already post-quantum protected; that the highest-priority-systems deadline is unchanged; and "These aren't optional." There was no written NCSC statement for Dec 3, 2026.
24. [Connor Jones, The Register, "CTO at UK cyber-agency: There IS an undisclosed issue with current cryptography, but no immediate threat"](https://www.theregister.com/security/2026/12/03/cto-at-uk-cyber-agency-there-is-an-undisclosed-issue-with-current-cryptography-but-no-immediate-threat/5314346) (Dec 3, 2026, 16:33 UTC). Used for: a second independent account of the same remarks, including "There has been a discovery, and that discovery is new, and that discovery is valid," that Whitehouse declined to disclose which algorithms were affected, that about 70 percent of UK internet traffic is post-quantum protected, and that the highest-priority-systems deadline is unchanged.
23. [NIST CMVP, certificate #5586, OpenSSL FIPS Provider](https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5586). Used for: the module name; FIPS 140-3; Active status; the Nov 13, 2026 initial validation date; and the approved algorithm list, including ML-KEM (key generation and encapsulation/decapsulation), ML-DSA (key generation, signing, and verification), and SLH-DSA (key generation, signing, and verification).
24. [OpenSSL Corporation, "OpenSSL FIPS Provider 3.5.9: FIPS 140-3 validated, post-quantum included"](https://openssl-corporation.org/blog/fips-provider-3-5-9-validated-post-quantum-included.html) (Nov 20, 2026). Used for: the validated module version, OpenSSL FIPS Provider 3.5.9; confirmation of certificate #5586 and the Nov 13, 2026 issue date; OpenSSL 3.5 as an LTS release from April 2025 that uses hybrid post-quantum key exchange (X25519MLKEM768) by default for TLS; the point that certificates and signatures stay classical for now; and OpenSSL 3.0 reaching end of life on Sep 7, 2026.

25. [Filippo Valsorda, "What to Make of the NSA Advisory"](https://words.filippo.io/nsa-advisory/) (Dec 2, 2026). Used for: one practitioner's reading of the NSA advisory as pointing at 256-bit elliptic curves, which he presents as an inference, not knowledge of the finding.
26. [Swati Khandelwal, The Hacker News, "Google Chrome to Distrust P-256 CA Keys in March 2027 Amid Growing Cryptography Concerns"](https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html) (Dec 4, 2026). Used for: context on the Chrome announcement and the ctlogs.dev certificate count.
27. [ctlogs.dev, "9 in 10 new TLS certificates use P-256 or RSA-2048"](https://ctlogs.dev/blog/post-quantum-tls-certificates) (Dec 3, 2026). Used for: 173.2 million of 629.3 million November certificates (27.5%) signed by 64 issuing CAs with P-256 keys, a lower bound.

## Corrections log

No corrections to the underlying facts. The YouTube videos were replaced the same morning to fix pacing and the pronunciation of AI. They were replaced again the same day for fewer repeated names and steadier name pronunciation.

| Date | Change | Reason |
| --- | --- | --- |
| Dec 1, 2026 | Page created | Initial publication |
| Dec 1, 2026 | Long-form and both Shorts replaced; this page now links e3ITDsA4xfc, R8LKVfSXoI8, and G8dkVm1Apow | The first public uploads pronounced AI too slowly and left long gaps in the opener |
| Dec 1, 2026 | Replaced the long-form and both Shorts again. This page now links https://youtu.be/WFsqwPXwUqQ (WFsqwPXwUqQ), https://youtu.be/FcRo0P6dI54 (FcRo0P6dI54), and https://youtu.be/5hCLX1iNJ-M (5hCLX1iNJ-M). | Re-voiced with fewer repeated names and steadier name pronunciation; replaced e3ITDsA4xfc, R8LKVfSXoI8, and G8dkVm1Apow. |
| Dec 2, 2026 | US agencies and eight companies issued post-quantum migration statements. The NSA advised National Security Systems owners, operators, and vendors to immediately accelerate the transition to post-quantum cryptography and released advisory PP-26-4956. A joint statement from the Office of the National Cyber Director, the NSA, and CISA said American SI companies "have disclosed discoveries that impact the security of some cryptography currently in use" and that "recent SI advances do not present an immediate and widespread threat to that cryptography." The NSA release separately says this "presents a significant threat." Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle issued a two-sentence statement supporting a move to NIST post-quantum cryptography standards "as soon as possible" (official pages dated Dec 2, 2026; Anthropic's X post at 03:18:54 UTC on Dec 3). Cloudflare CEO Matthew Prince said the briefing was "siloed from what was announced yesterday" and "Two completely separate things." Cloudflare moved its full post-quantum target from 2029 to 2027. The UK NCSC issued a Dec 2 statement pointing to its existing migration timelines. As of Dec 3, 2026, no public working attack has been shown, and NIST has made no statement. | Official statements dated Dec 2, 2026, and Dec 3 UTC follow-ups |
| Dec 3, 2026 | Noted that OpenSSL 3.5 uses hybrid post-quantum TLS key exchange by default, and that the OpenSSL FIPS Provider 3.5.9 holds NIST CMVP certificate #5586, issued Nov 13, 2026, covering ML-KEM, ML-DSA, and SLH-DSA. OpenSSL 3.0 reached end of life on Sep 7, 2026. | Official CMVP certificate and OpenSSL Corporation announcement, verified Dec 3, 2026 |
| Dec 3, 2026 | Logged remarks by UK NCSC CTO Ollie Whitehouse, as reported by The Record and The Register: a separate, undisclosed discovery affecting algorithms currently in use; not in the same ballpark as Anthropic's research; the discovery is new and valid; no immediate threat; it stays the domain of national security; the public should not worry about their bank account security; PQC deadlines are not optional; about 70% of UK internet traffic is already post-quantum protected; the highest-priority-systems deadline is unchanged. He said the NCSC learned of it from its US partner via classified channels, declined to name the algorithms or say whether quantum is involved, and said questions about who made the discovery were for NSA. No written NCSC statement was published for Dec 3, 2026. | Remarks reported by The Record and The Register, verified Dec 3, 2026 |
| Dec 4, 2026 | Logged Dec 3, 2026 follow-ups from Chrome (intends to stop trusting ECDSA P-256 CA keys as of Mar 15, 2027), Mozilla (understands a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem, unnamed), NIST (first statement), Google Trust Services, and Let's Encrypt. Softened the elliptic-curve line in What not to panic about. No algorithm or technique has been publicly disclosed. | Official posts verified Dec 4, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-010. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

The long-form video is [https://youtu.be/WFsqwPXwUqQ](https://youtu.be/WFsqwPXwUqQ) (video ID WFsqwPXwUqQ). Companion Shorts: [The rumor said AI cracked encryption. The paper's first word was Galactic.](https://youtu.be/FcRo0P6dI54) (video ID FcRo0P6dI54) and [Your bitcoin was not just broken by an AI](https://youtu.be/5hCLX1iNJ-M) (video ID 5hCLX1iNJ-M).

Times on this page are UTC only. Public dates use month-day-year. Last updated Dec 4, 2026, to add the Dec 3, 2026 Chrome, Mozilla, NIST, Google Trust Services, and Let's Encrypt follow-ups. If CIRG, Anthropic, NIST, or the NCSC later updates the record, the change will be recorded in the corrections log above.

Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
