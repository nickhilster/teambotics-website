// Bill C-22 (Lawful Access Act, 2026) — tracker data for teambotics.app/c22
//
// AUTOMATED PAGE: this file is the ONLY file the daily C-22 check edits.
// Rules for updates (see the daily cron "c22-daily-update"):
//   - Keep entries newest first.
//   - Every entry needs a real source link a reader can open and check.
//   - Plain language. Say what happened, not what might happen.
//   - Update `lastChecked` on every check, even when nothing changed is NOT
//     required — only change this file when there is a real development, so
//     a push (and the Vercel build it triggers) only happens on news.
//   - Never state the bill is law unless LEGISinfo shows Royal Assent.

export interface C22Entry {
  /** ISO date, e.g. "2026-11-16" */
  date: string;
  /** Human date label, e.g. "November 16, 2026" */
  dateLabel: string;
  title: string;
  body: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const c22Status = {
  headline: "Now law — Royal Assent on December 16, 2026",
  body: "LEGISinfo shows Bill C-22 received royal assent on Wednesday, December 16, 2026, as Statutes of Canada 2026, c. 34, so the Lawful Access Act, 2026 is now law. It does not all start at once: the Government of Canada says Part 1, with the exception of section 39, will come into force on the 180th day after Royal Assent — June 14, 2027 — and Part 2 will come into force on a date fixed by the Governor in Council.",
  lastChecked: "December 17, 2026",
  sourceLabel: "Parliament of Canada — LEGISinfo, Bill C-22 (45-1)",
  sourceUrl: "https://www.parl.ca/legisinfo/en/bill/45-1/c-22",
};

export const c22NextSteps: string[] = [
  "Part 1, with the exception of section 39, comes into force on June 14, 2027, the 180th day after Royal Assent.",
  "Part 2 comes into force on a date fixed by the Governor in Council.",
];

export const c22Entries: C22Entry[] = [
  {
    date: "2026-12-16",
    dateLabel: "December 16, 2026",
    title: "Royal Assent — Bill C-22 is now law",
    body: "LEGISinfo shows Bill C-22 received royal assent on Wednesday, December 16, 2026, as Statutes of Canada 2026, c. 34. That makes the Lawful Access Act, 2026 law. The last step in LEGISinfo's table of messages between the Senate and the House of Commons before assent was on December 14, when the Senate considered the House of Commons amendments and did not insist on its amendment(s).",
    sourceLabel: "Parliament of Canada — LEGISinfo, Bill C-22 (45-1)",
    sourceUrl: "https://www.parl.ca/legisinfo/en/bill/45-1/c-22",
  },
  {
    date: "2026-12-14",
    dateLabel: "December 14, 2026",
    title: "Senate accepts the House position and does not insist on its amendments",
    body: "On December 14, the Senate considered the House of Commons message of December 9 on Bill C-22. The Senate agreed to the House amendment to Senate amendment 4(d)(i), did not insist on the Senate amendments with which the House had disagreed, and ordered a message sent to the House accordingly; the motion was agreed to on division. The House wording for 4(d)(i) says the Minister may make an order only if satisfied that the order is \"necessary and proportional in the circumstances\", taking into account the factors that follow in the provision. The amendments the Senate did not insist on included amendment 3, the proposed annual report on subscriber-information orders; amendment 4(a)(ii), an interpretive provision concerning the circumvention, removal or weakening of electronic protections; and amendments that would have required every obligation resulting from a regulation or an order to be analyzed individually.",
    sourceLabel: "Senate of Canada — Debates, Issue 114 (Dec 14, 2026)",
    sourceUrl: "https://sencanada.ca/en/content/sen/chamber/451/debates/114db_2026-12-14-e?language=e",
  },
  {
    date: "2026-12-14",
    dateLabel: "December 14, 2026",
    title: "Windscribe says it is leaving Canada as its home base",
    body: "Windscribe's warrant canary, valid as of December 14, 2026, says the Canada-headquartered privacy company is leaving Canada as its home base and moving out of this jurisdiction entirely. It says Bill C-22 could force it to start logging data it was built never to keep and make it illegal to tell users, and it also points to a possible future expansion of Bill C-34's ID-check regime. The page does not name a new country or a move date. It says forcing Windscribe to log would still take a new regulation covering VPNs or a government order aimed at Windscribe specifically, and that it will not log users under C-22.",
    sourceLabel: "Windscribe — Warrant Canary (valid as of Dec 14, 2026)",
    sourceUrl: "https://windscribe.com/canary",
  },
  {
    date: "2026-12-09",
    dateLabel: "December 9, 2026",
    title: "House deems the motion on the Senate amendments adopted on division",
    body: "On December 9, after discussions among the parties, the House of Commons agreed by unanimous consent to a motion that, among other things, deemed adopted on division the motion respecting the Senate amendments to Bill C-22 standing on the Notice Paper in the name of the Minister of Public Safety — the motion described in the December 4 entry below. Hansard then records for Bill C-22: \"Motion agreed to, amendments read the second time and concurred in.\" The same unanimous-consent motion provided that the House would stand adjourned until Monday, January 25, 2027, and that for the purpose of Standing Order 28 it would be deemed to have sat on December 10 and December 11, 2026.",
    sourceLabel: "House of Commons — Debates (Hansard) No. 182 (Dec 9, 2026)",
    sourceUrl: "https://www.ourcommons.ca/DocumentViewer/en/45-1/house/sitting-182/hansard",
  },
  {
    date: "2026-12-04",
    dateLabel: "December 4, 2026",
    title: "Government asks the House to reject several Senate amendments",
    body: "On December 4, the Minister of Public Safety gave notice of a motion setting out the government's answer to the Senate's amendments — it is listed in the House of Commons Order Paper and Notice Paper for the December 7 sitting. The government agrees with some of the Senate's amendments, but respectfully disagrees with several of its safeguards: amendment 3, the Senate's new annual report on subscriber-information production orders, including the charges and convictions that followed and demographic statistics on the people involved; amendment 4(a)(ii), a Senate sentence in the definition of a systemic vulnerability dealing with actions that circumvent, remove or reduce the effectiveness of electronic protections; and parts of amendment 4 that would have required every individual obligation resulting from a regulation or a ministerial order to be analyzed separately for necessity and proportionality. For ministerial orders, the government instead proposes its own wording for amendment 4(d)(i): the Minister may make an order only if satisfied that the order is \"necessary and proportional in the circumstances\", taking the listed factors into account. The House has not yet voted on the motion — if it passes, a message goes back to the Senate with the House's position. The bill is not law and has not received Royal Assent.",
    sourceLabel: "House of Commons — Order Paper and Notice Paper No. 180 (Dec 7, 2026), Motions Respecting Senate Amendments to Bills",
    sourceUrl: "https://www.ourcommons.ca/documentviewer/en/45-1/house/sitting-180/order-notice/page-13",
  },
  {
    date: "2026-12-03",
    dateLabel: "December 3, 2026",
    title: "Senate passes the bill at third reading — it returns to the House of Commons",
    body: "The Senate passed Bill C-22 at third reading on December 3, as amended, on a recorded division: 58 yeas, 6 nays and 3 abstentions. Before that final vote, senators defeated a further amendment from Senator Yuen Pau Woo that would have barred any obligation requiring a provider to decrypt encrypted information or to circumvent, remove or reduce the effectiveness of any electronic protection, including end-to-end encryption — that amendment was negatived 13 yeas, 49 nays and 7 abstentions. LEGISinfo records third reading in the Senate on December 3 and a message sent to the House of Commons the same day. Because the Senate changed the bill, the House must now consider those amendments. The bill is not law and has not received Royal Assent.",
    sourceLabel: "Senate of Canada — Debates, Issue 110 (Dec 3, 2026)",
    sourceUrl: "https://sencanada.ca/en/content/sen/chamber/451/debates/110db_2026-12-03-e",
  },
  {
    date: "2026-12-02",
    dateLabel: "December 2, 2026",
    title: "Senate opens third-reading debate — metadata-retention amendment defeated, debate adjourned",
    body: "Third-reading debate on Bill C-22 began in the Senate on December 2, with the bill's sponsor, Senator Baltej S. Dhillon, moving third reading of the bill as amended. Senator Colin Deacon (Nova Scotia) then proposed an amendment to clause 41 that would have stated, for greater certainty, that the regulation-making power does not authorize regulations requiring core providers to retain metadata that they do not otherwise collect. Senator Paula Simons spoke in support. A subamendment from Senator Flordeliz (Gigi) Osler, which would have added the words 'have in their holdings or' to that proposal, was negatived on division. The Deacon amendment itself was then negatived on a recorded division: 32 yeas, 38 nays and 4 abstentions. Debate on third reading continued and was then adjourned on the motion of Senator Martin. LEGISinfo still lists the bill as at third reading in the Senate — the Senate has not yet held its final vote, and the bill is not law.",
    sourceLabel: "Senate of Canada — Debates, Issue 109 (Dec 2, 2026)",
    sourceUrl: "https://sencanada.ca/en/content/sen/chamber/451/debates/109db_2026-12-02-e",
  },
  {
    date: "2026-12-01",
    dateLabel: "December 1, 2026",
    title: "Senate adopts committee report — bill moves to third reading",
    body: "The Senate adopted the ninth report of the Standing Senate Committee on National Security, Defence and Veterans Affairs on December 1, on division. The report covers Bill C-22 with amendments and observations. Committee chair Senator Marty Deacon told the Senate the committee heard from over 50 witnesses over 11 hours of hearings, received over 80 written briefs, and debated 21 amendments in clause-by-clause review, approving 11. The bill's sponsor then tried to move straight to third reading the same day, but leave was not granted, so the bill, as amended, was placed on the Orders of the Day for third reading at the next sitting of the Senate. LEGISinfo now lists the bill as at third reading in the Senate. The Senate has not yet held its final vote, and the bill is not law — because the Senate changed it, it will still have to return to the House of Commons.",
    sourceLabel: "Senate of Canada — Debates, Issue 108 (Dec 1, 2026)",
    sourceUrl: "https://sencanada.ca/en/content/sen/chamber/451/debates/108db_2026-12-01-e",
  },
  {
    date: "2026-11-26",
    dateLabel: "November 26, 2026",
    title: "Senate committee reports the bill back — with amendments",
    body: "The Standing Senate Committee on National Security, Defence and Veterans Affairs presented its ninth report in the Senate on November 26, reporting Bill C-22 with amendments. LEGISinfo now lists the bill as at report stage in the Senate. The report was placed on the Orders of the Day for consideration at the next sitting of the Senate. In observations attached to the report, the committee said it held 11 hours of meetings from November 2 to November 23 and heard from 54 witnesses, and that significant concerns remain regarding the bill's potential impacts on privacy, cybersecurity and the competitiveness of Canadian businesses. The Senate has not yet held its third-reading vote, and the bill is not law.",
    sourceLabel: "Senate of Canada — Journals, Issue 107 (Nov 26, 2026)",
    sourceUrl: "https://sencanada.ca/en/content/sen/chamber/451/journals/107jr_2026-11-26-e",
  },
  {
    date: "2026-11-25",
    dateLabel: "November 25, 2026",
    title: "Senate committee finishes clause-by-clause and adopts more safeguards",
    body: "The Senate committee concluded its clause-by-clause review of Bill C-22 on November 25. Building on the amendments adopted the day before, senators adopted additional safeguards requiring the Minister to weigh the public interest in disclosing information about ministerial orders against the need for confidentiality, and strengthening technical expert consultation on those orders. Other proposals did not pass: the committee defeated measures that would have added greater transparency around secret ministerial orders, restricted mandatory metadata retention, and strengthened safeguards when service providers are compelled to assist law enforcement. The bill will now proceed to a final vote in the Senate before returning to the House of Commons, where the government will have the opportunity to respond to the Senate's amendments. LEGISinfo still lists the bill as at consideration in committee in the Senate.",
    sourceLabel: "Chamber of Progress — Senate Committee Strengthens Bill C-22 (Nov 25, 2026)",
    sourceUrl: "https://progresschamber.org/news/senate-committee-strengthens-bill-c-22/",
  },
  {
    date: "2026-11-24",
    dateLabel: "November 24, 2026",
    title: "Senate committee adopts first amendments in clause-by-clause review",
    body: "The Senate committee began going through Bill C-22 section by section and adopted several amendments on its first evening. The changes clarify that a “systemic vulnerability” includes the risks of removing, circumventing or weakening electronic protections such as encryption; remove the government's power to compel core providers to install equipment under subsection 5(2); add necessity and proportionality safeguards of the kind the Privacy Commissioner recommended; and require a way for the Minister to consult technical experts before finalizing regulations, including on whether they could create systemic vulnerabilities. One amendment did not pass: Senator Colin Deacon's proposal to stop the government from compelling companies to retain metadata they do not otherwise collect was defeated. Clause-by-clause review is not finished — the committee resumes on November 25 — and it has still not reported back to the Senate. LEGISinfo still lists the bill as at consideration in committee in the Senate.",
    sourceLabel: "Chamber of Progress — Senate Committee Takes Positive Steps to Strengthen Bill C-22 (Nov 24, 2026)",
    sourceUrl: "https://progresschamber.org/news/senate-committee-takes-positive-steps-to-strengthen-bill-c-22/",
  },
  {
    date: "2026-11-23",
    dateLabel: "November 23, 2026",
    title: "Final witness hearing: Apple, Google and Windscribe face senators",
    body: "The Senate committee held its final witness hearing on Bill C-22, with three panels in one afternoon. Senators heard from Australian Home Affairs officials — Australia passed a similar lawful-access law in 2018 — and from Tufts University computer-science professor Susan Landau and the Digital Governance Council. A second panel brought former Ontario Superior Court judge Michael Code, privacy lawyer David Fraser and the Canadian Bar Association. The last panel was the companies: Apple, Google Canada, Toronto-based VPN provider Windscribe and the Canadian Chamber of Commerce. That ends the witness phase: the committee's next meeting, on Tuesday, November 24 at 2:15 p.m. ET, is clause-by-clause consideration, where senators go through the bill section by section and can propose amendments. The committee has still not reported back to the Senate, and LEGISinfo still lists the bill as at consideration in committee in the Senate.",
    sourceLabel: "Senate of Canada — SECD Committee, Meeting 33 (Nov 23, 2026)",
    sourceUrl: "https://sencanada.ca/en/committees/SECD/noticeofmeeting/708538/45-1",
  },
  {
    date: "2026-11-19",
    dateLabel: "November 19, 2026",
    title: "26 civil-society groups ask the Prime Minister to step in on Bill C-22",
    body: "OpenMedia and 25 other civil-liberties, refugee-rights and privacy organizations and experts delivered a joint letter to Prime Minister Mark Carney asking him to intercede while the Senate studies the bill. They say the Senate committee is hearing its final round of witnesses before considering amendments and a final vote, which may occur before its December recess. The letter asks the Prime Minister to direct the government's representative in the Senate to bring forward two amendments: remove the power to require companies to retain metadata on all users, and forbid any regulation or secret ministerial order that would require a provider to access, intercept or circumvent end-to-end encrypted communications. It also says those obligations should be subject to judicial authorization and public by default. The committee has still not reported back to the Senate.",
    sourceLabel: "OpenMedia — Civil Society to Carney: Intercede on Bill C-22 before it's too late (Nov 19, 2026)",
    sourceUrl: "https://openmedia.org/press/item/civil-society-to-carney-intercede-on-bill-c-22-before-its-too-late",
  },
  {
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    title: "Senate committee hears from police and child-protection witnesses",
    body: "After Monday's hearing with tech companies and privacy advocates, the committee's next hearing heard from police and child-protection witnesses. The November 18 witness list included Commissioner Thomas Carrique for the Canadian Association of Chiefs of Police, the presidents of the Canadian Police Association and the National Police Federation, Lianna McDonald and Lloyd Richardson from the Canadian Centre for Child Protection, and representatives of the Ontario Child Sexual Exploitation Investigators Association, nCourage, Chayn and Cyber Harassment Support. The committee is still studying the bill and has not reported back to the Senate yet.",
    sourceLabel: "Senate of Canada — SECD Committee, Meeting 32 (Nov 18, 2026)",
    sourceUrl: "https://sencanada.ca/en/committees/SECD/Meeting/32/45-1",
  },
  {
    date: "2026-11-16",
    dateLabel: "November 16, 2026",
    title: "Meta tells senators it could pull encrypted services from Canada",
    body: "At the Senate committee's biggest hearing yet, Meta said it is not technically possible to comply with the bill as written and still offer secure end-to-end encrypted services — and that it would have to “consider” pulling those services, like WhatsApp, from Canada if the bill passes unchanged. Signal's witness said Signal would leave rather than compromise its users. The same hearing heard from Michael Geist, the Canadian Civil Liberties Association, Citizen Lab, OpenMedia and Tailscale.",
    sourceLabel: "CBC News reporting, via iPhone in Canada — Nov 17, 2026",
    sourceUrl:
      "https://www.iphoneincanada.ca/2026/11/17/meta-warns-whatsapp-could-leave-canada-over-spy-bill/",
  },
  {
    date: "2026-11-02",
    dateLabel: "November 2, 2026",
    title: "Privacy Commissioner asks the Senate for five more changes",
    body: "Privacy Commissioner Philippe Dufresne told the committee the bill's goals are important and the current version is a significant improvement — but still asked for five further amendments, starting with a narrower definition of “subscriber information” and tighter limits on who can be ordered to hand it over. That matters because the bill's new production order works on the lower “reasonable grounds to suspect” test, and as drafted it could reach far beyond phone companies — the Commissioner named healthcare providers, lawyers, financial institutions and dating apps.",
    sourceLabel: "Office of the Privacy Commissioner of Canada — statement to the committee",
    sourceUrl:
      "https://www.priv.gc.ca/en/opc-actions-and-decisions/advice-to-parliament/2026/parl_261102/",
  },
  {
    date: "2026-10-22",
    dateLabel: "October 22, 2026",
    title: "Senate passes second reading and sends the bill to committee",
    body: "The Senate agreed to the bill in principle at second reading and sent it to the Standing Senate Committee on National Security, Defence and Veterans Affairs for detailed study. Parliament's official tracker, LEGISinfo, lists the current status as “At consideration in committee in the Senate,” with report stage and third reading not yet reached and no Royal Assent.",
    sourceLabel: "Parliament of Canada — LEGISinfo, Bill C-22 (45-1)",
    sourceUrl: "https://www.parl.ca/legisinfo/en/bill/45-1/c-22",
  },
  {
    date: "2026-06-18",
    dateLabel: "June 18, 2026",
    title: "House of Commons passes the bill — with amendments",
    body: "The House committee reported the bill back with amendments, and the House passed it at third reading the same day. The amendments softened the original bill in real ways: the maximum time companies could be ordered to keep metadata fell from one year to six months, ministerial orders were capped at two years and made subject to Intelligence Commissioner approval, and the text was clarified so providers cannot be forced to decrypt information unless they supplied the encryption and hold the key. The bill went to the Senate the same day.",
    sourceLabel: "Parliament of Canada — Bill C-22, as passed by the House of Commons",
    sourceUrl: "https://www.parl.ca/documentviewer/en/45-1/bill/C-22/third-reading",
  },
  {
    date: "2026-04-20",
    dateLabel: "April 20, 2026",
    title: "House passes second reading; committee study begins",
    body: "MPs approved the bill in principle and sent it to the House Standing Committee on Public Safety and National Security (SECU), which heard witnesses and made the amendments adopted in June.",
    sourceLabel: "Parliament of Canada — LEGISinfo, Bill C-22 (45-1)",
    sourceUrl: "https://www.parl.ca/legisinfo/en/bill/45-1/c-22",
  },
  {
    date: "2026-03-12",
    dateLabel: "March 12, 2026",
    title: "Bill C-22 is introduced: the Lawful Access Act, 2026",
    body: "Public Safety Minister Gary Anandasangaree tabled Bill C-22 as a standalone bill. Part 1 (“Timely Access to Data and Information”) amends the Criminal Code and the CSIS Act: police could demand that a telecom provider confirm — without a judge's order — whether a person is its subscriber, and could get a judge-ordered production order for fuller subscriber information on the lower “reasonable grounds to suspect” test. Part 2 creates a new law, the Supporting Authorized Access to Information Act, under which the minister can order electronic service providers to build and keep the technical ability to hand over information, and regulations can require core providers to retain metadata.",
    sourceLabel: "Fasken — “The Government of Canada introduces Bill C-22”",
    sourceUrl:
      "https://www.fasken.com/en/knowledge/2026/03/the-government-of-canada-introduces-bill-c22",
  },
  {
    date: "2025-10-01",
    dateLabel: "Late 2025",
    title: "Lawful access is split out of the border bill",
    body: "After sustained criticism of the lawful-access parts of Bill C-2 from civil-liberties groups, privacy advocates and opposition parties, the government moved the border and immigration measures forward separately as Bill C-12 — without the lawful-access parts — and consulted on a revised, standalone lawful-access bill. That revised bill became C-22.",
    sourceLabel: "Fasken — “The Government of Canada introduces Bill C-22”",
    sourceUrl:
      "https://www.fasken.com/en/knowledge/2026/03/the-government-of-canada-introduces-bill-c22",
  },
  {
    date: "2025-06-03",
    dateLabel: "June 3, 2025",
    title: "Where this started: Bill C-2, the Strong Borders Act",
    body: "The government first tabled these ideas inside a large omnibus border bill. Parts 14 and 15 of Bill C-2 contained the original lawful-access regime — broader than today's version, including warrantless information demands that could be directed at any person who provides services to the public. Those two parts are the direct ancestors of Bill C-22.",
    sourceLabel: "Fasken — “Bill C-2: Strong Borders Act introduces lawful access regime”",
    sourceUrl:
      "https://www.fasken.com/en/knowledge/2025/06/bill-c2-strong-borders-act-introduces-lawful-access-and-data-disclosure-regime",
  },
];
