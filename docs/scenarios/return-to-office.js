/* Return to office: a fictional, evidence-based scenario pack. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Business Systems Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The slow walk",
    "opening": "“We’re still transitioning. We expect to settle into our anchor days shortly.”",
    "mission": "Hold one in-person working session on real work.",
    "takeaway": "A moving anchor day is a signal to investigate. A useful commitment names a session, a host, and a workable time and room.",
    "transferQuestion": "A laboratory team has postponed its first in-person design review twice. What would best tell you how to get it held?",
    "transferOptions": [
      {"label": "Whether the team sounds positive about the office in the next survey.", "correct": false, "why": "Positive sentiment does not reveal what the review needs, what is already prepared, or whether a room and time exist."},
      {"label": "The smallest useful review, who will host it, and when the participants can actually attend.", "correct": true, "why": "This links a concrete session to a host and a slot that people can realistically keep."},
      {"label": "How its badge numbers compare with other departments.", "correct": false, "why": "A ranking may raise a question, but it says nothing about what this team needs to hold its review."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Three reassuring updates, healthy badge numbers—and Systems has not held one working session in person.",
        "evidence": [
          {"id": "work", "label": "Open the team calendar", "icon": "file", "title": "A charter, but no session", "text": "The shared folder holds a ‘hybrid working charter’ draft and a seating plan. The quarterly release review, the team’s most collaborative task, is still run in a chat thread. No in-person session is booked, and the charter names no host for one."},
          {"id": "timeline", "label": "Read the anchor-day log", "icon": "clock", "title": "One anchor day, three dates", "text": "The anchor day moved from Tuesday to Thursday, then to ‘after quarter close’. The Wednesday project room stayed booked for three weeks and sat empty. Each update says ‘transitioning’; none names a session or an obstacle."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Everyone is waiting for someone else", "text": "Yuki says: ‘I assumed each sub-team lead would choose their day. They thought I’d announce one. The room is free on Wednesday, but we never agreed what we would actually do together.’"}
        ],
        "diagnoses": [
          {"id": "room", "label": "The team has no space to meet in person.", "correct": false, "why": "The project room has been booked and empty for three weeks, and Yuki confirms it is free. The missing piece is an agreed session."},
          {"id": "unowned", "label": "The anchor day has no concrete session or owner.", "correct": true, "why": "Space and time exist, but nobody owns a named working session on real work. That is the slow-walk pattern, whatever lies behind it."},
          {"id": "intent", "label": "Yuki has decided to resist the office policy.", "correct": false, "why": "The evidence shows an unowned commitment. It does not establish a private intention to undermine anything."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the team another month to transition.", "detail": "Keep the charter open and ask for a fuller status update.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A longer charter, the same empty room", "outcome": "Yuki welcomes the extra time and adds a section to the charter. The sub-team leads still do not know who is hosting the first session. You have kept goodwill without fixing the missing commitment.", "lesson": "More time helps only when the session and its host are clear."},
          {"id": "escalate", "label": "Put Systems’ anchor-day record on the executive dashboard.", "detail": "Ask Yuki to explain the slippage at the next leadership meeting.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "More scrutiny, more reporting", "outcome": "A colour-coded attendance slide appears within a day. Yuki weighs every word of her updates. The release review is still happening in a chat thread, and your next conversation is more guarded.", "lesson": "Scrutiny of a status line does not create ownership of the work behind it."},
          {"id": "small", "label": "Agree one session, one host, and Wednesday.", "detail": "Use the booked room to run this quarter’s release review in person.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The first session actually happens", "outcome": "Yuki and a sub-team lead agree to run the release review in the Wednesday room. The lead hosts; Yuki cuts the charter from the agenda. By the afternoon, five people have settled two release conflicts that sat in chat for a fortnight.", "lesson": "Replace an open-ended transition with the smallest useful, owned session."},
          {"id": "takeover", "label": "Have your own team host the first session.", "detail": "Show Systems what a good anchor day looks like, then hand it back.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A good demonstration, borrowed ownership", "outcome": "Your facilitator runs a lively session in the Systems room. It proves the format works, but the team treats it as your event. Next Wednesday has no host unless you explicitly hand the responsibility back.", "lesson": "Running a session for a team can prove the format without creating a repeatable commitment."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The first anchor-day session has slipped, and the sponsor is asking whether Systems is taking the policy seriously.",
        "evidence": [
          {"id": "work", "label": "Open the team calendar", "icon": "file", "title": "A real session, no workable slot", "text": "A named sub-team lead has written the agenda for an in-person release review and confirmed four of five attendees. It needs one two-hour slot in a room for six. A calendar note says the team’s project room was reassigned during the third-floor refit."},
          {"id": "timeline", "label": "Read the anchor-day log", "icon": "clock", "title": "The room and the hour disappeared", "text": "The session moved after the refit closed the third floor. The only room offered was an 8:00 booking, which two colleagues with school drop-offs cannot reach. The lead asked Facilities for a 10:00–12:00 room on Thursday."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "A specific request for a room", "text": "Yuki shows the agenda: ‘We can do this in two hours. I need a room for six on Thursday from ten, so everyone can be there. I asked for that slot in the last two updates.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A defined session has lost a workable room and time.", "correct": true, "why": "The agenda, named host, and repeated request for one slot support a capacity explanation; 8:00 excludes two people for good reason."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the session.", "correct": false, "why": "The lead is named, the agenda exists, and attendees are confirmed. Ownership is already in place."},
          {"id": "pressure", "label": "The team needs a firmer attendance requirement.", "correct": false, "why": "A stricter rule does not create a room or move a school run. The evidence identifies a space and timing tradeoff."}
        ],
        "actions": [
          {"id": "protect", "label": "Secure the Thursday room from ten.", "detail": "Arrange the booking and keep the existing agenda and host.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "A room turns into a result", "outcome": "With the Thursday room confirmed, all five attend, including the two who could not make 8:00. The release review settles three open conflicts by noon. The team sees that naming a specific obstacle brings help, so the next one surfaces sooner.", "lesson": "When the constraint is real and bounded, remove it instead of pressuring the person."},
          {"id": "recommit", "label": "Ask Yuki to commit to the 8:00 booking.", "detail": "Make the session non-negotiable without changing the slot.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A session missing two people", "outcome": "Yuki agrees publicly. Two colleagues dial in from home after the school run, and the room’s screen drops them twice. A session happens on paper, but confidence in raising caregiving conflicts drops.", "lesson": "A forced commitment can hide a real constraint instead of resolving it."},
          {"id": "pause", "label": "Suspend anchor days until the refit ends.", "detail": "Remove the immediate pressure and revisit in six weeks.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a session left unheld", "outcome": "The team appreciates the breathing space. A ready agenda waits six weeks, although one two-hour booking would have been enough to hold it. The pause is reasonable, yet much bigger than the one booking that was missing.", "lesson": "Size the intervention to the obstacle you actually found."},
          {"id": "handoff", "label": "Move the session to the Annex across the yard.", "detail": "Use the larger building’s rooms while the third floor is closed.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A move costs some of the time saved", "outcome": "The Annex has space, but the walk, a borrowed screen and a new badge request eat into the morning. The review moves forward. Arranging it took longer than securing the requested Thursday room.", "lesson": "Relocating work can help, but count the coordination it creates."}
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
    "opening": "“Our side is ready. We can’t start until Facilities sorts out the desks.”",
    "mission": "Run one in-person plant–office handover.",
    "takeaway": "Treat a dependency as a claim to check. Walk the handover with both sides before deciding who is holding it up.",
    "transferQuestion": "The design studio says its office days are waiting on IT. IT says the meeting-room screens were installed last week. What should you do first?",
    "transferOptions": [
      {"label": "Ask the sponsor which department should answer for the delay.", "correct": false, "why": "That escalates a disputed account. The installed screens may already settle the question."},
      {"label": "Set a date by which both departments must stop disagreeing.", "correct": false, "why": "A shared date may help later, but it does not show what is missing today."},
      {"label": "Book one room and test the screens with a person from each team.", "correct": true, "why": "A joint check separates a stale blocker from an installation that does not yet work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both teams say they are ready, yet plant and office engineers have not held one shift handover in person.",
        "evidence": [
          {"id": "work", "label": "Inspect the engineering desk zone", "icon": "file", "title": "The missing desks are already there", "text": "Facilities finished the six-desk zone beside the plant floor, with badge access for office engineers. The current shift log and a handover checklist sit on the first desk. The desk request closed nine days ago, but no engineer has booked a seat."},
          {"id": "timeline", "label": "Follow the Facilities ticket", "icon": "clock", "title": "The request closed; the update didn’t", "text": "Facilities sent the floor plan and asked Operations to name a handover host. The next two Operations updates repeated ‘waiting for Facilities.’ No new fault, missing item, or access problem was logged."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A line carried over from last week", "text": "Dee says: ‘I copied the blocker from an older note. I hadn’t seen that Facilities closed it. We never said which engineer would host the handover.’ She books a desk in the zone while you talk."}
        ],
        "diagnoses": [
          {"id": "facilities", "label": "Facilities has not delivered the desk zone.", "correct": false, "why": "The finished desks, working badge access, and closed ticket contradict that claim. The status line is behind the actual state of the work."},
          {"id": "stale", "label": "A stale dependency claim is masking an unowned handover.", "correct": true, "why": "The space exists, but nobody accepted the next step. That can stall progress without proving deliberate blame-shifting."},
          {"id": "etiquette", "label": "Operations needs a company-wide hybrid etiquette course first.", "correct": false, "why": "Nothing shows that etiquette is the bottleneck. The immediate gap is a named host for a handover the space already supports."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the outstanding desk issue to Facilities.", "detail": "Ask its director to prioritize the Operations desk zone.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "Facilities defends a finished job", "outcome": "Facilities resends the floor plan and the closed ticket. Both teams spend the week defending their status. Operations has still not named a host for the handover.", "lesson": "Confirm that a dependency still exists before escalating it."},
          {"id": "joint", "label": "Run the first handover together.", "detail": "Have one office engineer and one shift supervisor use the zone for a real shift change.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "A loop becomes a handover", "outcome": "The pair badges into the zone, walks the shift log together, and catches a pump-maintenance note that email had missed. A supervisor is named to host Thursday’s handover. The update changes from ‘waiting’ to a named next session.", "lesson": "Walking the work together turns two competing accounts into one checked fact and a named owner."},
          {"id": "tracker", "label": "Start a cross-team dependency log.", "detail": "Ask both teams to record owners and dates before the next meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Better visibility, slower checking", "outcome": "The log exposes the mismatch. It still takes another meeting to confirm the desks are ready. A coordination tool has stood in for a ten-minute walk to the plant floor.", "lesson": "Use coordination tools to support a check, not to postpone it."},
          {"id": "training", "label": "Book a hybrid-working session for Operations.", "detail": "Use the handover checklist to show the team how the desk zone works.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "People learn the space; the host is still unnamed", "outcome": "Engineers learn how to book desks and someone tries the checklist. Unless the next real shift change has a host, the handover can still drift once the session ends.", "lesson": "Orientation can support a change; it does not replace ownership of a real handover."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Facilities says the desk zone is delivered. Dee says it still cannot support a live shift handover.",
        "evidence": [
          {"id": "work", "label": "Inspect the engineering desk zone", "icon": "file", "title": "The zone works by day; the handover is at dawn", "text": "Office engineers can badge into the zone from 7:30. The shift change happens at 6:00, and the door rejects their badges before the building opens. An Operations engineer saved the denied-entry log from Tuesday at 5:50."},
          {"id": "timeline", "label": "Follow the Facilities ticket", "icon": "clock", "title": "Desks delivered; access hours not", "text": "Facilities closed the desk ticket once the zone opened in office hours. Operations raised an early-access request the same day and attached the denied log. That request has no owner in Facilities or Security."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A specific request, not a vague no", "text": "Dee says: ‘Sam tried on Tuesday. Here is the log from the door. Give two engineers access from 5:30 and Sam will host Thursday’s 6:00 handover.’ Sam already has a desk booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Operations is recycling an old excuse.", "correct": false, "why": "A logged access denial at the real handover time is evidence of a live blocker, even though the desk ticket is closed."},
          {"id": "impossible", "label": "In-person handovers cannot work for Operations.", "correct": false, "why": "The evidence identifies a specific access-hours gap. It does not show that handovers in the zone are unworkable."},
          {"id": "interface", "label": "The zone meets the daytime requirement but not the shift-change one.", "correct": true, "why": "Daytime access works, the 6:00 badge fails, and the early-access fix has no owner."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Operations to the original start date.", "detail": "Treat the closed desk ticket as proof that the zone is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The door stays shut at 5:50", "outcome": "Sam badges in again before dawn and is refused again. Dee stops believing that ‘delivered’ means anything. The deadline does not change the door’s access hours.", "lesson": "Delivery is proven at the time and place the work actually happens."},
          {"id": "manual", "label": "Run this week’s handover by phone.", "detail": "Let the teams practise the checklist while Security looks at access.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Some practice, a door still locked", "outcome": "The teams rehearse the checklist over a call and find two gaps in it. That is useful, but someone must still own the early-access change before the handover can happen in the zone every week.", "lesson": "Make a stopgap’s limits visible, and keep the real fix with a named owner."},
          {"id": "rebuild", "label": "Ask Operations to set up its own desks inside the plant.", "detail": "Avoid relying on Facilities by moving the handover onto the floor.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A door problem becomes a fit-out project", "outcome": "Operations starts clearing a storeroom and needs power, network, and safety sign-off. You may gain independence later, but you have added a fit-out before trying the small known fix.", "lesson": "Changing ownership is not always the smallest way to remove an access constraint."},
          {"id": "fix", "label": "Assign the early-access change and a live test.", "detail": "Pair a Security owner with Sam and use the 5:50 badge attempt as the acceptance check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready at 6:00", "outcome": "Security extends access for two engineers from 5:30, and Sam badges in successfully the next morning. Thursday’s handover runs at the desks with the shift log open. Both teams agree to test future changes at the hour the work happens.", "lesson": "Define ‘delivered’ by the receiving team’s real conditions and a check you can repeat."}
        ]
      }
    ]
  },
  {
    "id": "martin",
    "name": "Martin Halloran",
    "role": "Finance Lead",
    "department": "Finance",
    "location": "The Review Room",
    "portrait": "martin",
    "pattern": "Process as a weapon",
    "opening": "“Before we approve this pattern, I’d like one more review for consistency.”",
    "mission": "Settle one team’s working pattern responsibly.",
    "takeaway": "Useful review names a concern, the evidence that would settle it, and who can accept that evidence. Check the concern before deciding the process is the problem.",
    "transferQuestion": "A warehouse team’s request for staggered start times has waited five weeks for sign-off. Which question best separates necessary review from an endless one?",
    "transferOptions": [
      {"label": "What specific concern is still open, what would settle it, and who can accept that?", "correct": true, "why": "A review with a defined closing condition protects the organization and still lets the decision happen."},
      {"label": "How many managers have already said they support the request?", "correct": false, "why": "Support is useful context, but it neither settles an open concern nor defines when the review ends."},
      {"label": "Can the team start the new times now and finish the review later?", "correct": false, "why": "That assumes the review is pointless before you have checked what it is protecting."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "A Finance analyst team’s request to move its office days to Tuesday–Thursday has passed two reviews. Now a third review is on the table.",
        "evidence": [
          {"id": "work", "label": "Read the request file", "icon": "file", "title": "Every listed check is signed", "text": "The request keeps three office days and full cover for month-end. The team manager and the HR policy reviewer both signed the agreed checklist. The new request asks for ‘cross-divisional consistency’ but names no new concern, evidence, or end point."},
          {"id": "timeline", "label": "Trace the sign-offs", "icon": "clock", "title": "Each signature opens a new gate", "text": "After the HR check closed, a cover-rota check was added. After that closed, a divisional panel was proposed. No document names who can finally approve this one team’s pattern."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "No one will call it settled", "text": "Martin says: ‘I’m comfortable with the checks. I’m less comfortable being the one who sets a precedent. Perhaps the divisional panel should be comfortable too.’ He cannot name an open concern."}
        ],
        "diagnoses": [
          {"id": "breach", "label": "The pattern breaks the three-day policy.", "correct": false, "why": "The request keeps three office days and month-end cover, and both checks confirm it. No breach appears in this evidence."},
          {"id": "closure", "label": "Nobody is authorized to close the review.", "correct": true, "why": "Completed checks keep turning into new gates, and nobody is named to accept completion. That is the process problem you can actually see."},
          {"id": "remove", "label": "Working-pattern requests need no review at all.", "correct": false, "why": "The earlier checks protected cover and policy. What is missing is a finish line, not the review itself."}
        ],
        "actions": [
          {"id": "committee", "label": "Convene the divisional panel to settle it.", "detail": "Add HR, Facilities, and the sponsor to a new review meeting.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Wider agreement, still no decider", "outcome": "The panel asks sensible questions and books a follow-up. Without a closing condition or one accountable approver, its comfort becomes another gate rather than a decision.", "lesson": "Adding reviewers does not automatically add a decision-maker."},
          {"id": "bypass", "label": "Let the team switch days without another approval.", "detail": "Treat the two completed checks as enough and tell Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A new rota, a damaged agreement", "outcome": "The team moves to Tuesday–Thursday, but Martin hears about it from the rota. The next conversation is about governance and trust rather than how the team is working together. Naming one approver could have avoided the clash entirely.", "lesson": "An unclear approval route needs a clear decision, not a surprise workaround."},
          {"id": "close", "label": "Name any remaining concern and the final approver.", "detail": "Use the signed checklist to agree a clear yes or no for this one team.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with an end", "outcome": "Martin confirms there is no new concern. The division head accepts the signed checklist and approves this team’s pattern only. A request from another team will get its own review; this one can now close.", "lesson": "Say what is being decided, what evidence is enough, and who accepts it."},
          {"id": "deadline", "label": "Give the panel a deadline.", "detail": "Ask the panel to return every comment by Friday.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Faster comments, no closing rule", "outcome": "Comments arrive sooner. A new question opens another round because nobody agreed what evidence would be enough. The deadline cut the waiting without explaining why the review keeps reopening.", "lesson": "A date speeds up a decision only when someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The analyst team has resubmitted its approved pattern with notes on each person’s circumstances, and Martin has paused it.",
        "evidence": [
          {"id": "work", "label": "Read the request file", "icon": "file", "title": "The new form carries private details", "text": "The revised spreadsheet lists each analyst’s reason for their chosen days, including two health-related adjustments. A team approval form is not the route for that information. Martin has hidden the column and proposed approving the team pattern without it."},
          {"id": "timeline", "label": "Trace the sign-offs", "icon": "clock", "title": "The file changed after approval", "text": "The original review approved a team-level pattern. Yesterday the manager resubmitted it with individual notes attached. The reviewer replied the same day: remove the personal notes, send adjustments through HR’s confidential route, and the team pattern can proceed."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "A clear concern and a clear route", "text": "Martin says: ‘I’m not asking for a panel. Approve the team pattern today, and let HR agree the two individual adjustments privately. I can close this once the personal notes are off the form.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "The revised file added private details that need another route.", "correct": true, "why": "The approval covered a team pattern. The new file contains private health information, and the reviewer has given a concrete closing condition."},
          {"id": "endless", "label": "Martin keeps adding approval gates.", "correct": false, "why": "This pause follows a material change to the file and has a named approver and a finite fix. That differs from an endless review."},
          {"id": "stop", "label": "Nothing can be approved until each case is settled.", "correct": false, "why": "The evidence supports approving the team pattern now. Individual adjustments have their own confidential route."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to approve the file as submitted.", "detail": "Stress how important it is to show the policy working in Finance.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not make the notes private", "outcome": "The sponsor asks why health details were circulating on a team form. The approval stops while HR contacts the two analysts and the team rebuilds confidence in how personal information is handled.", "lesson": "A genuine, specific risk needs the right route, not a louder sponsor."},
          {"id": "safe", "label": "Approve the team pattern without the personal notes.", "detail": "Start the new days now; HR settles the two adjustments confidentially.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Progress within a clear boundary", "outcome": "The team starts its Tuesday–Thursday pattern that week. Martin records the closing condition, and HR meets the two analysts privately to agree their adjustments. Nobody’s circumstances appear on a shared form again.", "lesson": "A narrower approval lets work proceed while a sensitive matter takes its proper route."},
          {"id": "delay", "label": "Hold the whole pattern until both adjustments are agreed.", "detail": "Keep everything in one decision, even if it takes longer.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Careful, but more waiting than needed", "outcome": "The private details are protected. The whole team also waits on two individual conversations that never needed to block the team pattern, and the two analysts feel their situations are holding everyone up.", "lesson": "Separate what can be decided now from what genuinely needs the slower route."},
          {"id": "policy", "label": "Review every flexible-working form company-wide.", "detail": "Clarify what every future request should and should not include.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A sensible project, a stalled team", "outcome": "Clearer forms may help later. This request already has a specific approved route, so the new project absorbs attention without resolving anything still undefined here.", "lesson": "Do not turn a bounded decision into a larger programme unless the evidence demands it."}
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
    "opening": "“Which of our sessions need people in the room is a judgment call. I have it in hand.”",
    "mission": "Make one week’s in-person plan reproducible.",
    "takeaway": "Judgment becomes a team capability when others can apply the criteria and recognize where they stop working.",
    "transferQuestion": "Only the head of quality decides which inspections need a second person on site. What should the learning aim be?",
    "transferOptions": [
      {"label": "Have a deputy make next week’s call and explain when the usual criteria don’t apply.", "correct": true, "why": "Applying the judgment and knowing its limits transfers a capability, not just a document."},
      {"label": "Circulate the head of quality’s slide deck on inspection standards.", "correct": false, "why": "A deck can explain past decisions without enabling anyone to make the next one safely."},
      {"label": "Leave the head of quality out of next week’s decision.", "correct": false, "why": "That tests independence by withholding possibly essential knowledge instead of passing it on."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz picks each Monday’s in-person sessions. When he is away, the office days lose their point.",
        "evidence": [
          {"id": "work", "label": "Inspect the planning criteria", "icon": "file", "title": "The schedule is shared; the reasoning is not", "text": "The team sees a weekly list of in-person sessions. The criteria behind it—which forecasts need a whiteboard, which suppliers join, which reviews work remotely—sit in Tomasz’s private notes. A senior planner has asked to see them twice."},
          {"id": "timeline", "label": "Check the cover record", "icon": "clock", "title": "Two absences, two wasted office days", "text": "During Tomasz’s last two absences, no list was issued and the team came in with nothing scheduled together. A planned walkthrough of his criteria became a review of last quarter’s results. No colleague has drafted a week’s plan with him."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "A bottleneck that looks like efficiency", "text": "Tomasz says: ‘They could pick up the obvious ones. It’s quicker if I just decide.’ The senior planner says she already runs half these sessions but has never seen how the list is chosen."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The team’s office days depend on one person’s unshared criteria.", "correct": true, "why": "A useful plan exists, but access and a coached attempt have not happened. The team cannot plan or question its own office days."},
          {"id": "obsolete", "label": "The policy makes his judgment unnecessary: meet in person.", "correct": false, "why": "Some sessions plainly work better remotely. The task is to make his judgment teachable, not pretend it has no value."},
          {"id": "unqualified", "label": "No colleague has the experience to make the call.", "correct": false, "why": "A senior planner who already runs these sessions is available. Access and practice, not demonstrated inability, are missing."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present his approach to the team.", "detail": "Have him talk through how he chooses the in-person sessions.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Clearer reasoning, the same single decider", "outcome": "The team understands last month’s choices better. Next Monday’s list still waits for Tomasz because nobody has drafted one or tested their own reading of the criteria.", "lesson": "Explaining a decision is not the same as transferring the ability to make it."},
          {"id": "remove", "label": "Hand next week’s list to a colleague at once.", "detail": "Make independence the requirement and ask Tomasz to step back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the criteria", "outcome": "The planner guesses, books a supplier review in the office at an hour the supplier cannot join, and the session collapses. Tomasz sees it as proof that only he can decide. The test strengthened the bottleneck you meant to remove.", "lesson": "Test independence after sharing the method and practising it, not instead."},
          {"id": "copy", "label": "Move Tomasz’s notes into the shared folder.", "detail": "Give the senior planner the same criteria he uses.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "The notes open; the judgment stays tacit", "outcome": "The planner can read the notes, which is progress. She still cannot tell which rules are firm and which depend on context. A coached week is needed before her plan is dependable.", "lesson": "Notes transfer information; practice reveals the judgment the notes leave out."},
          {"id": "pair", "label": "Let the planner draft next week’s list with Tomasz coaching.", "detail": "Have him explain the exceptions, then let her reproduce last week’s plan.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Judgment starts multiplying", "outcome": "The planner drafts the list while Tomasz questions each choice. They write down two unspoken rules, reproduce last week’s plan, and agree when to ask him. The next office week has a real second decider.", "lesson": "Turn the expert into a coach, then check that someone else can reproduce the call and knows its limits."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back from handing over the weekly in-person plan. The sponsor worries that he is guarding his territory.",
        "evidence": [
          {"id": "work", "label": "Inspect the planning criteria", "icon": "file", "title": "The criteria are open—and one case fails", "text": "The criteria and two worked weeks are in the shared folder. The senior planner reproduced a standard week. Her plan failed on a supplier-review week: the key collaborators sit seven hours ahead, so a 10:00 office session missed them. Tomasz logged the case."},
          {"id": "timeline", "label": "Check the cover record", "icon": "clock", "title": "The handover is happening in stages", "text": "Two coached planning weeks took place this month. Tomasz proposed one more paired week on the supplier case, then handing over standard weeks on Friday. The open case has an owner and a defined test."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "The planner knows what she can’t yet do", "text": "The senior planner says: ‘I can plan ordinary weeks. I can’t yet tell when the people we need are in another time zone and the session should move. Tomasz is testing that with me on Thursday.’ Both want standard weeks handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is withholding the criteria from qualified colleagues.", "correct": false, "why": "The criteria are shared and a colleague has reproduced a week. A specific unresolved case, not denied access, explains the remaining limit."},
          {"id": "boundary", "label": "Routine planning is transferring; the time-zone exception needs validation.", "correct": true, "why": "The standard week works and the failed case is documented. What remains to learn is narrow and already has an owner."},
          {"id": "abandon", "label": "One failed week shows the team cannot plan without him.", "correct": false, "why": "A standard week has been reproduced. The failure calls for a rule on when to check, not a return to total dependence."}
        ],
        "actions": [
          {"id": "publish", "label": "Let every planner set in-person sessions this week.", "detail": "Use broad participation to find the remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known exception spreads with the criteria", "outcome": "Several planners book office sessions for supplier reviews at hours their overseas colleagues cannot join. The logged warning was lost in the rush to share the decision.", "lesson": "Sharing more widely helps only when known limits are taught along with the method."},
          {"id": "expert", "label": "Keep the weekly plan with Tomasz until it is perfect.", "detail": "Avoid any risk of a mis-scheduled supplier review.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution becomes permanent dependence", "outcome": "The known risk stays contained, but the planner stops practising standard weeks she can already handle. One exception becomes a blanket restriction.", "lesson": "Do not let one exception justify withholding all independent practice."},
          {"id": "bounded", "label": "Validate the time-zone case and hand over standard weeks.", "detail": "Use Thursday’s paired week to write a rule for overseas collaborators and check it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with a clear limit", "outcome": "The pair writes a rule: when key collaborators are overseas, move the session to the overlap hour or run it remotely. The planner handles standard weeks and correctly flags a supplier week in practice. Tomasz’s judgment becomes a guardrail rather than a bottleneck.", "lesson": "Hand over the routine work and teach when to stop and ask."},
          {"id": "video", "label": "Record Tomasz explaining the failed week.", "detail": "Give planners a reference to watch before they schedule sessions.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A clear explanation, untested in use", "outcome": "The recording makes the issue clear. You still don’t know whether a colleague will spot it in a fresh week. One short practice week would finish the handover.", "lesson": "Watching an explanation is weaker evidence of learning than applying it."}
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
    "opening": "“The energy is brilliant. We’ve got ideas that would make the whole office worth coming back to.”",
    "mission": "Get dispatchers and route planners working side by side.",
    "takeaway": "Separate optional expansion from a needed change. Run the useful test, or make the smallest evidence-backed change that makes it useful.",
    "transferQuestion": "A lab’s plan for its shared office days keeps adding events and fit-out work. When is one more addition justified before the first day?",
    "transferOptions": [
      {"label": "When a senior leader says it would make the office feel more inspiring.", "correct": false, "why": "Enthusiasm from above does not show that the addition is needed for the first shared day to work."},
      {"label": "When evidence shows the first day cannot achieve its purpose without it, and the change is bounded.", "correct": true, "why": "That is a defined correction to make the test useful, not expansion because more might be better."},
      {"label": "Never; the original plan must stay fixed whatever happens.", "correct": false, "why": "A rigid plan can protect a test that evidence has already shown will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed fix was one shared bench for dispatchers and planners two days a week. The plan now has seven workstreams.",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The bench is ready to use", "text": "Dispatchers and planners sat together once at the shared bench and solved two route clashes in an hour; a dispatcher marked it useful. The newest board adds a lounge refit, Friday socials, a wellness week, and a branded campaign. None is needed to use the bench."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Every good idea moves the first day", "text": "The first regular bench day was moved twice to wait for new furniture and a relaunch event. Each addition brings its own suppliers and approvals. No regular day has run, and nobody decided to stop learning from the bench."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "The value is always one addition away", "text": "Carla says: ‘They could use the bench now. But if we wait for the lounge, the relaunch will feel like a real moment.’ The dispatcher still wants to sit with the planners on Tuesday."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The bench cannot work without the wider programme.", "correct": false, "why": "Dispatchers have already found it useful, and none of the additions are prerequisites for using it."},
          {"id": "lack", "label": "The team has no reason to share an office.", "correct": false, "why": "A clear collaboration need and willing participants already exist. The problem is postponing that work for optional additions."},
          {"id": "expansion", "label": "Optional scope is repeatedly displacing the first useful change.", "correct": true, "why": "The bench can be used now, but each new idea pushes its first regular day further out."}
        ],
        "actions": [
          {"id": "first", "label": "Start the bench days on Tuesday.", "detail": "Park the programme and let the bench earn the next addition.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One useful change becomes real", "outcome": "Dispatchers and planners share the bench and settle the week’s routing clashes face to face. They also find one gap: the planners’ load board can’t be seen from the far end. Carla now has evidence for her next change, and the other ideas stay on a backlog.", "lesson": "Let real use decide which addition deserves attention next."},
          {"id": "vision", "label": "Help Carla turn the programme into a compelling proposal.", "detail": "Phase the seven workstreams into a polished leadership pitch.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger pitch, still no shared day", "outcome": "The proposal attracts interest and may win budget later. Dispatchers and planners still sit on separate floors, and the pitch rests on assumptions that a single bench day could test.", "lesson": "A roadmap organizes ambition but cannot stand in for evidence from real use."},
          {"id": "ban", "label": "Freeze every change until the bench is running.", "detail": "Make the original plan a non-negotiable rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Movement returns; feedback feels unwelcome", "outcome": "The bench days start, but Carla hesitates to raise the dispatchers’ fair point about the load board. A firm first step helped; a blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first step without treating every evidence-backed fix as scope creep."},
          {"id": "all", "label": "Wait and launch the full programme together.", "detail": "Keep everything so the relaunch makes a stronger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The relaunch grows; the bench waits", "outcome": "New suppliers and approvals appear, and the first bench day moves again. The team is visibly busy, yet no dispatcher has spent a full day beside a planner.", "lesson": "A bigger plan is not the same as a better week of work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change before the regular bench days start: a dispatch radio line at the shared bench.",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The bench misses the calls it should catch", "text": "On the trial day, dispatchers at the shared bench missed four driver delay calls because the carrier radio console stays on the dispatch floor. The proposed change is one radio extension at the bench, not a new workstream."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "One addition, one day’s test", "text": "Carla logged the missed calls, dropped the lounge and socials from the plan, and requested a one-day test with an approved radio extension. The owner and pass condition are named; the wider programme is explicitly deferred."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "The dispatcher says why this matters", "text": "The dispatcher says: ‘If I can’t hear the drivers at the bench, I miss the delays I’m there to solve with the planners.’ Carla proposes one trial day with the extension, checked against every delay call, before deciding."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A bounded change is needed to make the bench usable.", "correct": true, "why": "A dispatcher found a specific failure. The proposed change addresses it directly and has an owner and a finite check."},
          {"id": "expansion", "label": "Carla is adding extras to avoid starting.", "correct": false, "why": "The evidence shows a needed link and a deliberately small test. Optional extras have been cut, not added."},
          {"id": "failure", "label": "The missed calls prove that sitting together doesn’t work for dispatch.", "correct": false, "why": "The failure identifies a missing connection. A one-day test can show whether supplying it fixes the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Start the bench days exactly as planned.", "detail": "Protect the scope and collect feedback once the days are running.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A shared bench that misses the point", "outcome": "Dispatchers sit with planners but keep running back to the radio console. Delay calls still slip through. The team learns that sticking to the plan matters more to you than whether the day helps.", "lesson": "Do not protect the plan at the cost of the purpose it serves."},
          {"id": "platform", "label": "Commission a full dispatch-floor redesign.", "detail": "Use this discovery to rethink the whole floor around collaboration.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real problem grows faster than the evidence", "outcome": "A redesign might be worthwhile. It also postpones the one-day test that would show whether a radio extension solves this specific problem.", "lesson": "A real constraint justifies a narrow fix, not automatically a large project."},
          {"id": "test", "label": "Test the radio extension against every delay call.", "detail": "Keep the one-day limit and use the day’s driver calls as the pass condition.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The extension proves its worth", "outcome": "With the extension at the bench, dispatchers catch every delay call and settle three reroutes with planners on the spot. The next day repeats the result, and the dispatcher notes what still needs the main console. The plan changed in response to evidence and stayed bounded.", "lesson": "An evidence-backed change should answer a specific question and have a stopping point."},
          {"id": "manual", "label": "Have a runner relay radio calls to the bench.", "detail": "Keep the current set-up and note how often calls are relayed.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A workable bridge with a visible cost", "outcome": "Dispatchers can stay at the bench, but someone spends the day walking between floors with messages. It is a reasonable short bridge, provided you count that effort and keep the extension owned.", "lesson": "Count the effort a workaround adds before crediting the effort it saves."}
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
    "opening": "“Attendance is excellent. The office days are really part of our rhythm now.”",
    "mission": "Improve one real account review through time together.",
    "takeaway": "Attendance figures describe attendance. Follow one real piece of work to see what changed, what it cost, and where it helps.",
    "transferQuestion": "A customer-service team posts top badge numbers and upbeat survey scores. What is the strongest next evidence that its office days help?",
    "transferOptions": [
      {"label": "A higher share of the team badging in every day.", "correct": false, "why": "More swipes may reflect more value, more commuting, or a target. They cannot tell those apart."},
      {"label": "A before-and-after comparison of one real task, including travel time and the quality of the result.", "correct": true, "why": "That shows whether the work improved, not merely that people were in the building."},
      {"label": "A quote from the team member who most enjoys the office.", "correct": false, "why": "A quote is a useful lead to follow up, but the work itself is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The badge chart rises every week. Priya’s team has not yet shown one account plan that improved because people worked on it together in person.",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "The showcase never reached real accounts", "text": "The showcased ‘collaboration day’ was a team lunch built around a fictional practice account. The last three real renewal plans were assembled over chat, each person on video from a separate desk. No one can point to a plan that changed because the team was together."},
          {"id": "timeline", "label": "Read the badge-chart notes", "icon": "clock", "title": "A swipe target shapes the chart", "text": "The reported metric counts badge swipes. A weekly reminder asks everyone to badge in three times before Friday. Neither joint work nor its results are recorded; the steering deck labels the chart ‘collaboration delivered’."},
          {"id": "conversation", "label": "Ask a sales representative", "icon": "chat", "title": "Present in the building, not yet in the work", "text": "A representative says: ‘I come in for the count, then sit on calls with headphones all day. I still build renewal plans alone. I’d try one with the account team in a room if we set the time aside.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The badge trend proves the office days are improving collaboration.", "correct": false, "why": "The chart counts swipes, not joint work or better plans. The real renewal work has not changed."},
          {"id": "failure", "label": "Office days are proven useless for Sales.", "correct": false, "why": "No real account has yet been worked on together in a room. The evidence shows a measurement and practice gap, not a verdict."},
          {"id": "ceremony", "label": "Visible attendance is being mistaken for changed work.", "correct": true, "why": "Swipes and a staged lunch are presented as collaboration, while real plans still follow the old solo routine."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live renewal plan worked on together.", "detail": "Count everyone’s time, including travel, and have a reviewer judge the plan.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The chart gets an honest footnote", "outcome": "Three colleagues build a renewal plan together in a room, with a reviewer. You see where it helps—two pricing conflicts settled in minutes—and where one person’s commute outweighed the gain. Priya reports one observed result and its limits alongside the swipes.", "lesson": "Trace the whole task and its quality before claiming a collaboration outcome."},
          {"id": "target", "label": "Raise the attendance target to four days.", "detail": "Build the habit first and judge the effect on account work later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The metric rises on command", "outcome": "More swipes appear by Friday. Renewal plans still follow the old routine, and representatives learn that being seen is what gets rewarded.", "lesson": "A target can raise the measured behaviour without improving the work."},
          {"id": "survey", "label": "Survey the team about office days.", "detail": "Ask representatives what helps on office days and what gets in the way.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Useful leads, no observed result", "outcome": "The survey surfaces complaints about noisy desks and ideas for team rooms. It helps choose what to try, but it still does not show the time, quality, and cost of working one account together.", "lesson": "Opinions can point an investigation in the right direction; they cannot complete it."},
          {"id": "cancel", "label": "Exempt Sales from the office policy.", "detail": "Redirect attention to teams with clearer results.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "An empty claim ends, and so does a chance", "outcome": "The misleading ‘collaboration delivered’ label goes. So does the chance to test a real renewal with the willing representative. A small trial would have given better evidence for keeping or dropping the days.", "lesson": "Missing evidence is not evidence that something cannot help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s badge numbers look modest next to other departments. The sponsor wants every representative in three days a week.",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "Two plans you can inspect", "text": "Two account teams show real renewal plans built together in a room, beside their earlier solo versions. A reviewer rated them stronger on pricing risk. Their time logs include travel and show less total effort on these two renewals; one shared assumption was caught and corrected."},
          {"id": "timeline", "label": "Read the badge-chart notes", "icon": "clock", "title": "Low numbers were a deliberate boundary", "text": "The trial covered two account teams and one task type: complex renewals. Field representatives spend two days a week at customer sites, which the badge chart records as absence. Priya’s notes say two renewals are not proof of broad value; a third team is scheduled next."},
          {"id": "conversation", "label": "Ask a sales representative", "icon": "chat", "title": "Helpful in places, and honest about it", "text": "The representative says: ‘Working in a room helps on complex renewals. It doesn’t help on every account, and two of my days are at customer sites. We want another team to try it before we ask everyone to change.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "Low badge numbers show the team is resisting the policy.", "correct": false, "why": "Office time was deliberately targeted and field days count as absence. The team can show changed work; low swipes alone do not show resistance."},
          {"id": "early", "label": "There is promising task evidence, with limited reach so far.", "correct": true, "why": "The before-and-after plans and travel-inclusive times support a bounded positive result. Two renewals still need repeating."},
          {"id": "scaled", "label": "Two good renewals prove all of Sales should be in three days.", "correct": false, "why": "Two tasks do not show the benefit carries over to other accounts, roles, or field-based representatives."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every representative in three days a week.", "detail": "Scale the result and make attendance easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Presence expands beyond what you have learned", "outcome": "Field representatives rearrange customer visits to badge in, and some spend their office days on calls. The original bounded success is buried under a rule that outran the evidence.", "lesson": "Do not turn a narrow result into a broad requirement without testing whether it transfers."},
          {"id": "story", "label": "Celebrate the two successful renewals.", "detail": "Share the examples and invite other teams to volunteer.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Curiosity grows; the next test has no owner", "outcome": "The examples spark interest. Some colleagues assume the benefit applies to every account, which Priya never claimed. The next step still needs a named team, task, and check.", "lesson": "Share early wins with their limits and a concrete next test."},
          {"id": "replicate", "label": "Repeat the renewal session with a new account team.", "detail": "Keep quality and travel-inclusive effort in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result starts to travel", "outcome": "A third team runs a renewal session and reveals that the first two always prepared a one-page brief beforehand. Priya adds it to the guide, keeps the check honest, and earns a firmer basis for widening the practice.", "lesson": "Grow the evidence before you grow the rule."},
          {"id": "wait", "label": "Wait for a much larger sample before acting.", "detail": "Avoid drawing conclusions from two renewals.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no next test", "outcome": "You rightly avoid overclaiming. Without an owned next trial, though, the sample does not grow or become more informative by itself.", "lesson": "Uncertainty is a reason to design the next test, not simply to wait."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Ten weeks into the office policy",
  "brief": "The lift opens onto a fuller office than last spring. Desks are booked. Badge readers chirp. Six teams agreed to use their three office days for real work together. The board meets this afternoon, and the attendance chart does not tell you what has actually changed.",
  "goal": "Walk the floor. Listen to people. Look at the work. Help the teams collaborate better without losing their trust.",
  "endQuestion": "When you reach the boardroom, what will you be able to show beyond the badge count?",
  "arrivalLine": "“You wanted to see how the office policy is landing? Everyone’s in today.”",
  "orientationLine": "Take the offices in any order. Every update has more than one possible explanation. The calendars, logs, and people can help you tell them apart.",
  "learningPromise": "Learn to spot stalled change, tell a real constraint from an empty explanation, and choose a response that helps people work better together."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "An anchor day on the calendar. Nobody in the room together.",
    "ambientLines": [
      "“Which day are we all in this week?”",
      "“I’ve moved the anchor-day invitation again.”",
      "“Someone wants another transition update.”"
    ],
    "firstLine": "“Come in. I was just moving our anchor day. We should be settled shortly.”",
    "sensoryBefore": "A brass calendar flips the anchor day forward beside a ticking desk clock. A paper tray slides an agenda between the desk and the printer, but no session plan reaches the OUT shelf. The charter draft and the room bookings are within reach.",
    "sensoryAfter": "One session plan rests on the OUT shelf with a named host and a fixed date. The calendar holds still. A colleague collects the page, leaving a handwritten note about what the next session should tackle.",
    "objective": "Get one real working session off the calendar and into a room.",
    "unlockLine": "“That gives us a session we can actually hold. Here’s the plan.”",
    "mixedLine": "“I can move some of this forward. Let’s be clear about what’s still open.”",
    "weakLine": "“I’ll send the update. The thing we talked about hasn’t changed.”",
    "lessonVerb": "Make it concrete"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Two teams ready. One handover still between them.",
    "ambientLines": [
      "“Facilities said the desks were done.”",
      "“Whose badge did you try?”",
      "“Shift change is at six, before the doors open.”"
    ],
    "firstLine": "“We’re ready our end. You’ll need Facilities for the part we’re waiting on.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations, the engineering desks and the plant floor, and returns unopened. A handover folder sits between them. Beside it are the closed Facilities ticket, the badge log, and the current shift log.",
    "sensoryAfter": "This time the capsule is opened on arrival. A shift log walked through in person reaches a supervisor, and the handover folder carries the next host’s name. Both stations show the same completed handover.",
    "objective": "Follow the handover until a real shift change happens in person.",
    "unlockLine": "“We’ve done one together. Now we agree what works and who hosts the next.”",
    "mixedLine": "“That may help. I still want both teams standing at the same handover.”",
    "weakLine": "“Another message has gone out. We still haven’t settled what happens at the real shift change.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A rota request waiting for a final signature.",
    "ambientLines": [
      "“Which version does that approval cover?”",
      "“Leave the file here. I’ll read the note.”",
      "“Who actually signs this line?”"
    ],
    "firstLine": "“Before you take that through, I want one more look for consistency.”",
    "sensoryBefore": "A green desk lamp lights a review packet holding the team’s rota request. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the booking workstation; the approved pattern and the latest file are on the desk.",
    "sensoryAfter": "A specific team pattern and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the booking workstation. A separate sealed tray holds individual matters and any future requests.",
    "objective": "Find a responsible route to one settled working pattern.",
    "unlockLine": "“That boundary is clear. The team can start, and we know what would need a new decision.”",
    "mixedLine": "“We’ve made headway. I still need a clear way to call this review finished.”",
    "weakLine": "“I’m uneasy about how that was decided. We’ll need to agree how decisions get made.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "A valuable judgment. An empty second chair.",
    "ambientLines": [
      "“Is this a normal week or a supplier week?”",
      "“I booked the room for a different session.”",
      "“How did you decide that one was remote?”"
    ],
    "firstLine": "“Deciding which sessions need people together takes judgment. I have it covered, but ask me whatever you need.”",
    "sensoryBefore": "A single reading lamp lights the archive. A closed glass cabinet holds the criteria folders, while a second chair faces an unfinished weekly session sheet. The schedule, the working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp comes on. A colleague reproduces a routine week’s plan at the spare desk, then places a time-zone exception card in an expert-review tray. The criteria stay usable after their author leaves the chair.",
    "objective": "Help a colleague plan the week and recognize where the rules stop.",
    "unlockLine": "“Now someone else can plan the routine weeks—and knows when to bring me in.”",
    "mixedLine": "“They have more to go on. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t leave us with a handover we can rely on. We need to see what she can actually do.”",
    "lessonVerb": "Make judgment transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The relaunch keeps growing. The dispatchers need one bench.",
    "ambientLines": [
      "“Someone’s pencilled in another idea.”",
      "“Which calls were we meant to catch?”",
      "“Can we sit with the planners on Tuesday?”"
    ],
    "firstLine": "“Look at what the office could become. There’s one more thing to talk through before the bench days start.”",
    "sensoryBefore": "Blueprint pages spread across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up seating sample sits at the edge. A loose input tab might be a necessary fix, or just one more extra.",
    "sensoryAfter": "A clip holds the bench plan in place. One checked day’s plan leaves the drafting table for the dispatch desk. Extra ideas stay on a separate roll, and the dispatcher’s notes are written beside the finished trial.",
    "objective": "Give dispatchers and planners one useful day side by side.",
    "unlockLine": "“We’ve tried it on a real day. Any next change has to prove itself.”",
    "mixedLine": "“There’s something useful there. We still need to see what it does for the dispatchers.”",
    "weakLine": "“We’ve decided something about the plan. I’m not sure we’ve solved the dispatchers’ problem.”",
    "lessonVerb": "Let the trial earn the expansion"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The wall shows swipes. The folder holds the plans.",
    "ambientLines": [
      "“Do you want the badge chart or an actual plan?”",
      "“That assumption needed checking.”",
      "“This renewal was nothing like the practice one.”"
    ],
    "firstLine": "“Attendance is looking great. I’ve brought the badge chart—and there are account plans here if you want to look.”",
    "sensoryBefore": "A wall display cycles through badge-swipe totals. Below it, an ordinary folder of account plans stays closed beside a stopwatch and a reviewer’s pencil. The bright display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real renewal plan lies open beside its earlier version, the review notes, and total effort including travel. The wall display makes room for the observed result and its limits. One unsupported assumption stays visibly crossed out.",
    "objective": "Discover what changed in one real piece of account work.",
    "unlockLine": "“Now there’s work to examine. I’ll report what it improves, what it costs, and what we still don’t know.”",
    "mixedLine": "“That’s a useful lead. I don’t want the story to run ahead of the work.”",
    "weakLine": "“People notice what we reward here. I’m not sure this shows whether the work got better.”",
    "lessonVerb": "Follow the actual task"
  }
];

window.OFFICE_FINALE = {
  "title": "The board is assembling.",
  "kicker": "Your week-ten briefing",
  "brief": "You have heard the updates and seen the work behind the badge numbers. Return with evidence, including the constraints you chose to respect and the assumptions you had to revise.",
  "goal": "Explain what changed in how people work together, what remains uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know the collaboration lasted?",
  "outcomes": {
    "strong": {
      "title": "The office has real work to show.",
      "line": "People are solving problems together that used to stall in chat, and they still tell you what is hard. Take the concrete results to the board; keep the limits attached."
    },
    "mixed": {
      "title": "Some teams moved. Some questions remain.",
      "line": "Your decisions opened doors, but a few commitments still need evidence or an owner. An honest account of those gaps is worth more than declaring the policy a success."
    },
    "weak": {
      "title": "The badge count changed more than the work.",
      "line": "Several obstacles remain, and some people are now warier of raising them. Revisit the moments where pressure, attendance, or a bigger plan stood in for a check of the actual work."
    }
  },
  "reflectionPrompts": [
    "Which detail made you rethink your first read of a team?",
    "Where was the right move to remove a genuine constraint?",
    "What can people now do together that they could not before?"
  ],
  "nextWeekChecklist": [
    "One real piece of work that improved because people did it together.",
    "A named owner and a realistic next session.",
    "The costs, such as travel and time, and the limits of the result."
  ],
  "replayLine": "Walk the floor again. The same reassuring words may rest on different evidence.",
  "closingLine": "Attendance is easy to count. Collaboration leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "return-to-office",
  "title": "Return to office",
  "introLines": ["Ten weeks into the new office policy.", "Six teams. Badge numbers up.", "So what has actually changed?"],
  "boardLine": "Six teams. One real collaboration each. Ten weeks.",
  "classic": {
    "lede": "Six leaders. One office policy. Ten weeks to turn full desks into work that people genuinely do better together.",
    "resume": "Continue your review",
    "briefingVoice": "“Every team is meant to use its three office days for real work together. The badge numbers are superb. The collaboration is harder to find.”",
    "briefingRole": "You lead the policy review. Before the week-ten board meeting, investigate six departments and choose an intervention for each.",
    "hudLabel": "THE POLICY",
    "weeks": 10,
    "reviewButton": "Enter the week-ten review",
    "reviewEyebrow": "WEEK TEN · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-TEN DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The office days start to matter.", "summary": "You made real joint work visible and kept enough trust for the next step. The policy now has a credible purpose beyond the badge count."},
      "fragile": {"title": "Movement, with loose ends.", "summary": "Some teams now work together better, but your choices left blockers or strained relationships. Your case notes show where another move would help."},
      "stalled": {"title": "Full desks. Unchanged work.", "summary": "The attendance chart stayed ahead of the collaboration. Use the case notes to see which assumptions and interventions kept the teams stuck."}
    },
    "restart": "Try a different review",
    "restartTitle": "Start another review?"
  }
};
