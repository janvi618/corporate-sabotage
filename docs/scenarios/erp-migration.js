/* Scenario pack: ERP migration. Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Data Migration Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The slow walk",
    "opening": "“Data cleansing is ninety per cent there. The trial load will follow shortly.”",
    "mission": "Load one cleansed batch of supplier records into the test system.",
    "takeaway": "A percentage that never reaches a file is a signal to look closer. A useful commitment names a batch, an owner, and the hours to produce it.",
    "transferQuestion": "The catalogue team has moved its first printed proof twice. What would most help you decide the next step?",
    "transferOptions": [
      {"label": "How confident the team sounds at the next status meeting.", "correct": false, "why": "Confidence says little about how much is left, what is already done, or who has time to do it."},
      {"label": "The smallest proof someone could check, who owns it, and the hours they actually have.", "correct": true, "why": "This ties a checkable output to a person who can realistically deliver it."},
      {"label": "Whether other teams’ proofs are running later.", "correct": false, "why": "A comparison can raise a flag, but it cannot show what would unblock this particular team."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The programme director has read three “ninety per cent cleansed” updates. Nobody has loaded a single supplier record into the test system.",
        "evidence": [
          {"id": "work", "label": "Open the cleansing folder", "icon": "file", "title": "Rules, but no load file", "text": "The folder holds a field-mapping workbook and a cleansing rulebook. An extract of 4,800 supplier records was pulled two weeks ago. No load file exists, and the cutover plan lists ‘supplier data’ with no named owner for producing one."},
          {"id": "timeline", "label": "Read the cutover log", "icon": "clock", "title": "One trial load, three dates", "text": "The trial load moved from the 3rd to the 10th, then to ‘before mock cutover’. Two half-day cleansing sessions are still booked each week. Every update says ‘ninety per cent’; none says which records are done or what is left."},
          {"id": "conversation", "label": "Have a quiet word with Yuki", "icon": "chat", "title": "Each side waiting on the other", "text": "Yuki says: ‘I assumed the analyst would build the first load file. He was waiting for me to finish rules for every supplier type. The sessions are booked; we just never agreed what a first batch should be.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "Business Systems has no hours left for cleansing.", "correct": false, "why": "Booked sessions and Yuki’s own account point to available time. What is missing is an agreed first output."},
          {"id": "unowned", "label": "The cleansing work has no concrete batch or owner.", "correct": true, "why": "Extracted data and booked time have not become a named, checkable next step. That is a slow-walk pattern, whatever anyone intends."},
          {"id": "intent", "label": "Yuki is quietly trying to derail go-live.", "correct": false, "why": "The evidence shows a task nobody owns. It does not establish any private wish to see the migration fail."}
        ],
        "actions": [
          {"id": "extend", "label": "Move the trial load back a week.", "detail": "Keep all 4,800 records in scope and ask for a fuller status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A longer update, the same empty folder", "outcome": "Yuki is grateful for the room and sends a more detailed note. The analyst still does not know which file is his to build. Goodwill survives, but the missing commitment is untouched.", "lesson": "More time only helps once the output and its owner are clear."},
          {"id": "escalate", "label": "Flag the slipping date red on the steering dashboard.", "detail": "Ask Yuki to explain the delay to the programme board.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A red cell, a careful explanation", "outcome": "Yuki prepares a polished explanation for the board and weighs every word. The first load file is still unassigned, and your next conversation with her is more guarded.", "lesson": "Pressure on the status line does not create ownership of the work beneath it."},
          {"id": "small", "label": "Agree one batch, one owner, and Thursday.", "detail": "Use a booked session to load 200 records a buyer can check.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The first records reach the new system", "outcome": "Yuki and the analyst pick 200 active suppliers from the existing extract. The analyst owns the file; Yuki drops three rare supplier types for now. On Thursday a buyer checks real records in the test system and lists four fixes.", "lesson": "Turn an open-ended percentage into the smallest owned batch someone can check."},
          {"id": "takeover", "label": "Have the central data team cleanse the first batch.", "detail": "Show what a good load file looks like, then hand it back.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A proof of concept, borrowed ownership", "outcome": "The central team loads a clean batch. It proves the file can be built, but Business Systems now sees supplier data as someone else’s job. The next batch has no owner unless you hand it back explicitly.", "lesson": "Doing a team’s work can prove a point without building a repeatable commitment."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The supplier trial load is late, and the programme director is asking whether Business Systems is serious about go-live.",
        "evidence": [
          {"id": "work", "label": "Open the cleansing folder", "icon": "file", "title": "Most records done, one block left", "text": "A named analyst has cleansed 4,350 of the 4,800 records. The last 450 have a written rule set and a three-hour estimate. A note on the file says the analyst is keeping the legacy system’s overnight jobs running after a month-end failure."},
          {"id": "timeline", "label": "Read the cutover log", "icon": "clock", "title": "The booked sessions were taken", "text": "The trial load moved after the legacy invoicing run failed at month-end. Both cleansing sessions that week went to keeping invoices flowing. The analyst asked for a protected three-hour slot and a buyer to check the load on Monday."},
          {"id": "conversation", "label": "Have a quiet word with Yuki", "icon": "chat", "title": "A precise request for cover", "text": "Yuki points to the last 450 records: ‘Three hours finishes these. I need someone to watch the legacy overnight jobs on Wednesday. That cover has been in my last two updates.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A defined task has lost the hours set aside for it.", "correct": true, "why": "The near-finished file, the named analyst, and a repeated request for one specific slot all point to a capacity problem."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the load file.", "correct": false, "why": "The analyst is named, 4,350 records are done, and the remainder is defined. Ownership is not what is missing."},
          {"id": "pressure", "label": "The team needs a harder, non-negotiable date.", "correct": false, "why": "A date does not give back the hours the legacy failure consumed. The evidence points to a resource tradeoff."}
        ],
        "actions": [
          {"id": "protect", "label": "Protect the three-hour slot.", "detail": "Arrange cover for the legacy overnight jobs and keep the same analyst and file.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Three hours become a loaded batch", "outcome": "With the overnight jobs covered, the analyst finishes the last 450 records. A buyer checks the load that afternoon. The team sees that naming a specific obstacle brings help, so the next one is raised sooner.", "lesson": "When a constraint is real and bounded, remove it rather than pressing the person."},
          {"id": "recommit", "label": "Ask Yuki to sign off on a fixed date.", "detail": "Make Monday non-negotiable without arranging any cover.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A signature without the hours", "outcome": "Yuki signs, but the overnight jobs still need watching. The analyst squeezes the cleansing in around failures and rushes the last records. A file arrives, and the team is less willing to ask for help next time.", "lesson": "A forced promise can bury a resource conflict instead of solving it."},
          {"id": "pause", "label": "Pause supplier cleansing until the legacy system settles.", "detail": "Take the pressure off and come back to the load later.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a nearly finished file left waiting", "outcome": "The team is relieved. A file that was 90 per cent real sits idle, though three hours of cover would have finished it. The pause is defensible, but bigger than the obstacle.", "lesson": "Size the intervention to the size of the actual constraint."},
          {"id": "handoff", "label": "Give the last 450 records to another analyst.", "detail": "Let the original analyst stay on the legacy system full time.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "Help arrives, with a briefing attached", "outcome": "A second analyst takes the records but needs the rule set explained, then asks the original analyst to check the result. The load moves forward, more slowly than the requested slot would have allowed.", "lesson": "Reassigning work can help; count the briefing and checking it adds."}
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
    "opening": "“The floor is ready for the new system. We’re just waiting for IT to finish the interface.”",
    "mission": "Post one real shift of production confirmations.",
    "takeaway": "A blocker named in a status report is a claim to check. Look at the current handoff with both sides before deciding who is holding things up.",
    "transferQuestion": "Customer Service says the new returns process is waiting on the warehouse. The warehouse says it sent the new labels last week. What should you do first?",
    "transferOptions": [
      {"label": "Ask the director which team should own the delay.", "correct": false, "why": "That escalates a disputed account before anyone has looked at what was actually sent."},
      {"label": "Give both teams a date to resolve their disagreement.", "correct": false, "why": "A shared date may help later, but it does not reveal what is missing today."},
      {"label": "Process one return with the delivered labels, with someone from each team present.", "correct": true, "why": "A joint check shows whether the blocker is out of date or whether the delivery really falls short."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Operations and the integration team both report “ready”, yet no production confirmation has ever been posted through the new interface.",
        "evidence": [
          {"id": "work", "label": "Inspect the test environment", "icon": "file", "title": "The interface is already there", "text": "The production-confirmation screen opens with Operations’ test login. Yesterday’s shift orders are loaded for practice. The integration ticket was closed eleven days ago, and no Operations user has posted one confirmation."},
          {"id": "timeline", "label": "Trace the integration ticket", "icon": "clock", "title": "The blocker outlived its ticket", "text": "The integration team sent test instructions and asked Operations to name a shift tester. Operations’ next two reports repeated ‘awaiting IT interface.’ No new error or missing item was logged in between."},
          {"id": "conversation", "label": "Ask Dee what the floor is waiting for", "icon": "chat", "title": "A line carried forward", "text": "Dee says: ‘I rolled that blocker over from the previous report. I didn’t know the ticket had closed. We never picked who on the floor would try it.’ She posts a test confirmation while you watch."}
        ],
        "diagnoses": [
          {"id": "it", "label": "The integration team has not delivered the interface.", "correct": false, "why": "A working login and a closed ticket contradict that claim. The report is behind the real state of the work."},
          {"id": "stale", "label": "An out-of-date dependency is hiding a handoff nobody owns.", "correct": true, "why": "The interface exists, but nobody took the next step. That stalls progress without proving anyone is shifting blame on purpose."},
          {"id": "training", "label": "Operations needs full classroom training on the new system first.", "correct": false, "why": "Nothing here shows training is the bottleneck. The immediate gap is a named tester for a screen that already works."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the interface delay to the IT director.", "detail": "Ask for Operations’ interface to be made a priority.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The chase lands on the wrong desk", "outcome": "The integration team resends the same instructions and the closed ticket. Both sides spend the week defending their status. Operations still has no named tester.", "lesson": "Check that a dependency is still real before escalating it."},
          {"id": "joint", "label": "Post a shift’s confirmations together.", "detail": "Sit one person from each team at the test screen and post yesterday’s orders.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Two claims become one tested handoff", "outcome": "The pair confirms the login works, posts a full shift of test confirmations, and names a supervisor to try tomorrow’s shift. The report changes from ‘awaiting IT’ to a named owner and date.", "lesson": "A joint walkthrough turns competing claims into a checked state and an owner."},
          {"id": "tracker", "label": "Start a cross-team dependency register.", "detail": "Ask both teams to fill in owners and dates before next week’s meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "The gap is visible, not yet checked", "outcome": "The register shows the two teams disagree. It takes another meeting to discover the screen works. A good coordination tool has stood in for a five-minute test.", "lesson": "Use coordination tools to support checking, not to postpone it."},
          {"id": "training", "label": "Book a short hands-on session for shift supervisors.", "detail": "Use yesterday’s orders to walk the team through the screen.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Familiar screens, a fuzzy owner", "outcome": "Supervisors learn the screen and one posts a practice order. Unless someone owns the first live shift, the handoff can still drift once the session ends.", "lesson": "Training supports adoption; it does not replace ownership of a real task."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The integration team says the interface is delivered. Dee says it still cannot handle a real shift.",
        "evidence": [
          {"id": "work", "label": "Inspect the test environment", "icon": "file", "title": "Demo orders pass; real ones bounce", "text": "The demonstration orders post cleanly. Real orders from the coating line record output in metres, the new system expects pieces, and every posting is rejected. An Operations tester has saved the rejection message and three failing orders."},
          {"id": "timeline", "label": "Trace the integration ticket", "icon": "clock", "title": "A closed ticket, a different defect", "text": "The integration team closed its ticket once the demo orders posted. Operations raised a separate unit-of-measure defect that afternoon, with the failing orders attached. That defect has no integration owner."},
          {"id": "conversation", "label": "Ask Dee what the floor is waiting for", "icon": "chat", "title": "A specific defect, not a vague no", "text": "Dee says: ‘We ran real orders on Tuesday. These three bounce. Give us a conversion rule or a checked mapping and Ines will post a full coating shift on Thursday.’ Ines has the shift booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Operations is recycling an old excuse.", "correct": false, "why": "A repeatable rejection on today’s orders is evidence of a live blocker, even though the original ticket is closed."},
          {"id": "impossible", "label": "The new system cannot support plant production.", "correct": false, "why": "The evidence points to one unit-of-measure mismatch. It does not show the whole interface is unworkable."},
          {"id": "interface", "label": "The interface meets the demo requirement but not the live one.", "correct": true, "why": "Demo orders post, real coating-line orders fail, and nobody owns the conversion fix."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Operations to the original test date.", "detail": "Treat the closed ticket as proof the interface is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same orders bounce again", "outcome": "Ines posts the coating shift and gets the same rejections. Dee stops treating ‘delivered’ as a word that means anything. The date did not change the unit mismatch.", "lesson": "A closed ticket does not prove a live process can run."},
          {"id": "manual", "label": "Key the coating-line confirmations by hand this week.", "detail": "Let Operations practise the rest of the screen while IT investigates.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Practice continues, the defect waits", "outcome": "Supervisors practise every other line and hand-convert the coating orders. That yields useful feedback, but someone still has to own the conversion before go-live.", "lesson": "A workaround should show its limits and keep the real fix owned."},
          {"id": "rebuild", "label": "Have Operations build its own upload spreadsheet.", "detail": "Cut the plant’s reliance on the integration team.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small defect becomes a side project", "outcome": "Operations starts a spreadsheet upload that someone will have to maintain after go-live. It may add independence later, but it adds a build before trying the small, known fix.", "lesson": "Moving ownership is not always the smallest way to remove an interface constraint."},
          {"id": "fix", "label": "Assign the conversion fix and a real-order test.", "detail": "Pair an integration owner with Ines and use the three failing orders as the acceptance check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready for the coating line", "outcome": "The pair adds a metres-to-pieces conversion and reposts the three saved orders. Ines then posts Thursday’s full coating shift. Both teams agree to use real orders as the acceptance check for the next interface.", "lesson": "Define delivery using the receiving team’s real input and a test both can check."}
        ]
      }
    ]
  },
  {
    "id": "martin",
    "name": "Martin Halloran",
    "role": "Financial Controller",
    "department": "Finance",
    "location": "The Review Room",
    "portrait": "martin",
    "pattern": "Process as a weapon",
    "opening": "“Before we sign the cutover, I’d like one more round of assurance on the balances.”",
    "mission": "Sign off one opening-balance load responsibly.",
    "takeaway": "Useful review names a risk, the evidence that would close it, and who can accept that evidence. Check the risk before deciding the process is the problem.",
    "transferQuestion": "A new travel-expense policy has waited five weeks for HR sign-off. Which question best separates necessary review from endless process?",
    "transferOptions": [
      {"label": "Which specific risk is open, what evidence would close it, and who can accept it?", "correct": true, "why": "A review with a defined closing condition protects the organisation and still lets the work move."},
      {"label": "How many senior leaders already back the new policy?", "correct": false, "why": "Backing is useful context, but it does not settle an open risk or define when the review is done."},
      {"label": "Could we roll the policy out now and review it next quarter?", "correct": false, "why": "That assumes the review protects nothing before you have looked at what it is for."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The mock cutover of opening balances, run in the test system, has passed two reviews. Someone has now asked for a third.",
        "evidence": [
          {"id": "work", "label": "Open the cutover packet", "icon": "file", "title": "The agreed checks are signed", "text": "The mock cutover loaded opening balances into the test system only. The ledger owner and the controls reviewer signed the agreed reconciliation checklist. The new request asks for ‘wider assurance’ but names no new risk, evidence, or end point."},
          {"id": "timeline", "label": "Follow the sign-off trail", "icon": "clock", "title": "Every signature opens another gate", "text": "When the reconciliation check closed, a controls review was added. When that closed, a steering-group review was requested. No document says who can finally approve this test-system mock cutover."},
          {"id": "conversation", "label": "Sit down with Martin", "icon": "chat", "title": "Nobody is allowed to say ‘done’", "text": "Martin says: ‘The reconciliation is sound, as far as I can see. I’d just rather not be the only signature on it. It would help if the steering group were comfortable as well.’ He cannot name another open risk."}
        ],
        "diagnoses": [
          {"id": "exposure", "label": "The mock cutover is putting live ledgers at risk.", "correct": false, "why": "The mock ran in the test system and its reconciliation is signed. No live exposure appears in this evidence."},
          {"id": "closure", "label": "The review has no defined closing authority.", "correct": true, "why": "Completed checks keep turning into new gates, and nobody is empowered to accept completion. That is the visible process problem."},
          {"id": "remove", "label": "Finance reviews are unnecessary for a migration.", "correct": false, "why": "The earlier checks served a purpose. The trouble is a missing finish line, not the existence of review."}
        ],
        "actions": [
          {"id": "committee", "label": "Convene the steering group to settle it.", "detail": "Add Internal Audit, IT, and the programme sponsor to a new review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More comfort, still no final signature", "outcome": "The group asks sensible questions and books a follow-up. Without a closing condition or an accountable approver, its comfort becomes one more gate rather than a decision.", "lesson": "Adding reviewers does not automatically add a decision-maker."},
          {"id": "bypass", "label": "Treat the two signed reviews as enough and move on.", "detail": "Schedule the next mock cutover and tell Martin afterwards.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "The schedule moves, the agreement breaks", "outcome": "The next mock cutover runs, but Martin hears about it second-hand. The following meeting is about governance and trust, not what the mock revealed. A bounded decision would have avoided the clash.", "lesson": "An unclear approval route needs a clear decision, not a surprise bypass."},
          {"id": "close", "label": "Agree the open risk, if any, and who gives final approval.", "detail": "Use the signed checklist to agree a go-or-stop decision for this mock cutover only.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A sign-off that can actually close", "outcome": "Martin confirms no new risk is open. The sponsor accepts the signed checklist and approves this test-system mock only. The live cutover will get its own review; this one can close today.", "lesson": "Bound the decision, name the evidence, and name who can accept it."},
          {"id": "deadline", "label": "Give the steering review a Friday deadline.", "detail": "Ask the wider group to send comments by end of week.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Quicker comments, still no closing rule", "outcome": "Comments arrive on time. One new question opens another round, because nobody agreed what evidence would be enough. The deadline cut the waiting without fixing why the review keeps reopening.", "lesson": "A date speeds up a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The programme now wants to load live opening balances three days before year-end close, instead of waiting for the planned cutover weekend.",
        "evidence": [
          {"id": "work", "label": "Open the cutover packet", "icon": "file", "title": "The new plan crosses an audit line", "text": "The external auditors require a signed account-by-account reconciliation between the legacy and new ledgers before any live posting in a closing period. No such reconciliation exists for the live data. Martin has attached the auditors’ letter and a template."},
          {"id": "timeline", "label": "Follow the sign-off trail", "icon": "clock", "title": "The plan changed after sign-off", "text": "The original approval covered a mock cutover in the test system. On Monday the plan switched to live balances during year-end. Martin replied that afternoon: reconcile the mock data with the auditors’ template, and the live load can be scheduled."},
          {"id": "conversation", "label": "Sit down with Martin", "icon": "chat", "title": "A real requirement, a short route", "text": "Martin says: ‘I don’t want a new committee. Run the auditors’ template on the mock balances this week. Once they accept it, I’ll sign the live load the same day.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A plan change has run into a genuine audit requirement.", "correct": true, "why": "The approval covered a test-system mock. Live posting in a closing period needs a reconciliation the auditors require, and Martin has named the closing step."},
          {"id": "endless", "label": "Martin keeps inventing new sign-off layers.", "correct": false, "why": "This gate follows a material plan change, cites an external requirement, and has a named approver and finite step. That is not an endless review."},
          {"id": "stop", "label": "Finance cannot move to the new system this year.", "correct": false, "why": "The evidence shows a safe route with one defined check. It does not justify abandoning the year’s cutover."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to overrule Finance.", "detail": "Stress how much an early live load would help the go-live date.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not satisfy the auditors", "outcome": "The sponsor asks why the auditors’ letter was not in the plan. The early load stops while the programme rebuilds confidence in how it handles year-end.", "lesson": "A specific, external requirement needs a control or another route, not a louder sponsor."},
          {"id": "safe", "label": "Run the auditors’ template on the mock balances now.", "detail": "Keep learning in the test system; schedule the live load once the reconciliation is accepted.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Progress inside a clear boundary", "outcome": "The team runs the template that afternoon and finds two accounts that need mapping fixes. Martin sends the result to the auditors and books the live load for when they accept it. Controls and progress move together.", "lesson": "A narrower step can keep learning going while a real requirement is met."},
          {"id": "delay", "label": "Postpone all cutover work until after the year-end audit.", "detail": "Avoid any year-end risk, even if go-live slips.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, with more waiting than needed", "outcome": "The audit risk disappears. So do several weeks of reconciliation practice that could have happened on mock data while the auditors reviewed the template.", "lesson": "Separate what can be learned safely now from what truly needs the blocked step."},
          {"id": "policy", "label": "Commission a full redesign of Finance controls for the new system.", "detail": "Settle the rules for every future posting scenario.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthwhile project, an untouched blocker", "outcome": "A controls redesign may help next year. This load already has a defined route, so the new project takes attention without resolving anything that was still open.", "lesson": "Do not turn a bounded risk decision into a larger project unless the evidence calls for it."}
        ]
      }
    ]
  },
  {
    "id": "tomasz",
    "name": "Tomasz Wieczorek",
    "role": "Supply Planning Lead",
    "department": "Supply Planning",
    "location": "The Planning Archive",
    "portrait": "tomasz",
    "pattern": "The expertise game",
    "opening": "“The planning parameters are specialist territory. I’ve got them covered. No need to widen the circle.”",
    "mission": "Get one set of planning parameters reproduced by someone else.",
    "takeaway": "Expertise becomes a team capability when someone else can reproduce the method and knows where it stops working.",
    "transferQuestion": "One maintenance engineer is the only person who can set the inspection intervals for the plant’s presses. Which learning goal would help most?",
    "transferOptions": [
      {"label": "Have a colleague reproduce one interval and explain when the method should not be trusted.", "correct": true, "why": "Reproduction plus judgement about limits transfers capability, not just documents."},
      {"label": "Save the engineer’s slide deck on the shared drive.", "correct": false, "why": "Slides may explain past decisions without letting anyone else reproduce or safely interpret them."},
      {"label": "Leave the engineer out of the next interval review.", "correct": false, "why": "That tests independence by withholding possibly vital knowledge rather than deliberately transferring it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz sends the reorder points and safety stocks that the new system’s planning run needs. Whenever he is away, nothing gets loaded.",
        "evidence": [
          {"id": "work", "label": "Look inside the planning workbook", "icon": "file", "title": "The numbers are shared; the workbook is not", "text": "The team sees the final parameters for 1,200 items. The workbook that produces them, with its override rules and seasonal adjustments, sits on Tomasz’s personal drive. A qualified planner has asked for access twice and not received it."},
          {"id": "timeline", "label": "Check who covered the loads", "icon": "clock", "title": "Two absences, two missed loads", "text": "The last two weekly parameter loads were missed while Tomasz was out. A booked handover session became a walkthrough of last month’s results. No colleague has run the workbook with him beside them."},
          {"id": "conversation", "label": "Ask who else could run it", "icon": "chat", "title": "Speed standing in for shared skill", "text": "Tomasz says: ‘Someone could pick up the routine parts. Honestly, it’s faster if I run it.’ His colleague says she has planned these product families before but has never been shown the workbook itself."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The parameters depend on one person’s unshared method.", "correct": true, "why": "Useful output exists, but no access or coached run has happened. The team cannot produce or challenge the numbers on its own."},
          {"id": "obsolete", "label": "The new system’s planning engine makes Tomasz’s judgement unnecessary.", "correct": false, "why": "The parameters may rest heavily on his judgement. The task is to make it teachable, not to pretend it has no value."},
          {"id": "unqualified", "label": "No colleague has the background to learn the method.", "correct": false, "why": "A planner who knows these product families is available. Access and practice are missing, not ability."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present how he sets the parameters.", "detail": "Have him walk the planning team through his logic.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Better understanding, the same dependence", "outcome": "The team understands the numbers better. The next load still needs Tomasz, because nobody has run the workbook or tested what they learned.", "lesson": "Explaining a result is not the same as handing over the ability to produce it."},
          {"id": "remove", "label": "Give next week’s load to a colleague outright.", "detail": "Make independence the rule and ask Tomasz to stay out of it.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Handed over, but without the method", "outcome": "The colleague guesses at the seasonal adjustments and loads different reorder points. Tomasz treats the mismatch as proof that only he can do it. The test strengthened the bottleneck it was meant to remove.", "lesson": "Test independence after giving access and practice, not instead of them."},
          {"id": "copy", "label": "Move the workbook to the shared planning drive.", "detail": "Give the qualified planner the same file and inputs.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "The file opens; the judgement stays hidden", "outcome": "The planner can read the formulas, which is progress. She still cannot tell which overrides need judgement. A coached run is needed before the numbers are dependable.", "lesson": "Files transfer information; practice uncovers the judgement the files leave out."},
          {"id": "pair", "label": "Let the colleague run the workbook with Tomasz coaching.", "detail": "Have him explain the overrides, then let her reproduce last week’s parameters.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The method gains a second pair of hands", "outcome": "The colleague runs the workbook while Tomasz coaches. They write down two unwritten override rules, match last week’s parameters, and agree when to call him in. The next routine load has real cover.", "lesson": "Turn the expert into a coach, then check that others can reproduce the result and know its limits."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of the planning workbook. The programme director suspects he is guarding his patch.",
        "evidence": [
          {"id": "work", "label": "Look inside the planning workbook", "icon": "file", "title": "The workbook is open—one case still fails", "text": "The workbook, override rules, and a worked example are on the shared drive. A planner reproduced last week’s routine parameters. One case failed: a one-off project order made the new system’s planning run treat a single spike as lasting demand. Tomasz logged it."},
          {"id": "timeline", "label": "Check who covered the loads", "icon": "clock", "title": "A staged handover is in motion", "text": "Two coached runs happened last week. Tomasz proposed a paired run on the project-order case next, then a handover of routine items on Friday. The open case has an owner and a defined check."},
          {"id": "conversation", "label": "Ask who else could run it", "icon": "chat", "title": "The colleague knows exactly what she can’t do yet", "text": "The second planner says: ‘I can do the routine items now. I can’t yet tell when a big project order should be kept out of the history. We’re testing that together on Thursday.’ Both want routine items handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is keeping the workbook from qualified colleagues.", "correct": false, "why": "The workbook is shared and a colleague has reproduced a result. One open exception, not blocked access, explains the remaining limit."},
          {"id": "boundary", "label": "Routine planning is transferring; exception judgement still needs testing.", "correct": true, "why": "Routine parameters reproduce and the failing case is documented. The next learning step is bounded and already owned."},
          {"id": "abandon", "label": "One failed case means the workbook cannot be trusted at all.", "correct": false, "why": "Routine items reproduce correctly. The failure calls for a boundary and an escalation rule, not total rejection."}
        ],
        "actions": [
          {"id": "publish", "label": "Open the workbook to every planner this week.", "detail": "Let wide use surface any remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "The known flaw spreads with the file", "outcome": "Several planners run items with project orders and load inflated reorder points. The logged warning gets lost in the rush to widen use.", "lesson": "Sharing more widely does not help if known limits are not taught and checked."},
          {"id": "expert", "label": "Keep every load with Tomasz until the method is flawless.", "detail": "Remove any chance of a colleague misreading a project order.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution turns into permanent dependence", "outcome": "The known risk is contained, but the colleague stops practising routine items she can already handle. One exception becomes a blanket restriction.", "lesson": "Do not let one exception become a reason to withhold all independent practice."},
          {"id": "bounded", "label": "Test the exception and hand over routine items.", "detail": "Use Thursday’s paired run to write an escalation rule and check her understanding.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest limit", "outcome": "The pair writes down when project orders need expert review. The colleague handles routine items and correctly flags a project order in a practice run. Tomasz’s knowledge becomes a guardrail others can use.", "lesson": "Hand over the routine work and teach when to stop and ask for judgement."},
          {"id": "video", "label": "Record Tomasz walking through the failed case.", "detail": "Give planners something to watch before they run the workbook.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference, still unchecked", "outcome": "The recording explains the problem clearly. You still do not know whether a colleague would spot it in a fresh case. A short applied check would finish the job.", "lesson": "Watching an explanation is weaker evidence of learning than applying it."}
        ]
      }
    ]
  },
  {
    "id": "carla",
    "name": "Carla Benítez",
    "role": "Logistics Lead",
    "department": "Logistics",
    "location": "The Dispatch Studio",
    "portrait": "carla",
    "pattern": "Enthusiastic expansion",
    "opening": "“We’re flying. And while we’re at it, there are a few more things the new system really ought to do.”",
    "mission": "Ship one real order through the new system’s standard flow.",
    "takeaway": "Tell optional customisation apart from a necessary change. Finish a useful test, or make the smallest evidence-backed change that makes it useful.",
    "transferQuestion": "A new customer-survey project keeps adding questions before its first send-out. When is adding another question justified?",
    "transferOptions": [
      {"label": "When a director says it would make the results more strategic.", "correct": false, "why": "Interest alone does not show the extra question is needed to answer the survey’s first purpose."},
      {"label": "When evidence shows the first survey cannot answer its question without it, and the change is small.", "correct": true, "why": "That is a bounded correction to make the test valid, not expansion because more feels better."},
      {"label": "Never; the first questionnaire should be frozen no matter what.", "correct": false, "why": "A frozen scope can preserve a survey that evidence has already shown will be uninformative."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed go-live scope was the standard shipping flow at the main plant. The latest plan includes two more warehouses and five customisations.",
        "evidence": [
          {"id": "work", "label": "Look at the go-live scope board", "icon": "file", "title": "The standard flow already works", "text": "A dispatcher shipped three test orders through the standard flow and marked it usable. The newest scope board adds two warehouses, custom carrier labels, a bespoke dock-booking screen, and three reworked reports. None is needed to ship from the main plant."},
          {"id": "timeline", "label": "Read the change requests", "icon": "clock", "title": "Each addition moves the first live shipment", "text": "The first live shipment was moved twice to include more customisations. Each one needs its own build and test. There has been no live shipment and no explicit decision to stop learning from the original scope."},
          {"id": "conversation", "label": "Ask Carla what go-live really needs", "icon": "chat", "title": "The finish line keeps stepping back", "text": "Carla says: ‘We could ship from the main plant now. But if we bring both warehouses in, go-live will look far more impressive.’ The dispatcher still wants to ship tomorrow’s orders through the standard flow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The standard flow is unusable without the customisations.", "correct": false, "why": "The dispatcher has already found it usable, and none of the additions is needed for the main plant."},
          {"id": "lack", "label": "Logistics has no clear use for the new system.", "correct": false, "why": "A user and a working flow already exist. The problem is postponing that learning for optional extras."},
          {"id": "expansion", "label": "Optional scope keeps displacing the first live shipment.", "correct": true, "why": "The original flow could run now, but each new idea pushes its first real use further away."}
        ],
        "actions": [
          {"id": "first", "label": "Ship tomorrow’s orders through the standard flow.", "detail": "Park the extras and let the first live shipment earn the next change.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One real shipment leaves the dock", "outcome": "The dispatcher ships tomorrow’s orders and finds one field the drivers need on the delivery note. Carla now has evidence for the next change instead of five untested promises. The other ideas stay on a backlog.", "lesson": "Let real use decide which addition deserves attention next."},
          {"id": "vision", "label": "Help Carla turn the extras into a phase-two roadmap.", "detail": "Package the warehouses and customisations as a proposal for the board.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A polished roadmap, no shipments", "outcome": "The roadmap draws interest and may win future funding. The dispatcher still ships from the legacy system, and the plan rests on assumptions a single live shipment could test.", "lesson": "A roadmap can organise ambition; it cannot replace evidence from use."},
          {"id": "ban", "label": "Freeze all scope until after go-live.", "detail": "Make the original scope a hard rule for everyone.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Shipments start; feedback goes quiet", "outcome": "The first shipments run, but Carla hesitates to raise the dispatcher’s fair point about the delivery note. A firm scope helped; a total freeze made learning harder than necessary.", "lesson": "Protect the first test without treating every evidence-backed fix as scope creep."},
          {"id": "all", "label": "Push go-live back to include both warehouses.", "detail": "Keep the full scope so launch day makes a stronger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The scope grows; the first shipment waits", "outcome": "New dependencies appear and the first live shipment moves again. The team looks busy, but the dispatcher still cannot point to a single order shipped through the new system.", "lesson": "A bigger launch plan is not a bigger result."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change to the shipping flow before the first live shipment: the hazardous-goods declaration.",
        "evidence": [
          {"id": "work", "label": "Look at the go-live scope board", "icon": "file", "title": "The flow cannot ship a third of the orders", "text": "A dispatcher ran last week’s orders through the standard flow. It produced no hazardous-goods declaration, which carriers legally require for 31 per cent of Halden’s shipments. The proposed change is one form, not a new feature."},
          {"id": "timeline", "label": "Read the change requests", "icon": "clock", "title": "A single change with a one-day test", "text": "Carla logged the failed run, dropped two optional customisations, and asked for a one-day test of the declaration form. The owner and acceptance check are named; the extra warehouses are explicitly deferred."},
          {"id": "conversation", "label": "Ask Carla what go-live really needs", "icon": "chat", "title": "The user explains why it matters", "text": "The dispatcher says: ‘Without the declaration, the carrier won’t take the pallet.’ Carla proposes testing only four known hazardous orders with the new form before deciding whether to go further."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A bounded change is needed to make the first shipment possible.", "correct": true, "why": "A real user found a specific, legally required gap. The change addresses it directly and has an owner and a finite check."},
          {"id": "expansion", "label": "Carla is adding customisations to avoid going live.", "correct": false, "why": "The evidence shows a required form and a deliberately small test. Optional extras were removed, not multiplied."},
          {"id": "failure", "label": "The failed run proves the standard flow cannot work for Halden.", "correct": false, "why": "The failure points to one missing document. A small test can show whether adding it fixes the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Insist on going live with the standard flow first.", "detail": "Protect the scope and gather feedback after launch.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A go-live the carriers refuse", "outcome": "Hazardous pallets sit on the dock without declarations. The team learns that hitting the original scope matters more to you than whether orders actually ship.", "lesson": "A scope is there to serve the shipment, not the other way round."},
          {"id": "platform", "label": "Launch a full compliance-documents programme.", "detail": "Use this gap to rebuild every shipping document across all sites.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real gap grows faster than the evidence", "outcome": "A broader programme might be worth doing. It delays the small test that would show whether one form fixes this specific problem.", "lesson": "A genuine gap can warrant a narrow fix without warranting a whole new programme."},
          {"id": "test", "label": "Test the declaration form on the four known orders.", "detail": "Keep the one-day limit and use those orders as the acceptance check.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The form proves it was needed", "outcome": "The form prints correct declarations for all four orders. The dispatcher ships a fresh hazardous order the next day and notes what still needs a human check. The plan changed in response to evidence and stayed bounded.", "lesson": "When evidence justifies a scope change, give it one clear question and a point at which to stop."},
          {"id": "manual", "label": "Have the dispatcher fill in declarations by hand.", "detail": "Keep the standard flow and attach paper forms where needed.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A workable bridge with a visible cost", "outcome": "Orders ship, but the dispatcher rekeys details the system already holds for a third of every day’s orders. It is a fair stopgap, if you measure the extra work and keep the form fix owned.", "lesson": "A workaround is only worth what it saves once you subtract what it adds."}
        ]
      }
    ]
  },
  {
    "id": "priya",
    "name": "Priya Raman",
    "role": "Sales Lead",
    "department": "Sales",
    "location": "The Performance Gallery",
    "portrait": "priya",
    "pattern": "Ceremonial adoption",
    "opening": "“Sales is fully on board with the new system. Our readiness numbers are the best in the building.”",
    "mission": "Take one real customer order from quote to confirmation in the new system.",
    "takeaway": "Login numbers describe logins. Follow one real order to see what changed, the hidden effort, the quality, and the limits.",
    "transferQuestion": "The new HR portal shows high logins and glowing comments. What is the strongest next evidence that it is really in use?",
    "transferOptions": [
      {"label": "A higher share of staff logging in every day.", "correct": false, "why": "More logins might mean more value, more friction, or a target. The number cannot tell them apart."},
      {"label": "A before-and-after look at one real request, including rework and accuracy.", "correct": true, "why": "That shows whether the whole task improved, not just that people opened the portal."},
      {"label": "A quote from the portal’s keenest user.", "correct": false, "why": "A quote is a useful lead, but the work itself is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The readiness dashboard shows 96 per cent of Sales “active in the new system”. No live customer order has been entered there yet.",
        "evidence": [
          {"id": "work", "label": "Inspect an order file", "icon": "file", "title": "The showcase order was a training order", "text": "The order shown at the last steering meeting was entered in the training sandbox for an invented customer. The last forty real orders went through the legacy system and a pricing spreadsheet. No representative can name a live order the new system handled."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "A login target shapes the number", "text": "The ‘active’ figure counts anyone who signs in during the week. A Thursday reminder asks every representative to log in before the dashboard refreshes. Orders entered and rework are not tracked; the slide calls the figure ‘go-live readiness’."},
          {"id": "conversation", "label": "Ask a representative how she works", "icon": "chat", "title": "Present on screen, absent from the work", "text": "A representative says: ‘I log in so our number stays green. Real orders still go through the old screens because I don’t trust the new price lists yet. I’d try one if someone checked it with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The 96 per cent figure proves Sales is ready for go-live.", "correct": false, "why": "The figure counts sign-ins, not orders entered or checked. The live work has not moved."},
          {"id": "failure", "label": "The new system has been shown to be unworkable for Sales.", "correct": false, "why": "No real order has been tried with a checker. The evidence shows a measurement and learning gap, not a proven failure."},
          {"id": "ceremony", "label": "Visible logins are being mistaken for changed work.", "correct": true, "why": "Sign-ins and a training order are being presented as readiness, while real orders still go through the legacy system."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live order from quote to confirmation.", "detail": "Include the representative’s checking time and a reviewer’s view of price accuracy.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The dashboard gets an honest companion", "outcome": "A representative enters a real order with a pricing reviewer beside her. You see where the new screens save time and where checking the price list eats it back. Priya reports one observed order and its limits next to the login figure.", "lesson": "Trace the whole task and its quality before claiming readiness."},
          {"id": "target", "label": "Raise the login target to 100 per cent.", "detail": "Build the habit now and judge order quality later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The number obeys", "outcome": "Every representative signs in before Thursday’s refresh. Orders still go through the legacy system, and the team learns that visible activity is what gets rewarded.", "lesson": "A target can raise the measured behaviour without changing the work."},
          {"id": "survey", "label": "Survey Sales on what stops them using the new system.", "detail": "Ask where it helps and what makes them fall back on the old screens.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, no observed order", "outcome": "The survey surfaces doubts about price lists and a confusing discount field. It helps pick a task to examine, but it still does not show the time, accuracy, or checking an actual order needs.", "lesson": "Self-report can point an investigation; it should not be the whole investigation."},
          {"id": "cancel", "label": "Drop Sales from the first go-live wave.", "detail": "Keep Sales on the legacy system and focus on teams with visible results.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "An empty claim ends, and so does a chance", "outcome": "The misleading readiness claim stops. So does the chance to test a real order with the willing representative. One checked order could have informed a better stay-or-go decision.", "lesson": "Tell the absence of evidence apart from evidence that something cannot work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Sales has the lowest readiness score in the building. The programme director wants every representative logging in each week.",
        "evidence": [
          {"id": "work", "label": "Inspect an order file", "icon": "file", "title": "A small parallel run you can inspect", "text": "Two representatives entered eleven real orders in both systems. A pricing reviewer found the new-system orders matched on ten; one discount was wrong and was corrected before confirmation. Their time logs, including checking, show quicker entry on these orders."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Low reach was a deliberate limit", "text": "The parallel run was limited to two representatives and standard-price orders. Priya’s notes say eleven orders do not prove the whole team is ready. A third representative and contract-price orders are scheduled next."},
          {"id": "conversation", "label": "Ask a representative how she works", "icon": "chat", "title": "Helpful in places, and honest about it", "text": "The representative says: ‘It’s quicker for standard orders, once I check the discount. Contract customers are another story. We’d like someone new to try it before the whole team switches over.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The low score shows Sales is resisting the new system.", "correct": false, "why": "Reach was limited on purpose, and the team can show real orders. A low login count alone does not show resistance."},
          {"id": "early", "label": "There is promising order evidence, with limited reach so far.", "correct": true, "why": "Checked parallel orders and checking-inclusive times support a bounded positive result. The small sample still needs repeating."},
          {"id": "scaled", "label": "Eleven good orders prove all of Sales can switch over now.", "correct": false, "why": "Eleven standard orders from two people do not show the result holds for other representatives or contract pricing."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every representative to enter orders in the new system weekly.", "detail": "Scale the early result and make it easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach runs ahead of the evidence", "outcome": "Representatives enter contract-price orders the run never tested. Several spend longer fixing discounts than they save. The careful early result is buried under a mandate that outran it.", "lesson": "Do not turn a narrow result into a broad requirement without testing whether it transfers."},
          {"id": "story", "label": "Showcase the eleven matched orders.", "detail": "Share them at the steering meeting and invite volunteers.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows; the next test needs an owner", "outcome": "The examples spark curiosity. Some colleagues assume the result covers contract pricing too, which Priya never claimed. The next step still needs a named person, order type, and check.", "lesson": "Share early wins with their limits and a concrete next test."},
          {"id": "replicate", "label": "Repeat the parallel run with a new representative.", "detail": "Keep price accuracy and total effort in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The evidence travels further", "outcome": "A new representative runs the next batch and hits a step the first two had stopped noticing. Priya fixes the order guide, keeps the price check explicit, and earns a stronger case for widening the switch.", "lesson": "Widen the evidence before you widen the requirement."},
          {"id": "wait", "label": "Wait for several hundred orders before deciding anything.", "detail": "Avoid reading too much into eleven orders.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no plan to learn", "outcome": "You rightly avoid overclaiming. But without an owned next run, the sample does not grow or become more informative by itself.", "lesson": "Uncertainty is a reason to design the next test, not simply to wait."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Six weeks to go-live",
  "brief": "The lift doors part on a crowded floor. Phones ring; a printer chatters. In six weeks Halden switches off a twenty-year-old system and runs on a new company-wide ERP. Every team reports “on track”. The steering board meets this afternoon, and the green status lines do not tell you what is actually ready.",
  "goal": "Go from team to team. Hear people out. Look at the actual work. Help the teams get genuinely ready without losing their trust.",
  "endQuestion": "When you walk back into the boardroom, what evidence will you carry?",
  "arrivalLine": "“You wanted to see how the migration is going? Everyone’s here.”",
  "orientationLine": "Take the offices in any order you like. Each status update has more than one possible explanation. The files, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to spot stalled readiness, tell a real constraint from an empty explanation, and choose a response that moves the cutover forward."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "Ninety per cent on the calendar. No file on the shelf.",
    "ambientLines": [
      "“Is that the batch for the trial load?”",
      "“I’ve pushed the load date again.”",
      "“The programme office wants another percentage.”"
    ],
    "firstLine": "“Come in. I was just moving the trial-load date. Cleansing is nearly there.”",
    "sensoryBefore": "Beside a ticking desk clock, a brass calendar keeps flipping to a later date. A paper tray slides between the desk and the printer, but no load file reaches the OUT shelf. The supplier extract and the booked sessions are within reach.",
    "sensoryAfter": "One load file rests on the OUT shelf with a named owner and a check date. The brass calendar finally holds its date. A buyer collects the batch, leaving a short handwritten list of fixes for the next one.",
    "objective": "Get one cleansed batch out of this office and into the test system.",
    "unlockLine": "“That’s a real next step. Here’s the batch someone can actually check.”",
    "mixedLine": "“I can move part of this along. Let’s be clear what’s still sitting here.”",
    "weakLine": "“Fine, I’ll write the update. The thing we talked about is still in the way.”",
    "lessonVerb": "Name the batch"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Both sides say ready. One interface still between them.",
    "ambientLines": [
      "“They said the interface went live in test.”",
      "“Which orders did you try?”",
      "“Night shift clocks on in twenty minutes.”"
    ],
    "firstLine": "“The floor’s ready. You’ll want to talk to the integration team about what we’re waiting on.”",
    "sensoryBefore": "A pneumatic capsule shoots between two brass stations and comes back still sealed. Between the desks lies a handover folder. Beside it are the test login, the ticket history, and the current shift’s production orders.",
    "sensoryAfter": "This time the capsule is caught and unsealed. A shift of confirmations posts and reaches a supervisor, and the handover folder carries the next tester’s name. Both stations show the same completed test.",
    "objective": "Follow the handoff until a real shift can post through it.",
    "unlockLine": "“We’ve posted it side by side. Now we both know what works and who takes the next shift.”",
    "mixedLine": "“That might help. I still want both teams looking at the same orders.”",
    "weakLine": "“Another email’s gone out. We still haven’t sorted what happens to the real orders.”",
    "lessonVerb": "Test the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Cutover Review Room",
    "subtitle": "An empty signature line and a growing queue of reviews.",
    "ambientLines": [
      "“Is that approval for the mock or the live load?”",
      "“Leave the reconciliation here. I’ll read it tonight.”",
      "“Who actually signs the cutover line?”"
    ],
    "firstLine": "“Before that goes to the cutover board, I’d like one more look at the balances and controls.”",
    "sensoryBefore": "A green desk lamp lights a review packet. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the cutover workstation; the approved scope and the latest balances lie on the desk.",
    "sensoryAfter": "A defined cutover step and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward that bounded workstation. A separate tray waits for any future change to the plan.",
    "objective": "Find a responsible route to one signed-off load.",
    "unlockLine": "“Good, the limits are clear. We can run this step, and we know what would need a fresh decision.”",
    "mixedLine": "“We’ve moved forward. I still need a clear way to call this review finished.”",
    "weakLine": "“I’m uneasy about how that was decided. We’ll need to agree again how sign-offs work.”",
    "lessonVerb": "Agree when it’s done"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "One workbook that matters. One chair nobody sits in.",
    "ambientLines": [
      "“Is that a normal month or a project order?”",
      "“My reorder point came out different.”",
      "“Can you show me the step before the override?”"
    ],
    "firstLine": "“Those parameters take specialist judgement. I have them in hand, but tell me what you need to see.”",
    "sensoryBefore": "A single reading lamp glows over the archive. Method folders sit behind the closed glass of a cabinet, and an empty second chair faces a half-done practice sheet. Final parameters, working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "The second lamp clicks on. A colleague reproduces a routine set of parameters at the spare desk, then places an exception card in an expert-review tray. The method stays usable after its author leaves the chair.",
    "objective": "Help a colleague reproduce the parameters and recognise their limits.",
    "unlockLine": "“Now someone else can run the routine items—and knows when to call me.”",
    "mixedLine": "“They’ve got more to work with. Let’s watch them handle an item they haven’t seen.”",
    "weakLine": "“That didn’t give us a handover we can rely on. Let’s look at what the colleague can actually do.”",
    "lessonVerb": "Share the method"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The plans keep spreading. The dispatcher still needs one shipment.",
    "ambientLines": [
      "“There’s another warehouse in the margin.”",
      "“Which orders are we shipping first?”",
      "“Can I run tomorrow’s pallets through it?”"
    ],
    "firstLine": "“Look how much more this system could do for us. There’s one more piece to talk through before the dispatcher goes live.”",
    "sensoryBefore": "Blueprint pages spread across a drafting table, slowly covering a small card marked NEXT TRIAL. A dispatcher’s marked-up test shipment sits at the edge. A loose input tab could be a needed correction or one more addition.",
    "sensoryAfter": "A brass clip pins the trial scope down. One checked shipment leaves the drafting table for the dispatch desk. Extra ideas stay on a separate roll, and the dispatcher’s notes are written beside the finished trial.",
    "objective": "Put one real shipment through the new system for the dispatcher.",
    "unlockLine": "“We’ve shipped real orders through it. From here, each new change has to prove itself.”",
    "mixedLine": "“That’s partly helpful. We still need to see what it does at the dock.”",
    "weakLine": "“We’ve decided something about the plan. I’m not sure the dispatcher’s problem is solved.”",
    "lessonVerb": "Ship first, then expand"
  },
  {
    "id": "priya",
    "spaceName": "The Order Room",
    "subtitle": "The wall shows logins. The folder holds the orders.",
    "ambientLines": [
      "“Do you want the dashboard or an actual order?”",
      "“That discount needed checking.”",
      "“Contract customers are priced differently.”"
    ],
    "firstLine": "“Our readiness score is excellent. I’ve brought the dashboard—and the order files are here if you want them.”",
    "sensoryBefore": "A wall display cycles through login totals. Below it, an ordinary folder of customer orders stays closed beside a stopwatch and a reviewer’s pencil. The bright display and the quieter paperwork tell different parts of the story.",
    "sensoryAfter": "A real order lies open beside its legacy-system twin, the pricing checks, and total entry time. The wall display makes room for the observed result and its limits. One wrong discount stays visibly crossed out.",
    "objective": "Discover what changed in one real customer order.",
    "unlockLine": "“Now there’s real work to look at. I’ll report what it improves, what needs checking, and what we don’t know yet.”",
    "mixedLine": "“That’s a useful lead. I don’t want the story to outrun the orders.”",
    "weakLine": "“People notice what we reward. I’m not sure this tells us whether orders got any better.”",
    "lessonVerb": "Follow one real order"
  }
];

window.OFFICE_FINALE = {
  "title": "The go-live board is waiting.",
  "kicker": "Before the go-live decision",
  "brief": "You have heard the status updates and seen the work behind them. Bring evidence back to the table: the real constraints you respected and the assumptions you had to drop.",
  "goal": "Explain what is genuinely ready, what remains uncertain, and the next useful commitment before cutover.",
  "endQuestion": "What would you ask to see next week to know the readiness is real?",
  "outcomes": {
    "strong": {
      "title": "The cutover has something real behind it.",
      "line": "Real records, orders, and shipments have moved through the new system, and the teams still tell you what is hard. Take the results to the board; keep the limits attached."
    },
    "mixed": {
      "title": "Partly ready. Partly hopeful.",
      "line": "Your decisions opened doors, but several commitments still need evidence or an owner. An honest account of those gaps is worth more than a green go-live slide."
    },
    "weak": {
      "title": "The status lines changed more than the work.",
      "line": "Several blockers remain, and some people are now less willing to raise them. Revisit the decisions where pressure, logins, or a bigger scope replaced a check of the real task."
    }
  },
  "reflectionPrompts": [
    "Which file, date, or conversation changed your first impression?",
    "Where was the right move to remove a genuine constraint?",
    "What can another person now do in the new system that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One real record, order, or shipment that another person has used in the new system.",
    "A named owner and a realistic next commitment before cutover.",
    "The checking effort, open risks, and limits of what has been shown."
  ],
  "replayLine": "Take another walk through the office. The same “on track” may have different evidence behind it.",
  "closingLine": "A status line is easy to turn green. Readiness leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "erp-migration",
  "title": "ERP migration",
  "introLines": ["Six weeks to go-live on the new ERP.", "Six teams. Every one “on track”.", "So why is nothing ready?"],
  "boardLine": "Six teams. One new system. Six weeks.",
  "classic": {
    "lede": "Six leaders. One company-wide system. Six weeks to turn “on track” into work that actually runs on it.",
    "resume": "Continue your migration",
    "briefingVoice": "“Every team has signed the readiness plan and reports green each week. The status is excellent. Real work in the new system is harder to find.”",
    "briefingRole": "You’re the migration lead. Before the week-six go-live review, investigate six departments and choose an intervention for each.",
    "hudLabel": "THE MIGRATION",
    "weeks": 6,
    "reviewButton": "Enter the week-six go-live review",
    "reviewEyebrow": "WEEK SIX · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-SIX DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The cutover becomes real.", "summary": "You made genuine readiness visible and kept enough trust for the hard weeks ahead. Go-live has a credible footing."},
      "fragile": {"title": "Movement. With loose ends.", "summary": "Some work moved into the new system, but your interventions left blockers or relationship costs. Your case notes show where a different move would help."},
      "stalled": {"title": "Green status. Little readiness.", "summary": "The status lines stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the migration stuck."}
    },
    "restart": "Try a different migration",
    "restartTitle": "Start another migration?"
  }
};
