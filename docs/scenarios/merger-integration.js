/* Scenario pack: post-merger integration. Halden Works has acquired Corvane Industrial.
 * Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Order-to-Cash Integration Lead (from Halden)",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The moving date",
    "opening": "“Combined order entry is on track for Day 100. We’re close.”",
    "mission": "Deliver one combined order-entry process draft.",
    "takeaway": "A date that keeps moving is a reason to look at the work. Find out what has been written, who owns the next piece, and what they need to finish it.",
    "transferQuestion": "The HR integration team has moved the date for its combined payroll calendar twice. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "How confident the HR leads sound at the next steering meeting.", "correct": false, "why": "Confidence tells you nothing about the size of the task, the work already done, or who has time to do the rest."},
      {"label": "The smallest calendar both payroll teams could review, who owns it, and how much time that person really has.", "correct": true, "why": "This ties something you can check to a person who can realistically produce it."},
      {"label": "Whether other integration workstreams have slipped by as much.", "correct": false, "why": "A comparison may raise a concern, but it does not show what would get this team moving."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration plan has shown order entry as green for four weeks. Nobody in either company has seen a combined process draft. Yuki has a side-by-side comparison of both companies’ fourteen steps, and two sessions with a Corvane analyst are booked this week.",
        "opening": "“Combined order entry is on track for Day 100. We’re just waiting on the pricing input.”",
        "firstLine": "“Come in. I was just updating the design date. We only need the pricing input.”",
        "takeaway": "When a design keeps waiting on one more input, check what has actually been written. Then ask for the smallest draft one person can own and show by a set day.",
        "noteTitle": "The moving date",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "The design folder", "text": "The folder holds both companies’ order-entry maps and a kickoff deck. The side-by-side comparison of all fourteen steps was finished on Day 58. There is no combined draft, and the workplan names nobody to write one."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "Status history since Day 58", "text": "The design date moved from Day 70 to Day 77, then to ‘after the pricing input’. Pricing confirmed on Day 66 that order entry does not depend on its work. The two half-day sessions with the Corvane analyst stayed booked the whole time."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘I thought the Corvane analyst would draft the combined steps, since she knows their side. She thought I wanted both systems fully mapped first. The sessions are booked this week. We never agreed what a first combined draft should cover.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "Neither team has time to design the process.", "correct": false, "why": "The sessions are booked and both people are available. What is missing is an agreed first draft and someone to write it."},
          {"id": "unowned", "label": "The design has no concrete first output or owner.", "correct": true, "why": "The comparison is done and the time is booked, but nobody has been asked to write a specific draft by a specific day. That is how a slow walk looks from the outside."},
          {"id": "intent", "label": "Yuki is stalling so Halden’s process survives.", "correct": false, "why": "The evidence shows a draft nobody owns and no agreement on what it should cover. It does not show anyone protecting one company’s way of working."}
        ],
        "actions": [
          {"id": "extend", "label": "Move the design date to Day 100.", "detail": "Keep the full scope and ask for a fuller status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A fuller note, the same gap", "outcome": "Yuki is grateful for the extra time and writes a careful status note. The Corvane analyst still does not know which draft she owns. The goodwill stays, and so does the missing commitment.", "lesson": "More time helps only when everyone knows what is being produced and who is producing it."},
          {"id": "escalate", "label": "Flag the slipped date to the integration steering committee.", "detail": "Ask Yuki to explain the delay at Monday’s steering review.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A sharper slide, still no draft", "outcome": "A recovery slide appears within a day. Yuki weighs every word, and the Corvane analyst asks whether she is in trouble. Nobody has been given the combined draft, and your next conversation is more guarded.", "lesson": "Pressure on a status line does not give anyone the work behind it."},
          {"id": "small", "label": "Agree one combined draft, one owner, and Thursday.", "detail": "Use this week’s booked session to write the order-entry steps both teams will review.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "A combined draft leaves the office", "outcome": "Yuki and the Corvane analyst agree to draft order entry only, working from the fourteen-step comparison. The analyst owns it, and Yuki stops waiting for the pricing input. On Thursday, a clerk from each company can mark up something real.", "lesson": "When a design phase has no end, ask for the smallest draft one person can own and others can review."},
          {"id": "takeover", "label": "Have the integration office write the draft.", "detail": "Show what a combined process looks like, then hand it back to Business Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A tidy draft, borrowed ownership", "outcome": "Your team produces a clean combined draft. It proves the job can be done, but clerks in both companies treat it as the integration office’s document. Nobody owns the next revision unless you hand it back clearly.", "lesson": "Doing a team’s work for them can produce a document without anyone committing to it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The combined order-entry draft is late, with three credit-check steps still open. Two Corvane finance analysts resigned recently, and the one Corvane analyst who knows those steps is now also covering month-end close. The sponsor is asking whether Business Systems is committed to Day 100.",
        "opening": "“Combined order entry will make Day 100. Three steps left, and I’ve asked for a few hours of help.”",
        "firstLine": "“Come in. The draft is most of the way there. I just need Wednesday morning sorted out.”",
        "takeaway": "When someone has asked for the same specific help more than once, check the request. If the need is real and small, give the help before you push on the date.",
        "noteTitle": "A real staffing gap",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "The design folder", "text": "A combined draft covers eleven of the fourteen steps, with a clerk from each company named as reviewer. The last three, credit checks for Corvane accounts, have a checklist and a three-hour estimate. A note says the Corvane analyst who knows them is covering month-end close alone."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "Status history since Day 58", "text": "The date moved after the two Corvane finance analysts resigned in the same two weeks. Both booked design sessions went to keeping Corvane’s ledger running through close. The analyst asked for three protected hours and a Halden accountant to cover her close work on Wednesday."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki shows the unfinished steps: ‘Three hours with the Corvane analyst finishes this. Someone has to take her close reconciliations on Wednesday morning. I’ve asked for a Halden accountant to do that in my last two status notes.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A defined task lost its capacity when key staff left.", "correct": true, "why": "The draft is nearly complete, the owner is named, and the same specific request for cover has been made twice. That points to a real shortage of time."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the combined design.", "correct": false, "why": "The analyst is named, most of the draft exists, and the remaining steps are written down. Ownership is not what is missing."},
          {"id": "withhold", "label": "Corvane staff are holding back their process knowledge.", "correct": false, "why": "The Corvane analyst has written most of the steps and asked for time to finish the rest. The evidence shows a staffing gap. Nothing suggests knowledge is being kept back."}
        ],
        "actions": [
          {"id": "protect", "label": "Cover the close work for three hours.", "detail": "Lend a Halden accountant for Wednesday morning and keep the existing draft and owner.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Cover turns into a finished draft", "outcome": "With a Halden accountant on the reconciliations, the Corvane analyst writes the credit-check steps. Yuki has both credit teams review them that afternoon. Corvane staff see that naming a specific gap brings help, so they will raise the next one sooner.", "lesson": "When the obstacle is real and small, remove it. Pressing the people harder will not help."},
          {"id": "recommit", "label": "Ask Yuki to confirm Day 100 in writing.", "detail": "Make the date firm without changing who covers the close.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A date without the hours", "outcome": "Yuki confirms in writing, but the close reconciliations still need someone. The analyst drafts the credit steps late at night between ledger checks. You get pages, and Corvane staff become warier of asking for help.", "lesson": "Forcing a commitment can hide a staffing conflict instead of solving it."},
          {"id": "pause", "label": "Pause order-entry design until Corvane backfills the roles.", "detail": "Take the pressure off and return to it after recruitment.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a long wait", "outcome": "The team is relieved. But a draft that needed three hours now waits for a whole hiring process, which could take months. The pause is easy to defend and far bigger than the problem.", "lesson": "Match the size of your response to the size of the problem you found."},
          {"id": "handoff", "label": "Give the last three steps to a Halden analyst.", "detail": "Let the Corvane analyst stay on the close.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff with a briefing cost", "outcome": "The Halden analyst does not know Corvane’s credit rules. She needs a walkthrough from the Corvane analyst and asks her to check each step, which uses up the same scarce hours you were trying to protect. The draft moves, but more slowly than three hours of cover would have allowed.", "lesson": "Moving work to someone new can help, but count the time it takes to brief and check them."}
        ]
      }
    ]
  },
  {
    "id": "dee",
    "name": "Dee Okafor",
    "role": "Plant Operations Lead (from Halden)",
    "department": "Plant Operations",
    "location": "The Operations Floor",
    "portrait": "dee",
    "pattern": "The handoff nobody owns",
    "opening": "“Halden’s side is ready. The combined handover just isn’t running yet.”",
    "mission": "Complete one shared shift handover between the two plants.",
    "takeaway": "When one company says it is waiting on the other, you can check. Open the current handoff with someone from each side before deciding who is waiting on whom.",
    "transferQuestion": "Halden’s quality team says the joint supplier audit is waiting on Corvane. Corvane’s quality team says it sent its audit checklist weeks ago. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the integration director which company should own the delay.", "correct": false, "why": "That escalates a disputed story. The checklist itself may already settle it."},
      {"label": "Set one date by which both teams must agree.", "correct": false, "why": "A shared date may help later, but it does not tell you what is missing now."},
      {"label": "Open the sent checklist with one auditor from each company.", "correct": true, "why": "Looking at it together shows whether the blocker is out of date or the checklist really is incomplete or unusable."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both plants report ready for the shared coupling-line handover, but the combined summary has never been run on a real shift. Halden’s updates say it is waiting on Corvane’s plant data. Corvane’s team says it shared a folder weeks ago.",
        "opening": "“Halden’s side is ready. We can’t move until Corvane sends over its data.”",
        "firstLine": "“Halden’s side is ready. You’ll need to ask Corvane about the data we’re waiting on.”",
        "takeaway": "When a team says it is waiting on another, open the handoff together and check. If the blocker has gone, name who runs the next step.",
        "noteTitle": "The handoff nobody owns",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The shared handover folder", "text": "The shared handover folder opens with a Halden plant login. Corvane’s current Brennock shift log and a sample combined summary are already inside. Corvane closed the access request nine days ago. No Halden supervisor has opened the folder since."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "Request history, Day 80 to Day 92", "text": "Corvane’s operations team sent the folder link on Day 83 and asked Halden to name a supervisor to try it. Halden’s next two integration updates still read ‘waiting on Corvane data’. No error, missing file, or new request was logged."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at the handover station", "text": "Dee says: ‘I carried that line over from the last update. I didn’t know they’d closed the request. We never decided which of my supervisors would run the first handover.’ She opens the folder while you are talking."}
        ],
        "diagnoses": [
          {"id": "corvane", "label": "Corvane has not shared the plant data Halden needs.", "correct": false, "why": "The working folder and the closed request say otherwise. The status line is behind the real state of the work."},
          {"id": "stale", "label": "An outdated dependency is hiding a handoff nobody owns.", "correct": true, "why": "The data is there, but nobody on Halden’s side has taken on the next step. That stalls the work, and it does not prove anyone is shifting blame on purpose."},
          {"id": "intent", "label": "Dee is waiting Corvane out so Halden’s format wins.", "correct": false, "why": "The evidence shows a status line nobody rechecked and no supervisor named. It does not show anyone holding back to win an argument about formats."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the missing data to Corvane’s plant director.", "detail": "Ask Corvane to prioritize sending what Halden needs.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong company gets chased", "outcome": "Corvane resends the same working link and the closed request. Both plants spend a morning defending their status. Halden still has not named a supervisor.", "lesson": "Check whether a dependency still exists before you chase the other company."},
          {"id": "joint", "label": "Run one handover together.", "detail": "Have a supervisor from each plant open the folder and complete one combined summary.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Two plants, one completed handover", "outcome": "A Halden and a Corvane supervisor open the folder together and complete a summary for the coupling line. The next shift’s trial goes to a named Halden supervisor. The update changes from ‘waiting on Corvane’ to a dated next step.", "lesson": "Doing the handoff together settles who is waiting on whom, and gives the next step an owner."},
          {"id": "tracker", "label": "Set up a cross-company dependency log.", "detail": "Ask both plants to list owners and dates before the next integration meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Clearer disagreement, slower check", "outcome": "The log shows the plants disagree about what is outstanding. It takes another meeting to find out the folder works. A useful tool has taken the place of a five-minute check.", "lesson": "A tracking log is useful once you have checked the facts. It should not delay the check."},
          {"id": "briefing", "label": "Book a joint briefing on the combined summary.", "detail": "Walk both plants through how the combined summary works.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Better understanding, no owner", "outcome": "Supervisors understand the summary better, and one tries a sample. But nobody has been given the first live handover, so it can still drift once the briefing ends.", "lesson": "A briefing helps people understand a new way of working. Someone still has to be given the first real task."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Corvane says its plant data is delivered and has closed the access request. Dee says the combined summary still fails on a live shift log because the two plants record shifts differently. Ines, a Halden supervisor, is booked to run it at Thursday’s coupling-line changeover.",
        "opening": "“Halden’s side is ready. The data came over. It just won’t run on a live shift yet.”",
        "firstLine": "“Halden’s side is ready. Come and see what happens when we load Corvane’s live log.”",
        "takeaway": "A closed request does not mean the work runs. Test the handoff with the receiving team’s real input, and give the fix an owner.",
        "noteTitle": "A real handoff mismatch",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The shared handover folder", "text": "The sample summary uses a Brennock log from before the deal. Corvane’s current logs record three eight-hour shifts with letter codes. Halden’s combined template expects two twelve-hour shifts, so the import stops with an error. A Halden supervisor has saved the error and the failing log."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "Request history, Day 80 to Day 92", "text": "Corvane closed the access request once the sample ran. Halden opened a separate shift-code issue the same afternoon, with the failing log attached. That issue has no owner in either company’s integration team."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at the handover station", "text": "Dee says: ‘We ran it on Monday. Here’s the log that fails. Agree how Corvane’s three shifts map onto our template, and Ines will run it at Thursday’s changeover.’ Ines already has the slot booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Halden is repeating an old excuse about Corvane.", "correct": false, "why": "A failure you can repeat on a current log is a live blocker, even though the access request is closed."},
          {"id": "impossible", "label": "The two plants’ shift patterns can never share one handover.", "correct": false, "why": "The evidence points to one set of shift codes that nobody has mapped. It does not show that a combined handover can’t work."},
          {"id": "interface", "label": "The handoff meets the sample requirement but not the live shift pattern.", "correct": true, "why": "The old sample runs, the current log fails, and nobody owns the job of matching the shifts up."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Halden to the Day-100 date.", "detail": "Treat Corvane’s closed request as proof the data is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same log fails again", "outcome": "Ines reruns the import and gets the same error. Dee stops believing that ‘delivered’ means anything. Pressure on the date does not change the shift codes.", "lesson": "A closed request is not proof that the live process can run."},
          {"id": "manual", "label": "Convert this week’s log by hand.", "detail": "Let both plants practice the summary while the shift codes are worked out.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Useful practice, the real fix still open", "outcome": "A supervisor converts one log by hand and both plants test the summary. The practice is useful, but the conversion has to be redone every shift, and one slip would put wrong hours in the handover. Until someone owns the shift mapping, the handover cannot run on its own.", "lesson": "A workaround is fine for a week if everyone knows its limits and someone still owns the real fix."},
          {"id": "separate", "label": "Let each plant keep its own handover format.", "detail": "Avoid the mapping by having each plant send a separate summary.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small mismatch becomes two processes", "outcome": "Each plant goes back to its own summary, and the coupling line now has two handovers to reconcile. You may come back to a combined format later, but you dropped it before trying a small, known fix.", "lesson": "Splitting the process in two is a big answer to a small mismatch."},
          {"id": "fix", "label": "Assign the shift mapping and a live-log test.", "detail": "Pair a Corvane scheduler with Ines and use the failing log as the test it has to pass.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready for the live shift", "outcome": "The pair agrees how Corvane’s three shifts map onto the template and reruns the saved log. Ines then completes a summary at Thursday’s changeover. Both plants agree to judge the next handoff by the same live-log test.", "lesson": "Agree that ‘delivered’ means the receiving team’s real input runs, and test it together."}
        ]
      }
    ]
  },
  {
    "id": "martin",
    "name": "Martin Halloran",
    "role": "Finance Integration Lead (from Halden)",
    "department": "Finance",
    "location": "The Review Room",
    "portrait": "martin",
    "pattern": "The review that never ends",
    "opening": "“Before we combine anything, I’d like the review done properly.”",
    "mission": "Test one combined supplier-spend report responsibly.",
    "takeaway": "A useful review names the risk, what would settle it, and who can sign it off. Look at the risk before you decide the review is the obstacle.",
    "transferQuestion": "A combined travel-and-expenses policy has waited six weeks for integration-board sign-off. Which question best separates necessary review from an endless one?",
    "transferOptions": [
      {"label": "Which specific risk is still open, what would settle it, and who can sign it off?", "correct": true, "why": "A review that knows when it is finished can protect the company and still let the work go ahead."},
      {"label": "How many board members already support the policy?", "correct": false, "why": "Support is useful to know, but it neither settles an open risk nor says when the review ends."},
      {"label": "Could we publish the policy now and finish the review afterward?", "correct": false, "why": "That assumes the review is unnecessary before anyone has looked at what it protects."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "A combined spend report covering 40 suppliers that both companies use has passed a data check and a controls check, both signed by the two companies’ controllers. The integration board now proposes a third, a synergy sign-off.",
        "opening": "“Before we combine anything, I’d like the integration board to give it one more look.”",
        "firstLine": "“Before you take that through, I’d like the integration board to look once more at the data and controls.”",
        "takeaway": "Before you add another review, ask what risk is still open and who can say it is closed. If nobody can answer, name someone who can.",
        "noteTitle": "The review that never ends",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The report uses supplier invoices cleared for sharing after closing, held in the approved finance workspace. Both companies’ controllers signed the agreed checklist on Day 74. The new request asks for ‘synergy assurance’ but names no new risk, no evidence, and no point at which it would be done."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record for the report", "text": "After the data check closed, a controls check was added. After that closed, the integration board asked for a synergy sign-off. No document says who can give final approval for this one internal report."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m satisfied with the controls we agreed. I’d rather not be the only name on the first combined Finance output. The board should probably be comfortable as well.’ He cannot point to any open risk."}
        ],
        "diagnoses": [
          {"id": "competition", "label": "The report breaches limits on sharing data between the companies.", "correct": false, "why": "The invoice data was cleared for sharing after closing, and the agreed checks are signed. Nothing in the packet shows a restricted field."},
          {"id": "closure", "label": "The review has nobody who can say it is finished.", "correct": true, "why": "Each finished check turns into a new one, and nobody has been named who can accept the work as done. That is the problem you can see."},
          {"id": "intent", "label": "Martin is using review to keep Corvane’s numbers out of Halden’s books.", "correct": false, "why": "The evidence shows checks that keep reopening with no final approver. It does not show what Martin wants, and he has signed every check so far."}
        ],
        "actions": [
          {"id": "board", "label": "Bring the full integration board into one review meeting.", "detail": "Add Legal, Procurement, and both controllers to settle it together.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More reassurance, no final say", "outcome": "The board asks sensible questions and books a follow-up. Nobody agreed what would count as finished or who decides, so its reassurance becomes the next gate.", "lesson": "Adding reviewers does not add someone who can make the decision."},
          {"id": "bypass", "label": "Publish the report without the synergy sign-off.", "detail": "Treat the two completed checks as enough and tell Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A report, and a broken working agreement", "outcome": "The report goes out, and Martin hears about it from a Corvane controller. The next meeting is about governance and trust instead of the supplier overlaps the report found. Agreeing who could approve it would have avoided the clash.", "lesson": "When nobody knows who approves, settle that openly. Going around people costs more later."},
          {"id": "close", "label": "Name any remaining risk and the final approver.", "detail": "Use the signed checklist to agree a go-or-stop decision for this one internal report.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with an end", "outcome": "Martin confirms no risk is still open. The integration sponsor accepts the signed checklist and approves this report only. Any change of scope will start a fresh review, and this one can now close.", "lesson": "Agree what is still open, what would settle it, and who says yes. Then let the review end."},
          {"id": "deadline", "label": "Give the synergy review a Friday deadline.", "detail": "Ask the board to return comments by the end of the week.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Quicker comments, still no end point", "outcome": "Comments arrive sooner. One raises a fresh question, and another round begins because nobody agreed what evidence would be enough. The deadline cut the waiting but did nothing about why the review keeps reopening.", "lesson": "A deadline speeds up a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The team wants to add Corvane’s flow-control unit, including its supplier contract prices, to a spend report already approved for other suppliers. Martin has raised the new data with Legal. Flow control is held separate under a commitment Halden gave the competition authority. That commitment runs until Day 140, so it still applies after closing, and until then only a small clean team may see the unit’s prices.",
        "opening": "“Before the new Corvane data goes in, there’s one thing I need settled. It shouldn’t take long.”",
        "firstLine": "“Come in. There’s one part of the new extract I need handled before this goes through.”",
        "takeaway": "When a review follows a real change in the data, ask what would settle it. If there is a legal limit, run what you can inside it now and add the rest later.",
        "noteTitle": "A real legal restriction",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The new extract includes unit prices from Corvane’s flow-control contracts. Only the clean team may see those prices until Day 140. Martin has marked the columns and suggests using the clean team’s category totals instead."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record for the report", "text": "The approved scope covered suppliers outside the flow-control unit. On Day 88 the team added the full flow-control extract. Legal replied the same day: remove unit prices, have the clean team supply category totals, and the report can go ahead."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m not asking for another board meeting. Run it on the cleared suppliers today, or use the clean team’s totals for flow control. Once that’s recorded, I can close this review.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A scope change brought in data that cannot yet be shared.", "correct": true, "why": "The sign-off covered the other suppliers. The new data holds restricted prices, and Martin has said exactly what would let him close the review."},
          {"id": "endless", "label": "Martin keeps adding approval gates to slow the integration.", "correct": false, "why": "This check follows a real change in the data, and it has a clear end. That is different from a review that never closes."},
          {"id": "stop", "label": "No spend data can be combined until the competition review ends.", "correct": false, "why": "The restriction covers one unit’s prices. The suppliers already approved, and totals from the clean team, can be used now."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the integration sponsor to overrule Legal.", "detail": "Stress that synergy numbers are due at Day 100.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not lift a legal restriction", "outcome": "The sponsor asks why held-separate prices were in the extract at all. The report stops while Legal checks who has already opened the file.", "lesson": "A real legal limit needs a way to work within it. A more senior voice will not remove it."},
          {"id": "safe", "label": "Run the report on cleared suppliers and clean-team totals.", "detail": "Learn from the combined report now, and add flow-control detail when the commitment ends.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Learning continues inside the line", "outcome": "The team runs the report that afternoon on the suppliers already approved. Martin records the condition for flow-control prices, and the clean team sends category totals. The work moves and stays within the law.", "lesson": "A smaller test can keep the learning going while a real restriction stands."},
          {"id": "delay", "label": "Hold the whole report until the competition review ends.", "detail": "Wait for Day 140 so the report is complete.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, but more waiting than needed", "outcome": "Nothing restricted is exposed. The report also waits seven weeks, although most of what it would teach could be learned from the approved suppliers now.", "lesson": "Work out what you can safely learn today and what really needs the restricted data."},
          {"id": "policy", "label": "Commission a full data-sharing policy for the integration.", "detail": "Set rules for every future combined Finance report.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthy policy, an untouched report", "outcome": "A wider policy may help later. This report already has a permitted route, so the new project takes up attention and settles nothing that is still open here.", "lesson": "Don’t turn a narrow legal question into a big project unless the evidence calls for it."}
        ]
      }
    ]
  },
  {
    "id": "tomasz",
    "name": "Tomasz Wieczorek",
    "role": "Supply Planning Lead (from Corvane)",
    "department": "Supply Planning",
    "location": "The Planning Archive",
    "portrait": "tomasz",
    "pattern": "Knowledge in one head",
    "opening": "“Corvane’s distributors buy differently. Our method handles that.”",
    "mission": "Make one combined replenishment plan reproducible.",
    "takeaway": "One company’s know-how becomes the combined company’s when others can repeat the method and know where it stops working.",
    "transferQuestion": "One Halden maintenance engineer is the only person who can recalibrate the older test rigs both plants now share. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "A Corvane technician recalibrates one rig under supervision and can say when to stop and call the engineer.", "correct": true, "why": "Doing the job and knowing its limits is what passes the skill on. Documents alone don’t."},
      {"label": "Store the engineer’s calibration notes on the shared drive.", "correct": false, "why": "Notes may describe the job without letting anyone do it safely or notice when it goes wrong."},
      {"label": "Leave the engineer off the next recalibration to see who copes.", "correct": false, "why": "That tests independence by holding back knowledge that may be essential. It is better to pass the knowledge on deliberately."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz’s weekly replenishment plans for Corvane’s distributors are accurate, but the combined plan stalls whenever he is away. A Halden planner with eight years of distributor experience wants to learn how his plans are built.",
        "opening": "“Corvane’s distributors buy differently. Our method handles that. There’s no need to bring in more people.”",
        "firstLine": "“Corvane’s distributors take specialist judgment. I have it in hand, but tell me what you need to understand.”",
        "takeaway": "A method only belongs to the combined company when someone else can run it. Have the expert coach a colleague through a real week, then check the result.",
        "noteTitle": "Knowledge in one head",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The planning method folder", "text": "Halden planners can see Tomasz’s finished plans. His distributor seasonality rules, order-cleaning steps, and exception notes sit in a personal workbook. The Halden planner has asked for access twice."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Planning coverage record", "text": "Two combined planning runs were missed while Tomasz was on leave. A knowledge-sharing session on Day 79 turned into a review of last quarter’s results. No Halden planner has built a plan with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Halden planner", "text": "Tomasz says: ‘You have to understand Corvane’s distributors. It’s faster if I run it myself.’ The Halden planner says she has managed similar distributors for years but has never seen how his plan is built."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The combined capability depends on one person’s unshared method.", "correct": true, "why": "The plans are good, but nobody else has had access or a coached run. Nobody else can run the method or question it."},
          {"id": "intent", "label": "Tomasz is guarding Corvane’s method to protect his position.", "correct": false, "why": "The evidence shows a method nobody else has practiced. It does not show what Tomasz is trying to protect, if anything."},
          {"id": "unqualified", "label": "No Halden planner could learn Corvane’s distributor rules.", "correct": false, "why": "An experienced planner is ready to learn. What she lacks is access and a real chance to practice."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present the method to both planning teams.", "detail": "Have him walk through the logic behind his plans.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding grows, the dependence stays", "outcome": "Both teams understand the plans better. The next run still needs Tomasz, because nobody else has built a plan or tested what they understood.", "lesson": "Explaining a result does not give anyone else the ability to produce it."},
          {"id": "remove", "label": "Give the next run to the Halden planner.", "detail": "Make independence the goal and ask Tomasz to stand back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The planner guesses at the missing cleaning steps and gets different order quantities. Tomasz takes it as proof that only Corvane people can plan for Corvane distributors. The test made the bottleneck worse.", "lesson": "Give people access and practice first. Then test whether they can work alone."},
          {"id": "copy", "label": "Move Tomasz’s working files to the shared planning drive.", "detail": "Give the Halden planner the same rules and inputs.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "Access opens, the judgment stays hidden", "outcome": "The planner can read the files, which is progress. She still cannot tell which distributor exceptions need judgment. She needs a coached run before anyone can rely on her plans.", "lesson": "Files carry the information. Practice shows the judgment the files leave out."},
          {"id": "pair", "label": "Let the Halden planner build one plan with Tomasz coaching.", "detail": "Have Tomasz explain the exceptions, then let her repeat a known week.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One method, two planners", "outcome": "The planner builds the plan while Tomasz coaches. They write down two unwritten rules, match a known week’s result, and agree when to call him in. The next routine run has real cover.", "lesson": "Make the expert a coach. Then check that the learner can repeat the result and knows when to ask."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has not yet handed over all of Corvane’s planning method, and the sponsor worries he is protecting Corvane’s territory. A Halden planner is learning it from him. Some Corvane products must be made at a certified plant, and Halden’s Ashby plant is not certified for them yet.",
        "opening": "“Corvane’s distributors buy differently. The Halden planner is learning fast. There’s one part I want right before I let go.”",
        "firstLine": "“Come in. The routine weeks are nearly ready to hand over. One kind of order still needs care.”",
        "takeaway": "When a handover seems held back, look at what has been shared and what went wrong. Hand over the routine work and teach the colleague when to stop and ask.",
        "noteTitle": "A real certification limit",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The planning method folder", "text": "The method, cleaning steps, and a worked example are on the shared drive. The Halden planner reproduced a standard week. One recent case failed: the plan sent a Corvane pressure-valve order to Halden’s Ashby plant, which is not yet certified for those valves. Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Planning coverage record", "text": "Two coached runs took place last week. Tomasz proposed a paired run on certified products on Wednesday, then a handover of standard lines on Friday. Ashby’s certification audit is booked for Day 130. The open issue has an owner and a check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Halden planner", "text": "The Halden planner says: ‘I can plan ordinary distributor weeks now. I can’t yet spot which orders need a certified plant. Tomasz is testing that with me on Wednesday.’ Both want the standard lines handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is keeping Corvane’s method away from Halden planners.", "correct": false, "why": "The method is shared, and the Halden planner has repeated a result. What remains is a known certification gap. Nobody is being kept out."},
          {"id": "boundary", "label": "Routine planning is transferring; certified-product rules need checking.", "correct": true, "why": "The standard week works and the failed case is logged. The next step is small and already has an owner."},
          {"id": "abandon", "label": "The certification gap means the plants cannot share planning.", "correct": false, "why": "Standard lines have been repeated successfully. The failure calls for a rule about which plant can take which order. It is no reason to give up on combined planning."}
        ],
        "actions": [
          {"id": "publish", "label": "Roll the method out to every planner this week.", "detail": "Let wide use bring out the remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known limit spreads with the method", "outcome": "Several planners send certified valve orders to Ashby, and the quality gate stops each one. The logged warning got lost in the push to get everyone using it.", "lesson": "Share a method widely only when its known limits go with it."},
          {"id": "expert", "label": "Keep every combined plan with Tomasz until Ashby is certified.", "detail": "Remove any chance of a certified order going to the wrong plant.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Safety becomes lasting dependence", "outcome": "The certification risk stays contained, but the Halden planner stops practicing standard weeks she can already plan. One limit has become a ban on everything.", "lesson": "Don’t let one exception stop all the practice that is already working."},
          {"id": "bounded", "label": "Check the certified-product rule and hand over standard lines.", "detail": "Use the next paired run to write a rule for which plant takes which order, and test the planner on it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest limit", "outcome": "The pair writes down which products need a certified plant. The planner takes over standard lines and correctly flags a certified order in a practice run. Tomasz’s knowledge becomes a safeguard both companies can use.", "lesson": "Hand over the routine work and teach when to stop and ask."},
          {"id": "video", "label": "Record Tomasz explaining the certification problem.", "detail": "Give planners a reference to watch before they plan.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A clear reference still needs a test", "outcome": "The recording explains the issue clearly. You still don’t know whether the planner would spot it on a new order. A short practice test would finish the handover.", "lesson": "Watching an explanation tells you less about learning than seeing someone apply it."}
        ]
      }
    ]
  },
  {
    "id": "carla",
    "name": "Carla Benítez",
    "role": "Logistics Integration Lead (from Corvane)",
    "department": "Logistics",
    "location": "The Dispatch Studio",
    "portrait": "carla",
    "pattern": "The plan that keeps growing",
    "opening": "“Integration is going well. Ashby is nearly ready to run its first combined route.”",
    "mission": "Run one combined delivery route from a shared depot.",
    "takeaway": "Some changes to a first trial are optional and some are needed. Run the trial, or make the one small change the evidence says it needs to work.",
    "transferQuestion": "The combined HR team’s onboarding pilot keeps adding countries. When is adding one more before the first site goes live justified?",
    "transferOptions": [
      {"label": "When a regional director says it would make the launch more visible.", "correct": false, "why": "Visibility alone does not show the extra country is needed to answer the pilot’s first question."},
      {"label": "When evidence shows the first site cannot work without it, and the addition is small and clearly limited.", "correct": true, "why": "Then it is a needed fix that makes the pilot valid. It is not growth for its own sake."},
      {"label": "Never. The first scope must not change for any reason.", "correct": false, "why": "A frozen scope can protect a pilot that new evidence has shown will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed Day-100 goal was one combined delivery route from the Ashby depot, which shares a site with Halden’s Ashby plant. A Halden and a Corvane dispatcher have been preparing the route sheet. The latest plan covers all eleven depots of both companies.",
        "opening": "“Integration is flying. Why stop at one depot? We can bring every site together at once.”",
        "firstLine": "“Look at what this could become. There’s one more depot I want to fold in before the dispatchers try it.”",
        "takeaway": "When a plan keeps growing, ask what the first trial needs in order to run. Run it, then let what you learn choose the next step.",
        "noteTitle": "The plan that keeps growing",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The route plan", "text": "The two dispatchers have checked a combined route sheet for Ashby and marked it ready. The newest plan adds all eleven depots, a joint fleet livery, and a combined carrier tender. None of these is needed to run the Ashby route."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Change log for the route plan", "text": "The Ashby trial was moved twice to fold in more depots. Each depot brings its own systems and staff consultation. There has been no live combined route, and no decision to stop learning from the first one."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "Carla and the Ashby dispatcher", "text": "Carla says: ‘Ashby could run tomorrow. But if we launch all eleven together, the Day-100 story is so much stronger.’ The Ashby dispatcher still wants to run the combined route tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The Ashby route cannot work until the other depots join.", "correct": false, "why": "Both dispatchers marked the Ashby sheet ready, and none of the additions is needed to run it."},
          {"id": "intent", "label": "Carla is enlarging the plan so the merger looks like her success.", "correct": false, "why": "The evidence shows a ready trial being put off for optional additions. It says nothing reliable about her motives."},
          {"id": "expansion", "label": "Optional scope keeps displacing the first combined route.", "correct": true, "why": "The Ashby route could run now, but each new idea pushes its trial further away."}
        ],
        "actions": [
          {"id": "first", "label": "Run the Ashby route this week.", "detail": "Park the other depots and let one combined route earn the next step.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One combined route becomes real", "outcome": "The dispatchers run the route and find one missing loading-bay rule. Carla now has evidence for choosing the next depot, instead of eleven untested promises. The wider ideas stay on a list everyone can see.", "lesson": "Let real use decide which addition deserves attention next."},
          {"id": "vision", "label": "Help Carla turn the eleven-depot plan into a phased proposal.", "detail": "Shape the full plan into a staged case for the steering committee.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger case, still no route", "outcome": "The proposal draws interest at steering and may help future funding. But it is still a plan. Ashby keeps running two separate routes, and every phase rests on guesses that one real route could have checked this week.", "lesson": "A good roadmap is still a plan. It cannot tell you what one real route would."},
          {"id": "freeze", "label": "Freeze the plan at Ashby with no changes allowed.", "detail": "Make the original scope a fixed rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "The route runs, but feedback feels unwelcome", "outcome": "The route runs, but Carla hesitates to raise the dispatchers’ fair point about loading bays. A firm first scope helped. A blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first trial, but leave room for a change the evidence supports."},
          {"id": "all", "label": "Move the trial so all eleven depots launch together.", "detail": "Keep the full scope so Day 100 makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows, the learning waits", "outcome": "New dependencies appear and the Ashby route slips again. Everyone is visibly busy, and no dispatcher can point to a day of work that has changed.", "lesson": "A bigger integration plan is not the same as more work done together."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants to add one field to the Ashby route sheet before the first trial. A test run against last week’s orders showed problems with some Corvane customers’ contracted delivery hours. She has dropped two optional depots from the plan.",
        "opening": "“We’re nearly there. One small change to the route sheet and Ashby is ready to go.”",
        "firstLine": "“Come in. There’s one thing I want on the route sheet before the dispatchers try it.”",
        "takeaway": "Some changes before a trial are needed. If a test shows a specific failure, make the one small fix and check it against the cases that failed.",
        "noteTitle": "A needed correction",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The route plan", "text": "A dispatcher tested the combined route sheet against last week’s actual orders. It missed the delivery windows for four Corvane customers, whose contracts fix receiving hours that Halden’s routing file has no field for. The change is one field. No new depot is involved."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Change log for the route plan", "text": "Carla logged the failed test, dropped two optional depots, and asked for a one-day trial with the contracted windows added. An owner and a pass test are named, and the wider rollout is formally put off."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "Carla and the Ashby dispatcher", "text": "The dispatcher says: ‘Without the contract windows, we’d arrive at Corvane customers outside their receiving hours.’ Carla proposes testing only those four known misses before deciding anything else."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A small change is needed to make the first route usable.", "correct": true, "why": "A test found a specific failure tied to customer contracts. The change fixes it directly, with an owner and a clear test."},
          {"id": "expansion", "label": "Carla is adding requirements to avoid running the route.", "correct": false, "why": "The evidence shows one needed field and a deliberately small test. She removed optional depots. She did not add any."},
          {"id": "failure", "label": "The missed windows prove the depots cannot be combined.", "correct": false, "why": "The failure points to missing information. A small test can show whether adding it solves the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Run the route exactly as first planned.", "detail": "Protect the agreed scope and gather feedback afterward.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A route that breaks contracts", "outcome": "Four Corvane customers receive deliveries outside their contracted hours, and two complain to their account managers. The team learns that you care more about sticking to the plan than about whether the route works.", "lesson": "Don’t protect the plan at the cost of what the plan was for."},
          {"id": "programme", "label": "Launch a program to standardize both companies’ contract terms.", "detail": "Use this discovery to line up delivery terms for every customer.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue outgrows the evidence", "outcome": "Standard terms may be worth having one day. The program puts off the small test that would show whether one added field fixes this route.", "lesson": "A real problem can justify a small change without justifying a much bigger project."},
          {"id": "test", "label": "Test the one added field on the orders that failed.", "detail": "Keep the one-day limit, and count it a pass only if those Corvane customers get their deliveries on time.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The change earns its place", "outcome": "The revised route sheet meets all four windows. The dispatchers run it on a fresh day and note what still needs their judgment. The plan changed because of evidence and stayed small.", "lesson": "A fix backed by evidence should answer one specific question and then stop."},
          {"id": "manual", "label": "Have dispatchers check contract windows by hand.", "detail": "Run the current route sheet and look up each Corvane contract as you go.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A stopgap with a real cost", "outcome": "The route runs, but dispatchers have to look up every Corvane contract by hand, which is the work the combined sheet was meant to remove. One missed lookup means a late delivery, and the missing field still has no owner. It might get you through one day. It cannot carry the rollout.", "lesson": "Before you rely on a workaround, count the extra work it creates and the mistakes it invites."}
        ]
      }
    ]
  },
  {
    "id": "priya",
    "name": "Priya Raman",
    "role": "Sales Integration Lead (from Halden)",
    "department": "Sales",
    "location": "The Performance Gallery",
    "portrait": "priya",
    "pattern": "Activity instead of change",
    "opening": "“One sales team, one face to the customer. We’re working on it customer by customer.”",
    "mission": "Produce one genuinely combined account plan.",
    "takeaway": "Logos, org charts, and meeting counts describe activity. Follow one real customer to see whether the work changed, what it cost, and where it stops.",
    "transferQuestion": "The combined marketing team reports a new brand guide and 30 joint campaign meetings. What is the strongest next evidence that the teams now work as one?",
    "transferOptions": [
      {"label": "More people attending the joint meetings each week.", "correct": false, "why": "Attendance may reflect real collaboration, a reminder, or a target. It cannot tell them apart."},
      {"label": "One campaign planned and run together, compared with how each team worked before, including the extra effort.", "correct": true, "why": "That shows whether the work itself changed, beyond whether people met."},
      {"label": "A glowing quote from the most enthusiastic team member.", "correct": false, "why": "A quote is worth following up, but the work behind it is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration dashboard counts joint account meetings every week. No shared customer yet has a plan written by both sales teams, though a Corvane representative has offered to write one with a Halden colleague. The shared customers buy nothing from Corvane’s flow-control unit, so both teams are allowed to see each other’s prices for them.",
        "opening": "“One sales team, one face to the customer. The joint meetings are full and the new org chart is live.”",
        "firstLine": "“The joint team’s energy is encouraging. I’ve brought the meeting dashboard, and there are account plans here if you want to look.”",
        "takeaway": "Meeting counts and new logos show activity. To see whether the teams work as one, follow one real customer plan and see what changed.",
        "noteTitle": "Activity instead of change",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The account plan folder", "text": "The showcased joint account plan was built for the launch event around an invented customer. The last three plans for shared customers were written separately, in each company’s own system and template. No representative can name a live plan that changed because the teams combined."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Notes behind the dashboard", "text": "The dashboard counts joint meetings held and email signatures showing the new combined logo. A weekly reminder asks every representative to attend one joint meeting. Neither shared plans nor customer results are tracked. The steering deck labels the chart ‘sales integration complete’."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "A Corvane representative", "text": "A Corvane representative says: ‘I go to the joint meeting, then go back to our own system for the real work. I don’t know which Halden contacts I’m allowed to approach yet. I’d write a joint plan for one customer if someone from Halden sat down with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "Full joint meetings prove the sales teams are integrated.", "correct": false, "why": "The dashboard counts attendance and logos. It does not count a single combined plan, and the real work has not changed."},
          {"id": "intent", "label": "Each team is quietly keeping its customers from the other.", "correct": false, "why": "Separate plans can come from unclear contact rules and habit. The evidence shows unchanged work. It shows no decision to hold anything back."},
          {"id": "ceremony", "label": "Visible joint activity is being mistaken for combined work.", "correct": true, "why": "Meetings, logos, and a launch example are being reported as integration, while real plans still follow each company’s old process."}
        ],
        "actions": [
          {"id": "trace", "label": "Write one live joint plan for a shared customer.", "detail": "Pair a Halden and a Corvane representative, and record their time and a sales manager’s review.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The dashboard gets an honest companion", "outcome": "The pair builds one plan for a customer both companies supply. You see where combining helps and where reconciling two price lists eats the time saved. Priya reports one observed result and its limits beside the meeting count.", "lesson": "Follow one real piece of work and check its quality before you call the teams integrated."},
          {"id": "target", "label": "Raise the joint-meeting target.", "detail": "Build the habit first and judge account plans later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The count rises on cue", "outcome": "Attendance climbs by Friday. Account plans still follow each company’s old process, and representatives learn that being seen at meetings is what counts.", "lesson": "A target can push up the number you measure without changing the work."},
          {"id": "survey", "label": "Survey both teams on what joint selling needs.", "detail": "Ask where combining would help and what stops them doing it.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet a result", "outcome": "The survey brings out confusion about customer contacts and the two price lists. It helps you pick a customer to start with, but it does not show the effort, quality, or limits of a real joint plan.", "lesson": "What people tell you can guide where to look. It should not be the only thing you look at."},
          {"id": "cancel", "label": "Stop the joint meetings because nothing has changed.", "detail": "Return each team to its own routine until the systems merge.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You stop a false claim and a real chance", "outcome": "The misleading ‘complete’ label goes. So does the chance to test a real plan with the willing Corvane representative. One small trial would have given you a better basis for the decision.", "lesson": "No evidence yet is not proof that combining can’t help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s count of combined accounts looks small beside other workstreams, and the sponsor wants every shared account in a joint plan by Day 100. Two Halden–Corvane pairs have written joint plans for two shared customers. Aldwick Group, the former parent that sold Corvane, still runs Corvane’s customer system under a transition services agreement until Day 180, and many customer contracts require 60 days’ notice before the account team changes. The trial customers buy nothing from Corvane’s flow-control unit, so both teams are allowed to compare prices for them.",
        "opening": "“Sales is moving carefully. We have joint plans for two customers, and a third is booked.”",
        "firstLine": "“Come in. I know our number looks small beside the others. The account plans are here if you want to look.”",
        "takeaway": "A small number can be an honest one. Check the work behind it and what limits it, then have a new pair repeat the result before you ask for more.",
        "noteTitle": "Early results with real limits",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The account plan folder", "text": "The two pairs show joint plans for shared customers beside each company’s earlier plans. A sales manager rated the joint plans clearer. Their time logs, including reconciling the two price lists, show less total effort. One conflicting discount was caught and removed."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Notes behind the dashboard", "text": "The trial covers two customers whose contracts allow a change of account team. Corvane’s customer records stay in the system Aldwick Group runs until Day 180, and many contracts require 60 days’ notice before the account team changes. A third customer is booked with a new pair."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "A Corvane representative", "text": "A Corvane representative says: ‘It works for these two, once we check the price lists line by line. It wouldn’t work yet where the contract names our team. We want to try another pair before asking everyone to change.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The low count shows Sales is resisting integration.", "correct": false, "why": "The small reach follows from contracts and the transition agreement, and the team can show changed work. A low count alone does not show resistance."},
          {"id": "early", "label": "There is promising evidence, with real limits on how far it extends.", "correct": true, "why": "The before-and-after plans and the time logs show a real but small gain. It still needs repeating beyond two customers."},
          {"id": "scaled", "label": "Two good plans prove every shared account should move now.", "correct": false, "why": "Two customers do not show the result will hold for other pairs, or for contracts that require notice."}
        ],
        "actions": [
          {"id": "mandate", "label": "Move every shared account into joint plans by Day 100.", "detail": "Scale the good result and make the count easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach outruns what you have learned", "outcome": "Pairs draft joint plans for customers whose contracts require notice, and two customers ask why their account team changed without warning. Some pairs spend more time reconciling than they save. The small success is buried under the order.", "lesson": "Don’t turn a narrow result into a rule for everyone before you know it holds elsewhere."},
          {"id": "story", "label": "Celebrate the two joint plans at the all-hands.", "detail": "Share the examples and invite other pairs to volunteer.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows, the next test has no owner", "outcome": "The examples spark interest. Some colleagues assume the approach suits every account, which Priya never claimed. The next step still needs a named pair, a customer, and a way to check it.", "lesson": "Share early wins along with their limits and a clear next test."},
          {"id": "replicate", "label": "Repeat the plan with a new pair and a third customer.", "detail": "Keep quality and total effort in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result starts to travel", "outcome": "A new pair completes the next plan and finds a price-list rule the first pairs took for granted. Priya updates the guide, keeps reconciliation time visible, and builds a stronger case for the next accounts.", "lesson": "Get one more pair to repeat the result before you ask everyone to do it."},
          {"id": "wait", "label": "Wait until the transition agreement ends.", "detail": "Avoid drawing conclusions from two plans.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no plan to learn more", "outcome": "You rightly avoid overclaiming. But nobody owns a next test, so Day 180 arrives with no more evidence than today.", "lesson": "When you are unsure, plan the next test. Waiting alone teaches you nothing."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Day 92 of the Corvane integration",
  "brief": "The elevator opens onto a busy office. Two logos share the reception wall. Phones ring in both companies’ ringtones. Every workstream reports green for Day 100, the board meets this afternoon, and the status reports do not tell you what now runs as one.",
  "goal": "Walk the floor. Listen to people from both companies. Look at the work. Help the teams combine something real without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the integration is going? Halden and Corvane are both here.”",
  "orientationLine": "Visit the offices in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to spot stalled integration, tell a real constraint from an empty explanation, and choose a response that helps both sides."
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
    "firstLine": "“Come in. I was just updating the design date.”",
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
    "firstLine": "“Halden’s side is ready. Come and see where the handover stands.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations, one stamped Halden and one Corvane, and returns unopened. A handover folder sits between the desks. Beside it are the shared folder link, the request history, and the current Brennock shift log.",
    "sensoryAfter": "The capsule is received and opened. A checked combined summary reaches a supervisor, and the handover folder carries the next shift’s name. Both stations display the same completed handover.",
    "objective": "Follow the handover until a real shift can use it.",
    "unlockLine": "“We ran it together. Now both plants agree what works and who takes the next shift.”",
    "mixedLine": "“That may help. I still want both plants looking at the same handover.”",
    "weakLine": "“Another message has gone to the other site. The handover still hasn’t run on a real shift.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A signature line waiting for an integration decision.",
    "ambientLines": [
      "“Is that data cleared for sharing?”",
      "“Leave the packet here. I’ll read it tonight.”",
      "“Does the integration board sign this line?”"
    ],
    "firstLine": "“Come in. The review packet is on the desk.”",
    "sensoryBefore": "A green desk lamp lights a review packet holding both companies’ supplier figures. The stamp comes down, but the final signature line stays empty. A small gate separates the packet from the test workstation. The approved scope and the latest extract are on the desk.",
    "sensoryAfter": "A defined report scope and its agreed checks are clipped to the packet. The approver signs, and the gate opens only toward the test workstation. A separate tray holds future scope changes and anything waiting on the clean team.",
    "objective": "Find a responsible route to one combined report.",
    "unlockLine": "“That’s clear. We can run this report, and we know what would need a new decision.”",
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
    "firstLine": "“Corvane’s distributors take specialist judgment. Ask me what you need.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds Corvane’s method folders, while a second chair faces an unfinished Halden practice sheet. Plans, working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp switches on. A Halden planner reproduces a routine plan at the spare desk, then places an exception card in an expert-review tray. The method stays available after its author leaves the chair.",
    "objective": "Help a colleague reproduce the plan and recognize its limits.",
    "unlockLine": "“Now someone from Halden can run the routine weeks, and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t give us a dependable handover. We need to look at what the planner can actually do.”",
    "lessonVerb": "Make expertise transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "A big map of depots. The dispatcher needs one route.",
    "ambientLines": [
      "“Is the Ashby sheet ready yet?”",
      "“Which customers are on the first route?”",
      "“Can we run the combined route tomorrow?”"
    ],
    "firstLine": "“Come in. The Ashby route sheet is on the table.”",
    "sensoryBefore": "Blueprint pages of all eleven depots extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up Ashby route sheet sits at the edge. A loose input tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the Ashby trial scope in place. One checked route sheet leaves the drafting table for the dispatch desk. The other depots stay on a separate roll, while the dispatchers’ observations are written beside the finished trial.",
    "objective": "Put one combined route into the dispatchers’ hands.",
    "unlockLine": "“We’ve run it on real deliveries. Now the next change has to earn its place.”",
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
    "firstLine": "“Come in. I’ve brought the dashboard, and the account plans are here if you want to look.”",
    "sensoryBefore": "A wall display cycles through joint-meeting totals under the new combined logo. Below it, an ordinary folder of account plans remains closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real joint plan is open beside each company’s earlier version, checking notes, and total effort. The wall display makes room for the observed result and its limits. One unsupported discount stays visibly crossed out.",
    "objective": "Discover what changed for one real shared customer.",
    "unlockLine": "“Now we have work to look at. I’ll report what combining improves, what needs checking, and what we still don’t know.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People notice what we reward here. I’m not sure this tells us whether the work became one.”",
    "lessonVerb": "Follow the actual task"
  }
];

window.OFFICE_FINALE = {
  "title": "The Day-100 review is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard both companies’ updates and seen the work behind them. Return to the table with evidence, including the constraints you chose to respect and the assumptions you had to change.",
  "goal": "Explain what now runs as one, what is still uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see by Day 130 to know the integration is holding?",
  "outcomes": {
    "strong": {
      "title": "The combined company has something to show.",
      "line": "Real work now moves between people from both companies, and they are still willing to tell you what is hard. Take the concrete results to the board, and keep the limits attached."
    },
    "mixed": {
      "title": "Some work combined. Some questions remain.",
      "line": "Your decisions opened some doors, but a few commitments still need evidence or an owner. An honest account of those gaps is worth more than declaring the integration done."
    },
    "weak": {
      "title": "The plan turned greener than the work.",
      "line": "Several obstacles remain, and people on both sides are now less willing to raise them. Look again at the decisions where pressure, activity, or a bigger plan took the place of checking the actual work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to respect a real constraint, whether legal, contractual, or human?",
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
      "thriving": {"title": "The integration becomes real.", "summary": "You made shared work visible and kept enough trust on both sides for the next step. The combined company has a believable way forward."},
      "fragile": {"title": "Movement. With unfinished business.", "summary": "Some work now runs as one, but your interventions left blockers or strained relationships. Your case notes show where a different move would help."},
      "stalled": {"title": "Green on the plan. Two of everything.", "summary": "The status reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the two companies running side by side."}
    },
    "restart": "Try a different integration",
    "restartTitle": "Start another integration?"
  }
};
