---
title: "Don't click the College Board reset. Go to the site yourself."
date: 2026-12-01
slug: college-board-account-incident-dec-2026
summary: "College Board says unauthorized activity reached the systems used to create accounts and submit CSS Profile financial aid applications. Attackers accessed basic account information for a subset of users and started password resets in some cases. Type CollegeBoard.org yourself. Do not click a reset link."
youtube: "https://youtu.be/TaP14W7jMHU"
tags:
  - college-board
  - css-profile
  - phishing
  - financial-aid
  - sat
  - data-breach
  - ai-security
cve: []
severity: Medium
status: disclosed
episode: "IA-009"
pillar: Breaches and incidents
updated: 2026-12-16
draft: false
corrections:
  - date: 2026-12-16
    change: "Added an Update Dec 16, 2026 on College Board's official page update of Dec 15, 2026, 4:00 p.m. EST (21:00 UTC), \"Student and Professional Accounts Fully Restored\": account creation is now available for both students and education professionals, professionals can use account settings and dashboards, and \"all account functionality affected by the incident is now available\" to students and education professionals. Work remains underway to restore CSS Profile and IDOC; College Board is targeting \"the coming weeks\" to restore certain functionality for institutional partners, including viewing submitted applications, and says it will share more by the end of this week. Added a timeline row. Earlier text is unchanged."
    reason: "New information, re-verified against the primary source on Dec 16, 2026"
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update on College Board's official page update of Dec 11, 2026, 9:00 p.m. EST (Dec 12, 2026, 02:00 UTC): students can now create new accounts on all College Board sites, the remaining professional account functions are targeted for next week, and CSS Profile and IDOC are still being restored. Added a timeline row. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
  - date: 2026-12-11
    change: Logged the Dec 10, 2026, 23:15 UTC official page update, "Update on Restoration and Investigation Efforts." It names the Institutional Document Service (IDOC) alongside CSS Profile, says College Board is targeting "the next several weeks" for restoring some functionality, says an updated account creation process is in place for education professionals and student account creation is in final testing, and says the investigation now includes "a review of any impact on personal information."
    reason: College Board revised its security page
  - date: 2026-12-02
    change: Logged the Dec 1, 2026, 23:30 UTC official page update, including the SAT Dec 5 confirmation and the "verification code" wording.
    reason: College Board revised its security page
  - date: 2026-12-01
    change: Page created
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** College Board has identified unauthorized activity in the systems students and professionals use to create new College Board accounts and to submit CSS Profile applications for financial aid. It says that access allowed the actors to see basic account information for a subset of users and to start password resets in some cases.
- **Status:** The official update was first published on Nov 27, 2026, and was revised on Nov 29, 2026, at 19:00 UTC. College Board updated the page again on Dec 1, 2026, at 23:30 UTC, and retitled it "College Board Security Incident: Latest Updates." CSS Profile and new-account creation remained unavailable. Update Dec 11, 2026 (page updated Dec 10, 23:15 UTC, checked 16:07 UTC on Dec 11): College Board now names the Institutional Document Service (IDOC) alongside CSS Profile, is "targeting the next several weeks" for restoring some functionality, has introduced an updated account creation process for education professionals, and says student account creation is in final testing. Its investigation now includes a review of any impact on personal information. Update Dec 15, 2026: College Board's Dec 11, 2026 update (02:00 UTC on Dec 12) says students can now create new accounts on all its sites and targets "next week" for the remaining professional account functions. CSS Profile and IDOC are still being restored. See the Dec 15, 2026 update under Broader context and lessons learned.
- **What is not confirmed:** how many users are in the "subset," whether CSS Profile application contents were copied, the name of a third-party vendor College Board described to the press, or a confirmed technical finding that a specific AI tool was used.
- **Do this now:** If you get a password-reset email, do not click the link. Open a browser, type CollegeBoard.org, and use Forgot Password there. College Board says it will never ask for your previous password or Social Security number in that process.
- **Then:** If your account was disabled, follow the official Contact Us path below. If a CSS Profile is still due, email each college's financial aid office in writing. File the FAFSA on StudentAid.gov if it is also due; that form is separate and is not part of this outage.
- **The contrast:** people assume a College Board incident means SAT scores were stolen, or that an AI guessed a student's password. College Board says the actors reached account-creation and CSS Profile systems, saw basic account information for a subset of users, and started password resets in some cases. It has not confirmed a theft from its test-score repository, and it has not said an AI cracked anyone's password.

| Unpublished | Still down | Dec 5, 2026 |
| --- | --- | --- |
| Number of affected users still not published | CSS Profile and new-account creation still unavailable as of the Dec 1, 2026, 23:30 UTC update | Dec 5, 2026 SAT is on, College Board said in that update; sign in at CollegeBoard.org beforehand, and you may need Forgot Password |

## Am I affected?

College Board says that if your account was affected, you will hear from it directly by email about any action you may need to take. It has not published a number for the "subset" of users whose basic account information was accessed, or for the accounts where password resets were started.

If you have a College Board account, assume you may receive a real password-reset email, and assume you may also receive a fake one that looks like it. That is the practical risk even if your account was never touched. Existing account holders can still sign in, College Board says, with reduced functionality, a proactive password reset, and a new one-time code sent by email or text at every sign-in.

You are also in the affected workflow if you still need to create a new College Board account, submit a CSS Profile, or help someone else do either of those things. Those services are temporarily unavailable. SAT proctors and other professionals who use College Board accounts to administer the Dec 5, 2026 test should expect possible official resets and should use the same "type the site yourself" rule. In the Dec 1, 2026 update, College Board said the Dec 5 SAT Weekend administration is on, and that test takers and testing staff should sign in at CollegeBoard.org beforehand and may need to use Forgot Password.

## What happened

College Board, the nonprofit that administers the SAT and AP exams and operates the CSS Profile, published a Security Incident Updates page dated Nov 27, 2026. Students had reported unexpected College Board password-change emails on Thanksgiving, Nov 26, 2026, in the United States, and a parent reached BleepingComputer the next day. Reuters described the official statement as coming late on Friday, Nov 27, 2026. The page was revised on Nov 29, 2026, at 19:00 UTC, adding a disabled-account help path, proactive password resets, one-time sign-in codes, session sign-outs, a notice to federal law enforcement, and a request that institutions give CSS Profile deadline flexibility. College Board updated the page again on Dec 1, 2026, at 23:30 UTC, and retitled it "College Board Security Incident: Latest Updates." That revision says College Board is initiating a password reset and reaching out directly to these users by email, and it tells anyone who cannot access an account to check for that email and follow the instructions. A new FAQ says the Dec 5, 2026 SAT Weekend administration is on; test takers and testing staff should visit CollegeBoard.org beforehand and confirm they can sign in, and they may need to use Forgot Password. The added sign-in step is now called a "verification code." CSS Profile and new-account creation remained unavailable. On Dec 1, 2026, the CSS Profile site still showed application buttons reading "Currently unavailable," plus a service-disruption banner about unauthorized activity.

The official page says College Board identified unauthorized activity affecting certain user accounts and products. Its preliminary assessment is that "this activity involved sophisticated AI tools that have recently been leveraged to gain access to the systems of other major institutions worldwide." The investigation, it says, is ongoing.

College Board determined that the activity involved access to the systems students and professionals use to create new accounts and to submit CSS Profile applications. That access "allowed the actors to access basic account information for a subset of users and to initiate password resets in some cases." It says it notified federal law enforcement, and that, "to date," it has "no evidence of improper access to our repository of test scores and content."

The official page does not describe the vulnerability, name an AI tool, give a user count, mention a vendor, or confirm that CSS Profile application contents were stolen. Additional details below are what College Board told reporters, and are labeled that way.

College Board told BleepingComputer there was a vulnerability in the signup page for professional accounts, that the basic account information was names and email addresses, that a "small portion" of users was affected, and that a third-party vendor that stores submitted financial aid information had a separate security breach at the same time, believed to be linked. It did not name the vendor. A College Board spokesperson told CBS News the work was still in the forensic investigation stage and the impacted subset was small; told Reuters a "small subset" of accounts was affected, that investigators were still assessing the impact on CSS Profile users, and offered a preliminary ARTEX finding; and told NPR the incident "has the markings of being facilitated by ARTEX," an open-source AI tool.

<!-- A table with the headers Time (UTC), Event, and Who says so renders as a timeline. Write times in UTC only. -->

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 26, 2026 | Time of day not published. Students reported unexpected College Board password-change emails on Thanksgiving. | BleepingComputer, citing a parent and other user reports |
| Nov 27, 2026 | Time of day not published. College Board first publishes its Security Incident Updates page. | Official update page; Reuters |
| Nov 28, 2026, 17:45 | BleepingComputer publishes what College Board told it about a signup-page flaw and a linked vendor breach. | BleepingComputer (article dateline converted to 17:45 UTC) |
| Nov 28, 2026, 21:19 | A College Board spokesperson tells CBS News the work is still in the forensic investigation stage and the impacted subset is small. | CBS News |
| Nov 28, 2026, 22:32 | A spokesperson tells Reuters a "small subset" of accounts was affected and offers a preliminary ARTEX finding. | Reuters, via the Yahoo News reprint of Nov 28, 2026, 22:32 UTC |
| Nov 29, 2026, 16:32 | A spokesperson tells NPR it "has the markings of being facilitated by ARTEX," an open-source AI tool. | NPR |
| Nov 29, 2026, 19:00 | Official page revised, adding help paths, proactive resets, one-time codes, and a flexibility request. | Official update page caption |
| Dec 1, 2026, 23:30 | Official page updated and retitled "College Board Security Incident: Latest Updates." Password-reset emails to affected users; Dec 5 SAT is on; "verification code" wording; CSS Profile still unavailable. | Official update page, Dec 1, 2026, 23:30 UTC |
| Dec 10, 2026, 23:15 | Official page update "Update on Restoration and Investigation Efforts": IDOC named with CSS Profile; some functionality targeted for "the next several weeks"; updated account creation for education professionals; student account creation in final testing; investigation includes any impact on personal information. | Official update page, Dec 10, 2026, 23:15 UTC |
| Dec 12, 2026, 02:00 | Official page update (stamped Dec 11, 9:00 p.m. EST): students can now create new accounts on all College Board sites; remaining professional account functions targeted for next week; CSS Profile and IDOC still being restored. | Official update page |
| Dec 15, 2026, 21:00 | Official page update (stamped Dec 15, 4:00 p.m. EST) "Student and Professional Accounts Fully Restored": all account functionality affected by the incident now available to students and education professionals; CSS Profile and IDOC still being restored. | Official update page |

College Board has not published when the unauthorized activity began, when it was detected, or how long password resets could be initiated.

## Technical breakdown

Here is the high-level picture, with a strict line between the official page and attributed press interviews. This is not an exploit walkthrough.

| Stage | What is said | Who says so | What is not said |
| --- | --- | --- | --- |
| Initial access | The actors used AI-powered tools to find a vulnerability in the signup page for professional accounts, and used that to get in | College Board told BleepingComputer. The official page does not describe the flaw. | How the flaw worked, any CVE, any technical reproduction |
| Tooling | Preliminary official wording: "sophisticated AI tools." A spokesperson later pointed preliminarily to ARTEX | Official page (unnamed tools); spokesperson comments to NPR and Reuters | No technical report on the official page naming a tool |
| Account impact | Access to account-creation and CSS Profile submission systems; basic account information for a subset of users; password resets initiated in some cases | Official update page | A full inventory of fields; a user count |
| What "basic account information" includes | Names and email addresses submitted during registration, according to press interviews | College Board to BleepingComputer; a spokesperson to Reuters and NPR | Whether any other account fields were included |
| Adjacent incident | A third-party vendor that stores submitted financial aid information had a separate security breach at the same time, believed to be linked | College Board told BleepingComputer. The official page does not mention a vendor. | The vendor's name; what was accessed there |
| Test content | No evidence of improper access to the repository of test scores and content, to date. Exam questions were not accessed, College Board told BleepingComputer. | Official page (scores and content); BleepingComputer (exam questions) | A completed forensic report |
| Response | Disabled accounts where activity was detected, signed out sessions, reset passwords proactively, added a one-time verification code by email or text at every sign-in, shut off new-account creation and CSS Profile, notified law enforcement, and, as of Dec 1, 2026, is emailing affected users about a password reset | Official update page (Dec 1, 2026, 23:30 UTC revision) | A restoration date |

CSS Profile is College Board's application for non-federal institutional aid. The FAFSA, on StudentAid.gov, is a separate federal form. CSS Profile applications can include family income and tax details. That is what the form is for, not a confirmation that those details were stolen. A College Board spokesperson told Reuters that investigators were still assessing the impact on CSS Profile users.

Here is the contrast: people hear "College Board" and "hack" and assume the SAT was stolen, scores leaked, or an AI guessed a student's password. The official record so far is narrower: access to account-creation and CSS Profile systems, basic account information for a subset of users, and some password resets. College Board has not said test scores were taken, and it has not said an AI cracked anyone's password.

The official preliminary assessment talks about sophisticated AI tools. It does not name a tool. A College Board spokesperson later told NPR the incident "has the markings of being facilitated by ARTEX," and Reuters reported the same preliminary finding. That is a spokesperson's early read, not a published technical report. This page does not treat the tool as confirmed, and it does not tie this incident to other organizations' breaches.

This is a new incident. It can be compared, carefully, to a pattern from earlier reporting on AI-assisted intrusions: tools that walk through ordinary doors, known flaws in internet-facing systems. It is not a continuation of those episodes.

College Board told BleepingComputer it planned password resets for affected students and for proctors and other professionals who administer the Dec 5, 2026 SAT, with more resets possible later. It also said it had not been contacted by threat actors. This page does not guess who did it.

## Detection and indicators

College Board has not published indicators of compromise, attacker infrastructure, or a technical description of the signup-page flaw. We will not invent any. What you can watch for is follow-on phishing that copies the real notices.

**Lure themes to flag** (not confirmed campaigns; expected because real reset mail is going out, and names and emails were reported as exposed):

- "Your College Board password was reset" / "Reset your password now"
- "Your account has been disabled" plus a link to "restore access"
- "CSS Profile deadline" / "your financial aid application will be rejected"
- "Verify your Social Security number" or "enter your previous password"
- An unexpected text or call asking you to read back a one-time code

> **Official reset path.** Type CollegeBoard.org yourself and use Forgot Password. College Board says it will never ask for your previous password or Social Security number in this process.

> **Disabled-account path, per the official FAQ.** Go to the Contact Us page, choose Submit Request, and set the topic to "Login Assistance." In the description, type "Disabled Account Assistance."

CISA notes that AI can make a phishing email look clean, so spelling is no longer a reliable tell. Urgency is the better tell: a message that says you must act in the next hour, or that aid will be denied if you do not. College Board's longstanding scam guidance is that it does not make unsolicited calls asking for credit card, bank, password, or Social Security information. Caller ID can be spoofed. If you did not start the conversation, do not give them anything.

## Protect yourself roadmap

### Individuals and families

1. Do not click a password-reset, disabled-account, or CSS Profile link. Type CollegeBoard.org yourself.
2. If your usual password stopped working, use Forgot Password on that site. College Board is resetting passwords proactively, and it will never ask for your previous password or Social Security number in that process.
3. If your account was disabled, go to College Board's Contact Us page, use Submit Request, choose Login Assistance, and type "Disabled Account Assistance" in the description.
4. Expect a one-time email or text code at every sign-in on the real site. Do not read a code back to someone who contacted you, or type it into a page you reached from a message.
5. If you reused that College Board password anywhere else, change it there too.
6. If a CSS Profile is still due, email each college's financial aid office, in writing. College Board is asking institutions for flexibility. That is not a blanket extension. File the FAFSA on StudentAid.gov if it is also due; it is a separate form and is not part of this outage.
7. If you already submitted a CSS Profile or uploaded documents, College Board has not confirmed that financial aid data was taken. Treat unexpected requests to re-send tax returns "because of the breach" as hostile until you verify them through a channel you already have.

### Small business

This tier is for counseling offices and independent counselors who walk families through College Board accounts and CSS Profile.

1. Send one short message: College Board had an incident, type CollegeBoard.org yourself, expect real and fake reset emails, and contact each college in writing if a CSS Profile is still due.
2. Do not share "help" links except the official site typed in a browser. If a family is locked out, use the official disabled-account request path above.
3. Agree on one channel for "is this email real?" questions, so nobody clicks first and asks later.

### Enterprise

This tier is for college financial aid offices, school districts, and test centers.

1. Financial aid offices: College Board says it is asking institutions with upcoming CSS Profile deadlines for flexibility. Decide and publish your own guidance. Do not ask families to email tax returns to an address that just arrived in a message about the breach.
2. Test centers and proctors: College Board told BleepingComputer it planned password resets for affected students and for professionals administering the Dec 5, 2026 SAT. Tell staff to reset from the official site, expect the extra sign-in code, and not treat a surprise email as automatically fake or automatically safe.
3. Watch for phishing that uses this incident as bait against staff accounts, not only against students. If an institutional College Board password was reused elsewhere, change it.

### What not to panic about

You do not need to assume SAT or AP scores were stolen. College Board says that, to date, it has no evidence of improper access to its repository of test scores and content. That is a "to date" statement, not a final forensic report, but it is the official record.

You do not need to assume CSS Profile contents were stolen either. College Board has not confirmed that. A vendor that stores submitted financial aid information was described to the press as also breached, with the scope still under investigation and the vendor unnamed. Treat that as an open question.

You do not need to invent an attacker. College Board told BleepingComputer it has not been contacted by threat actors. Guessing does not help a family reset a password. A credit freeze is a personal precaution some consumer guides suggest while the vendor question is open. It is not an official College Board instruction.

## Broader context and lessons learned

The most useful lesson is one families can use now: when a real institution is sending password-reset mail, the fake mail gets easier, not harder. The defense is not to inspect the typography. It is to refuse the link and go to the site yourself.

College Board's public page, and what it told reporters, are not the same thing. The signup-page flaw, the names-and-emails detail, the unnamed vendor, the planned SAT-proctor resets, and the ARTEX comment all come from press interviews. They are worth reporting, with the attribution attached. They are not a completed official technical write-up.

CSS Profile deadlines are set by colleges, not by College Board, and some were coming as early as Dec 1, 2026, College Board told BleepingComputer. One personal-finance outlet checked eight colleges with Dec 1 or Dec 2, 2026 deadlines on Nov 29, 2026, and had not found public extensions. We have not turned that into our own list. The action is the same either way: talk to your schools, in writing.

> **Update Dec 11, 2026 (16:07 UTC): College Board's Dec 10 update on restoration and the investigation.** College Board updated its security page at 23:15 UTC on Dec 10, 2026 with "Update on Restoration and Investigation Efforts" (source 1). The sections above keep the Dec 1, 2026 position where it is labeled with that date. Since then, College Board says:
>
> - **CSS Profile and IDOC.** The Institutional Document Service (IDOC), which the page above did not mention, is now named alongside CSS Profile as affected by "unauthorized activity affecting those systems." College Board says it has told institutions that it is "targeting the next several weeks for restoration of some functionality, though the timeline could change as work continues." It says its teams are reviewing the affected systems, making updates and running functional and security testing before the applications return.
> - **Accounts.** "An updated account creation process has been introduced for education professionals." Student account creation "is in the final stages of testing." College Board is continuing to reset passwords as a precaution and says that if you are prompted to reset yours, you should go to collegeboard.org yourself and use "Forgot Password."
> - **The investigation.** College Board says the full investigation includes "a review of any impact on personal information," that it is working with cybersecurity specialists, and that at the end it will communicate directly with affected organizations and individuals in line with applicable laws. It has not published a user count, and it names no AI tool, vendor or attacker in this update.
>
> The advice above has not changed: do not click a reset link, type the site yourself, and keep telling each college's financial aid office about any CSS Profile deadline in writing.

> **Update Dec 15, 2026 (College Board's Dec 11 update on student accounts):** College Board's [security incident page](https://newsroom.collegeboard.org/securityupdate) now reads "Last Updated December 11, 2026," with a new "Latest Update" stamped 9:00 p.m. EST on Dec 11, which is 02:00 UTC on Dec 12, 2026. Under "Update on Student Account Creation" it says: "students, including those registering for upcoming exams, can now create new accounts on all College Board sites." It adds: "We are targeting next week to restore the remaining account management functions for professionals."
>
> On CSS Profile and the Institutional Document Service (IDOC), it says it is "continuing to work on restoring" them and points back to its Dec 10 update, which targeted "the next several weeks" for some functionality. The new update replaces the Dec 10 line that student account creation was "in the final stages of testing." We checked on Dec 15, 2026, and the page has no newer update. It still gives no count of affected users.

> **Update Dec 16, 2026 (College Board's Dec 15 update on accounts):** College Board's [security incident page](https://newsroom.collegeboard.org/securityupdate) has a new "Latest Update" stamped 4:00 p.m. EST on Dec 15, 2026, which is 21:00 UTC, titled "Student and Professional Accounts Fully Restored" (source 1).
>
> - **Accounts.** "Account creation is now available for both students and education professionals. Education professionals can also access their account settings to view and update profile information, as well as their dashboards to view and manage access for available College Board tools and services." It adds: "With these restorations, all account functionality affected by the incident is now available to students and education professionals."
> - **Still being restored.** "Work remains underway to restore CSS Profile and IDOC. As previously communicated, we are targeting the coming weeks to restore certain functionality for institutional partners, including the ability to view submitted applications. We will share more on this restoration effort by the end of this week."
>
> The Dec 15, 2026 update above describes College Board's Dec 11 update, when the remaining professional account functions were "targeted for next week." The new update still gives no count of affected users.

## Free tools, trainings, and runbooks

- [College Board: Security Incident Updates](https://newsroom.collegeboard.org/securityupdate): the official record, including the disabled-account request path and reset-email guidance.
- [College Board: CSS Profile home](https://cssprofile.collegeboard.org/): current availability of the form.
- [College Board: About CSS Profile](https://cssprofile.collegeboard.org/about): what the form is, and that the FAFSA is separate.
- [Federal Student Aid: FAFSA](https://studentaid.gov/h/apply-for-aid/fafsa): the federal form, which is not part of this outage.
- [College Board: SAT Suite test dates](https://satsuite.collegeboard.org/sat/dates-deadlines): confirms the Dec 5, 2026 SAT date.
- [College Board: telemarketing and internet scams](https://privacy.collegeboard.org/telemarketing-internet-scam): official guidance that College Board does not make unsolicited calls asking for credit card, bank, password, or Social Security information.
- [CISA: Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing): recognize, resist, delete, and type the organization's address yourself.
- [FTC: Identity theft and credit freezes](https://www.identitytheft.gov/): optional personal steps if you later learn financial data was involved. Not an official College Board instruction.

## Sources

### Cited and authoritative

1. [College Board: Security Incident Updates](https://newsroom.collegeboard.org/securityupdate) (dated Nov 27, 2026; revised Nov 29, 2026, 19:00 UTC; updated Dec 1, 2026, 23:30 UTC and retitled "College Board Security Incident: Latest Updates"; updated Dec 10, 2026, 23:15 UTC, checked 16:07 UTC on Dec 11, 2026). Used for: official scope, preliminary AI-tools wording, basic account information for a subset of users, password resets in some cases, law-enforcement notice, "no evidence" of improper access to test scores and content, new-account and CSS Profile shutdown, disabled-account help path, proactive password resets, session sign-outs, one-time sign-in codes, reset-email guidance, the Dec 1 password-reset emails, the Dec 5 SAT FAQ, and the "verification code" wording; the Dec 10, 2026 update on IDOC, the "next several weeks" restoration target, account creation for education professionals and students, and the investigation covering personal information.
2. [BleepingComputer: College Board confirms data breach after unauthorized password changes](https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/) (Nov 28, 2026, 17:45 UTC, converted from the article's 12:45 PM dateline). Used for: what College Board told the outlet about a professional-account signup-page vulnerability, names and email addresses, a "small portion" of the user base, an unnamed financial-aid vendor breach believed to be linked, exam questions not accessed, no contact from threat actors, Thanksgiving (Nov 26, 2026) user reports, planned resets ahead of Dec 5, 2026, and deadlines "as early as December 1."
3. [Reuters, via Yahoo News: Cyberattack on SAT administrator College Board exposed user data, organization says](https://www.yahoo.com/news/us/articles/cyberattack-sat-administrator-college-board-223259361.html) (published Nov 28, 2026, 22:32 UTC). Used for: a College Board spokesperson on a "small subset," names and email addresses, investigators still assessing CSS Profile impact, and the preliminary ARTEX finding. The same Reuters text was cross-checked in [The Straits Times reprint](https://www.straitstimes.com/world/united-states/cyberattack-on-sat-administrator-college-board-exposed-user-data-organisation-says).
4. [NPR: College Board says hackers likely used AI to access student accounts](https://www.npr.org/2026/11/29/nx-s1-6057155/college-board-hackers-ai-access-student-accounts) (Nov 29, 2026, 16:32 UTC). Used for: the attributed spokesperson quote that the incident "has the markings of being facilitated by ARTEX." Not used for NPR's additional wording about other breaches.
5. [College Board: About CSS Profile](https://cssprofile.collegeboard.org/about) (opened Nov 30 and Dec 1, 2026). Used for: what CSS Profile is, that the FAFSA is a separate federal form, and that schools set their own deadlines.
6. [College Board: CSS Profile home](https://cssprofile.collegeboard.org/) (opened Nov 30 and Dec 1, 2026). Used for: "Currently unavailable" application buttons and the live service-disruption banner.
7. [College Board: SAT Suite Test Dates and Deadlines](https://satsuite.collegeboard.org/sat/dates-deadlines). Used for: confirming the SAT test date of Dec 5, 2026.
8. [College Board Privacy Center: Important Information About Telemarketing and Internet Scams](https://privacy.collegeboard.org/telemarketing-internet-scam). Used for: College Board does not make unsolicited calls asking for credit card, bank, password, or Social Security information; caller ID can be spoofed.
9. [CISA: Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Used for: urgency as a phishing sign; do not use a link or number from the message; type the organization's address yourself; AI can make phishing grammar look clean.
10. [CBS News: College Board financial aid profiles, student registration hit by cyberattack](https://www.cbsnews.com/news/college-board-cyberattack-financial-aid-accounts/) (updated Nov 28, 2026, 21:19 UTC). Used for: a spokesperson saying the impacted subset is small and the work is still in the forensic investigation stage. Not used for CBS's juxtaposition with other breaches.

### Research and inspiration

- [The College Investor: CSS Profile Is Down After College Board Hack](https://thecollegeinvestor.com/93156/css-profile-down-college-board-hack/) (Nov 29, 2026)
- [College Board: CSS Profile Contact Us](https://cssprofile.collegeboard.org/contact-us)
- [College Board: Contact Us](https://about.collegeboard.org/contact-us)
- [College Board Support hub](https://support.collegeboard.org/)
- [Is It a Hack?: College Board security incident timeline](https://isitahack.com/incidents/2026-11-college-board-security-incident.html)
- [CyberSIXT: College Board data breach hits signup and CSS Profile systems](https://cybersixt.com/originals/college-board-data-breach)
- [The Economic Times coverage citing Reuters](https://economictimes.indiatimes.com/world/us/ai-hackers-strike-sat-administrator-college-board-exposing-student-information-as-financial-aid-portal-goes-dark/articleshow/136282754.cms)
- [TrendCanopy coverage](https://www.trendcanopy.com/tech/college-board-cyberattack-css-profile-offline)
- [College Board: December 5, 2026 SAT Test Date](https://satsuite.collegeboard.org/dates/december-5-2026-sat-test-date)
- [College Board: CSS Profile and IDOC privacy policy](https://privacy.collegeboard.org/program-specific-privacy-policies/bigfuture/css-profile)
- [College Board editorial boilerplate](https://editorialstyle.collegeboard.org/appendixes/boilerplates)
- [Federal Student Aid: FAFSA](https://studentaid.gov/h/apply-for-aid/fafsa)
- [FTC: IdentityTheft.gov](https://www.identitytheft.gov/)
- Intelligence Adjacent episode IA-005, "AI-assisted intrusions are here, and they walk through old doors" (pattern context only; no campaign link)

## Corrections log

No factual corrections yet.

| Date | Change | Reason |
| --- | --- | --- |
| Dec 16, 2026 | Added an Update Dec 16, 2026 on College Board's official page update of Dec 15, 2026, 4:00 p.m. EST (21:00 UTC), "Student and Professional Accounts Fully Restored": account creation is now available for both students and education professionals, professionals can use account settings and dashboards, and "all account functionality affected by the incident is now available" to students and education professionals. Work remains underway to restore CSS Profile and IDOC; College Board is targeting "the coming weeks" to restore certain functionality for institutional partners, including viewing submitted applications, and says it will share more by the end of this week. Added a timeline row. Earlier text is unchanged. | New information, re-verified against the primary source on Dec 16, 2026 |
| Dec 15, 2026 | Added a Dec 15, 2026 update on College Board's official page update of Dec 11, 2026, 9:00 p.m. EST (Dec 12, 2026, 02:00 UTC): students can now create new accounts on all College Board sites, the remaining professional account functions are targeted for next week, and CSS Profile and IDOC are still being restored. Added a timeline row. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |
| Dec 10, 2026, 23:15 UTC | Official page updated with "Update on Restoration and Investigation Efforts." IDOC is named alongside CSS Profile; some functionality is targeted for "the next several weeks"; an updated account creation process exists for education professionals and student account creation is in final testing; the investigation now includes a review of any impact on personal information. | Official update page, Dec 10, 2026, 23:15 UTC |
| Dec 1, 2026, 23:30 UTC | Official page updated and retitled "College Board Security Incident: Latest Updates." College Board is initiating a password reset and emailing affected users; a FAQ confirms the Dec 5, 2026 SAT is on (sign in at CollegeBoard.org beforehand; you may need Forgot Password); "authentication code" is now "verification code"; CSS Profile is still unavailable. | Official update page, Dec 1, 2026, 23:30 UTC |
| Dec 1, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-009. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

The long-form video is [https://youtu.be/TaP14W7jMHU](https://youtu.be/TaP14W7jMHU) (video ID TaP14W7jMHU). Companion Shorts: [Don't click the College Board reset. Type the site yourself.](https://youtu.be/p-zFZ7E_Yrw) (video ID p-zFZ7E_Yrw) and [College Board hasn't said SAT scores were stolen](https://youtu.be/XaAI63fDaVw) (video ID XaAI63fDaVw).

Times on this page are UTC only. Update Dec 16, 2026: added a dated update on College Board's page update of Dec 15, 2026, 21:00 UTC, plus one timeline row, checked on Dec 16, 2026. Update Dec 15, 2026: added a dated update on College Board's page update of Dec 12, 2026, 02:00 UTC, plus one timeline row, checked on Dec 15, 2026. Where College Board has not published a time of day, we say so rather than guess. If College Board updates its security page, the change will be recorded in the corrections log above.

Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
