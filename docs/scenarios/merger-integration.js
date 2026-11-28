/* Scenario pack: post-merger integration. Halden Works has acquired Corvane Industrial.
 * Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Order-to-Cash Integration Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The slow walk",
    "opening": "“Combined order entry is on track for Day 100. We’re just waiting on one more input.”",
    "mission": "Deliver one combined order-entry process draft.",
    "takeaway": "A design that keeps waiting for ‘one more input’ is a signal to investigate. A useful commitment names an output, an owner, and the time to produce it.",
    "transferQuestion": "The HR integration team has moved the date for its combined payroll calendar twice. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "How confident the HR leads sound at the next steering meeting.", "correct": false, "why": "Confidence says nothing about the size of the task, the work already done, or who has time to do the rest."},
      {"label": "The smallest calendar both payroll teams could review, who owns it, and how much time that person really has.", "correct": true, "why": "This ties a checkable output to someone who can realistically produce it."},
      {"label": "Whether other integration workstreams have slipped by as much.", "correct": false, "why": "Comparison may flag a concern, but it does not reveal what would unblock this team."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration plan has shown order entry as green for four weeks. Nobody in either company has seen a combined process draft.",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "Two maps, no combined draft", "text": "The folder holds both companies’ order-entry maps and a kickoff deck. A side-by-side comparison of all fourteen steps was finished on Day 58. There is no combined draft, and the workplan names no owner for writing one."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "One more input, three dates", "text": "The design date moved from Day 70 to Day 77, then to ‘after the pricing input’. Pricing confirmed on Day 66 that order entry does not depend on its work. Two half-day sessions with a Corvane analyst stayed booked throughout."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Each side waiting for the other to start", "text": "Yuki says: ‘I thought the Corvane analyst would draft the combined steps, since she knows their side. She thought I wanted both systems fully mapped first. The sessions are booked this week. We never agreed what a first combined draft should cover.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "Neither team has time to design the process.", "correct": false, "why": "The booked sessions and Yuki’s account point to available time. What is missing is a clear first output."},
          {"id": "unowned", "label": "The design has no concrete first output or owner.", "correct": true, "why": "The comparison and the booked time have not turned into a named, reviewable next step. That is a slow-walk pattern, whatever anyone intends."},
          {"id": "intent", "label": "Yuki is stalling so Halden’s process survives.", "correct": false, "why": "The evidence shows an unowned draft and an unclear first deliverable. It does not show that anyone is protecting one company’s way of working."}
        ],
        "actions": [
          {"id": "extend", "label": "Move the design date to Day 100.", "detail": "Keep the full scope and ask for a fuller status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A fuller note, the same gap", "outcome": "Yuki is grateful for the room and writes a careful status note. The Corvane analyst still does not know which draft she owns. Goodwill survives, and so does the missing commitment.", "lesson": "More time helps only when the output and its owner are clear."},
          {"id": "escalate", "label": "Flag the slipped date to the integration steering committee.", "detail": "Ask Yuki to explain the delay at Monday’s steering review.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A sharper slide, still no draft", "outcome": "A recovery slide appears within a day. Yuki weighs every word, and the Corvane analyst asks whether she is in trouble. The combined draft is still unassigned, and your next conversation is more guarded.", "lesson": "Pressure on a status line does not create ownership of the work behind it."},
          {"id": "small", "label": "Agree one combined draft, one owner, and Thursday.", "detail": "Use the booked session to write the order-entry steps both teams will review.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "A combined draft leaves the office", "outcome": "Yuki and the Corvane analyst agree to draft order entry only, working from the fourteen-step comparison. The analyst owns it; Yuki drops the pricing appendix. On Thursday, a clerk from each company can mark up something real.", "lesson": "Replace an open-ended design phase with the smallest owned, reviewable output."},
          {"id": "takeover", "label": "Have the integration office write the draft.", "detail": "Show what a combined process looks like, then hand it back to Business Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A tidy draft, borrowed ownership", "outcome": "Your team produces a clean combined draft. It proves the job can be done, but both companies’ clerks treat it as the integration office’s document. Nobody owns the next revision unless you hand it back explicitly.", "lesson": "Doing the work for a team can produce a document without producing a commitment."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The combined order-entry draft is late, and the sponsor is asking whether Business Systems is committed to Day 100.",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "Most of a draft, three steps short", "text": "A combined draft covers eleven of the fourteen steps, with a clerk from each company named as reviewer. The last three, credit checks for Corvane accounts, have a checklist and a three-hour estimate. A note says the one Corvane analyst who knows them is covering month-end close alone."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "Two resignations took the design time", "text": "The date moved after two Corvane finance analysts resigned in the same fortnight. Both booked design sessions were reassigned to keeping Corvane’s ledger running through close. The analyst asked for three protected hours and a Halden credit reviewer on Wednesday."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "A precise request for cover", "text": "Yuki shows the unfinished steps: ‘Three hours with the Corvane analyst finishes this. Someone has to take her close reconciliations on Wednesday morning. I’ve asked for that cover in my last two status notes.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A defined task lost its capacity when key staff left.", "correct": true, "why": "The near-complete draft, the named owner, and the repeated request for a specific slot all support a capacity explanation."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the combined design.", "correct": false, "why": "The analyst is named, most of the draft exists, and the remaining steps are defined. Ownership is not the missing piece."},
          {"id": "withhold", "label": "Corvane staff are holding back their process knowledge.", "correct": false, "why": "The analyst has written most of the steps and asked for time to finish the rest. The evidence shows a staffing gap, not knowledge being withheld."}
        ],
        "actions": [
          {"id": "protect", "label": "Cover the close work for three hours.", "detail": "Lend a Halden accountant for Wednesday morning and keep the existing draft and owner.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Cover turns into a finished draft", "outcome": "With a Halden accountant on the reconciliations, the Corvane analyst writes the credit-check steps. Yuki has both credit teams review them that afternoon. Corvane staff see that naming a specific gap brings help, so the next one surfaces sooner.", "lesson": "When a constraint is real and bounded, remove it rather than pressing the people."},
          {"id": "recommit", "label": "Ask Yuki to confirm Day 100 in writing.", "detail": "Make the date firm without changing who covers the close.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A date without the hours", "outcome": "Yuki confirms in writing, but the close reconciliations still need someone. The analyst drafts the credit steps late at night between ledger checks. You get pages, and Corvane staff become warier of asking for help.", "lesson": "A forced commitment can hide a staffing conflict instead of resolving it."},
          {"id": "pause", "label": "Pause order-entry design until Corvane backfills the roles.", "detail": "Take the pressure off and return to it after recruitment.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a long wait", "outcome": "The team is relieved. A draft that needed three hours now waits for the length of a hiring process. The pause is defensible, but far larger than the obstacle.", "lesson": "Size the intervention to the constraint you actually found."},
          {"id": "handoff", "label": "Give the last three steps to a Halden analyst.", "detail": "Let the Corvane analyst stay on the close.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff with a briefing cost", "outcome": "A Halden analyst helps but needs a walkthrough of Corvane’s credit rules and asks the Corvane analyst to check each step. The draft moves forward, more slowly than three hours of cover would have allowed.", "lesson": "Reassigning work can help, but count the briefing and checking it creates."}
        ]
      }
    ]
  },
  {
    "id": "dee",
    "name": "Dee Okafor",
    "role": "Plant Operations Lead",
    "department": "Plant Operations",
    "location": "The Operations Floor",
    "portrait": "dee",
    "pattern": "Not our problem",
    "opening": "“Halden’s side is ready. We can’t move until Corvane sends over its part.”",
    "mission": "Complete one shared shift handover between the two plants.",
    "takeaway": "A claim that the other company hasn’t delivered can be tested. Check the current handoff with someone from each side before deciding who is waiting on whom.",
    "transferQuestion": "Halden’s quality team says the joint supplier audit is waiting on Corvane. Corvane’s quality team says it sent its audit checklist weeks ago. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the integration director which company should own the delay.", "correct": false, "why": "That escalates a disputed account of events. The checklist itself may already settle it."},
      {"label": "Set one date by which both teams must agree.", "correct": false, "why": "A shared date may help later, but it does not establish what is missing now."},
      {"label": "Open the sent checklist with one auditor from each company.", "correct": true, "why": "A joint check separates a stale blocker from a delivery that is genuinely incomplete or unusable."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both plants report ready for the shared coupling-line handover. The combined summary has never been run on a real shift.",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The missing data is already there", "text": "The shared handover folder opens with a Halden plant login. Corvane’s current Brennock shift log and a sample combined summary are already inside. Corvane closed the access request nine days ago; no Halden supervisor has opened the folder since."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "The blocker outlived the request", "text": "Corvane’s operations team sent the folder link on Day 83 and asked Halden to name a supervisor to try it. Halden’s next two integration updates still read ‘waiting on Corvane data’. No error, missing file, or new request was logged."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A status line nobody rechecked", "text": "Dee says: ‘I carried that line over from the last update. I didn’t know they’d closed the request. We never decided which of my supervisors would run the first handover.’ She opens the folder while you are talking."}
        ],
        "diagnoses": [
          {"id": "corvane", "label": "Corvane has not shared the plant data Halden needs.", "correct": false, "why": "The working folder and the closed request contradict that. The status line is behind the actual state of the work."},
          {"id": "stale", "label": "An outdated dependency is hiding a handoff nobody owns.", "correct": true, "why": "The delivery exists, but nobody on Halden’s side accepted the next step. That stalls progress without proving deliberate blame-shifting."},
          {"id": "intent", "label": "Dee is waiting Corvane out so Halden’s format wins.", "correct": false, "why": "The evidence shows an unchecked status line and no named supervisor. It does not show anyone holding back to win a format argument."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the missing data to Corvane’s plant director.", "detail": "Ask Corvane to prioritise sending what Halden needs.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong company gets chased", "outcome": "Corvane resends the same working link and the closed request. Both plants spend a morning defending their status. Halden still has not named a supervisor.", "lesson": "Check whether a dependency still exists before chasing the other company."},
          {"id": "joint", "label": "Run one handover together.", "detail": "Have a supervisor from each plant open the folder and complete one combined summary.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Two plants, one completed handover", "outcome": "A Halden and a Corvane supervisor open the folder together and complete a summary for the coupling line. The next shift’s trial goes to a named Halden supervisor. The update changes from ‘waiting on Corvane’ to a dated next step.", "lesson": "A joint walkthrough turns competing claims into a verified state and an owner."},
          {"id": "tracker", "label": "Set up a cross-company dependency log.", "detail": "Ask both plants to list owners and dates before the next integration meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Clearer disagreement, slower check", "outcome": "The log shows the plants disagree about what is outstanding. It still takes another meeting to discover the folder works. A sound coordination tool has stood in for a five-minute check.", "lesson": "Use coordination tools to support verification, not to postpone it."},
          {"id": "briefing", "label": "Book a joint briefing on the combined template.", "detail": "Walk both plants through the sample summary.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Better understanding, no owner", "outcome": "Supervisors understand the template better, and one tries the sample. Unless the first live handover has an owner, it can still drift once the briefing ends.", "lesson": "A briefing can support a new way of working; it does not hand anyone the next real task."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Corvane says the plant data is delivered. Dee says the combined summary still cannot run on a live shift.",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The sample runs; the live log fails", "text": "The sample summary uses a Brennock log from before the deal. Corvane’s current logs record three eight-hour shifts with letter codes; Halden’s combined template expects two twelve-hour shifts, so the import stops with an error. A Halden supervisor has saved the error and the failing log."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "A closed request, a different problem", "text": "Corvane closed the access request once the sample ran. Halden opened a separate shift-code issue the same afternoon, with the failing log attached. That issue has no owner in either company’s integration team."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A live requirement, clearly stated", "text": "Dee says: ‘We ran it on Monday. Here’s the log that fails. Agree how Corvane’s three shifts map onto our template, and Ines will run it at Thursday’s coupling-line changeover.’ Ines already has the slot booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Halden is repeating an old excuse about Corvane.", "correct": false, "why": "A reproducible failure on a current log is evidence of a live blocker, even though the access request is closed."},
          {"id": "impossible", "label": "The two plants’ shift patterns can never share one handover.", "correct": false, "why": "The evidence points to one unmapped set of shift codes. It does not show that a combined handover is unworkable."},
          {"id": "interface", "label": "The handoff meets the sample requirement but not the live shift pattern.", "correct": true, "why": "The old sample runs, the current log fails, and nobody owns the shift mapping."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Halden to the Day-100 date.", "detail": "Treat Corvane’s closed request as proof the data is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same log fails again", "outcome": "Ines reruns the import and gets the same error. Dee stops trusting ‘delivered’ as a word that means anything. Date pressure does not change the shift codes.", "lesson": "A closed request is not proof that a live process can run."},
          {"id": "manual", "label": "Convert this week’s log by hand.", "detail": "Let both plants practise the summary while the mapping is worked out.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Useful practice, an open dependency", "outcome": "A supervisor converts one log and both plants test the summary. The feedback is useful, but someone must still own the shift mapping before the handover can run every shift.", "lesson": "A workaround should show its limits and keep the underlying fix owned."},
          {"id": "separate", "label": "Let each plant keep its own handover format.", "detail": "Avoid the mapping by having each plant send a separate summary.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small mismatch becomes two processes", "outcome": "Each plant returns to its own summary, and the coupling line now has two handovers to reconcile. You may revisit a combined format later, but you dropped it before testing a small, known fix.", "lesson": "Splitting the process is not the smallest way to remove an interface constraint."},
          {"id": "fix", "label": "Assign the shift mapping and a live-log test.", "detail": "Pair a Corvane scheduler with Ines and use the failing log as the acceptance check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready for the live shift", "outcome": "The pair agrees how Corvane’s three shifts map onto the template and reruns the saved log. Ines then completes a summary at Thursday’s changeover. Both plants agree to judge the next handoff by the same live-log check.", "lesson": "Define delivery by the receiving team’s real input and a check both sides accept."}
        ]
      }
    ]
  },
  {
    "id": "martin",
    "name": "Martin Halloran",
    "role": "Finance Integration Lead",
    "department": "Finance",
    "location": "The Review Room",
    "portrait": "martin",
    "pattern": "Process as a weapon",
    "opening": "“Before we combine anything, I’d like one more pass through the integration review board.”",
    "mission": "Test one combined supplier-spend report responsibly.",
    "takeaway": "Useful review names a risk, the evidence that would close it, and who can accept that evidence. Check the risk before deciding the process is the obstacle.",
    "transferQuestion": "A combined travel-and-expenses policy has waited six weeks for integration-board sign-off. Which question best separates necessary review from an endless one?",
    "transferOptions": [
      {"label": "Which specific risk is still open, what would close it, and who can accept that?", "correct": true, "why": "A review with a defined closing condition can protect the company and still let work proceed."},
      {"label": "How many board members already support the policy?", "correct": false, "why": "Support is useful context, but it neither settles an open risk nor defines when the review ends."},
      {"label": "Could we publish the policy now and finish the review afterwards?", "correct": false, "why": "That assumes the review is unnecessary before anyone has examined what it protects."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "A combined spend report covering 40 suppliers that both companies use has passed two reviews. A synergy sign-off is now being proposed.",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The agreed checks are signed", "text": "The report uses supplier invoices cleared for sharing after closing, held in the approved finance workspace. Both companies’ controllers signed the agreed checklist on Day 74. The new request asks for ‘synergy assurance’ but names no new risk, evidence, or completion condition."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Every sign-off opens another gate", "text": "After the data check closed, a controls check was added. After that closed, the integration board asked for a synergy sign-off. No document says who can finally approve this one internal report."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Nobody can call it finished", "text": "Martin says: ‘I’m satisfied with the controls we agreed. I’d rather not be the only name on the first combined Finance output. The board should probably be comfortable as well.’ He cannot point to any open risk."}
        ],
        "diagnoses": [
          {"id": "competition", "label": "The report breaches limits on sharing data between the companies.", "correct": false, "why": "The invoice data was cleared for sharing after closing and the agreed checks are signed. Nothing in the packet shows a restricted field."},
          {"id": "closure", "label": "The review has no named authority to close it.", "correct": true, "why": "Completed checks keep becoming new gates, and nobody is empowered to accept completion. That is the observable process problem."},
          {"id": "intent", "label": "Martin is using review to keep Corvane’s numbers out of Halden’s books.", "correct": false, "why": "The evidence shows checks that reopen without an approver. It does not show what Martin wants, and he has signed every check so far."}
        ],
        "actions": [
          {"id": "board", "label": "Bring the full integration board into one review meeting.", "detail": "Add Legal, Procurement, and both controllers to settle it together.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More reassurance, no final say", "outcome": "The board asks sensible questions and books a follow-up. Without a closing condition or a named approver, its reassurance becomes the next gate rather than a decision.", "lesson": "Adding reviewers does not automatically add a decision-maker."},
          {"id": "bypass", "label": "Publish the report without the synergy sign-off.", "detail": "Treat the two completed checks as enough and tell Martin afterwards.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A report, and a broken working agreement", "outcome": "The report goes out, and Martin hears about it from a Corvane controller. The next meeting is about governance and trust, not the supplier overlaps the report found. A bounded decision would have avoided the clash.", "lesson": "An unclear approval route needs a clear decision, not a surprise workaround."},
          {"id": "close", "label": "Name any remaining risk and the final approver.", "detail": "Use the signed checklist to agree a go-or-stop decision for this one internal report.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with an end", "outcome": "Martin confirms no risk is still open. The integration sponsor accepts the signed checklist and approves this report only. Any change of scope will start a fresh review; this one can now close.", "lesson": "Bound the decision, name the evidence, and name who can accept it."},
          {"id": "deadline", "label": "Give the synergy review a Friday deadline.", "detail": "Ask the board to return comments by the end of the week.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Quicker comments, no closing rule", "outcome": "Comments arrive sooner. One raises a fresh question, and another round begins because nobody agreed what evidence would be enough. The deadline cut the waiting but not the reason the review keeps reopening.", "lesson": "A date speeds up a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The team wants to add Corvane’s flow-control unit to the spend report, including its supplier contract prices.",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The new extract crosses a legal line", "text": "The new extract includes unit prices from Corvane’s flow-control contracts. That business is held separate under a commitment to the competition authority, and only the clean team may see its prices until the review ends on Day 140. Martin has marked the columns and suggests the clean team’s category totals instead."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "The scope changed after sign-off", "text": "The approved scope covered suppliers outside the flow-control unit. On Day 88 the team added the full flow-control extract. Legal replied the same day: remove unit prices, have the clean team supply category totals, and the report can proceed."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "A real restriction and a clear route", "text": "Martin says: ‘I’m not asking for another board meeting. Run it on the cleared suppliers today, or use the clean team’s totals for flow control. Once that’s recorded, I can close this review.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A scope change brought in data that cannot yet be shared.", "correct": true, "why": "The sign-off covered cleared suppliers. The new extract holds restricted prices, and the reviewer has given a concrete closing condition."},
          {"id": "endless", "label": "Martin keeps adding approval gates to slow the integration.", "correct": false, "why": "This check follows a material change of input and has a named approver and a finite condition. That differs from a review that never closes."},
          {"id": "stop", "label": "No spend data can be combined until the competition review ends.", "correct": false, "why": "The restriction covers one unit’s prices. Cleared suppliers and aggregated totals can be used now."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the integration sponsor to overrule Legal.", "detail": "Stress that synergy numbers are due at Day 100.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not lift a legal restriction", "outcome": "The sponsor asks why held-separate prices were in the extract at all. The report stops while Legal checks who has already opened the file.", "lesson": "A specific legal restriction needs a compliant route, not a more senior voice."},
          {"id": "safe", "label": "Run the report on cleared suppliers and clean-team totals.", "detail": "Learn from the combined report now; add flow-control detail when the review ends.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Learning continues inside the line", "outcome": "The team runs the report that afternoon within the cleared scope. Martin records the condition for flow-control prices, and the clean team sends category totals. Progress and compliance move together.", "lesson": "A narrower test can keep learning going while a real restriction stands."},
          {"id": "delay", "label": "Hold the whole report until the competition review ends.", "detail": "Wait for Day 140 so the report is complete.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Compliant, but more waiting than needed", "outcome": "Nothing restricted is exposed. The report also waits seven weeks, although most of what it would teach could be learned from cleared suppliers now.", "lesson": "Separate what can be learned safely today from what truly needs the restricted data."},
          {"id": "policy", "label": "Commission a full data-sharing policy for the integration.", "detail": "Set rules for every future combined Finance report.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthy policy, an untouched report", "outcome": "A wider policy may help later. This report already has a permitted route, so the new project absorbs attention without settling anything still open here.", "lesson": "Don’t turn a bounded legal question into a larger project unless the evidence calls for it."}
        ]
      }
    ]
  },
  {
    "id": "tomasz",
    "name": "Tomasz Wieczorek",
    "role": "Supply Planning Lead (joined from Corvane Industrial)",
    "department": "Supply Planning",
    "location": "The Planning Archive",
    "portrait": "tomasz",
    "pattern": "The expertise game",
    "opening": "“Corvane’s distributors buy differently. Our method handles that. There’s no need to bring in more people.”",
    "mission": "Make one combined replenishment plan reproducible.",
    "takeaway": "Either company’s expertise becomes the combined company’s capability when others can reproduce the method and know where it stops.",
    "transferQuestion": "One Halden maintenance engineer is the only person who can recalibrate the older test rigs both plants now share. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "A Corvane technician recalibrates one rig under supervision and can say when to stop and call the engineer.", "correct": true, "why": "Reproduction plus knowing the method’s limits transfers capability, not just documents."},
      {"label": "Store the engineer’s calibration notes on the shared drive.", "correct": false, "why": "Notes may describe the job without enabling anyone to do it safely or spot when it goes wrong."},
      {"label": "Leave the engineer off the next recalibration to see who copes.", "correct": false, "why": "That tests independence by withholding knowledge that may be essential, instead of transferring it deliberately."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz’s weekly replenishment plans for Corvane’s distributors are accurate, but the combined plan stalls whenever he is away.",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "Plans are shared; the method is not", "text": "Halden planners can see Tomasz’s finished plans. His distributor seasonality rules, order-cleaning steps, and exception notes sit in a personal workbook. A Halden planner with eight years of distributor experience has asked for access twice."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Two absences, two missed runs", "text": "Two combined planning runs were missed while Tomasz was on leave. A knowledge-sharing session on Day 79 turned into a review of last quarter’s results. No Halden planner has built a plan with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Speed standing in for sharing", "text": "Tomasz says: ‘You have to understand Corvane’s distributors. It’s faster if I run it myself.’ The Halden planner says she has managed similar distributors for years but has never seen how his plan is built."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The combined capability depends on one person’s unshared method.", "correct": true, "why": "Good plans exist, but access and a coached run have not happened. Nobody else can run or question the method."},
          {"id": "intent", "label": "Tomasz is guarding Corvane’s method to protect his position.", "correct": false, "why": "The evidence shows a method nobody else has practised. It does not show what Tomasz is trying to protect, if anything."},
          {"id": "unqualified", "label": "No Halden planner could learn Corvane’s distributor rules.", "correct": false, "why": "An experienced planner is available. Access and a real chance to practise are missing, not ability."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present the method to both planning teams.", "detail": "Have him walk through the logic behind his plans.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding grows; dependence stays", "outcome": "Both teams understand the plans better. The next run still needs Tomasz, because nobody else has built a plan or tested their own understanding.", "lesson": "Explaining a result is not the same as passing on the ability to produce it."},
          {"id": "remove", "label": "Give the next run to the Halden planner.", "detail": "Make independence the goal and ask Tomasz to stand back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The planner guesses at the missing cleaning steps and gets different order quantities. Tomasz takes it as proof that only Corvane people can plan for Corvane distributors. The test strengthened the bottleneck you meant to remove.", "lesson": "Test independence after giving access and practice, not instead of them."},
          {"id": "copy", "label": "Move Tomasz’s workbook to the shared planning drive.", "detail": "Give the Halden planner the same rules and inputs.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "Access opens; judgment stays hidden", "outcome": "The planner can read the workbook, which is progress. She still cannot tell which distributor exceptions need judgment. A coached run is needed before anyone else can rely on it.", "lesson": "Files carry information; practice reveals the judgment the files leave out."},
          {"id": "pair", "label": "Let the Halden planner build one plan with Tomasz coaching.", "detail": "Have Tomasz explain the exceptions, then let her repeat a known week.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One method, two planners", "outcome": "The planner builds the plan while Tomasz coaches. They write down two unwritten rules, match a known week’s result, and agree when to call him in for review. The next routine run has real cover.", "lesson": "Make the expert a coach, then check reproduction and the limits of working alone."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of Corvane’s planning method. The sponsor suspects he is protecting Corvane’s territory.",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The method is open, and one case fails", "text": "The method, cleaning steps, and a worked example are on the shared drive. A Halden planner reproduced a standard week. One recent case failed: the plan sent a Corvane pressure-valve order to Halden’s Ashby plant, which is not yet certified to the standard those valves require. Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "A staged handover is underway", "text": "Two coached runs took place last week. Tomasz proposed a paired run on certified products on Wednesday, then a handover of standard lines on Friday. Ashby’s certification audit is booked for Day 130; the open issue has an owner and a check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "The learner can name the gap", "text": "The Halden planner says: ‘I can plan ordinary distributor weeks now. I can’t yet spot which orders need a certified plant. Tomasz is testing that with me on Wednesday.’ Both want the standard lines handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is keeping Corvane’s method away from Halden planners.", "correct": false, "why": "The method is shared and a Halden planner has reproduced a result. A documented certification gap, not denied access, explains what remains."},
          {"id": "boundary", "label": "Routine planning is transferring; certified-product rules need validating.", "correct": true, "why": "The standard week works and the failed case is logged. The next step is bounded and already owned."},
          {"id": "abandon", "label": "The certification gap means the plants cannot share planning.", "correct": false, "why": "Standard lines have been reproduced. The failure calls for a routing rule, not a rejection of combined planning."}
        ],
        "actions": [
          {"id": "publish", "label": "Roll the method out to every planner this week.", "detail": "Let wide use surface the remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known limit spreads with the method", "outcome": "Several planners route certified valve orders to Ashby, and the quality gate stops each one. The logged warning was lost in the push for wide adoption.", "lesson": "Sharing a method widely helps only if its known limits travel with it."},
          {"id": "expert", "label": "Keep every combined plan with Tomasz until Ashby is certified.", "detail": "Remove any chance of a certified order going astray.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Safety becomes lasting dependence", "outcome": "The certification risk stays contained, but the Halden planner stops practising standard weeks she can already plan. One boundary becomes a blanket restriction.", "lesson": "Don’t let one exception become a reason to stop all independent practice."},
          {"id": "bounded", "label": "Validate the certified-product rule and hand over standard lines.", "detail": "Use Wednesday’s paired run to write a routing rule and check understanding.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest boundary", "outcome": "The pair writes down which products need a certified plant. The planner takes over standard lines and correctly flags a certified order in a practice run. Tomasz’s knowledge becomes a guardrail both companies can use.", "lesson": "Hand over the routine work and teach when to stop and ask."},
          {"id": "video", "label": "Record Tomasz explaining the failed case.", "detail": "Give planners a reference to watch before they plan.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A clear reference still needs a test", "outcome": "The recording explains the issue clearly. You still don’t know whether the planner would spot it on a new order. A short applied check would complete the handover.", "lesson": "Watching an explanation is weaker evidence of learning than applying it."}
        ]
      }
    ]
  },
  {
    "id": "carla",
    "name": "Carla Benítez",
    "role": "Logistics Integration Lead",
    "department": "Logistics",
    "location": "The Dispatch Studio",
    "portrait": "carla",
    "pattern": "Enthusiastic expansion",
    "opening": "“Integration is flying. Why stop at one depot? We can bring every site together at once.”",
    "mission": "Run one combined delivery route from a shared depot.",
    "takeaway": "Separate optional expansion from a needed correction. Prove one combined process, or make the smallest evidence-backed change that lets it work.",
    "transferQuestion": "The combined HR team’s onboarding pilot keeps adding countries. When is adding one more before the first site goes live justified?",
    "transferOptions": [
      {"label": "When a regional director says it would make the launch more visible.", "correct": false, "why": "Visibility alone does not show the extra country is needed to answer the pilot’s first question."},
      {"label": "When evidence shows the first site cannot work without it, and the addition is bounded.", "correct": true, "why": "That is a defined correction that makes the pilot valid, not growth for its own sake."},
      {"label": "Never; the first scope must not change for any reason.", "correct": false, "why": "A frozen scope can protect a pilot that new evidence has shown will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed Day-100 goal was one combined route from the Ashby depot. The latest plan covers all eleven depots of both companies.",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The first route is ready to run", "text": "A Halden and a Corvane dispatcher have checked a combined route sheet for Ashby and marked it ready. The newest plan adds all eleven depots, a joint fleet livery, and a combined carrier tender. None of these is needed to run the Ashby route."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Each new depot moves the first trial", "text": "The Ashby trial was moved twice to fold in more depots. Each depot brings its own systems and staff consultation. There has been no live combined route, and no decision to stop learning from the first one."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "The prize keeps moving one depot further", "text": "Carla says: ‘Ashby could run tomorrow. But if we launch all eleven together, the Day-100 story is so much stronger.’ The Ashby dispatcher still wants to run the combined route tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The Ashby route cannot work until the other depots join.", "correct": false, "why": "Both dispatchers marked the Ashby sheet ready, and the additions are not prerequisites for running it."},
          {"id": "intent", "label": "Carla is enlarging the plan so the merger looks like her success.", "correct": false, "why": "The evidence shows a ready trial being postponed for optional additions. It says nothing reliable about her motives."},
          {"id": "expansion", "label": "Optional scope keeps displacing the first combined route.", "correct": true, "why": "The Ashby route could run now, but every new possibility pushes its trial further away."}
        ],
        "actions": [
          {"id": "first", "label": "Run tomorrow’s Ashby route.", "detail": "Park the other depots and let one combined route earn the next step.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One combined route becomes real", "outcome": "The dispatchers run the route and find one missing loading-bay rule. Carla now has evidence for choosing the next depot, rather than eleven untested promises. The wider ideas stay on a visible backlog.", "lesson": "Let real use decide which expansion deserves attention next."},
          {"id": "vision", "label": "Help Carla turn the eleven-depot plan into a phased proposal.", "detail": "Shape the full vision into a staged case for the steering committee.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger case, still no route", "outcome": "The proposal draws interest and may help future funding. Ashby still runs two separate routes, and the plan rests on assumptions one combined route could test.", "lesson": "A roadmap organises ambition; it cannot stand in for evidence from use."},
          {"id": "freeze", "label": "Freeze the plan at Ashby with no changes allowed.", "detail": "Make the original scope a fixed rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "The route runs; feedback feels unwelcome", "outcome": "The route runs, but Carla hesitates to raise the dispatchers’ fair point about loading bays. A firm first scope helped; a blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first trial without treating every evidence-backed adjustment as scope creep."},
          {"id": "all", "label": "Move the trial so all eleven depots launch together.", "detail": "Keep the full scope so Day 100 makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows; the learning waits", "outcome": "New dependencies surface and the Ashby route slips again. Everyone is visibly busy, and no dispatcher can point to a changed day of work.", "lesson": "More planned integration is not the same as more integrated work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants to add one field to the route plan before the Ashby trial.",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The route misses contracted delivery times", "text": "A dispatcher tested the combined route sheet against last week’s actual orders. It missed the delivery windows for four Corvane customers, whose contracts fix receiving hours that Halden’s routing file has no field for. The change is one field, not another depot."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "One change, one bounded test", "text": "Carla logged the failed test, dropped two optional depots, and asked for a one-day trial with the contracted windows added. The owner and acceptance check are named; the wider rollout is formally deferred."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "The dispatcher explains the need", "text": "The dispatcher says: ‘Without the contract windows, we’d arrive at Corvane customers outside their receiving hours.’ Carla proposes testing only those four known misses before deciding anything else."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A bounded change is needed to make the first route usable.", "correct": true, "why": "A dispatcher found a specific failure tied to customer contracts. The change addresses it directly, with an owner and a finite check."},
          {"id": "expansion", "label": "Carla is adding requirements to avoid running the route.", "correct": false, "why": "The evidence shows a needed field and a deliberately small test. Optional depots were removed, not added."},
          {"id": "failure", "label": "The missed windows prove the depots cannot be combined.", "correct": false, "why": "The failure points to missing information. A bounded test can show whether adding it solves the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Run the route exactly as first planned.", "detail": "Protect the agreed scope and gather feedback afterwards.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A route that breaks contracts", "outcome": "Four Corvane customers receive deliveries outside their contracted hours, and two complain to their account managers. The team learns that keeping to the plan matters more to you than whether the route works.", "lesson": "Don’t protect the plan at the expense of the purpose it was meant to serve."},
          {"id": "programme", "label": "Launch a programme to harmonise both companies’ contract terms.", "detail": "Use this discovery to align delivery terms for every customer.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue outgrows the evidence", "outcome": "Harmonised terms may be worth having one day. The programme postpones the small test that would show whether one added field fixes this route.", "lesson": "A real constraint can justify a narrow change without justifying a much larger project."},
          {"id": "test", "label": "Test the one added field against the four known misses.", "detail": "Keep the one-day limit and use the four customers’ windows as the acceptance check.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The change earns its place", "outcome": "The revised route sheet meets all four windows. The dispatchers run it on a fresh day and note what still needs their judgment. The plan changed because of evidence and stayed bounded.", "lesson": "An evidence-backed correction should have a specific question and a stopping point."},
          {"id": "manual", "label": "Have dispatchers check contract windows by hand.", "detail": "Run the current route sheet and note where extra checks are needed.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A workable bridge with a visible cost", "outcome": "The route can run, but dispatchers must look up each Corvane contract, which is the work the combined sheet was meant to remove. It is a fair bridge if you measure that effort and keep the field change owned.", "lesson": "Judge a workaround by the work it saves after counting the work it adds."}
        ]
      }
    ]
  },
  {
    "id": "priya",
    "name": "Priya Raman",
    "role": "Sales Integration Lead",
    "department": "Sales",
    "location": "The Performance Gallery",
    "portrait": "priya",
    "pattern": "Ceremonial adoption",
    "opening": "“One sales team, one face to the customer. The joint meetings are full and the new org chart is live.”",
    "mission": "Produce one genuinely combined account plan.",
    "takeaway": "Joint logos, org charts, and meeting counts describe activity. Follow one real customer to see whether the work changed, what it cost, and where it stops.",
    "transferQuestion": "The combined marketing team reports a new brand guide and 30 joint campaign meetings. What is the strongest next evidence that the teams now work as one?",
    "transferOptions": [
      {"label": "More people attending the joint meetings each week.", "correct": false, "why": "Attendance may reflect real collaboration, a reminder, or a target. It cannot tell them apart."},
      {"label": "One campaign planned and run together, compared with how each team worked before, including the extra effort.", "correct": true, "why": "That shows whether the work itself changed, not just whether people met."},
      {"label": "A glowing quote from the most enthusiastic team member.", "correct": false, "why": "A quote is a lead worth following, but the underlying work is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration dashboard counts joint account meetings every week. No shared customer yet has a plan written by both sales teams.",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The showcase never reached a real customer", "text": "The showcased joint account plan was built for the launch event around an invented customer. The last three plans for shared customers were written separately, in each company’s own system and template. No representative can name a live plan that changed because the teams combined."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "The chart counts the ceremony", "text": "The dashboard counts joint meetings held and email signatures showing the new combined logo. A weekly reminder asks every representative to attend one joint meeting. Neither shared plans nor customer results are tracked; the steering deck labels the chart ‘sales integration complete’."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "Present at the meeting, separate at the desk", "text": "A Corvane representative says: ‘I go to the joint meeting, then go back to our own system for the real work. I don’t know which Halden contacts I’m allowed to approach yet. I’d write a joint plan for one customer if someone from Halden sat down with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "Full joint meetings prove the sales teams are integrated.", "correct": false, "why": "The dashboard measures attendance and logos, not a combined plan. The live work has not changed."},
          {"id": "intent", "label": "Each team is quietly keeping its customers from the other.", "correct": false, "why": "Separate plans can come from unclear contact rules and habit. The evidence shows unchanged work, not a decision to hold anything back."},
          {"id": "ceremony", "label": "Visible joint activity is being mistaken for combined work.", "correct": true, "why": "Meetings, logos, and a launch example are being reported as integration, while real plans still follow each company’s old process."}
        ],
        "actions": [
          {"id": "trace", "label": "Write one live joint plan for a shared customer.", "detail": "Pair a Halden and a Corvane representative, and record their time and a sales manager’s review.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The dashboard gets an honest companion", "outcome": "The pair builds one plan for a customer both companies supply. You see where combining helps and where reconciling two price lists eats the time saved. Priya reports one observed result and its limits beside the meeting count.", "lesson": "Trace one real piece of work and its quality before claiming integration."},
          {"id": "target", "label": "Raise the joint-meeting target.", "detail": "Build the habit first and judge account plans later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The count rises on cue", "outcome": "Attendance climbs by Friday. Account plans still follow each company’s old process, and representatives learn that being seen at meetings is what counts.", "lesson": "A target can raise the measured behaviour without changing the work."},
          {"id": "survey", "label": "Survey both teams on what joint selling needs.", "detail": "Ask where combining would help and what stops them doing it.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet a result", "outcome": "The survey surfaces confusion about customer contacts and two price lists. It helps choose a customer to start with, but does not show the effort, quality, or limits of a real joint plan.", "lesson": "Self-report can guide an investigation; it should not be the whole of it."},
          {"id": "cancel", "label": "Stop the joint meetings because nothing has changed.", "detail": "Return each team to its own routine until the systems merge.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You stop a false claim and a real chance", "outcome": "The misleading ‘complete’ label goes. So does the chance to test a real plan with the willing Corvane representative. A small bounded trial would have given you a better basis for the decision.", "lesson": "Lack of evidence is not evidence that combining cannot help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s count of combined accounts looks small beside other workstreams. The sponsor wants every shared account in a joint plan by Day 100.",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "A small trial with real plans to inspect", "text": "Two Halden–Corvane pairs show joint plans for shared customers beside each company’s earlier plans. A sales manager rated the joint plans clearer. Their time logs, including reconciling two price lists, show less total effort; one conflicting discount was caught and removed."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Low reach was a deliberate boundary", "text": "The trial covers two customers whose contracts allow a change of account team. Corvane’s customer records stay with its former provider under a transition services agreement until Day 180, and many contracts require 60 days’ notice. A third customer is booked with a new pair."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "Useful, conditional, and candid", "text": "A Corvane representative says: ‘It works for these two, once we check the price lists line by line. It wouldn’t work yet where the contract names our team. We want to try another pair before asking everyone to change.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The low count shows Sales is resisting integration.", "correct": false, "why": "Reach was deliberately limited by contracts and the transition agreement, and the team can show changed work. A low count alone does not show resistance."},
          {"id": "early", "label": "There is promising evidence, with real limits on how far it extends.", "correct": true, "why": "The before-and-after plans and effort logs support a bounded positive result. Two customers still need replication."},
          {"id": "scaled", "label": "Two good plans prove every shared account should move now.", "correct": false, "why": "Two customers do not show the result transfers to other pairs, or to contracts that require notice."}
        ],
        "actions": [
          {"id": "mandate", "label": "Move every shared account into joint plans by Day 100.", "detail": "Scale the good result and make the count easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach outruns what you have learned", "outcome": "Pairs draft joint plans for customers whose contracts require notice, and two customers ask why their account team changed without warning. Some pairs spend more time reconciling than they save. The bounded success is buried under the mandate.", "lesson": "Don’t turn a narrow result into a broad requirement before testing whether it transfers."},
          {"id": "story", "label": "Celebrate the two joint plans at the all-hands.", "detail": "Share the examples and invite other pairs to volunteer.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows; the next test lacks an owner", "outcome": "The examples spark interest. Some colleagues assume the approach suits every account, which Priya never claimed. The next step still needs a named pair, customer, and check.", "lesson": "Share early wins together with their limits and a concrete next test."},
          {"id": "replicate", "label": "Repeat the plan with a new pair and a third customer.", "detail": "Keep quality and total effort in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result starts to travel", "outcome": "A new pair completes the next plan and surfaces a price-list rule the first pairs took for granted. Priya updates the guide, keeps reconciliation time visible, and builds a stronger case for the next accounts.", "lesson": "Scale the evidence before scaling the requirement."},
          {"id": "wait", "label": "Wait until the transition agreement ends.", "detail": "Avoid drawing conclusions from two plans.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no learning plan", "outcome": "You rightly avoid overclaiming. Without an owned next test, though, Day 180 arrives with no more evidence than today.", "lesson": "Uncertainty is a reason to design the next test, not simply to wait."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Day 92 of the Corvane integration",
  "brief": "The lift opens onto a busy office. Two logos share the reception wall. Phones ring in both companies’ ringtones. Every workstream reports green for Day 100, the board meets this afternoon, and the status reports do not tell you what now runs as one.",
  "goal": "Walk the floor. Listen to people from both companies. Examine the work. Help the teams combine something real without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the integration is going? Halden and Corvane are both here.”",
  "orientationLine": "Visit the offices in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to recognise stalled integration, tell a real constraint from an empty explanation, and choose a response that helps both sides."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "A date on the calendar. A combined draft still inside the room.",
    "ambientLines": [
      "“Is that our process map or theirs?”",
      "“I’ve moved the design session again.”",
      "“Steering wants another status line.”"
    ],
    "firstLine": "“Come in. I was just updating the design date. We only need one more input.”",
    "sensoryBefore": "A brass calendar flips from Day 70 to Day 77 beside a ticking desk clock. A paper tray slides between the desk and the printer, carrying two companies’ process maps, but nothing reaches the OUT shelf. The comparison sheet and the design calendar are within reach.",
    "sensoryAfter": "One combined draft rests on the OUT shelf with a named owner and a review date. The calendar stops advancing. A clerk from each company collects a copy, leaving a small handwritten question for the next version.",
    "objective": "Get one combined process draft beyond this desk.",
    "unlockLine": "“That’s a real next step. Here’s the combined draft both teams can mark up.”",
    "mixedLine": "“I can move part of this forward. Let’s be clear about what’s still open.”",
    "weakLine": "“I’ll send the status note. The obstacle we talked about hasn’t moved.”",
    "lessonVerb": "Make it concrete"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Two plants ready. One handover still between them.",
    "ambientLines": [
      "“Corvane says they sent it.”",
      "“Which shift log did you try?”",
      "“The changeover starts in twenty minutes.”"
    ],
    "firstLine": "“Halden’s side is ready. You’ll need to ask Corvane about the part we’re waiting on.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations, one stamped Halden and one Corvane, and returns unopened. A handover folder sits between the desks. Beside it are the shared folder link, the request history, and the current Brennock shift log.",
    "sensoryAfter": "The capsule is received and opened. A checked combined summary reaches a supervisor, and the handover folder carries the next shift’s name. Both stations display the same completed handover.",
    "objective": "Follow the handover until a real shift can use it.",
    "unlockLine": "“We ran it together. Now both plants agree what works and who takes the next shift.”",
    "mixedLine": "“That may help. I still want both plants looking at the same handover.”",
    "weakLine": "“Another message has gone to the other site. We still haven’t settled what happens with the live log.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A signature line waiting for an integration decision.",
    "ambientLines": [
      "“Is that data cleared for sharing?”",
      "“Leave the packet here. I’ll read Legal’s note.”",
      "“Does the integration board sign this line?”"
    ],
    "firstLine": "“Before you take that through, I’d like the integration board to look once more at the data and controls.”",
    "sensoryBefore": "A green desk lamp illuminates a review packet holding both companies’ supplier figures. The stamp descends, but the final signature line remains empty. A small gate separates the packet from the test workstation; the approved scope and the latest extract are on the desk.",
    "sensoryAfter": "A defined report scope and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the bounded test workstation. A separate tray holds future scope changes and anything awaiting the clean team.",
    "objective": "Find a responsible route to one combined report.",
    "unlockLine": "“That boundary is clear. We can run this report, and we know what would need a new decision.”",
    "mixedLine": "“We’ve made some headway. I still need a clear way to call this review complete.”",
    "weakLine": "“I’m uneasy about how that decision was made. We need to rebuild a clear agreement.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "A valuable method from Corvane. An empty second chair.",
    "ambientLines": [
      "“Is this a normal distributor week or a season peak?”",
      "“I got a different order quantity.”",
      "“Can you show me the step before this one?”"
    ],
    "firstLine": "“Corvane’s distributors take specialist judgment. I have it in hand, but tell me what you need to understand.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds Corvane’s method folders, while a second chair faces an unfinished Halden practice sheet. Plans, working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp switches on. A Halden planner reproduces a routine plan at the spare desk, then places an exception card in an expert-review tray. The method stays available after its author leaves the chair.",
    "objective": "Help a colleague reproduce the plan and recognise its limits.",
    "unlockLine": "“Now someone from Halden can run the routine weeks, and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t give us a dependable handover. We need to look at what the planner can actually do.”",
    "lessonVerb": "Make expertise transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The site map keeps growing. The dispatcher needs one route.",
    "ambientLines": [
      "“Another depot’s been pencilled in.”",
      "“Which customers are on the first route?”",
      "“Can we run the combined route tomorrow?”"
    ],
    "firstLine": "“Look at what this could become. There’s one more depot I want to fold in before the dispatchers try it.”",
    "sensoryBefore": "Blueprint pages of all eleven depots extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up Ashby route sheet sits at the edge. A loose input tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the Ashby trial scope in place. One checked route sheet leaves the drafting table for the dispatch desk. The other depots stay on a separate roll, while the dispatchers’ observations are written beside the finished trial.",
    "objective": "Put one combined route into the dispatchers’ hands.",
    "unlockLine": "“We’ve run it on real deliveries. Now the next depot has to earn its place.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatchers.”",
    "weakLine": "“We’ve settled the plan. I’m not sure we’ve answered the dispatchers’ problem.”",
    "lessonVerb": "Let the test earn expansion"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The wall shows joint activity. The folder holds the work.",
    "ambientLines": [
      "“Do you want the meeting count or an actual plan?”",
      "“That discount needed checking.”",
      "“This customer’s contract names their team.”"
    ],
    "firstLine": "“The joint team’s energy is encouraging. I’ve brought the meeting dashboard, and there are account plans here if you want to look.”",
    "sensoryBefore": "A wall display cycles through joint-meeting totals under the new combined logo. Below it, an ordinary folder of account plans remains closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real joint plan is open beside each company’s earlier version, checking notes, and total effort. The wall display makes room for the observed result and its limits. One unsupported discount stays visibly crossed out.",
    "objective": "Discover what changed for one real shared customer.",
    "unlockLine": "“Now we have work to examine. I’ll report what combining improves, what needs checking, and what we still don’t know.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People notice what we reward here. I’m not sure this tells us whether the work became one.”",
    "lessonVerb": "Follow the actual task"
  }
];

window.OFFICE_FINALE = {
  "title": "The Day-100 review is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard both companies’ updates and seen the work behind them. Return to the table with evidence, including the constraints you chose to respect and the assumptions you had to revise.",
  "goal": "Explain what now runs as one, what remains uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see by Day 130 to know the integration is holding?",
  "outcomes": {
    "strong": {
      "title": "The combined company has something to show.",
      "line": "Real work now moves between people from both companies, and they are still willing to tell you what is hard. Take the concrete results to the board; keep the limits attached."
    },
    "mixed": {
      "title": "Some work combined. Some questions remain.",
      "line": "Your decisions created openings, but a few commitments still need evidence or an owner. A candid account of those gaps is worth more than declaring the integration done."
    },
    "weak": {
      "title": "The plan turned greener than the work.",
      "line": "Several obstacles remain, and people on both sides are now less willing to raise them. Revisit the decisions where pressure, activity, or a bigger plan replaced a check of the actual work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to respect a real constraint, legal, contractual, or human?",
    "What can someone from the other company now do that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One combined work product that people from both companies have used.",
    "A named owner and a realistic next commitment.",
    "The checking effort, remaining restrictions, and limits of the result."
  ],
  "replayLine": "Walk the floor again. The same green status may have different evidence behind it.",
  "closingLine": "A combined org chart is easy to display. Combined work leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "merger-integration",
  "title": "Merger integration",
  "introLines": ["Day 92 of the Corvane integration.", "Two companies. Every workstream green.", "So why does everything still run twice?"],
  "boardLine": "Six workstreams. One combined way of working. Day 100.",
  "classic": {
    "lede": "Six leaders. Two companies. Fourteen weeks to turn a green integration plan into work the combined company actually shares.",
    "resume": "Continue your integration",
    "briefingVoice": "“Every workstream reports green for Day 100. The plan looks finished. A process both companies actually share is harder to find.”",
    "briefingRole": "You’re the integration lead. Before the Day-100 review, investigate six workstreams and choose an intervention for each.",
    "hudLabel": "THE INTEGRATION",
    "weeks": 14,
    "reviewButton": "Enter the Day-100 review",
    "reviewEyebrow": "DAY 100 · THE BOARDROOM",
    "debriefEyebrow": "THE DAY-100 DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The integration becomes real.", "summary": "You made shared work visible and kept enough trust on both sides for the next step. The combined company has a credible way forward."},
      "fragile": {"title": "Movement. With unfinished business.", "summary": "Some work now runs as one, but your interventions left blockers or strained relationships. Your case notes show where a different move would help."},
      "stalled": {"title": "Green on the plan. Two of everything.", "summary": "The status reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the two companies running side by side."}
    },
    "restart": "Try a different integration",
    "restartTitle": "Start another integration?"
  }
};
