---
title: "ExtendThemes plugin notice feeds were poisoned: how a dashboard notice created rogue WordPress admins"
date: 2026-12-08
slug: extendthemes-kubio-notice-feeds-dec-2026
summary: "Wordfence reported on Dec 6, 2026 that attackers poisoned the remote notification feeds used by eight ExtendThemes WordPress plugins. On sites running Kubio (80,000+ active installs), an administrator opening the dashboard ran a script that created rogue admins, uploaded a fake plugin and hid one admin. WordPress.org closed all eight plugins on Dec 6, 2026. How the feeds were taken over, how many sites were hit, and any vendor statement are not public."
youtube: "https://youtu.be/UZ8wOJJjb-w"
tags:
  - wordpress
  - supply-chain
  - kubio
  - extendthemes
  - wordfence
  - rogue-admin
cve: []
severity: High
status: under investigation
episode: "IA-034"
pillar: Breaches and incidents
updated: 2026-12-08
draft: false
corrections:
  - date: 2026-12-08
    change: Page created for breaking Short IA-034.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Wordfence's report, the WordPress.org plugin pages, and the outlets and security firms that covered it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Wordfence says attackers poisoned the remote notification feeds that eight ExtendThemes WordPress plugins use to show promotional notices in the dashboard. Because the plugins printed the notice text without escaping it, a malicious notice could run JavaScript in the browser of a logged-in user.
- **Status:** On sites running Kubio AI Page Builder, Wordfence observed the script run when an administrator opened the dashboard. It created rogue administrator accounts, uploaded a fake plugin, and created a hidden administrator account. WordPress.org closed all eight plugins on Dec 6, 2026. As of Dec 8, 2026 they still show as closed "pending a full review."
- **Not said:** Wordfence says it has not established how the attackers gained control of the feeds. No public count of affected sites exists. ExtendThemes has not published a statement that we could find, and BleepingComputer says it asked and had no reply.
- **Do this now:** If you run any of these plugins, check your administrator accounts, including directly in the database, look for a `wp-object-cache-ext` plugin folder, and follow Wordfence's steps if anything turns up: treat the site as compromised, have it cleaned, then rotate all administrator passwords, invalidate sessions and regenerate the security keys and salts.
- **The contrast:** a plugin update is not proof that your site is clean. A fixed release stops new poisoned notices from running script, but Wordfence says the fake plugin and its helper file stay on disk after the attack, and a fixed release does not remove an account that was already created (source 6).

| 8 plugins | 80,000+ | Unknown |
| --- | --- | --- |
| Closed on WordPress.org, Dec 6, 2026 | Kubio active installs | Sites hit, and how the feeds were taken over |

## Am I affected?

You may be affected if all of these are true:

- Your site runs one of the eight plugins at or below the versions Wordfence lists: Kubio AI Page Builder 2.9.5, Colibri Page Builder 1.0.392, Mesmerize Companion 1.6.179, One Page Express Companion 1.6.55, Materialis Companion 1.3.61, SiteLeads 1.3.0, iConvert Email Marketer 1.2.1, or iConvert Promoter 1.3.0.
- The plugin fetched and cached the poisoned notice from the vendor's feed.
- An administrator opened a dashboard page while that notice was cached. Wordfence says the script only does real damage when an administrator loads the page.

Wordfence observed the script run only through Kubio. The matching notice on the older feed was cached by the four legacy plugins (Colibri, Mesmerize, Materialis and One Page Express) but did not pass their date check in Wordfence's tests, so it was not displayed. Wordfence warns that their notification code has the same flaw, so a correctly dated notice could still run.

Patchstack, a WordPress security firm, adds this note: if an administrator opened the dashboard while a vulnerable version was active between Dec 5, 2026 and Dec 7, 2026, consider the site compromised (source 5). That is Patchstack's guidance, not a measured count of victims.

The size of the exposure is install counts, not victims. Kubio shows 80,000+ active installs on WordPress.org (source 3). Wordfence says the four legacy plugins add roughly 145,000 more. Nobody has published how many sites actually ran the script.

## What happened

The short version: on Dec 6, 2026, an outside researcher told Wordfence that a site running Kubio had been compromised through the plugin's own notification feed. Wordfence confirmed that two vendor-operated feeds were serving a malicious notice, told the vendor and the WordPress.org Plugins Team the same day, and published its report. WordPress.org closed all eight plugins and a patch for Kubio was committed.

The attackers did not change plugin code on WordPress.org. They changed the content of the notices that the plugins fetch from the vendor's websites and show in the dashboard. Wordfence says it has not established whether a server, a shared account or another publishing path was compromised.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 5, 2026, 22:59 | The fake plugin package appears to have been built, judging by file timestamps inside it. | Wordfence |
| Dec 6, 2026, 09:13 | First confirmed compromise on the reporter's site, running Kubio 2.9.5. | Wordfence |
| Dec 6, 2026, 10:21 | An outside researcher notifies Wordfence. | Wordfence |
| Dec 6, 2026, 10:47 | Wordfence confirms both vendor feeds are serving malicious notices. | Wordfence |
| Dec 6, 2026, 11:13 | Wordfence notifies the vendor. | Wordfence |
| Dec 6, 2026, 11:41 | Wordfence notifies the WordPress.org Plugins Team. | Wordfence |
| Dec 6, 2026 | Time of day not published. WordPress.org closes all eight plugins. | Wordfence |
| Dec 6, 2026, 12:23 | Kubio 2.9.5.1 is committed: "filter remote notification messages before display." | SXZ.io (Kubio SVN log) |
| Dec 6, 2026, 14:58 | Wordfence publishes its report. | SXZ.io |
| Dec 7, 2026 | Time of day not published. Patchstack publishes its entry, with 2.9.5.1 as the patched version. | Patchstack |
| Dec 8, 2026 | Time of day not published. Kubio 2.9.6 is listed; its changelog removes the remote notification system. | WordPress.org |
| Dec 8, 2026, 20:56 | BleepingComputer's report is posted on X. It says the vendor has published nothing and did not answer its request. | BleepingComputer |

Wordfence says the earliest date the malicious notice was served is unknown. Where no time of day is published, we do not invent one.

## Scope and impact

This table keeps what is confirmed apart from what is not.

| Item | State | Who says so |
| --- | --- | --- |
| Remote notification feeds of eight ExtendThemes plugins were poisoned; two feeds served the malicious notice | Confirmed by Wordfence | Wordfence |
| The script ran through Kubio when an administrator opened the dashboard | Observed by Wordfence | Wordfence |
| The script ran through the four legacy plugins | Not observed; the notice failed their date check in tests | Wordfence |
| SiteLeads and the two iConvert feeds were clean when checked | Reported by Wordfence; same unescaped pattern in code | Wordfence |
| WordPress.org closed all eight plugins on Dec 6, 2026 | Confirmed; closure is "temporary, pending a full review" | Wordfence; WordPress.org |
| Kubio 2.9.5.1 and 2.9.6 listed with notification fixes | Confirmed on the Kubio listing and changelog | WordPress.org |
| Fixes for the other seven plugins | Not confirmed by Wordfence; other firms report fixed `.1` releases | Wordfence; SXZ.io; Ostorlab |
| Malicious notices removed from the vendor's feeds | Not confirmed | Wordfence |
| How the attackers took over the feeds | Not established | Wordfence |
| How many sites were hit | Not published | None |
| A vendor statement | None found as of Dec 8, 2026 | BleepingComputer |
| CVE ID | Not assigned (Wordfence) | Wordfence |

## Technical breakdown

ExtendThemes plugins periodically request promotional notices from a vendor-controlled web address, cache the response, and print each notice in the WordPress dashboard. Wordfence found two separate implementations of this component. Kubio, SiteLeads and the two iConvert plugins read a standard "notification" post type from the product's website. The four older plugins read a custom endpoint on the ExtendThemes website, and Wordfence says that request goes over plain HTTP.

The flaw is missing output escaping. The notice text was printed into the page as-is, so a notice containing script ran in the browser of whoever loaded the page. In Wordfence's tests the notice appeared to every logged-in user, subscribers included. The damage required an administrator, because the script acts with the permissions of the logged-in browser session.

What Wordfence says the script did on the sites where it ran, in order:

| Step | What happened | Where it shows up |
| --- | --- | --- |
| 1. Check-in | The script contacts the attacker's server, which can tell it to skip a site that was already handled. | Network logs, if kept |
| 2. Visible rogue admins | One administrator account is created each run, with a random six to nine letter username and a free-mail address. On the reporter's site, four appeared within about 30 seconds. | Users screen |
| 3. Fake plugin | A plugin posing as "WP Object Cache Extension" 1.1.3 by "CachePress Team" is uploaded. It is never activated. | `wp-content/plugins/wp-object-cache-ext/` |
| 4. Hidden admin | The fake plugin's helper file creates a second administrator with a service-like name, such as `support` or `backup`, and a registration date set before every other user. | Database only |
| 5. Cloaking | A must-use plugin hides that account from user queries, lowers the Users count by one, and removes it from Wordfence's stored administrator list. | `wp-content/mu-plugins/` |
| 6. Exfiltration | The new logins and the site's real login address are sent to the attacker's server. | Attacker's server |

Wordfence notes that every request comes from the administrator's own browser and address, which makes the activity hard to tell apart from normal administration in server logs. It also notes that the initial delivery needed no change to a plugin file, so file-integrity monitoring of the plugin alone would not catch it.

On severity: Wordfence rates the underlying cross-site scripting flaw 5.4 (Medium) and lists no CVE ID. Its own description of the outcome, on sites where an administrator triggered the script, is account creation, a plugin upload and a cloaked backdoor, which is a site takeover. The number rates the flaw. The incident is more serious than the number.

We do not publish the payload, and we do not attribute the attack to anyone. No group has been named by any source we found.

## Detection and indicators

Check these, in this order. If you are not comfortable working in the database, stop after the first item and ask your host or a developer.

- **Administrator accounts.** Look for administrators you did not create. Because the cloaking plugin hides one account from the Users screen, check the `wp_users` and `wp_usermeta` tables directly. Do not rely on registration dates; Wordfence says the hidden account's date is backdated.
- **The fake plugin.** Look for a `wp-object-cache-ext` folder in `wp-content/plugins/`, even if the plugin shows as inactive.
- **Must-use plugins.** Look for any file in `wp-content/mu-plugins/` that nobody installed.
- **A database option.** Look for an option named `_wp_` plus six hexadecimal characters plus `_hd` in the `wp_options` table.
- **Cached notices.** Look for a stored notification that contains `onerror` or `kiingxross`. Wordfence lists the Kubio cache entry as `_transient_kubio_remote_notifications`.
- **Server logs.** Look for 404 responses for `/wp-admin/x` from administrator sessions, followed by requests to the user, plugin-upload and `cache-rebuild.php` pages.

Wordfence's published network indicators, defanged:

- Loader and command server: `kiingxross[.]com`
- Poisoned vendor feeds: `kubiobuilder[.]com/wp-json/wp/v2/notification` and `extendthemes[.]com/wp-json/extendthemes/v1/notifications`

> **Reading the results.** Finding nothing is good news but not proof. Wordfence says the hidden account and the cloaking plugin are built to avoid the usual checks, and that file hashes are of no use for the cloaking plugin because every copy is unique. A compromised site needs a professional cleanup, not a single deletion.

## Protect yourself roadmap

### Individuals and families

1. If you run a personal site or blog on WordPress, find out whether it uses Kubio, Colibri, Mesmerize, One Page Express, Materialis, SiteLeads or iConvert. Many themes bundle one of them.
2. If it does, do not wait for the next dashboard visit. Ask your host or a developer to check the administrator list in the database.
3. If you find an administrator you do not recognize, treat the site as compromised. Do not just delete the account.
4. After a cleanup, change every administrator password, and any password reused elsewhere, and enable two-factor authentication on your hosting and domain accounts.

### Small business

1. Keep a list of every WordPress site you manage and which of these eight plugins each one runs.
2. Wordfence's guidance while the plugins are closed and verified fixes are unavailable for download: block the vendor notification feeds and delete the cached notices, or deactivate the plugin if you cannot block the feed reliably.
3. If a site shows any of the indicators above, have a qualified incident responder remove the rogue accounts, the fake plugin and the must-use plugin and look for other changes. Then rotate all administrator passwords, invalidate active sessions, and regenerate the security keys and salts in `wp-config.php`.
4. Replacing a page builder can change how pages look. Plan the replacement on a staging copy rather than deleting the plugin in a hurry.

### Enterprise

1. Inventory plugins that fetch remote content into the dashboard. Treat any plugin that does so as a live delivery channel into your sites.
2. Alert on new administrator creation, unexpected plugin uploads, and new files in `wp-content/mu-plugins/`, because the later stages of this attack leave all three.
3. Monitor outbound requests from administrators' browsers and from the server for the published indicators.
4. Add the incident to your plugin review process: require HTTPS for remote content and strict output escaping, as Wordfence urges developers.

### What not to panic about

- **"All eight plugins were used in attacks."** Wordfence observed the script run only through Kubio. The other seven share the flaw, but a successful attack through them has not been observed.
- **"Every WordPress site is affected."** Only sites running one of these eight plugins are in scope, and the script needs an administrator to load the dashboard.
- **"Kubio's code was backdoored."** Wordfence says the attackers did not modify plugin source code on WordPress.org.
- **"The closure means the plugin is gone for good."** WordPress.org says the closure is temporary, pending a full review.
- **"Someone has been identified."** No source we found names or attributes the attackers. We do not guess.

## Broader context and lessons learned

A plugin's notification channel is a way to deliver code into the most privileged screen of a WordPress site. This incident shows that a vendor's promotional data feed can become malware delivery without touching a single plugin file. If the plugin prints that content without escaping it, the security of every site depends on the security of one vendor server or account.

That is why a clean file check is not enough here. Wordfence's own conclusion is that file-integrity monitoring of the plugin would not detect the poisoned feed, and that developers should treat any remote content shown in the dashboard as untrusted input, escape it strictly, and fetch it over HTTPS.

The open questions matter as much as the confirmed facts. How the attackers got control of the feeds, how long the notices were live, and how many sites ran the script are all unanswered, and the vendor has published nothing that we could find. Until that changes, the record supports only what Wordfence observed and what WordPress.org did.

We will add an addendum here if ExtendThemes publishes a statement, if the feeds are confirmed clean, if WordPress.org reopens the plugins, or if a count of affected sites appears.

## Free tools, trainings, and runbooks

- [Wordfence, PSA on the ExtendThemes compromise](https://www.wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/). The primary write-up, with indicators and site-owner steps.
- [WordPress.org, Kubio plugin page](https://wordpress.org/plugins/kubio/). The closure notice and the current listed version.
- [Patchstack vulnerability database, Kubio entry](https://patchstack.com/database/wordpress/plugin/kubio/vulnerability/wordpress-kubio-ai-page-builder-plugin-2-9-5-cross-site-scripting-to-rce-via-supply-chain-compromise-vulnerability). Free lookup with mitigation notes.
- [WP-CLI, user list command](https://developer.wordpress.org/cli/commands/user/list/). Lists users and roles from the command line.
- [WordPress.org, Hardening WordPress](https://developer.wordpress.org/advanced-administration/security/hardening/). Official hardening guidance.
- [WordPress.org, Detailed plugin guidelines](https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/). The rules plugin authors agree to follow.
- [OWASP, Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html). For plugin developers: how to escape output correctly.
- [Sucuri SiteCheck](https://sitecheck.sucuri.net/). A free external scan for known malware and blocklist status.
- [CISA, Secure Our World: use strong passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords). Plain-language guidance for the password changes after a cleanup.

## Sources

### Cited and authoritative

1. [Wordfence, "PSA: Supply Chain Compromise in ExtendThemes Ecosystem via Poisoned Notification Feeds" (Dec 6, 2026)](https://www.wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/). Used for: the primary account: the poisoned feeds on two vendor-operated endpoints, the eight affected plugins and versions, the script's actions (rogue admins, fake plugin, hidden admin, cloaking plugin, credential exfiltration), that only Kubio was observed running it, that the legacy notice failed a date check, the 80,000+ Kubio and roughly 145,000 legacy install counts, the CVSS 5.4 rating and unassigned CVE, the indicators and site-owner steps, the disclosure timeline, and that Wordfence has not established how the feeds were taken over.
2. [BleepingComputer, "ExtendThemes supply chain attack creates rogue WordPress admins" (Dec 8, 2026)](https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/). Used for: independent reporting, the combined count of 225,000 installs, that exploitation was confirmed only for Kubio, that WordPress.org removed the plugins, that the vendor has not confirmed the malicious notices were removed, and that the vendor had published nothing and did not answer BleepingComputer's request for a statement as of publication.
3. [WordPress.org, Kubio plugin page](https://wordpress.org/plugins/kubio/) (checked Dec 8, 2026). Used for: "This plugin has been closed as of December 6, 2026 and is not available for download. This closure is temporary, pending a full review," the listed version 2.9.6, and 80,000+ active installations.
4. [WordPress.org plugin repository, Kubio readme and changelog](https://plugins.svn.wordpress.org/kubio/trunk/readme.txt) (checked Dec 8, 2026). Used for: the 2.9.5.1 changelog entry ("messages from the remote notification service are now filtered before they are displayed") and the 2.9.6 entry ("removed the remote notifications system ... the scheduled fetch and the cached notifications are cleared once").
5. [Patchstack, "WordPress Kubio AI Page Builder Plugin <= 2.9.5 ... Cross Site Scripting" (Dec 7, 2026)](https://patchstack.com/database/wordpress/plugin/kubio/vulnerability/wordpress-kubio-ai-page-builder-plugin-2-9-5-cross-site-scripting-to-rce-via-supply-chain-compromise-vulnerability). Used for: an independent security firm's entry (patched version 2.9.5.1, mitigation rule) and its note that sites where an administrator opened the dashboard between Dec 5, 2026 and Dec 7, 2026 should be considered compromised.
6. [SXZ.io, "Wordfence Says Poisoned ExtendThemes Notice Feeds Ran Attacker JavaScript Through Kubio ..." (Dec 6, 2026)](https://sxz.io/extendthemes-poisoned-notice-feeds-kubio-fixed-releases-eight-plugins-bundled-notice-scan/). Used for: an independent code-level read of the plugin releases: the Kubio 2.9.5.1 commit time, fixed `.1` releases for all eight plugins, the allowlist change, that the closed plugins' update API offered the fixed versions, and the open questions about the feeds.
7. [Ostorlab, "Kubio and ExtendThemes Plugins Compromised: Admin Takeover" (Dec 7, 2026)](https://blog.ostorlab.co/kubio-extendthemes-admin-takeover.html). Used for: a third firm's per-plugin table of affected and fixed versions and install counts, and that no CVE ID is assigned and no CISA KEV entry existed in catalog 2026.12.04.
8. [WordPress.org, Colibri Page Builder plugin page](https://wordpress.org/plugins/colibri-page-builder/) (checked Dec 8, 2026). Used for: confirming that one of the other seven plugins is also closed "pending a full review," with listed version 1.0.409 and 80,000+ active installations.

### Research and inspiration

- [Zero Spam, "Kubio Plugin Compromise Adds Hidden Admins: 6 Checks" (Dec 8, 2026)](https://www.zerospam.org/kubio-plugin-compromise-hidden-admins/). Plain-language explainer; says no count of hacked sites has been published and that it found no ExtendThemes statement on Dec 8.
- [WP Farm, "Kubio Supply Chain Attack: Why Plugin Notices Are a Risk" (Dec 7, 2026)](https://www.wpfarm.com/kubio-supply-chain-attack/). Commentary on plugin notices as a delivery channel; also says there is no public count of compromised sites.
- [Worklancio, "Kubio, Colibri and other ExtendThemes plugins closed after a hijack" (Dec 8, 2026)](https://www.worklancio.in/blog/kubio-colibri-extendthemes-plugins-hijacked). Site-owner checklist and a table of newest listed versions.
- [GBHackers, "WordPress Supply Chain Attack Lets Hackers Create Hidden Admin Accounts"](https://gbhackers.com/wordpress-supply-chain/amp/). Rewrite of the Wordfence report.
- [Cyber Security News, "Hackers Exploit WordPress Plugin Vulnerability to Create Hidden Admin Accounts on Websites"](https://cybersecuritynews.com/wordpress-plugin-vulnerability-6/amp/). Rewrite of the Wordfence report; says the investigation did not establish how the feeds were taken over.
- [4Tify, "Poisoned ExtendThemes feeds plant hidden admins on Kubio WordPress sites"](https://4tify.io/news/poisoned-extendthemes-feeds-plant-hidden-admins-on-kubio-wordpress-sites). Summary; says it is unknown how the feeds were taken over or how long the notices were live.
- [RescuePHP, "ExtendThemes supply chain compromise: poisoned Kubio notification feed creates hidden WordPress admins"](https://rescuephp.com/news/extendthemes-kubio-supply-chain-compromise-poisoned-notification-feed-rogue-admi). Summary of the date-check detail on the legacy feed.
- [SecQuill, "Attackers poison ExtendThemes notification feeds to plant WordPress admin accounts"](https://secquill.com/articles/attackers-poison-extendthemes-notification-feeds-to-plant-wordpress-admin-accounts/). Summary; notes the script could only cause serious harm when an administrator loaded the dashboard.
- [Socket Journal, "ExtendThemes compromise hits Kubio sites"](https://socketjournal.com/kubio-extendthemes-supply-chain-attack/). Site-owner checks, including the `/wp-admin/x` log pattern.
- [Cyber Security Times, "Hackers Create Rogue WordPress Admin Accounts Through Compromised Plugin Notification Feeds"](https://cybersecuritytimes.com/wordpress-admin-account-hack/). Summary; notes the Kubio page calls the closure temporary.
- [Ciberseguridad.blog, "Kubio y ExtendThemes, ocho plugins con el feed envenenado"](https://ciberseguridad.blog/kubio-extendthemes-feed-envenenado-wordpress/). Spanish-language summary; found no ExtendThemes explanation as of Dec 6.
- [Firewall Watch, "How a poisoned notification feed created hidden WordPress admin"](https://firewallwatch.com/c/cyber-attacks/how-a-poisoned-notification-feed-created-hidden/). Summary; notes fixes for the other seven plugins were unconfirmed at the time of Wordfence's report.
- [BleepingComputer on X, post announcing its report (Dec 8, 2026)](https://x.com/BleepinComputer/status/2130406066588450995). The post's timestamp is 20:56 UTC, used for the timeline.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 8, 2026 | Page created for breaking Short episode IA-034. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-034. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with ExtendThemes, Kubio, Wordfence, Patchstack or WordPress.org.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
