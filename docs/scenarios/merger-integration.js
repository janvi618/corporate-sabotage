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
    "takeaway": "A date that keeps moving is a reason to look at the work. Find out what has been written and what the owner of the next piece needs to finish it.",
    "transferQuestion": "The HR integration team has moved the date for its combined payroll calendar twice. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "Which inputs the HR team says it is still waiting on, and from which teams.", "correct": false, "why": "Worth knowing, but a waiting-on list can be weeks out of date. It does not show what has been written or who will write the rest."},
      {"label": "The smallest calendar both payroll teams could review, and who has time to write it.", "correct": true, "why": "This ties something you can check to a person who can realistically produce it."},
      {"label": "Whether a firmer date set by the HR director would help the team keep to it.", "correct": false, "why": "A firmer date adds pressure. It does not tell you whether the work is defined or whether anyone has the time to do it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration plan has shown order entry as green for four weeks. Nobody in either company has seen a combined process draft. Yuki has a side-by-side comparison of both companies’ fourteen steps, and two sessions with a Corvane analyst are booked this week. Yuki’s updates say the design is waiting on a pricing input.",
        "opening": "“Combined order entry is on track for Day 100. We’re just waiting on the pricing input.”",
        "firstLine": "“Come in. I was just updating the design date. We only need the pricing input.”",
        "takeaway": "When an update keeps blaming the same input, ask whether that input is still holding anything up. Old reasons can sit in status notes for weeks after they stop being true.",
        "noteTitle": "The moving date",
        "unlockLine": "“Thursday it is. The Corvane analyst has the draft, and a clerk from each side will mark it up.”",
        "mixedLine": "“That gives us a bit of room. I’m still not sure who is writing the draft.”",
        "weakLine": "“I’ll get the slide done. The draft still has nobody on it.”",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "The design folder", "text": "The folder holds both companies’ order-entry maps and a kickoff deck. The side-by-side comparison of all fourteen steps was finished on Day 58. There is no combined draft, and the workplan names nobody to write one."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "Status history since Day 58", "text": "The design date moved from Day 70 to Day 77, then to ‘after the pricing input’. Pricing confirmed on Day 66 that order entry does not depend on its work. The two half-day sessions with the Corvane analyst stayed booked the whole time."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘I thought the Corvane analyst would draft the combined steps, since she knows their side. She thought I wanted both systems fully mapped first. The sessions are booked this week. We never agreed what a first combined draft should cover. And Pricing told us weeks ago we aren’t waiting on them. That line in the update is old.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The Corvane analyst has too little time this month for design work.", "correct": false, "why": "The brief says two sessions with her are booked this week, and they have stayed booked. The time is there. What is missing is an agreed draft and someone to write it."},
          {"id": "unowned", "label": "Nobody has been asked to write a first combined draft by a set day.", "correct": true, "why": "The comparison is done and the sessions are booked, yet no draft exists and the brief says nobody has seen one. The design folder’s workplan names nobody to write it. From the outside, that looks like a date that keeps moving."},
          {"id": "intent", "label": "The design really is held up until Pricing delivers its input.", "correct": false, "why": "The status history shows Pricing confirmed on Day 66 that order entry does not depend on it, and Yuki says the same in private. The ‘waiting on pricing’ line is out of date."}
        ],
        "actions": [
          {"id": "extend", "label": "Move the design date to Day 100.", "detail": "Keep the full scope and ask for a fuller status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A fuller note, the same gap", "outcome": "Yuki is grateful for the extra time and writes a careful status note. Nobody has yet been asked to write the combined draft. The goodwill stays, and so does the gap.", "lesson": "More time helps only when everyone knows what is being produced and who is producing it."},
          {"id": "escalate", "label": "Flag the slipped date to the integration steering committee.", "detail": "Ask Yuki to explain the delay at Monday’s steering review.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A sharper slide, still no draft", "outcome": "A recovery slide appears within a day. Yuki weighs every word, and the Corvane analyst asks whether she is in trouble. Nobody has been given the combined draft, and your next conversation is more guarded.", "lesson": "Pressure on a status line does not give anyone the work behind it."},
          {"id": "small", "label": "Agree one combined draft, one owner, and Thursday.", "detail": "Use this week’s booked session to write the order-entry steps both teams will review.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "A combined draft leaves the office", "outcome": "Yuki and the Corvane analyst agree to draft order entry only, working from the fourteen-step comparison. The analyst owns it, and Yuki stops waiting for the pricing input. On Thursday, a clerk from each company can mark up something real.", "lesson": "A design with no end date needs a first piece of writing with a name on it. Booked time alone won’t produce one."},
          {"id": "takeover", "label": "Have the integration office write the draft.", "detail": "Show what a combined process looks like, then hand it back to Business Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A tidy draft, borrowed ownership", "outcome": "Your team produces a clean combined draft. It proves the job can be done, but clerks in both companies treat it as the integration office’s document. Nobody owns the next revision unless you hand it back clearly.", "lesson": "Doing a team’s work for them can produce a document without anyone committing to it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The combined order-entry draft is late, with three credit-check steps still open. Two Corvane finance analysts resigned recently, and the one Corvane analyst who knows those steps is now also covering month-end close. Yuki has asked twice for a Halden accountant to cover that analyst’s close work for three hours. The sponsor is asking whether Business Systems is committed to Day 100.",
        "opening": "“Combined order entry will make Day 100. Three steps left, and I’ve asked for a few hours of help.”",
        "firstLine": "“Come in. The draft is most of the way there. I just need Wednesday morning sorted out.”",
        "takeaway": "When someone has asked for the same specific help more than once, check the request. If the need is real and small, give the help before you push on the date.",
        "noteTitle": "A real staffing gap",
        "unlockLine": "“With Wednesday morning covered, she can finish the credit steps. Thank you.”",
        "mixedLine": "“That helps a little. The close work still lands on the same person.”",
        "weakLine": "“I’ve put the date in writing. The three hours still aren’t covered.”",
        "evidence": [
          {"id": "work", "label": "Open the design folder", "icon": "file", "title": "The design folder", "text": "A combined draft covers eleven of the fourteen steps, with a clerk from each company named as reviewer. The last three, credit checks for Corvane accounts, have a checklist and a three-hour estimate. A note says the Corvane analyst who knows them is covering month-end close alone."},
          {"id": "timeline", "label": "Read the status history", "icon": "clock", "title": "Status history since Day 58", "text": "The date moved after the two Corvane finance analysts resigned in the same two weeks. Both booked design sessions went to keeping Corvane’s ledger running through close. Yuki’s last two status notes asked for three protected hours for the analyst, with a Halden accountant covering her close work on Wednesday."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki shows the unfinished steps: ‘Three hours with the Corvane analyst finishes this. Someone has to take her close reconciliations on Wednesday morning. I’ve asked for a Halden accountant to do that in my last two status notes.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The resignations left the one analyst who can finish with no time to do it.", "correct": true, "why": "The draft is nearly complete, and the same request for three hours of cover has been made twice. Every source points to a shortage of time on one person."},
          {"id": "unowned", "label": "Nobody has agreed who will write the last three credit steps.", "correct": false, "why": "Every source names the Corvane analyst as the one who knows those steps, and she has asked for time to write them. The owner is clear. Her time is what is missing."},
          {"id": "withhold", "label": "The credit steps turned out bigger than planned and need rescoping.", "correct": false, "why": "The steps have a checklist and a three-hour estimate, and both Yuki and the analyst say three hours would finish them. The size is known and small."}
        ],
        "actions": [
          {"id": "protect", "label": "Cover the close work for three hours.", "detail": "Lend a Halden accountant for Wednesday morning and keep the existing draft and owner.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Cover turns into a finished draft", "outcome": "With a Halden accountant on the reconciliations, the Corvane analyst writes the credit-check steps. Yuki has both credit teams review them that afternoon, and the combined draft is complete. Yuki tells you it is the first time since the resignations that the analyst has had a morning for design work.", "lesson": "Lending three hours of someone else’s time did more than any amount of chasing the date would have."},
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
      {"label": "Ask both quality leads for a written note of what was sent and when.", "correct": false, "why": "You would get two careful accounts of a disputed story. Opening the checklist itself settles it faster."},
      {"label": "Set a joint audit date and ask both teams to report against it.", "correct": false, "why": "A shared date may help later, but it does not tell you what is missing now."},
      {"label": "Open the sent checklist with one auditor from each company.", "correct": true, "why": "Looking at it together shows whether the blocker is out of date or the checklist really is incomplete or unusable."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both plants report ready for the shared coupling-line handover, but the combined summary has never been run on a real shift. The plant integration tracker lists 23 cross-plant handoffs marked ‘waiting on Corvane’, and the coupling-line handover is one of them. Corvane’s operations team says it shared the handover folder weeks ago.",
        "opening": "“Halden’s side is ready. We can’t move until Corvane sends over its data.”",
        "firstLine": "“Halden’s side is ready. You’ll need to ask Corvane about the data we’re waiting on.”",
        "takeaway": "When a team says it is waiting on another, ask when anyone last checked. A ‘waiting on’ line can be copied forward for weeks after the wait is over.",
        "noteTitle": "The handoff nobody owns",
        "unlockLine": "“Most of those lines were out of date. The ones left all have a Halden name and a date now.”",
        "mixedLine": "“That moves something. I’m not sure the rest of the list has changed.”",
        "weakLine": "“Corvane has sent the same link again. We’re no further on.”",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The shared handover folder", "text": "The shared handover folder opens with a Halden plant login, and Corvane’s current Brennock shift log is inside. Its import history is empty: nobody at Halden has tried to load it. Corvane’s scheduler left a test summary beside it, built from that current log in Halden’s template, and it shows no errors. The tracker printout clipped to it shows the same thing elsewhere: of the 23 items marked ‘waiting on Corvane’, 17 have a closed Corvane request attached, and none of the 23 names a Halden owner."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "Request history, Day 80 to Day 92", "text": "Corvane sent the folder link on Day 83, with a note that its scheduler had run the current log through Halden’s template without errors, and asked Halden to name a supervisor to try it. Halden’s next two updates still read ‘waiting on Corvane data’. Every one of the 23 tracker lines was copied forward unchanged from the Day-80 update, and no new error, request, or test run was logged against any of them."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at the handover station", "text": "Dee says: ‘I carried that line over from the last update. To be honest, I carried all of them over. The cross-plant items came to us as a list from the deal team, and nobody on our side was ever given them.’ She opens the folder while you are talking and loads Corvane’s current log into the template. The summary fills in without an error. ‘We never actually tried loading their log,’ she adds."}
        ],
        "diagnoses": [
          {"id": "corvane", "label": "Corvane shared a folder, but the current shift data is not in it.", "correct": false, "why": "The shared folder holds Corvane’s current shift log, and Dee opens it while you talk. The request history shows Halden never logged anything missing."},
          {"id": "stale", "label": "Old ‘waiting on Corvane’ lines are covering handoffs nobody at Halden owns.", "correct": true, "why": "The data is there, but nobody on Halden’s side was given the next step, and the same line was copied forward on all 23 items. That alone is enough to stall the work."},
          {"id": "intent", "label": "The data arrived, but Corvane’s live log fails in Halden’s template.", "correct": false, "why": "Every source shows the live log running in Halden’s template: Corvane’s scheduler left an error-free test summary in the folder, the request history records the same clean run, and Dee loads it without trouble while you talk."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the missing data to Corvane’s plant director.", "detail": "Ask Corvane to prioritize sending everything Halden says it is waiting on.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong company gets chased", "outcome": "Corvane resends the same working links and closed requests. Both plants spend a morning defending their status. Halden still has no owner for any of the 23 items.", "lesson": "Check whether a dependency still exists before you chase the other company."},
          {"id": "joint", "label": "Go through all 23 items with both plants this week.", "detail": "Sit Dee down with Corvane’s operations lead, close the stale lines, and name a Halden owner and date for each one left.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The list gets shorter and every line gets a name", "outcome": "In one morning, 17 lines turn out to be out of date and are closed. The six real ones each get a Halden owner and a date, and the coupling-line handover goes to a named supervisor for Thursday. The next update has no ‘waiting on Corvane’ lines that nobody has checked.", "lesson": "When the same fault shows up across a whole list, fix the list. One item at a time leaves the rest to drift."},
          {"id": "tracker", "label": "Add an owner column to the integration tracker.", "detail": "Ask each workstream to put a name and date against every item before the next integration meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Names on lines nobody checked", "outcome": "Names appear on all 23 lines by Friday. Nobody checked which items were still open, so several new owners start chasing Corvane for data it has already sent. The tracker looks better and the work has barely moved.", "lesson": "Put a name on a line only after someone has checked the line is still true."},
          {"id": "briefing", "label": "Run the coupling-line handover together on Thursday.", "detail": "Have a named Halden supervisor and a Corvane supervisor open the folder and complete one real summary.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "One handover runs, 22 lines stay the same", "outcome": "The two supervisors complete a summary, and the coupling line finally has a working handover. But the other 22 items still read ‘waiting on Corvane’ with no Halden owner, and next week another of them turns out to be the same story.", "lesson": "A small test fixes the case in front of you. When the same stale line sits on 23 items, one test fixes one of them."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Corvane says its plant data is delivered and has closed the access request. Dee says the combined summary still fails on a live shift log because the two plants record shifts differently. The shift codes decide how Corvane staff’s hours count for overtime pay, and neither company’s integration team will take the issue on. Ines, a Halden supervisor, is booked to run the handover at Thursday’s coupling-line changeover. Both plant directors report to the integration sponsor.",
        "opening": "“Halden’s side is ready. The data came over. It just won’t run on a live shift yet.”",
        "firstLine": "“Halden’s side is ready. Come and see what happens when we load Corvane’s live log.”",
        "takeaway": "A closed request does not prove the work runs. Load the live data yourself before you decide who is holding things up.",
        "noteTitle": "A real handoff mismatch",
        "unlockLine": "“The sponsor gave the shift codes one owner. Ines keeps her Thursday slot.”",
        "mixedLine": "“That keeps us moving this week. The shift codes still need someone to decide them.”",
        "weakLine": "“Ines will load the log again. It will fail the same way.”",
        "evidence": [
          {"id": "work", "label": "Inspect the shared folder", "icon": "file", "title": "The shared handover folder", "text": "The sample summary uses a Brennock log from before the deal. Corvane’s current logs record three eight-hour shifts with letter codes, and Halden’s template expects two twelve-hour shifts, so the import stops with an error. A note from Corvane HR says the letter codes come from its works agreement with plant staff and set overtime pay. Changing how they are recorded touches pay in both companies, so it needs one decision from above both plants."},
          {"id": "timeline", "label": "Follow the request history", "icon": "clock", "title": "Request history, Day 80 to Day 92", "text": "Corvane closed the access request once the sample ran. Halden opened a shift-code issue the same afternoon, with the failing log attached. Halden’s integration team passed it to Corvane as a pay question, and Corvane’s passed it back as a template question. Both plant directors have said it is above their own team. It has had no owner for nine days."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at the handover station", "text": "Dee says: ‘Ines and a Corvane scheduler could map the codes in an hour. But the hours feed Corvane’s overtime pay, and neither of them can sign that off. Neither can I. Someone over both plants has to say who owns it.’ Ines still has Thursday’s slot booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Halden is still citing a blocker Corvane has already cleared.", "correct": false, "why": "Corvane closed the access request, but the import still fails on a current log, and the request history shows the failing log attached. The blocker is live."},
          {"id": "impossible", "label": "The shift codes only need mapping, which two schedulers could do this week.", "correct": false, "why": "The mapping is an hour’s work, but the codes set overtime pay. The brief says neither integration team will take that on, and every source says nobody in either plant can approve it alone."},
          {"id": "interface", "label": "The live log fails, and the fix touches pay that nobody in either plant can approve.", "correct": true, "why": "The old sample runs and the current log fails. Mapping the shifts changes how overtime is counted, so the decision sits above both plant teams."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Halden to the Day-100 date.", "detail": "Treat Corvane’s closed request as proof the data is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same log fails again", "outcome": "Ines reruns the import and gets the same error. Dee stops believing that ‘delivered’ means anything. Pressure on the date does not change the shift codes.", "lesson": "A closed request is not proof that the live process can run."},
          {"id": "manual", "label": "Convert this week’s log by hand.", "detail": "Let both plants practice the summary while the shift codes are worked out.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Useful practice, the real fix still open", "outcome": "A supervisor converts one log by hand and both plants test the summary. The practice is useful, but the conversion has to be redone every shift, and one slip would put wrong hours into overtime pay. Nobody who can settle the shift codes has been asked to.", "lesson": "A workaround is fine for a week if everyone knows its limits and someone still owns the real fix."},
          {"id": "separate", "label": "Pair Ines with a Corvane scheduler to map the shifts.", "detail": "Use the failing log as the test, and have Ines run the result at Thursday’s changeover.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A working map nobody can sign", "outcome": "The pair agrees a mapping in an hour and the saved log runs. Then Corvane HR points out that the mapping changes how overtime is counted, and neither plant can approve that. The summary goes back on hold, and the pair feels their hour was wasted.", "lesson": "A small test with a named owner works when the owner can make the decision. When the fix touches pay in two companies, get someone above both to decide first."},
          {"id": "fix", "label": "Take the shift codes to the integration sponsor.", "detail": "Bring the failing log, explain the overtime question, and ask for one owner across both plants before Thursday.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "One owner for a question between two plants", "outcome": "The sponsor gives the issue to Corvane’s plant director, with Halden’s scheduling lead helping, and asks for a mapping both plants sign by Wednesday. Ines runs the summary at Thursday’s changeover with hours both payrolls accept. Corvane HR asks for a week to tell plant staff about the new codes, so the first two handovers carry a note saying the mapping is provisional.", "lesson": "If nobody in the room can make the decision, bring the evidence to someone who can, and leave with one owner and a date."}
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
    "takeaway": "A useful review names the open risk and who can sign it off. Look at the risk before you decide the review is the obstacle.",
    "transferQuestion": "A combined travel-and-expenses policy has waited six weeks for integration-board sign-off. Which question best separates necessary review from an endless one?",
    "transferOptions": [
      {"label": "Which specific risk is still open, and who can sign it off once it is settled?", "correct": true, "why": "A review that knows when it is finished can protect the company and still let the work go ahead."},
      {"label": "Which board members still have concerns, and what each of them wants to see?", "correct": false, "why": "Worth hearing, but without someone who can sign it off, each answer can raise a new concern and the review keeps going."},
      {"label": "Could the policy go live in one division while the board finishes its review?", "correct": false, "why": "That may suit later, but it assumes the review is unneeded before anyone has looked at what it protects."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "A combined spend report covering 40 suppliers that both companies use has passed a data check and a controls check, both signed by the two companies’ controllers. The invoice data in it was cleared for sharing after closing. Martin has now asked the integration board for a third review, a synergy sign-off.",
        "opening": "“Before we combine anything, I’d like the integration board to give it one more look.”",
        "firstLine": "“Before you take that through, I’ve asked the integration board for a synergy sign-off. The checks so far went well.”",
        "takeaway": "Before you agree to another review, ask what the last one left open. A review that cannot name its question will not know when it has its answer.",
        "noteTitle": "The review that never ends",
        "unlockLine": "“The sponsor has approved this report, so I can close the review today.”",
        "mixedLine": "“That helps, but I still can’t say when this review is finished.”",
        "weakLine": "“I wish I’d heard that from you first. We need to sort out how these decisions get made.”",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The report uses supplier invoices cleared for sharing after closing, held in the approved finance workspace. Both companies’ controllers signed the agreed checklist on Day 74. The new request asks for ‘synergy assurance’ but names no new risk, no evidence, and no point at which it would be done."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record for the report", "text": "After the data check closed, a controls check was added. After that closed, Martin asked the integration board for a synergy sign-off. The request lists no question the first two checks left open. No document says who can give final approval for this one internal report."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m satisfied with the controls we agreed. I’d rather not be the only name on the first combined Finance output. The board should probably be comfortable as well.’ He cannot point to any open risk."}
        ],
        "diagnoses": [
          {"id": "competition", "label": "Some of the invoice data may still be restricted and needs a legal check.", "correct": false, "why": "The brief says the invoice data was cleared for sharing after closing, and both controllers signed the checks. No restricted data is involved."},
          {"id": "closure", "label": "The checks are done, but nobody has been named who can say the review is finished.", "correct": true, "why": "Each finished check has turned into a new one, the new request names no open risk, and no one has the job of saying yes."},
          {"id": "intent", "label": "The synergy figures carry a risk the first two checks did not cover.", "correct": false, "why": "If they did, someone could name it. The review packet says the request names no new risk, the approval record says it raises no open question, and Martin himself cannot point to one."}
        ],
        "actions": [
          {"id": "board", "label": "Bring the full integration board into one review meeting.", "detail": "Add Legal, Procurement, and both controllers to settle it together.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More reassurance, no final say", "outcome": "The board asks sensible questions and books a follow-up. Nobody agreed what would count as finished or who decides, so its reassurance becomes the next gate.", "lesson": "Adding reviewers does not add someone who can make the decision."},
          {"id": "bypass", "label": "Publish the report without the synergy sign-off.", "detail": "Treat the two completed checks as enough and tell Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A report, and a broken working agreement", "outcome": "The report goes out, and Martin hears about it from a Corvane controller. The next meeting is about governance and trust instead of the supplier overlaps the report found. Agreeing who could approve it would have avoided the clash.", "lesson": "When nobody knows who approves, settle that openly. Going around people costs more later."},
          {"id": "close", "label": "Name any remaining risk and the final approver.", "detail": "Use the signed checklist to agree a go-or-stop decision for this one internal report.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "Martin closes the review", "outcome": "Martin confirms no risk is still open. The integration sponsor accepts the signed checklist and approves this report only. Two board members grumble that they were not asked, so you send the board a one-page summary. Any change of scope will start a fresh review.", "lesson": "Once nobody can name an open risk, find the person who can say yes and let the review close."},
          {"id": "deadline", "label": "Give the synergy review a Friday deadline.", "detail": "Ask the board to return comments by the end of the week.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Quicker comments, still no end point", "outcome": "Comments arrive sooner. One raises a fresh question, and another round begins because nobody agreed what evidence would be enough. The deadline cut the waiting but did nothing about why the review keeps reopening.", "lesson": "A deadline speeds up a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The team wants to add Corvane’s flow-control unit, including its supplier contract prices, to a spend report already approved for other suppliers. Martin has raised the new data with Legal. Flow control is held separate under a commitment Halden gave the competition authority. That commitment runs until Day 140, so it still applies after closing, and until then only a small clean team may see the unit’s prices. Legal has said the report can use category totals from the clean team instead.",
        "opening": "“Before the new Corvane data goes in, there’s one thing I need settled. It shouldn’t take long.”",
        "firstLine": "“Come in. There’s one part of the new extract I need handled before this goes through.”",
        "takeaway": "When a review follows a real change in the data, ask the reviewer what would settle it. There is often a version you can run today.",
        "noteTitle": "A real legal restriction",
        "unlockLine": "“That works. Cleared suppliers now, the clean team’s totals when they arrive, and the flow-control prices after Day 140.”",
        "mixedLine": "“Nothing restricted gets out, but we’re waiting longer than we need to.”",
        "weakLine": "“Legal will want to know who opened that file. This has set us back.”",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The new extract includes unit prices from Corvane’s flow-control contracts. Only the clean team may see those prices until Day 140. Martin has marked the columns and suggests using the clean team’s category totals instead."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record for the report", "text": "The approved scope covered suppliers outside the flow-control unit. On Day 88 the team added the full flow-control extract. Legal replied the same day: remove unit prices, have the clean team supply category totals, and the report can go ahead."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m not asking for another board meeting. Run it on the cleared suppliers today, or use the clean team’s totals for flow control. Once that’s recorded, I can close this review.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "The new extract brought in prices that cannot be shared yet, and Legal has offered a way round.", "correct": true, "why": "The sign-off covered the other suppliers. The new data holds prices only the clean team may see until Day 140, and Legal has said category totals will do."},
          {"id": "endless", "label": "Martin has reopened a report that was already approved, with no clear end.", "correct": false, "why": "The check follows a real change: flow-control prices came into the extract. And it has an end, since Legal has said what would let the report go ahead."},
          {"id": "stop", "label": "Legal’s concern now covers the whole report, so the approved part needs checking again.", "correct": false, "why": "The restriction covers one unit’s prices. Legal has said the report can go ahead with category totals, and the suppliers already approved are untouched."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the integration sponsor to overrule Legal.", "detail": "Stress that synergy numbers are due at Day 100.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not lift a legal restriction", "outcome": "The sponsor asks why held-separate prices were in the extract at all. The report stops while Legal checks who has already opened the file.", "lesson": "A real legal limit needs a way to work within it. A more senior voice will not remove it."},
          {"id": "safe", "label": "Run the report on cleared suppliers and clean-team totals.", "detail": "Learn from the combined report now, add the clean team’s totals when they arrive, and leave unit prices until the commitment ends.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The report runs on the cleared suppliers", "outcome": "The team runs the report that afternoon on the suppliers already approved. Martin records the condition for flow-control prices and closes his review that evening. The clean team needs two days to send its category totals, so the first version carries a blank line marked ‘flow-control totals to follow’. Unit prices stay out until the commitment ends on Day 140.", "lesson": "Run the part that is cleared today, and take the restricted part in the form Legal allows until the limit ends."},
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
      {"label": "A Corvane technician recalibrates one rig with the engineer watching, and knows when to call him.", "correct": true, "why": "Doing the job and knowing its limits is what passes the skill on. Documents alone don’t."},
      {"label": "The engineer writes a step-by-step calibration guide and saves it to the shared drive.", "correct": false, "why": "A guide helps, but it may describe the job without letting anyone do it safely or notice when it goes wrong."},
      {"label": "A Corvane technician goes on the rig maker’s two-day calibration course this quarter.", "correct": false, "why": "A course teaches the standard rig. It will not cover the quirks the engineer knows from these older ones, and nobody checks the result on a real rig."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz’s weekly replenishment plans for Corvane’s distributors are accurate, but the combined plan stalls whenever he is away. A Halden planner with eight years of distributor experience wants to learn how his plans are built.",
        "opening": "“Corvane’s distributors buy differently. Our method handles that. There’s no need to bring in more people.”",
        "firstLine": "“Corvane’s distributors take specialist judgment. I have it in hand, but tell me what you need to understand.”",
        "takeaway": "A method only belongs to the combined company when someone else can run it. Have the expert coach a colleague through a real week, then check the result.",
        "noteTitle": "Knowledge in one head",
        "unlockLine": "“She built it herself, and she knows when to call me. I could take a week off now.”",
        "mixedLine": "“She has more to go on. I’d still want to see her build a week herself.”",
        "weakLine": "“Her numbers came out different. I’m not sure she was ready.”",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The planning method folder", "text": "Halden planners can see Tomasz’s finished plans. His distributor seasonality rules, order-cleaning steps, and exception notes sit in a personal workbook. The Halden planner has asked for access twice."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Planning coverage record", "text": "Two combined planning runs were missed while Tomasz was on leave. A knowledge-sharing session on Day 79 turned into a review of last quarter’s results. No Halden planner has built a plan with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Halden planner", "text": "Tomasz says: ‘You have to understand Corvane’s distributors. It’s faster if I run it myself.’ The Halden planner says she has managed similar distributors for years but has never seen how his plan is built."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The combined plan depends on a method only Tomasz has ever run.", "correct": true, "why": "The plans are good, but the brief says the combined plan stalls whenever Tomasz is away. Nobody else has run the method, so nobody can cover for him or question it."},
          {"id": "intent", "label": "The method is available, but Halden planners have not made time to learn it.", "correct": false, "why": "The planner is keen, as the brief says. The method folder shows she has asked for access twice, and she says she has never been shown how a plan is built."},
          {"id": "unqualified", "label": "Corvane’s distributors differ enough that a Halden planner needs months of background first.", "correct": false, "why": "The planner has eight years of distributor experience, as the brief says. What she lacks is access to the method and a real chance to practice."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present the method to both planning teams.", "detail": "Have him walk through the logic behind his plans.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding grows, the dependence stays", "outcome": "Both teams understand the plans better. The next run still needs Tomasz, because nobody else has built a plan or tested what they understood.", "lesson": "Explaining a result does not give anyone else the ability to produce it."},
          {"id": "remove", "label": "Give the next run to the Halden planner.", "detail": "Make independence the goal and ask Tomasz to stand back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The planner guesses at the missing cleaning steps and gets different order quantities. Tomasz takes it as proof that only Corvane people can plan for Corvane distributors. The test made the bottleneck worse.", "lesson": "Give people access and practice first. Then test whether they can work alone."},
          {"id": "copy", "label": "Move Tomasz’s working files to the shared planning drive.", "detail": "Give the Halden planner the same rules and inputs.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "Access opens, the judgment stays hidden", "outcome": "The planner can read the files, which is progress. She still cannot tell which distributor exceptions need judgment. She needs a coached run before anyone can rely on her plans.", "lesson": "Files carry the information. Practice shows the judgment the files leave out."},
          {"id": "pair", "label": "Let the Halden planner build one plan with Tomasz coaching.", "detail": "Have Tomasz explain the exceptions, then let her repeat a known week.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One method, two planners", "outcome": "The planner builds the plan while Tomasz coaches. They write down two unwritten rules, match a known week’s result, and agree when to call him in. It takes two afternoons instead of one, and Tomasz’s own run slips a day. After that, the routine run no longer stops when he is away.", "lesson": "Two slow afternoons of coaching cost less than another missed run while Tomasz is away."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has not yet handed over all of Corvane’s planning method, and the sponsor worries he is protecting Corvane’s territory. A Halden planner is learning it from him and has already planned a standard week on her own. Some Corvane products must be made at a certified plant, and Halden’s Ashby plant is not certified for them yet. Tomasz has booked a paired run on those products for Wednesday.",
        "opening": "“Corvane’s distributors buy differently. The Halden planner is learning fast. There’s one part I want right before I let go.”",
        "firstLine": "“Come in. The routine weeks are nearly ready to hand over. One kind of order still needs care.”",
        "takeaway": "When a handover seems held back, look at what has been shared and what went wrong. A logged problem with a date to fix it is a different thing from knowledge kept back.",
        "noteTitle": "A real certification limit",
        "unlockLine": "“She can take the standard lines now, and she caught the certified order in practice.”",
        "mixedLine": "“That keeps things safe, but she isn’t getting the practice she needs.”",
        "weakLine": "“Some of those orders went to Ashby anyway. We’ll have to clean that up.”",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The planning method folder", "text": "The method, cleaning steps, and a worked example are on the shared drive. The Halden planner reproduced a standard week. One recent case failed: the plan sent a Corvane pressure-valve order to Halden’s Ashby plant, which is not yet certified for those valves. Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Planning coverage record", "text": "Two coached runs took place last week. Tomasz proposed a paired run on certified products on Wednesday, then a handover of standard lines on Friday. Ashby’s certification audit is booked for Day 130. The open issue has an owner and a check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Halden planner", "text": "The Halden planner says: ‘I can plan ordinary distributor weeks now. I can’t yet spot which orders need a certified plant. Tomasz is testing that with me on Wednesday.’ Both want the standard lines handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz has shared the routine method but kept the exceptions to himself.", "correct": false, "why": "The one known exception, certified orders, is logged with an owner and a check, and he has booked Wednesday to teach it. The planner says so too."},
          {"id": "boundary", "label": "Routine planning is handed over, and the certified-product rule still needs testing.", "correct": true, "why": "The planner can already do a standard week. The open question is which orders need a certified plant, and Wednesday’s paired run is set up to test exactly that."},
          {"id": "abandon", "label": "Nothing should be handed over until Ashby’s certification is done.", "correct": false, "why": "Certification only affects certain products. The planner has already handled a standard week, and the plan is to hand over standard lines while the certified ones are tested."}
        ],
        "actions": [
          {"id": "publish", "label": "Roll the method out to every planner this week.", "detail": "Let wide use bring out the remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known limit spreads with the method", "outcome": "Several planners send orders for certified products to Ashby, and the quality gate stops each one. The warning about Ashby got lost in the push to get everyone using the method.", "lesson": "Share a method widely only when its known limits go with it."},
          {"id": "expert", "label": "Keep every combined plan with Tomasz until Ashby is certified.", "detail": "Remove any chance of a certified order going to the wrong plant.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Safety becomes lasting dependence", "outcome": "The certification risk stays contained, but the Halden planner stops practicing standard weeks she can already plan. One limit has become a ban on everything.", "lesson": "Don’t let one exception stop all the practice that is already working."},
          {"id": "bounded", "label": "Check the certified-product rule and hand over standard lines.", "detail": "Use the next paired run to write a rule for which plant takes which order, and test the planner on it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The planner takes the standard lines", "outcome": "The pair writes down which products need a certified plant. The planner takes over standard lines and correctly flags a certified order in a practice run. Tomasz’s rule is now on paper, so any planner in either company can check it.", "lesson": "Let the learner take what she can already do, and test her on the one kind of order she can’t yet spot."},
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
      {"label": "When the extra country is ready and adding it would cost little extra effort.", "correct": false, "why": "Cheap and ready is not the same as needed. Each addition still pushes back the pilot’s first answer."},
      {"label": "When a test shows the first site cannot work without it, and the addition is small.", "correct": true, "why": "Then it is a needed fix that makes the pilot valid. It is not growth for its own sake."},
      {"label": "When the team running the first site agrees it would be a useful addition.", "correct": false, "why": "Useful is a low bar. Ask whether the first site fails without it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed Day-100 goal was one combined delivery route from the Ashby depot, which shares a site with Halden’s Ashby plant. A Halden and a Corvane dispatcher have prepared the route sheet and marked it ready. The latest plan covers all eleven depots of both companies.",
        "opening": "“Integration is flying. Why stop at one depot? We can bring every site together at once.”",
        "firstLine": "“Look at what this could become. There’s one more depot I want to fold in before the dispatchers try it.”",
        "takeaway": "When a plan keeps growing, ask what the first trial needs in order to run. Anything it doesn’t need can go on a list for later.",
        "noteTitle": "The plan that keeps growing",
        "unlockLine": "“We ran it on real deliveries. The loading bays need a rule, and I’d never have found that on paper.”",
        "mixedLine": "“There’s something useful in that. I still haven’t seen a real route run.”",
        "weakLine": "“The launch keeps getting bigger. The dispatchers are still running two routes.”",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The route plan", "text": "The two dispatchers have checked a combined route sheet for Ashby and marked it ready. The newest plan adds all eleven depots, a joint fleet livery, and a combined carrier tender. None of these is needed to run the Ashby route."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Change log for the route plan", "text": "The Ashby trial was moved twice to fold in more depots. Each depot brings its own systems and staff consultation. No test of the Ashby sheet has failed, and there has still been no live combined route."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "Carla and the Ashby dispatcher", "text": "Carla says: ‘Ashby could run tomorrow. But if we launch all eleven together, the Day-100 story is so much stronger.’ The Ashby dispatcher still wants to run the combined route tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The Ashby sheet has a fault that has to be fixed before it can run.", "correct": false, "why": "The brief says both dispatchers marked the sheet ready. The sources mention no failed test, and the Ashby dispatcher wants to run it tomorrow."},
          {"id": "intent", "label": "The dispatchers are not yet confident enough to run the sheet live.", "correct": false, "why": "The brief says the dispatchers prepared the sheet and marked it ready. Each source shows the trial moving for added depots, not for any doubt of theirs."},
          {"id": "expansion", "label": "New additions to the plan keep pushing back a route that is ready.", "correct": true, "why": "The Ashby route could run now. The trial has moved each time more was added, and none of the additions is needed to run it."}
        ],
        "actions": [
          {"id": "first", "label": "Run the Ashby route this week.", "detail": "Park the other depots and use what the first route shows to pick the next one.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One combined route becomes real", "outcome": "The dispatchers run the route and find one missing loading-bay rule, which makes the first day run forty minutes late. Carla now has a real day’s results to plan the next depot from, starting with the loading-bay rule. The wider ideas stay on a list everyone can see.", "lesson": "One real day found a loading-bay problem that all the depot planning had missed."},
          {"id": "vision", "label": "Help Carla turn the eleven-depot plan into a phased proposal.", "detail": "Shape the full plan into a staged case for the steering committee.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger case, still no route", "outcome": "The proposal draws interest at steering and may help future funding. But it is still a plan. Ashby keeps running two separate routes, and every phase rests on guesses that one real route could have checked this week.", "lesson": "A good roadmap is still a plan. It cannot tell you what one real route would."},
          {"id": "freeze", "label": "Freeze the plan at Ashby with no changes allowed.", "detail": "Make the original scope a fixed rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "The route runs, but feedback feels unwelcome", "outcome": "The route runs, but Carla hesitates to raise the dispatchers’ fair point about loading bays. A firm first scope helped. A blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first trial, but leave room for a change the evidence supports."},
          {"id": "all", "label": "Move the trial so all eleven depots launch together.", "detail": "Keep the full scope so Day 100 makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows, the learning waits", "outcome": "New dependencies appear and the Ashby route slips again. Everyone is visibly busy, and no dispatcher can point to a day of work that has changed.", "lesson": "A bigger integration plan is not the same as more work done together."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants to add one field to the Ashby route sheet before the first trial. A test run against last week’s orders missed the contracted delivery hours of four Corvane customers. She has dropped two optional depots from the plan.",
        "opening": "“We’re nearly there. One small change to the route sheet and Ashby is ready to go.”",
        "firstLine": "“Come in. There’s one thing I want on the route sheet before the dispatchers try it.”",
        "takeaway": "Not every change before a trial is the plan growing. Ask whether a test failed without it, and whether the plan got bigger or smaller at the same time.",
        "noteTitle": "A needed correction",
        "unlockLine": "“All four windows met. The dispatchers can run it for real the day after tomorrow.”",
        "mixedLine": "“That gets us part of the way. The contract hours still aren’t on the sheet.”",
        "weakLine": "“Two customers have complained. We should have fixed the sheet first.”",
        "evidence": [
          {"id": "work", "label": "Open the route plan", "icon": "file", "title": "The route plan", "text": "A dispatcher tested the combined route sheet against last week’s actual orders. It missed the delivery windows for four Corvane customers, whose contracts fix receiving hours that Halden’s routing file has no field for. The change is one field. No new depot is involved."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Change log for the route plan", "text": "Carla logged the failed test, dropped two optional depots, and asked for a one-day trial with the contracted windows added. An owner and a pass test are named, and the wider rollout is formally put off."},
          {"id": "conversation", "label": "Ask Carla what must run first", "icon": "chat", "title": "Carla and the Ashby dispatcher", "text": "The dispatcher says: ‘Without the contract windows, we’d arrive at Corvane customers outside their receiving hours.’ Carla proposes testing only those four known misses before deciding anything else."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "The sheet needs one small fix before the first route can work.", "correct": true, "why": "A test found a specific failure tied to customer contracts. The one field fixes it directly, and Carla wants it checked on the same orders."},
          {"id": "expansion", "label": "The new field is one more addition that keeps the trial from starting.", "correct": false, "why": "The field comes from a failed test, and the brief says Carla dropped two optional depots at the same time. The plan is getting smaller."},
          {"id": "failure", "label": "Corvane customers with fixed hours need their own separate route for now.", "correct": false, "why": "The misses come from one missing piece of information, the contracted hours. Each source treats it as a field to add and test. Nothing suggests those customers can’t share a route."}
        ],
        "actions": [
          {"id": "original", "label": "Run the route exactly as first planned.", "detail": "Protect the agreed scope and gather feedback afterward.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A route that breaks contracts", "outcome": "Four Corvane customers receive deliveries outside their contracted hours, and two complain to their account managers. The team learns that you care more about sticking to the plan than about whether the route works.", "lesson": "Don’t protect the plan at the cost of what the plan was for."},
          {"id": "programme", "label": "Launch a program to standardize both companies’ contract terms.", "detail": "Use this discovery to line up delivery terms for every customer.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue outgrows the evidence", "outcome": "Standard terms may be worth having one day. The program puts off the small test that would show whether one added field fixes this route.", "lesson": "A real problem can justify a small change without justifying a much bigger project."},
          {"id": "test", "label": "Test the one added field on the orders that failed.", "detail": "Run it for one day, and count it a pass only if those four Corvane customers get their deliveries on time.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The added field meets all four windows", "outcome": "Rerun on last week’s orders, the revised route sheet meets all four windows, and the dispatchers note what still needs their judgment. The check takes a day, so the live trial starts a day later than Carla hoped.", "lesson": "Make the change the failed test calls for, and check it on those same orders. Keep other ideas for later."},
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
    "takeaway": "Meeting counts and new logos describe activity. Look at one real customer plan to see whether the work has changed and how far the result can go.",
    "transferQuestion": "The combined marketing team reports a new brand guide and 30 joint campaign meetings. What is the strongest next evidence that the teams now work as one?",
    "transferOptions": [
      {"label": "A short survey asking both marketing teams how integrated they now feel.", "correct": false, "why": "People can feel closer after good meetings while the work itself stays the same."},
      {"label": "One campaign planned and run together, compared with how each team worked before.", "correct": true, "why": "That shows whether the work itself changed, beyond whether people met."},
      {"label": "How many of this quarter’s campaigns now carry the new brand guide.", "correct": false, "why": "That shows the guide is used. Each team could still be planning on its own."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The integration dashboard counts joint account meetings every week, and the sponsor’s steering deck for this afternoon’s board calls sales integration complete. No shared customer yet has a plan written by both sales teams. A Corvane representative has offered to write one with a Halden colleague, but the rules on which customer contacts each team may approach are still waiting on the integration sponsor.",
        "opening": "“One sales team, one face to the customer. The joint meetings are full and the new org chart is live.”",
        "firstLine": "“The joint meetings are going well. I’ve brought the dashboard, and there are account plans here if you want to look.”",
        "takeaway": "Meeting counts and new logos show activity. To see whether the work changed, open the plans people actually use with customers.",
        "noteTitle": "Activity instead of change",
        "unlockLine": "“The sponsor has taken ‘complete’ off the deck, and we have the contact rules. Now we can write a real plan.”",
        "mixedLine": "“That gives us something to go on. The board still sees the same chart this afternoon.”",
        "weakLine": "“The numbers went up. I don’t think the work changed.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The account plan folder", "text": "The showcased joint account plan was built for the launch event around an invented customer. The last three plans for shared customers were written separately, in each company’s own system and template. A draft list of customer-contact rules sits at the back, marked ‘for sponsor decision, Day 70’."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Notes behind the dashboard", "text": "The dashboard counts joint meetings held and email signatures showing the new combined logo. The weekly reminder to attend one joint meeting comes from the sponsor’s office. Neither shared plans nor customer results are tracked. The sponsor’s steering deck labels the chart ‘sales integration complete’."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "A Corvane representative", "text": "A Corvane representative says: ‘I go to the joint meeting, then go back to our own system for the real work. I’d write a joint plan for one customer with someone from Halden, but we don’t know which of their contacts we’re allowed to call. Priya has asked the sponsor about the rules twice.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The teams are combining well, and the dashboard just misses the joint plans.", "correct": false, "why": "The brief says no shared customer has a plan written by both teams. The plan folder and the representative both show the real work still done separately."},
          {"id": "intent", "label": "Joint plans can’t be written until the two sales systems are merged.", "correct": false, "why": "A Corvane representative has offered to write one now. What stops the pair is the undecided contact rules, which sit with the sponsor."},
          {"id": "ceremony", "label": "Joint meetings are being reported as integration while the plans stay separate.", "correct": true, "why": "The dashboard counts meetings, and the real plans still follow each company’s old process. Both the ‘complete’ label and the contact rules sit with the sponsor."}
        ],
        "actions": [
          {"id": "trace", "label": "Take the dashboard and the contact rules to the sponsor.", "detail": "Before this afternoon’s board, ask the sponsor to drop the ‘complete’ label and decide which contacts each team may approach.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The board hears what has really changed", "outcome": "The sponsor changes the deck to say the meetings are running and no joint plans exist yet, then signs off the contact rules. The next morning the Corvane representative and a Halden colleague start a plan for a shared customer, knowing whom they may call.", "lesson": "When the misleading label and the missing rule both belong to the sponsor, go to the sponsor. Nobody below can fix either one."},
          {"id": "target", "label": "Raise the joint-meeting target.", "detail": "Build the habit first and judge account plans later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The count rises on cue", "outcome": "Attendance climbs by Friday. Account plans still follow each company’s old process, and representatives learn that being seen at meetings is what counts.", "lesson": "A target can push up the number you measure without changing the work."},
          {"id": "survey", "label": "Pair the Corvane representative with a Halden colleague.", "detail": "Have them write one live plan for a shared customer this week, with a sales manager reviewing it.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "A good start that stops at the rules", "outcome": "The pair starts keenly, but they cannot agree which of the customer’s contacts they may call, so the plan stops halfway. Meanwhile the board hears ‘complete’ this afternoon. The test was sensible, but the decisions it needed sit with the sponsor.", "lesson": "A small test only helps if the people running it are allowed to finish it. Get the missing rule decided first."},
          {"id": "cancel", "label": "Stop the joint meetings because nothing has changed.", "detail": "Return each team to its own routine until the systems merge.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "Fewer meetings, the same label", "outcome": "Representatives get their time back. But the ‘complete’ label stays in the sponsor’s deck, the contact rules are still undecided, and the willing Corvane representative loses her one regular link to Halden colleagues.", "lesson": "No evidence yet is not proof that combining can’t help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s count of combined accounts looks small beside other workstreams, and the sponsor wants every shared account in a joint plan by Day 100. Two Halden–Corvane pairs have written joint plans for two shared customers, and a new pair is booked to start a third on Day 94. Corvane’s customer records still sit in a system run by Aldwick Group, the company that sold Corvane, and are being moved to new servers until Day 104.",
        "opening": "“Sales is moving carefully. We have joint plans for two customers, and a third is booked.”",
        "firstLine": "“Come in. I know our number looks small beside the others. The account plans are here if you want to look.”",
        "takeaway": "When a number looks small beside others, look at the work behind it before you push for more. Two sound results can tell you more than ten rushed ones.",
        "noteTitle": "Early results with real limits",
        "unlockLine": "“We’ll start the third plan the day the move finishes. The first two keep running in the meantime.”",
        "mixedLine": "“That may help. I don’t want the story to get ahead of the work.”",
        "weakLine": "“Customers are getting calls from both of us. We’ll be answering for that.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The account plan folder", "text": "The two pairs show joint plans beside each company’s earlier plans. A sales manager rated the joint plans clearer, and their time logs show less total effort, even after reconciling the two price lists. Neither customer buys flow-control products, so the teams were free to compare prices. Each plan needed the account team changed in Corvane’s customer system before the first call, and all three customers were given the notice their contracts ask for back on Day 30."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Notes behind the dashboard", "text": "Aldwick Group, which sold Corvane, still runs its customer system until Day 180. Aldwick’s notice says no account-team changes will be accepted while Corvane’s records move, from Day 93 to Day 104. A change entered on Day 91 was lost in an early test of the move, and that customer got calls from both companies. The third customer is booked for Day 94."},
          {"id": "conversation", "label": "Talk with a representative", "icon": "chat", "title": "A Corvane representative", "text": "A Corvane representative says: ‘It works for these two. If we start the third on Monday, the account change won’t hold in Aldwick’s system, and the customer hears from both of us. After Day 104 we can do it properly. Waiting until Day 105 costs us almost nothing.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The two joint plans are not yet good enough to spread to more customers.", "correct": false, "why": "The plan folder shows a sales manager rated them clearer and the time logs show less effort, and the representative says they work. The plans are sound."},
          {"id": "early", "label": "The first two results are real, and the records move decides when the next can start.", "correct": true, "why": "Two plans show a real gain. The brief says Corvane’s records are moving until Day 104, and an account change made during the move may not hold."},
          {"id": "scaled", "label": "Two good plans are enough reason to move the other shared accounts now.", "correct": false, "why": "Two customers do not show the result holds for other pairs, and any account change made before Day 104 may be lost in the records move."}
        ],
        "actions": [
          {"id": "mandate", "label": "Move every shared account into joint plans by Day 100.", "detail": "Scale the good result and make the count easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach outruns what you have learned", "outcome": "Pairs enter account changes during the records move and some are lost, so customers get calls from both companies. The small success is buried under the order.", "lesson": "Don’t turn a narrow result into a rule for everyone before you know it holds elsewhere."},
          {"id": "story", "label": "Start the third plan on Day 94 as booked.", "detail": "Keep the new pair and the customer, and check quality and total effort as before.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A sound plan the system loses", "outcome": "The new pair writes a good plan, but the account-team change goes in during the records move and does not hold. The customer gets calls from both companies, and the pair spends two days putting it right. The test was well designed. The timing was wrong.", "lesson": "A small test is only safe if the systems under it can hold the result. Check the dates before you start."},
          {"id": "replicate", "label": "Hold the third plan until the records move ends.", "detail": "Rebook the same pair and customer for Day 105, and show the sponsor the two results as they stand.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Eleven days later, the third plan holds", "outcome": "The sponsor is unhappy that no third plan will be under way by Day 100, but accepts two honest results and a firm date. On Day 105 the account change holds, and the new pair finds a price-list rule the first pairs took for granted. Priya adds it to the guide before the next pair starts.", "lesson": "If a short wait costs little and going ahead now would cause harm, wait. Book the new date so the wait has an end."},
          {"id": "wait", "label": "Pause joint plans until Corvane’s customer system is fully handed over.", "detail": "Avoid drawing any conclusions from two plans.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Safe, and far too long", "outcome": "You avoid the risk from the records move, but the dashboard notes show the full handover is not until Day 180, months after the move ends. Nobody owns a next plan, so Day 180 arrives with no more evidence than today.", "lesson": "A pause should last as long as the reason for it."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Day 92 of the Corvane integration",
  "brief": "The elevator opens onto a busy office. Two logos share the reception wall. Phones ring at desks from both companies. Every workstream reports green for Day 100, the board meets this afternoon, and the status reports do not tell you what now runs as one.",
  "goal": "Walk the floor. Listen to people from both companies. Look at the work. Help the teams combine something real without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the integration is going? Halden and Corvane are both here.”",
  "orientationLine": "Visit the offices in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to tell a real constraint from an empty explanation, and to choose a response that helps both companies."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "The design date has moved, and the combined draft is still on the desk.",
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
    "subtitle": "Both plants say they’re ready, and the handover still sits between them.",
    "ambientLines": [
      "“Corvane says they sent it.”",
      "“Which shift log did you try?”",
      "“The changeover starts in twenty minutes.”"
    ],
    "firstLine": "“Halden’s side is ready. Come and see where the handover stands.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations, one stamped Halden and one Corvane, and returns unopened. A handover folder sits between the desks. Beside it are the shared folder link, the request history, and the current Brennock shift log.",
    "sensoryAfter": "The capsule is received and opened. A checked combined summary reaches a supervisor, and the handover folder carries the next shift’s name. Both stations display the same completed handover.",
    "objective": "Find out what stands between the two plants and a handover a real shift can use.",
    "unlockLine": "“That’s a real next step. Both plants know who owns what comes next.”",
    "mixedLine": "“That may help. I still want both plants looking at the same handover.”",
    "weakLine": "“Another message has gone to the other site. The handover still hasn’t run on a real shift.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "The packet is stamped, and the signature line is still empty.",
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
    "subtitle": "Corvane’s planning method lives here, and there is a second chair at the desk.",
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
    "subtitle": "The Ashby route sheet sits at the edge of the drafting table.",
    "ambientLines": [
      "“Is the Ashby sheet ready yet?”",
      "“Which customers are on the first route?”",
      "“Can we run the combined route tomorrow?”"
    ],
    "firstLine": "“Come in. The Ashby route sheet is on the table.”",
    "sensoryBefore": "Blueprint pages of all eleven depots extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up Ashby route sheet sits at the edge. A loose input tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the Ashby trial scope in place. One checked route sheet leaves the drafting table for the dispatch desk. The other depots stay on a separate roll, while the dispatchers’ observations are written beside the finished trial.",
    "objective": "Put one combined route into the dispatchers’ hands.",
    "unlockLine": "“That’s what the dispatchers needed. We can see what the route does on a real day.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatchers.”",
    "weakLine": "“We’ve settled the plan. I’m not sure we’ve answered the dispatchers’ problem.”",
    "lessonVerb": "Run the first trial"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The meeting counts are on the wall, and the account plans are in a folder below.",
    "ambientLines": [
      "“Is the dashboard updated for the board?”",
      "“That discount needed checking.”",
      "“This customer’s contract names their team.”"
    ],
    "firstLine": "“Come in. I’ve brought the dashboard, and the account plans are here if you want to look.”",
    "sensoryBefore": "A wall display cycles through joint-meeting totals under the new combined logo. Below it, an ordinary folder of account plans remains closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real joint plan is open beside each company’s earlier version, checking notes, and total effort. The wall display makes room for the observed result and its limits. One unsupported discount stays visibly crossed out.",
    "objective": "Discover what changed for one real shared customer.",
    "unlockLine": "“Now we have real work to point to, and I can say plainly what it shows.”",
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
      "line": "Real work now moves between people from both companies, and they are still willing to tell you what is hard. Take the concrete results to the board, and say plainly where they stop."
    },
    "mixed": {
      "title": "Some work combined. Some questions remain.",
      "line": "Your decisions opened some doors, but a few commitments still need evidence or an owner. An honest account of those gaps is worth more than declaring the integration done."
    },
    "weak": {
      "title": "The plan turned greener than the work.",
      "line": "Several obstacles remain, and people on both sides are now less willing to raise them. Look again at the decisions where pressure or a bigger plan took the place of checking the actual work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to respect a real legal, contract, or staffing limit?",
    "What can someone from the other company now do that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One combined work product that people from both companies have used.",
    "A named owner and a realistic next commitment.",
    "An honest note of what the result does not yet show."
  ],
  "replayLine": "Walk the floor again. The same green status may have different evidence behind it.",
  "closingLine": "A combined org chart is easy to display. Combined work leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "merger-integration",
  "title": "Merger integration",
  "introLines": ["Day 92 of the Corvane integration.", "Two companies. Every workstream green.", "So why does everything still run twice?"],
  "boardLine": "Six workstreams need one combined way of working by Day 100.",
  "hook": {
    "from": "From the sponsor · sent 07:42",
    "lines": [
      "Board at four.",
      "Every workstream reports green for Day 100.",
      "Show me one thing the two companies now do the same way. Not the plan."
    ],
    "overheard": [
      "“If anyone asks, we’re green for Day 100.”",
      "“Are we?”",
      "“The plan is. We still do everything twice.”"
    ]
  },
  "link": {
    "from": "yuki",
    "to": "dee",
    "tell": "As you leave, Yuki adds: “If you’re seeing Dee next: the Corvane analyst I work with says their plant shared the handover folder a while ago and closed the request. If the handover still isn’t running, ask Dee what happens when she loads their log.”",
    "ask": "Tell Dee what Yuki heard from Corvane",
    "title": "Dee, hearing it from you",
    "answers": [
      "Dee stops. “Shared already? I’ve been carrying ‘waiting on Corvane’ forward from one update to the next.” She opens the folder and loads their current log. The summary fills in without an error. “We never tried. Nobody on our side was given it to try.”",
      "Dee nods. “The folder is there. Load the live log and it stops: they record three eight-hour shifts with letter codes, and our template expects two twelve-hour ones. There’s an issue open with the failing log attached. The two integration teams have passed it back and forth for nine days.”"
    ]
  },
  "classic": {
    "lede": "Six leaders from two companies, and fourteen weeks to turn a green integration plan into work the combined company actually shares.",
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
      "fragile": {"title": "Some movement, with unfinished business.", "summary": "Some work now runs as one, but your interventions left blockers or strained relationships. Your case notes show where a different move would help."},
      "stalled": {"title": "The plan is green, and everything still runs twice.", "summary": "The status reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the two companies running side by side."}
    },
    "restart": "Try a different integration",
    "restartTitle": "Start another integration?"
  }
};
