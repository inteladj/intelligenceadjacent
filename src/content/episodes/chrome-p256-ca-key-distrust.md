---
title: "Chrome set a date. Nobody set out the math."
date: 2026-12-04
slug: chrome-p256-ca-key-distrust
summary: "On Dec 3, 2026, Chrome said it intends to stop trusting certificate authority keys that use ECDSA P-256 as of Mar 15, 2027, and Mozilla said it understands there has been a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem. Neither names the algorithm or the technique, and no break of P-256 has been publicly shown. Site owners should check their certificate chain now."
youtube: "https://youtu.be/gO7WdcnEhss"
tags:
  - chrome
  - p-256
  - web-pki
  - certificate-authorities
  - post-quantum
  - mozilla
  - nist
  - nsa
cve: []
severity: Informational
status: announced
episode: "IA-013"
pillar: AI and security
updated: 2026-12-05
draft: false
corrections:
  - date: 2026-12-04
    change: Page created
    reason: Initial publication
  - date: 2026-12-04
    change: Replaced the YouTube link with https://youtu.be/gO7WdcnEhss after a caption-timing error in the first render.
    reason: Captions in the first video froze around 0:26 to 0:56, then rushed to catch up. The audio, recommendations, and sources are unchanged.
  - date: 2026-12-05
    change: "Added the Dec 3, 2026 OpenSSH ssh-keygen default change: Damien Miller committed a switch from Ed25519 to ECDSA P-384. Ed25519 is not removed. ECDSA P-384 is classical, not post-quantum. The commit gives no rationale and does not mention the NSA. A connection to the Dec 2, 2026 NSA advisory has not been verified. No release containing the change has been announced; the latest published release is 10.6p2 (Nov 5, 2026). The change reached portable OpenSSH on Dec 5, 2026."
    reason: New official source, verified Dec 5, 2026
  - date: 2026-12-05
    change: "Added the Dec 5, 2026 joint statement from Anthropic and OpenAI on recent advances in cryptography, posted at 17:21:26 UTC (Anthropic) and 17:21:54 UTC (OpenAI). The labs confirm, on the record, that they found the weaknesses the government referred to in its December 2 announcement. Earlier press reports that named the labs, including Decrypt and a Hindustan Times relay of a Financial Times report, remain cited as earlier reporting. The statement names no algorithm or scheme, describes no technique, and cites no CVE. The labs say the findings do not affect NIST's post-quantum standards, are not an immediate threat to the public, and are unrelated to Anthropic's recent lattice papers."
    reason: Official Anthropic and OpenAI statements, verified Dec 5, 2026
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Chrome says that as of Mar 15, 2027 it intends to stop trusting certificate authority (CA) keys that use ECDSA P-256 (secp256r1). A site whose certificate chain includes one will get a full-page warning in Chrome until it installs a chain from a CA without a P-256 key. Chrome's only stated reason is "increased urgency."
- **Status:** Announced, not yet in force. Mozilla says the nature of the discoveries "has not been disclosed to Mozilla," but that it understands there has been "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem." Nobody has publicly named the algorithm or the technique, and nobody has publicly shown P-256 is broken.
- **Exploited?** No exploitation of P-256 has been reported. The Dec 2, 2026 joint statement from the Office of the National Cyber Director (ONCD), the NSA, and CISA says recent advances "do not present an immediate and widespread threat."
- **Do this now:** If you run a website, read your whole certificate chain this week and look for a P-256 key on a CA certificate, intermediates included. Ask your CA or host for a replacement chain and a date in writing. Automate renewals, and turn on hybrid post-quantum key exchange.
- **The contrast:** what people assume is that P-256 has been broken and the browser padlock is a lie. What the record shows is that one browser set a retirement date for P-256 CA keys, another reordered its preferences while saying it was told less than it would like, and the system and the technique are still undisclosed.

| Mar 15, 2027 | 27.5% | 101 |
| --- | --- | --- |
| Chrome's planned date to stop trusting P-256 CA keys | Of Nov 2026 new certificates signed by a P-256 issuing CA (a lower bound) | Days from Dec 4, 2026 to that date |

## Am I affected?

If you only browse the web, you do not need to do anything today. Keep Chrome updated. The rule is enforced by the browser, and the fix is made by the site and its CA.

You may be affected if you run or manage a website, an API, or an internal service that browsers reach over HTTPS, and a certificate in its chain has a P-256 CA key. The key that matters is the CA's key, not the key on your own certificate. A P-256 key on your site's own certificate is not what Chrome's date targets.

Two conditions have to be true for a site to be hit: the chain includes a CA certificate whose key is ECDSA P-256, and the site is still serving that chain after Mar 15, 2027. Chrome says it has contacted every CA that uses an affected key. It has not published a list, so the practical answer is to check.

If your site sits behind a content delivery network or a managed host, you may not control the CA. Ask the provider which CA issues your certificates, and what chain it will serve after the deadline.

## What happened

The week before this episode was about two separate stories. On Nov 30, 2026, Anthropic published theoretical lattice papers, covered in [IA-010](/episodes/ai-cracked-encryption-rumor/). On Dec 2, 2026, the NSA advised national security system owners to immediately accelerate the move to post-quantum cryptography, saying AI companies had disclosed discoveries that impact the security of some cryptography currently in use. The joint ONCD, NSA, and CISA statement the same day called the advances not an "immediate and widespread threat." Officials have not named the algorithm or the technique. On Dec 5, 2026, Anthropic and OpenAI confirmed they found the weaknesses that announcement referred to, still without naming an algorithm or a technique.

On Dec 3, 2026, several organizations published their responses. Chrome announced the P-256 CA date. Mozilla published its own plan, and NIST posted a statement. Let's Encrypt and Google Trust Services changed their guidance and defaults, and Cloudflare moved its full post-quantum target from 2029 to 2027.

The Chrome post is short. It says Chrome has been working on post-quantum cryptography "for over a decade" and is shifting the ecosystem "at a further accelerated pace to reflect increased urgency." It does not mention the government warning, and it does not name a vulnerability. Several details are not stated: which Chrome versions and platforms will enforce the change, whether the warning can be bypassed, whether enterprises get exceptions, and how certificates issued before the date are handled. The Hacker News flagged the same gaps.

> **Update (Dec 5, 2026):** On Dec 3, 2026, at 08:40 UTC, Damien Miller committed a change in OpenBSD that switches the default key type generated by `ssh-keygen` from Ed25519 to ECDSA P-384. The same change reached portable OpenSSH, the tree Linux distributions ship from, on Dec 5, 2026, at 09:43 UTC. Ed25519 is not removed: existing keys keep working, and `ssh-keygen -t ed25519` still works. ECDSA P-384 is a classical algorithm, not a post-quantum one. The commit message does not give a rationale and does not mention the NSA. A connection to the Dec 2, 2026 NSA advisory has not been verified. No OpenSSH release containing the change has been announced. The latest published release is still 10.6p2, dated Nov 5, 2026.

> **Update (Dec 5, 2026):** Anthropic posted a joint statement with OpenAI at 17:21:26 UTC, and OpenAI posted the same statement at 17:21:54 UTC. The labs say that, while testing unreleased models, their researchers separately found weaknesses in some of the cryptography that protects the internet; that the weaknesses are in the underlying mathematics and have always existed; that the findings do not affect NIST's post-quantum standards and "aren't an immediate threat to the public"; and that "The government referred to these discoveries in its December 2 announcement." They also say the weaknesses are "unrelated to Anthropic's recent papers on lattice cryptography." They are bringing forward migration of their own systems from several years out to the first half of 2027, with critical systems earlier, and are not publishing methods or exact discovery timelines. The statement names no algorithm or scheme, describes no technique, and cites no CVE. Earlier press reports that named the labs, including Decrypt and a Hindustan Times relay of a Financial Times report, were previously treated on this page as unconfirmed, unnamed-source reporting. The labs have now confirmed, on the record, that they found the weaknesses the government referred to. Those earlier reports remain cited as earlier reporting, not as a source for any algorithm or technique.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Feb 27, 2026 | Time of day not published. Chrome announces its Merkle Tree Certificate program for quantum-safe HTTPS. | Chrome team, Google |
| Nov 30, 2026, 23:01 | Anthropic posts four theoretical lattice papers; CIRG calls the cost against current standards "galactic." | Anthropic; CIRG (see IA-010) |
| Dec 2, 2026 | Time of day not published. NSA advises an immediate post-quantum move; ONCD, NSA, and CISA add a joint statement. | NSA; CISA |
| Dec 2, 2026 | Time of day not published. Filippo Valsorda publishes his reading of the NSA advisory as pointing at 256-bit curves. | Valsorda blog |
| Dec 3, 2026, 08:40 | ssh-keygen default changes from Ed25519 to ECDSA P-384 (not removed). Reached portable OpenSSH on Dec 5, 09:43. | OpenBSD CVS; portable OpenSSH |
| Dec 3, 2026 | Time of day not published. Chrome says it intends to stop trusting ECDSA P-256 CA keys as of Mar 15, 2027. | Chrome Security Team |
| Dec 3, 2026 | Time of day not published. Mozilla says it understands a classical advance hit a public-key system; none named. | Mozilla |
| Dec 3, 2026 | Time of day not published. NIST says it is confident in its PQC standards and urges faster migration. | NIST |
| Dec 3, 2026 | Time of day not published. Let's Encrypt recommends ACME clients default to ECDSA P-384, or RSA 3072. | Let's Encrypt |
| Dec 3, 2026 | Time of day not published. Cloudflare moves its full post-quantum target from 2029 to 2027. | Cloudflare blog |
| Dec 3, 2026, 23:49 | Google Trust Services opens an incident discouraging chains to GTSR4 and GlobalSign ECC Root CA - R4. | GTS status dashboard |
| Dec 4, 2026, 02:21 | Google Trust Services says it will limit issuance from those chains, aiming to stop by the end of next week. | GTS status dashboard |
| Dec 5, 2026, 17:21 | Anthropic and OpenAI confirm they found the Dec 2 discoveries. No algorithms named; not an immediate threat. | Anthropic; OpenAI |
| Mar 15, 2027 | Time of day not published. Chrome's planned date for the full-page warning on chains with a P-256 CA key. | Chrome Security Team |

## Scope and impact

Nobody has published an official count of affected sites. These figures come from third parties, and each has limits.

| Item | What the record says | Who says so |
| --- | --- | --- |
| What Chrome targets | CA keys using ECDSA P-256, anywhere in a site's chain | Chrome Security Team |
| What it does not target | A P-256 key on the site's own certificate | Chrome post; The Hacker News |
| New certificates in Nov 2026 | 629,300,970 total; 173,230,918 (27.5%) signed by 64 issuing CAs with P-256 keys | ctlogs.dev |
| Largest issuers in that group | Google Trust Services, ZeroSSL, SSL.com, and Sectigo | ctlogs.dev |
| Limits of that count | Certificates, not sites; one month of new issuance; only the CA that directly signed each certificate, so a lower bound | ctlogs.dev; The Hacker News |
| P-256 CA certificates Chrome trusts | 340 (337 intermediates, three roots) across eight of 43 CA owners; about 23% of unexpired certificates, versus Chrome's own estimate of about 25% | Ryan Hurst, as reported by Sulat; his account, not Chrome's |
| Which CAs Chrome contacted | All CAs using affected keys; names not published | Chrome Security Team |

Sulat's JP Caparas read the full certificate chain of 39 well-known sites on Dec 4, 2026. Eight chained through a P-256 CA key when he checked. Treat this as a snapshot of one connection per site, not a ranking, and not a statement that any of these organizations did anything wrong. His sample was small and not random, and chains can differ by client and change at renewal.

| CA key above the site | Sites in Sulat's check |
| --- | --- |
| Google Trust Services WE1 (P-256), under GTS Root R4 (P-384) | bitcoin.org, Coinbase, Fastmail, Kraken, npm, and Signal |
| Cloudflare TLS Issuing ECC CA 3 (P-256), under SSL.com | Visa |
| Sectigo Public Server Authentication CA OV E36 (P-256) | Intel |

Eight other sites in his sample, including CISA, NIST, Netflix, and WhatsApp, use P-256 keys on their own certificates but chain through P-384 or RSA CAs, so they are not hit by this rule. The other 23 use RSA certificates and RSA CAs. Seven of the eight affected chains appeared to be served through Cloudflare, going by server headers.

The OpenSSH `ssh-keygen` default change recorded in the timeline is a separate development, not a Chrome or certificate-chain issue. It would affect new SSH keys generated without a type flag, and only after a release that contains the change ships. Existing Ed25519 keys are not affected.

## Technical breakdown

A TLS certificate chain has three layers. The site's own certificate is at the bottom. Above it sit one or more intermediate CA certificates. At the top is a root certificate the browser already trusts. Each layer is signed by the key of the layer above it.

Whoever holds a CA's private key can sign a certificate for any website name. That is why a chain is only as strong as the weakest CA key above the site. Chrome's rule follows that logic: it looks at the CA keys in the chain, not at the site's own key.

**Why the root is not enough to check.** Google Trust Services runs an intermediate called WE1 whose key is P-256, under a root called GTS Root R4 whose key is P-384. A check of only the root, or only the site key, misses it. You have to read every certificate in the chain.

**P-256 and P-384.** Both are elliptic curves used with ECDSA signatures. P-384 is the larger curve. The NSA's older CNSA 1.0 suite specifies P-384, which is why Chrome says the replacement should "ideally" be CNSA 1.0 compliant. The newer NSA advisory also tells organizations to inventory "elliptic curves other than P-384 or P-521 for ECDH or ECDSA" and EdDSA, among other items.

**Encryption versus authentication.** Hybrid key exchange (X25519MLKEM768) protects the confidentiality of a connection against recorded traffic being decrypted later. Certificates prove who you are talking to, which is authentication. Cloudflare says 73% of human connections to its network already use post-quantum encryption, but the certificates on those connections are still classical. Chrome says full migration needs post-quantum authentication, and that it plans to use Merkle Tree Certificates (MTCs), in which a CA signs one tree head covering many certificates and the browser gets a small proof of inclusion. Chrome says availability is "very early next year." Let's Encrypt is aiming for general availability in early February 2027. MTCs are not needed to meet the March date, and they will not arrive in time to replace it.

**What Mozilla is changing.** Firefox keeps preferring hybrid post-quantum key exchange where it can. Where hybrid is not available, it will now promote P-384 ahead of X25519 and P-256. Mozilla says 52% of Firefox TLS handshakes already use post-quantum encryption. For the web's certificate system, it says it is "evaluating interim mitigations to move away from weaker cryptosystems like P-256," and will coordinate with affected CAs before sharing a plan. It gave no date.

**A timing trap.** Per Sulat, the maximum certificate lifetime drops from 200 days to 100 on Mar 15, 2027, and a 90-day certificate issued from a P-256 CA around Dec 15, 2026 would still be valid on the date Chrome's rule starts. Per Hurst's account, more than 99% of affected certificates were already due to expire before then. Those are third-party figures, and Chrome has not said how it will treat certificates issued before the date.

**Bitcoin and Ethereum.** Bitcoin's public-key cryptography uses the curve secp256k1 with ECDSA, per the [Bitcoin Wiki](https://en.bitcoin.it/wiki/Secp256k1). Ethereum's EIP-155 describes its signing process as secp256k1. That is a different curve from P-256 (secp256r1). No official source has said whether secp256k1 is affected or unaffected by the undisclosed discoveries. IA-010 covered why the lattice papers did not touch these coins. This story is separate, and the honest answer here is that it is not known.

We are not publishing attack details. None are known publicly, and none are needed to defend against a certificate policy change.

## Detection and indicators

There are no indicators of compromise for this story, because no attack has been published. The detection work is an inventory of your own certificate chains.

- **Read the whole chain, not just the leaf.** Look at every certificate the server sends, including intermediates.
- **Look for the curve name.** A key shown as prime256v1 (the OpenSSL name for P-256) on a certificate marked `CA:TRUE` is the pattern Chrome means. A prime256v1 key on the first certificate, marked `CA:FALSE`, is your own key.
- **Check which CA your provider uses.** On a CDN or managed host, the CA may be a setting you can change.
- **Check issuance history.** A certificate transparency search such as crt.sh shows which CA issued each of your certificates.

The commands below are adapted from the check Sulat published. Run them only against hosts you own or are allowed to test.

```bash
HOST=example.com
openssl s_client -connect "$HOST:443" -servername "$HOST" -showcerts </dev/null 2>/dev/null \
  | awk '/BEGIN CERT/{n++} n{print > ("chain" n ".pem")}'
for f in chain*.pem; do
  echo "== $f"
  openssl x509 -in "$f" -noout -subject -text | grep -E 'subject=|ASN1 OID|CA:(TRUE|FALSE)'
done
```

A server may send different chains to different clients, and the root is often not sent at all, so a clean result from one connection is a good sign and not a guarantee. Re-check after every renewal.

> **Official path.** Ask your CA or hosting provider for the replacement chain and the date it will be served, and get it in writing. Use the provider's own status page, such as the Google Trust Services status dashboard, not a link in an email. Chrome says it has already contacted CAs that use affected keys.

## Protect yourself roadmap

### Individuals and families

1. Nothing to install. Keep your browser and operating system updated.
2. After Mar 15, 2027, if a site you use shows a full-page certificate warning, do not type passwords or payment details into it. Go back and try again later, or contact the site through a channel you already trust.
3. Ignore offers to sell you a "quantum-safe" upgrade for your wallet, bank account, or devices. Treat them as scams until you prove otherwise.

### Small business

1. List the sites and services you run, and who issues each certificate: your host, your website builder, or a CDN. Ask the provider in writing which CA and which chain it will serve after Mar 15, 2027.
2. If you manage your own certificates, run the chain check above on each public hostname.
3. Make sure renewals are automated with ACME (the standard protocol behind Let's Encrypt and Certbot) so you can swap chains without manual work.
4. Move your own keys to P-384 where your tools allow it. Let's Encrypt recommends that ACME clients default to ECDSA P-384, or RSA 3072.
5. Turn on hybrid post-quantum key exchange (X25519MLKEM768) in your web server or CDN if it is available.

### Enterprise

1. Start an inventory of key exchange, signatures, and certificates across public sites, APIs, private PKI, pinned intermediates, device fleets, and anything that uses mutual TLS. The NSA advisory lists the categories it wants flagged.
2. Put post-quantum key exchange first. Recorded traffic can be decrypted later, which is the harvest-now, decrypt-later risk. Then plan post-quantum authentication, which Cloudflare and others now describe as moving from "later" to "now."
3. Ask every public CA you use for its plan: which chains it will serve after Mar 15, 2027, which of its intermediates use P-256, and when it stops issuing from them. Google Trust Services has already changed its default issuance to RSA chains.
4. Check for hard-coded or pinned intermediates in apps, devices, and agents. A replacement chain can break a pin.
5. Build agility into certificate lifecycle tooling, because guidance is changing week to week. NIST says a revised and more aggressive deprecation timeline is coming soon.
6. Do not wait for the technique to be disclosed. The date is public, and the work is the same either way.

### What not to panic about

- This is not a notice that P-256 or any other algorithm has been broken. No technique has been published.
- Chrome's rule is about CA keys, not your site's own key, and it is a plan, with a date, not an outage.
- The joint government statement says recent advances "do not present an immediate and widespread threat," and Mozilla describes an "immediate but narrow threat" to high-value targets, not to ordinary browsing.
- RSA and the post-quantum standards are not named as affected by any official source. NIST says it remains confident in its post-quantum cryptography standards.
- Earlier press reports that named Anthropic and OpenAI, including Decrypt and a Hindustan Times relay of a Financial Times report, were unconfirmed at the time. On Dec 5, 2026, the labs confirmed, on the record, that they found the weaknesses the government referred to on Dec 2. Those earlier reports remain earlier reporting. The labs still have not named an algorithm or a technique, other than saying the findings do not affect NIST's post-quantum standards and are unrelated to Anthropic's lattice papers.

## Broader context and lessons learned

The most useful habit this week is to separate three things people merge: what an official source said, what an expert inferred, and what is still unknown.

What an official source said: Chrome set a date to retire P-256 CA keys. Mozilla said it was told less than it would like. The NSA said the threat is significant, and the joint statement said it is not immediate and widespread. NIST said its post-quantum standards are sound and urged faster migration. On Dec 5, 2026, Anthropic and OpenAI confirmed they found the weaknesses the government referred to on Dec 2, and said the findings do not affect NIST's post-quantum standards and are not an immediate threat to the public.

What an expert inferred: Filippo Valsorda read the NSA's inventory list and wrote that 256-bit elliptic curves are "likely broken or significantly weaker than we thought." He says that is reading between the lines, not knowledge of the finding. A roundup on Techmeme also quotes Adam Back saying the NSA is "not implying anything new on 256-bit EC" because it never advocated it. Chrome does not say its date follows Valsorda's reading.

What is still unknown: the algorithm, the technique, whether Apple's and Microsoft's browsers will follow, and when Mozilla will set a Web PKI date. The labs have confirmed they found the weaknesses, but they have not named a scheme or a method. As of Dec 5, 2026 we found no public P-256 CA plan from Apple or Microsoft.

This ties back to [IA-010](/episodes/ai-cracked-encryption-rumor/). That episode covered Anthropic's lattice papers, which an independent review group called galactic in cost. Since then, Cloudflare's CEO has said what his company was briefed on is separate from those papers, and the UK NCSC's chief technology officer said it is "not in the same ballpark." The IA-010 page now carries an update for this story.

Two practical lessons hold whatever the technique turns out to be. First, certificate automation is now a security control: sites that can renew in minutes can change chains in minutes. Second, guidance from CAs, browsers, and governments is moving daily, so keep a list of who to check, and date-stamp every claim you act on.

## Free tools, trainings, and runbooks

- [Chrome Security Team: Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/): the announcement itself. Short and worth reading in full.
- [OpenSSL s_client manual](https://www.openssl.org/docs/man3.0/man1/openssl-s_client.html): the command used in the chain check above.
- [crt.sh](https://crt.sh/): a certificate transparency search to see which CA issued your certificates.
- [Qualys SSL Labs server test](https://www.ssllabs.com/ssltest/): a public tool that shows a server's certificate chain and protocol support.
- [Certbot](https://certbot.eff.org/) and [acme.sh](https://github.com/acmesh-official/acme.sh): ACME clients. ctlogs.dev's guide gives Certbot options for P-384 (`--key-type ecdsa --elliptic-curve secp384r1`) and acme.sh's `--keylength ec-384`.
- [ACME, RFC 8555](https://www.rfc-editor.org/rfc/rfc8555): the protocol behind automated certificates.
- [Let's Encrypt documentation](https://letsencrypt.org/docs/): issuance, key types, and chains.
- [NIST Post-Quantum Cryptography project](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography): the standards and migration guidance.
- [Chrome Root Program](https://googlechrome.github.io/chromerootprogram/): the policy home for Chrome's trust decisions.

## Sources

### Cited and authoritative

1. [Chrome Security Team, Google, "Keeping HTTPS Connections Safe in Chrome"](https://blog.google/security/keeping-https-connections-safe-in-chrome/) (Dec 3, 2026). Used for: the Mar 15, 2027 intent to stop trusting CA keys using ECDSA P-256 (secp256r1); the full-page interstitial; the replacement-CA requirement and CNSA 1.0 guidance; the statement that affected CAs were contacted; the advice to move server keys off P-256 and adopt X25519MLKEM768; MTCs "very early next year"; and the stated reason, "increased urgency."
2. [Dennis Jackson and John Schanck, Mozilla, "Accelerating our post-quantum transition"](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) (Dec 3, 2026). Used for: "The nature of the discoveries has not been disclosed to Mozilla"; "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem"; the "immediate but narrow threat" assumption; Firefox preferring P-384 ahead of X25519 and P-256 when hybrid is unavailable; evaluating moving the Web PKI off P-256; 52% of handshakes already post-quantum.
3. [NIST, "NIST Statement on Implications of Recent Research on Cryptographic Security"](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) (Dec 3, 2026). Used for: NIST's confidence in its post-quantum standards, "aggressively accelerate," and a coming revised deprecation timeline.
4. [ONCD, NSA, and CISA, joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) (Dec 2, 2026). Used for: "discoveries that impact the security of some cryptography currently in use" and "do not present an immediate and widespread threat to that cryptography."
5. [NSA, "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) (Dec 2, 2026) and the [Cybersecurity Advisory PP-26-4956, "Immediate Actions to Push Toward Post-Quantum"](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF). Used for: "immediately accelerate"; "presents a significant threat"; the inventory list that flags elliptic curves other than P-384 or P-521 and EdDSA. The NSA site refuses automated fetches, so quoted wording was cross-checked against Valsorda's and Sulat's verbatim quotations.
6. [Josh Aas, Let's Encrypt, "Cryptographic Algorithm Plans and Recommendations"](https://letsencrypt.org/2026/12/03/crypto-algorithms) (Dec 3, 2026). Used for: 384-bit ECDSA roots and intermediates; the recommendation that ACME clients default to P-384 or RSA 3072; possible larger RSA intermediates; MTC general availability aimed for early February 2027.
7. [Google Trust Services status dashboard, incident "GTS highly discourages the use of intermediates chaining up to GTSR4 and GlobalSign ECC Root CA - R4"](https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG) (began Dec 3, 2026, 23:49 UTC; updated Dec 4, 2026, 02:21 UTC). Used for: "rapidly shifting changes in the WebPKI ecosystem"; the RSA (GTS R1) recommendation and default; the goal of ending issuance from those chains by the end of next week.
8. [JP Aumasson, Mari Galicer, Sharon Goldberg, and John Graham-Cumming, Cloudflare, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027"](https://blog.cloudflare.com/project-quantum-leap/) (Dec 3, 2026). Used for: the move from 2029 to 2027; 73% of human connections already using post-quantum encryption with classical certificates; first MTCs in early 2027.
9. [ctlogs.dev, "9 in 10 new TLS certificates use P-256 or RSA-2048"](https://ctlogs.dev/blog/post-quantum-tls-certificates) (Dec 3, 2026). Used for: the November 2026 counts (629,300,970 certificates; 173,230,918, or 27.5%, from 64 P-256 issuing CAs), the largest issuers, the method and its limits, and the Certbot P-384 commands.
10. [Swati Khandelwal, The Hacker News, "Google Chrome to Distrust P-256 CA Keys in March 2027 Amid Growing Cryptography Concerns"](https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html) (Dec 4, 2026). Used for: the 101-day window, the caveats on the ctlogs.dev count, the questions Chrome's post leaves open, and its own check of WE1 on npmjs.com.
11. [JP Caparas, Sulat, "Chrome plans to stop trusting P-256 certificate authorities"](https://news.sulat.com/2026/12/04/chrome-p256-ca-keys/) (Dec 4, 2026). Used for: the 39-site chain survey and the sites named in the Scope and impact table; the chain-check commands; the certificate-lifetime timing point; and Ryan Hurst's counts and account of Chrome's request to CAs, labeled as his account, not Chrome's.
12. [Raphael Satter, Reuters, "NSA and Big Tech sound alarm over AI threat to encryption"](https://www.reuters.com/5f374b32b07b/business/retail-consumer/us-tech-companies-tell-organizations-migrate-advanced-encryption-as-soon-2026-12-03/) (Dec 3, 2026). Used for: the "significant" versus "immediate and widespread" contrast. Its relay of unnamed-source reporting on who found the weaknesses was not relied on at the time; the labs later confirmed that attribution themselves on Dec 5, 2026.
13. [Filippo Valsorda, "What to Make of the NSA Advisory"](https://words.filippo.io/nsa-advisory/) (Dec 2, 2026). Used for: his reading of the advisory as pointing at 256-bit elliptic curves, which he presents as an inference.
14. [Chrome Secure Web Networking Team, Google, "Cultivating a robust and efficient quantum-safe HTTPS"](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) (Feb 27, 2026). Used for: what Merkle Tree Certificates are, and the Q1 2027 and Q3 2027 phases.
15. [Bitcoin Wiki, "secp256k1"](https://en.bitcoin.it/wiki/Secp256k1). Used for: Bitcoin using the secp256k1 curve with ECDSA, a different curve from P-256.
16. [Ethereum Improvement Proposal 155](https://eips.ethereum.org/EIPS/eip-155). Used for: Ethereum's signing process being defined over secp256k1.
17. [UK NCSC, "NCSC advises urgent action on migration to post-quantum cryptography"](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography) (Dec 2, 2026). Used for: existing migration timelines and the measured-approach line, as logged on the IA-010 page.
18. [OpenBSD CVS, ssh-keygen.c revision 1.513 diff](https://cvsweb.openbsd.org/diff/src/usr.bin/ssh/ssh-keygen.c?rev=1.513&prev=1.512) (Dec 3, 2026, 08:40). Used for: the switch of DEFAULT_KEY_TYPE_NAME from ed25519 to ecdsa and DEFAULT_BITS_ECDSA from 256 to 384, and the commit message "switch default key type generated to ECDSA NISTP384; ok markus@."
19. [openssh-portable commit 5b63da24d393ec5f08ec4371e09b692fc86587a8](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8) (author date Dec 3, 2026, 08:40; reached the portable tree on Dec 5, 2026, 09:43). Used for: the same default change in portable OpenSSH, the tree Linux distributions ship from.
20. [OpenSSH 9.5 release notes](https://www.openssh.org/txt/release-9.5) (Oct 4, 2023). Used for: "ssh-keygen(1): generate Ed25519 keys by default," the previous default this change would replace.
21. [OpenSSH release notes](https://www.openssh.org/releasenotes.html). Used for: the latest published release remaining 10.6p2 (Nov 5, 2026), with no announced release that contains the new default.
22. [Anthropic, "Joint statement from Anthropic and OpenAI on recent advances in cryptography"](https://www.anthropic.com/news/joint-statement-cryptography) (Dec 5, 2026). Used for: the labs' confirmation that they found the weaknesses the government referred to in its December 2 announcement; that the findings do not affect NIST's post-quantum standards and are not an immediate threat to the public; that the weaknesses are unrelated to Anthropic's recent lattice papers; and that no algorithm, scheme, technique, or CVE is named.
23. [OpenAI, "Joint statement from OpenAI and Anthropic on recent advances in cryptography"](https://openai.com/index/joint-statement-recent-advances-cryptography/) (Dec 5, 2026). Used for: the same statement as posted by OpenAI, which lists OpenAI first and otherwise matches the Anthropic page.
24. [Anthropic official X post](https://x.com/AnthropicAI/status/2129264898932899987) (Dec 5, 2026, 17:21:26 UTC) and [OpenAI official X post](https://x.com/OpenAI/status/2129265016436334731) (Dec 5, 2026, 17:21:54 UTC). Used for: the official posting times of the joint statement.

### Research and inspiration

1. [Hadlee Simons, Android Authority, "Chrome will start showing a full-page warning for some websites in March, and here's why"](https://www.androidauthority.com/google-chrome-block-websites-warning-march-2027-3742972/) (Dec 4, 2026). Used for: consumer framing, and that Google had not yet answered questions about scale.
2. [br33z3, "Chrome P-256 Distrust: 1 in 4 New Certificates at Risk"](https://br33z3.github.io/experimental/chrome-p-256-ca-distrust-march-2027/). Used for: a cross-check of the ctlogs.dev numbers.
3. [ctlogs.dev, certificate populations by CA, key type and lifetime](https://ctlogs.dev/populations). Used for: background on the active, not just new, certificate population.
4. [Go issue 83663, "x/crypto/acme/autocert: update default cryptographic algorithms"](https://github.com/golang/go/issues/83663) (opened Dec 4, 2026, 00:49 UTC). Used for: a signal that tooling defaults are being changed.
5. [linuxiac, "Let's Encrypt Plans Post-Quantum Certificates for Early 2027"](https://linuxiac.com/lets-encrypt-plans-post-quantum-certificates-for-early-2027/) (Dec 4, 2026). Used for: a cross-check of Let's Encrypt's key-size guidance.
6. [The Next Web, "NSA encryption warning flags elliptic curves as bitcoin hits a two-year low"](https://thenextweb.com/news/nsa-encryption-guidance-elliptic-curves-rsa-bitcoin). Used for: "The document does not say that anyone has broken an algorithm."
7. [Alexander Martin, The Record, "UK cyber agency confirms new encryption threat, separate from Anthropic research"](https://therecord.media/uk-cryptography-cyber-encryption) (Dec 3, 2026). Used for: the NCSC CTO's remarks, as logged on IA-010.
8. [Connor Jones, The Register, NCSC CTO remarks](https://www.theregister.com/security/2026/12/03/cto-at-uk-cyber-agency-there-is-an-undisclosed-issue-with-current-cryptography-but-no-immediate-threat/5314346) (Dec 3, 2026). Used for: "not in the same ballpark," as logged on IA-010.
9. [Decrypt, "Your Coins Are Fine? OpenAI and Anthropic Haven't Broken RSA Encryption: Report"](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption). Used for: earlier reporting that named the labs before they confirmed the attribution themselves. Not used as a source for any algorithm or technique.
10. [Hindustan Times, relay of the Financial Times report](https://www.hindustantimes.com/world-news/us-news/openai-anthropic-disclosures-trigger-us-warning-on-urgent-encryption-upgrade-101796355294075.html) (Dec 4, 2026). Used for: earlier reporting that named the labs, kept as earlier reporting. Not used as a source for any algorithm or technique.
11. [Bitcoin Magazine, "NSA Asked OpenAI, Anthropic To Pause Crypto Research"](https://bitcoinmagazine.com/news/nsa-openai-anthropic-pause-cryptography-research). Used for: crypto-audience reaction. Not used as fact.
12. [Techmeme roundup of the Valsorda post](https://www.techmeme.com/261203/p8) (Dec 3, 2026). Used for: practitioner pushback, including Adam Back's quoted view.
13. [Ars Technica, "Google quantum-proofs HTTPS by squeezing 15kB of data into 700-byte space"](https://arstechnica.com/security/2026/02/google-is-using-clever-math-to-quantum-proof-https-certificates/) (Feb 2026). Used for: Merkle Tree Certificate background.
14. [Chrome Quantum-resistant Root Program FAQ](https://googlechrome.github.io/chromerootprogram/cqrp/faq/). Used for: MTC root program background.
15. [Chromium, "Post-Quantum HTTPS Authentication Roadmap"](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/). Used for: background on Chrome's post-quantum authentication plan.

## Corrections log

No corrections yet. This page was created on Dec 4, 2026.

| Date | Change | Reason |
| --- | --- | --- |
| Dec 4, 2026 | Page created | Initial publication |
| Dec 4, 2026 | Replaced the YouTube link after a caption-timing error in the first render; the replacement is https://youtu.be/gO7WdcnEhss | Captions froze, then rushed, around 0:26 to 0:56 |
| Dec 5, 2026 | Added the Dec 3, 2026 OpenSSH ssh-keygen default change: Damien Miller committed a switch from Ed25519 to ECDSA P-384. Ed25519 is not removed. ECDSA P-384 is classical, not post-quantum. The commit gives no rationale and does not mention the NSA. A connection to the Dec 2, 2026 NSA advisory has not been verified. No release containing the change has been announced; the latest published release is 10.6p2 (Nov 5, 2026). The change reached portable OpenSSH on Dec 5, 2026. | New official source, verified Dec 5, 2026 |
| Dec 5, 2026 | Added the Dec 5, 2026 joint statement from Anthropic and OpenAI on recent advances in cryptography, posted at 17:21:26 UTC (Anthropic) and 17:21:54 UTC (OpenAI). The labs confirm, on the record, that they found the weaknesses the government referred to in its December 2 announcement. Earlier press reports that named the labs, including Decrypt and a Hindustan Times relay of a Financial Times report, remain cited as earlier reporting. The statement names no algorithm or scheme, describes no technique, and cites no CVE. The labs say the findings do not affect NIST's post-quantum standards, are not an immediate threat to the public, and are unrelated to Anthropic's recent lattice papers. | Official Anthropic and OpenAI statements, verified Dec 5, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-013. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

The video is at [https://youtu.be/gO7WdcnEhss](https://youtu.be/gO7WdcnEhss). This is a follow-up to [IA-010](/episodes/ai-cracked-encryption-rumor/).

Times on this page are UTC only. Public dates use month-day-year. Last updated Dec 5, 2026, to record the OpenSSH ssh-keygen default change and the Anthropic and OpenAI joint statement. If Chrome, Mozilla, NIST, a certificate authority, OpenSSH, Anthropic, or OpenAI updates its plan, or if the algorithm or technique is disclosed, the change will be recorded in the corrections log above. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
