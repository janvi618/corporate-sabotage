/* Return to office: a fictional, evidence-based scenario pack. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Business Systems Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The moving date",
    "opening": "“We’re still settling into our anchor days. The first session is close.”",
    "mission": "Hold one in-person working session on real work.",
    "takeaway": "When an anchor day keeps moving, find out what it is waiting for. Then deal with that, whether it is a document nobody finishes or a room that isn’t free yet.",
    "transferQuestion": "A laboratory team has postponed its first in-person design review twice. What would best tell you how to get it held?",
    "transferOptions": [
      {"label": "Whether the team sounds positive about the office in the next survey.", "correct": false, "why": "A good mood in a survey tells you nothing about what the review needs, what is ready, or whether there is a room and a time."},
      {"label": "The smallest useful review, who will host it, and when the participants can actually attend.", "correct": true, "why": "This ties a real session to a host and a time that people can keep."},
      {"label": "How its badge numbers compare with other departments.", "correct": false, "why": "A ranking may prompt a question. It says nothing about what this team needs to hold its review."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Systems has sent three upbeat updates and its badge numbers are healthy, yet the team has not held one working session in person. The team booked the project room for itself every Wednesday, and the first session has moved twice since. Each move was put down to the hybrid working charter Yuki is drafting, which is now on its sixth draft. The quarterly release review, the team’s most shared task, still runs in a chat thread.",
        "opening": "“We’re still transitioning. Once the charter is agreed, the anchor day will settle quickly.”",
        "firstLine": "“Come in. The charter is nearly done, and the anchor day follows straight after.”",
        "takeaway": "When a date keeps moving because of a document that is never finished, stop work on the document. Put the real work in the room and learn from doing it.",
        "noteTitle": "The moving date",
        "unlockLine": "“All right, the charter can wait. The release review goes in the project room on Wednesday, and the lead is hosting.”",
        "mixedLine": "“That helps a bit. I’ll be honest, the charter is still standing in front of the first session.”",
        "weakLine": "“I’ll send a fuller update. The session still doesn’t have a date that sticks.”",
        "evidence": [
          {"id": "work", "label": "Open the team calendar", "icon": "file", "title": "The team calendar", "text": "The project room is booked for Systems every Wednesday and has sat empty each week. The shared folder holds the sixth draft of the charter, which now has a new section on meeting etiquette. The release review sits in a chat thread with forty unread messages. No session is on the calendar, and the charter does not say who would host one."},
          {"id": "timeline", "label": "Read the anchor-day log", "icon": "clock", "title": "Anchor-day log, last three weeks", "text": "The first session was set for Wednesday the 4th and moved ‘until the charter is agreed’. It was reset for the 11th and moved ‘while the charter gets one more round of comments’. It now says ‘after quarter close’. Every draft has drawn new comments, and every round of comments has pushed the session back."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘I wanted the charter settled so the first session would be done properly. Each time we set a date, someone sends new comments and we move it. I assumed a sub-team lead would host. They assumed the charter would say who. Honestly, the release review could go in that room tomorrow.’"}
        ],
        "diagnoses": [
          {"id": "room", "label": "The team has no space to meet in person.", "correct": false, "why": "The brief says the team booked the project room for every Wednesday. The room is there and unused. What is missing is a session that doesn’t wait on the charter."},
          {"id": "unowned", "label": "The session waits on the charter, and nobody owns it.", "correct": true, "why": "The brief says each move was put down to the charter, now on its sixth draft. While the session hangs on that document, nobody hosts it and the date keeps sliding."},
          {"id": "intent", "label": "Yuki has decided to resist the office policy.", "correct": false, "why": "The moves follow a charter that keeps drawing comments. That shows a stuck process. It does not show that Yuki wants the policy to fail."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the charter one more month.", "detail": "Let Yuki finish the charter properly, then book the first session.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A seventh draft, the same empty room", "outcome": "Yuki is relieved and sends the charter out for comments again. A seventh draft comes back with new questions. The project room sits empty for four more Wednesdays, and the release review is still in chat.", "lesson": "Giving more time to the document that holds up the work only makes the wait longer."},
          {"id": "escalate", "label": "Put Systems’ anchor-day record on the executive dashboard.", "detail": "Ask Yuki to explain the moved dates at the next leadership meeting.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "More scrutiny, more reporting", "outcome": "A color-coded attendance slide appears within a day. Yuki weighs every word of her updates and adds a section to the charter to answer the dashboard. The release review is still in a chat thread, and your next conversation with her is more guarded.", "lesson": "Watching a status line more closely doesn’t remove whatever keeps moving the date."},
          {"id": "small", "label": "Stop work on the charter for this quarter.", "detail": "Tell the team it is shelved, and put the release review in the Wednesday room as ordinary work.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The charter goes on the shelf", "outcome": "Yuki tells the team the charter is on hold. With nothing left to wait for, a sub-team lead offers to host the release review in the Wednesday room. Five people settle two release conflicts that had sat in chat for two weeks. Nobody asks for the charter back.", "lesson": "If a document keeps holding up the work it was meant to support, stop writing it and do the work."},
          {"id": "takeover", "label": "Book one session next Wednesday with a named host.", "detail": "Ask a sub-team lead to host a one-hour trial of the release review in the project room.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A host is named, and the date moves again", "outcome": "A sub-team lead agrees to host. On Monday new comments arrive on the charter, and Yuki moves the session ‘so we start on the agreed rules’. The host feels caught in the middle. The trial was a sensible idea, but it still hung on the charter, and nobody had stopped that.", "lesson": "A small session with a host only helps once you deal with whatever keeps moving its date."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The first anchor-day session has slipped twice since the third-floor refit closed the team’s project room. Facilities can only offer a room at 8:00, which two colleagues can’t reach because of school drop-offs. The refit ends next Friday, and the project room is back the Wednesday after. The release review isn’t due until the end of the month. The sponsor is asking whether Systems is taking the policy seriously.",
        "opening": "“Our first session slipped again. We’ll be settled soon, I promise.”",
        "firstLine": "“Come in. The session moved again, but it’s close. We’re still sorting out a room.”",
        "takeaway": "If a blocker clears by itself soon and waiting costs little, set the date for when it clears and tell people why. A poor substitute forced in now can cost more.",
        "noteTitle": "A real room problem",
        "unlockLine": "“Good. The first Wednesday back in our own room, then. The agenda’s ready, and the sponsor knows why we’re waiting.”",
        "mixedLine": "“Thanks for trying. We’re still not all five of us in a proper room.”",
        "weakLine": "“Fine, I’ll make it happen. Two of us won’t be there, though.”",
        "evidence": [
          {"id": "work", "label": "Open the team calendar", "icon": "file", "title": "The team calendar", "text": "A sub-team lead has written the agenda for an in-person release review and confirmed four of five attendees. It needs two hours in a room for six, with a screen. A note from Facilities says the project room returns to Systems the Wednesday after the refit ends."},
          {"id": "timeline", "label": "Read the anchor-day log", "icon": "clock", "title": "Anchor-day log, last three weeks", "text": "The session moved when the refit closed the third floor. Facilities offered one room at 8:00, and the two colleagues with school drop-offs could not get there in time. Every other room for six is held for refit meetings until the work finishes. The release review is due about a week after the project room comes back."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki shows the agenda: ‘We’re ready. We just need our own room back, and that’s the week after next. I didn’t want to tell the sponsor we’d wait. It sounds like stalling.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A ready session has lost its room for a few weeks.", "correct": true, "why": "The brief says the only room offered is at 8:00, which two people can’t reach, and that the project room is back the Wednesday after next. The session only needs its room, and the room is coming back in time."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the session.", "correct": false, "why": "Yuki keeps chasing a workable room, which is what an owner does. The team calendar also shows a named host and a written agenda."},
          {"id": "pressure", "label": "The team needs a firmer attendance requirement.", "correct": false, "why": "A stricter rule doesn’t free a room or change anyone’s school run. The problem is the room and the hour, and it ends with the refit."}
        ],
        "actions": [
          {"id": "protect", "label": "Wait for the project room, and set the date now.", "detail": "Book the release review for the first Wednesday after the refit, and tell the sponsor why.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The session waits a week, on purpose", "outcome": "The booking goes in, and you send the sponsor two lines: the session is ready, and it runs the Wednesday after the refit, still in time for the review deadline. On the day all five attend and settle three release conflicts by noon. The team learns that a real obstacle gets a fair hearing here.", "lesson": "When the obstacle ends soon and waiting costs little, set the date and explain the wait."},
          {"id": "recommit", "label": "Ask Yuki to commit to the 8:00 room this week.", "detail": "Make the session non-negotiable and keep the time as offered.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A session missing two people", "outcome": "Yuki agrees in public. The two colleagues who can’t get in by 8:00 dial in from home, and the room’s screen drops them twice. A session happened on paper, and people are now less willing to mention family commitments.", "lesson": "Forcing a date onto a real obstacle hides the problem without solving it."},
          {"id": "pause", "label": "Ask the sponsor to find Systems a better room this week.", "detail": "Have the sponsor’s office ask Facilities to free a room for six at ten.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "A request that comes back empty", "outcome": "The sponsor’s office writes to Facilities. Three days later Facilities replies that every room for six is held for refit meetings, and offers the 8:00 room again. Yuki appreciates the support, but the week has gone and nothing has changed.", "lesson": "Pressure from above can’t create a free room. Check what is actually available before you push."},
          {"id": "handoff", "label": "Run a one-hour trial this Thursday with the lead hosting.", "detail": "Borrow the small second-floor meeting room and try the agenda with whoever can come.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A cramped trial that tells you little", "outcome": "Four people squeeze into a room built for three, with no screen for the release list, and get through one item. It was a sensible idea, but the team already had a host and an agenda. The only missing piece was a room for six, and their own room is back in a week.", "lesson": "A small trial helps when you don’t yet know whether something works. Here the plan was ready and only the room was missing."}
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
    "pattern": "The handoff nobody owns",
    "opening": "“Our side is ready. We’re waiting on Facilities for the last part.”",
    "mission": "Run one in-person handover between the plant and the office.",
    "takeaway": "Treat “we’re waiting on them” as something to check. Walk the handover with both teams before deciding who is holding it up.",
    "transferQuestion": "The design studio says its office days are waiting on IT. IT says the meeting-room screens were installed last week. What should you do first?",
    "transferOptions": [
      {"label": "Ask the sponsor which department should answer for the delay.", "correct": false, "why": "That escalates a disputed claim. The installed screens may already settle the question."},
      {"label": "Set a date by which both departments must stop disagreeing.", "correct": false, "why": "A shared date may help later. It does not show what is missing today."},
      {"label": "Book one room and test the screens with a person from each team.", "correct": true, "why": "Trying it together shows whether the blocker is out of date or the screens really don’t work yet."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Operations’ last two updates say it is waiting for Facilities to finish the engineering desks beside the plant floor. Facilities says it closed that request over a week ago. Plant and office engineers have not yet held one shift handover in person.",
        "opening": "“Our side is ready. We’re just waiting on Facilities to finish the desks.”",
        "firstLine": "“We’re ready our end. Facilities still has to finish the part we’re waiting on.”",
        "takeaway": "Before you chase a dependency, check that it still exists. Then walk the handover with both teams and name who hosts the next one.",
        "noteTitle": "The handoff nobody owns",
        "unlockLine": "“That’s a real handover done in the zone, and Thursday has a host.”",
        "mixedLine": "“That may help. I still want both teams standing at the same handover.”",
        "weakLine": "“Another round of messages. Nobody has actually walked the handover yet.”",
        "evidence": [
          {"id": "work", "label": "Inspect the engineering desk zone", "icon": "file", "title": "The engineering desk zone", "text": "The six-desk zone beside the plant floor is finished, and office engineers’ badges open the door. The current shift log and a handover checklist sit on the first desk. No engineer has booked a seat."},
          {"id": "timeline", "label": "Follow the Facilities ticket", "icon": "clock", "title": "The Facilities ticket", "text": "Facilities closed the desk request nine days ago, sent the floor plan and asked Operations to name a handover host. The next two Operations updates repeated ‘waiting for Facilities.’ No new fault, missing item or access problem was logged."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, on the handover", "text": "Dee says: ‘I copied the blocker from an older note. I hadn’t seen that Facilities closed it. We never said which engineer would host the handover.’ She books a desk in the zone while you talk."}
        ],
        "diagnoses": [
          {"id": "facilities", "label": "Facilities has not delivered the desk zone.", "correct": false, "why": "The brief says Facilities closed the request over a week ago. The update is behind the real state of the work."},
          {"id": "stale", "label": "An out-of-date blocker is hiding a handover nobody owns.", "correct": true, "why": "The space is ready, but nobody took on the next step. That can stall things without anyone shifting blame on purpose."},
          {"id": "etiquette", "label": "Operations needs a company-wide hybrid etiquette course first.", "correct": false, "why": "Nothing points to etiquette as the problem. The gap is a named host for a handover the space already supports."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the outstanding desk issue to Facilities.", "detail": "Ask its director to prioritize the Operations desk zone.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "Facilities defends a finished job", "outcome": "Facilities resends the floor plan and the closed ticket. Both teams spend the week defending their updates. Operations still has not named a host for the handover.", "lesson": "Check that a dependency still exists before you escalate it."},
          {"id": "joint", "label": "Run the first handover together.", "detail": "Have one office engineer and one shift supervisor use the zone for a real shift change.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The first handover in the zone", "outcome": "The pair badges into the zone, goes through the shift log together, and catches a pump maintenance note that email had missed. A supervisor is named to host Thursday’s handover. The update changes from ‘waiting’ to a date and a host.", "lesson": "Walking the handover with both teams shows what is really missing, and gives the next one a host."},
          {"id": "tracker", "label": "Start a cross-team dependency log.", "detail": "Ask both teams to record owners and dates before the next meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Better visibility, slower checking", "outcome": "The log shows the two teams disagree. It still takes another meeting to confirm the desks are ready. A tracking sheet did the job of a ten-minute walk to the plant floor, only slower.", "lesson": "A tracking sheet should help you check something quickly. Don’t let it replace the check."},
          {"id": "training", "label": "Book a hybrid-working session for Operations.", "detail": "Use the handover checklist to show the team how the desk zone works.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "People learn the space; the host is still unnamed", "outcome": "Engineers learn how to book desks and someone tries the checklist. Unless the next real shift change has a host, the handover can still drift once the session ends.", "lesson": "Training helps people use a space. Someone still has to own the real handover."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Facilities has closed its ticket and says the engineering desk zone is finished. Dee says office engineers still can’t get in for the 6:00 shift change and that her request for earlier access hasn’t been picked up. Sam, one of her engineers, is ready to host the first handover once they can.",
        "opening": "“Our side is ready. The desks are there, but we still can’t use them for the shift change.”",
        "firstLine": "“We’re ready our end. Facilities says the zone is done. It isn’t done for us yet.”",
        "takeaway": "A space counts as delivered when it works at the hour the work happens. Test it then, with the people who use it.",
        "noteTitle": "A real access gap",
        "unlockLine": "“Sam got in at 5:30. Thursday’s handover is at the desks.”",
        "mixedLine": "“That helps a bit. The door still won’t open for us at six.”",
        "weakLine": "“We’ll keep trying, but our badges still don’t work before the building opens.”",
        "evidence": [
          {"id": "work", "label": "Inspect the engineering desk zone", "icon": "file", "title": "The engineering desk zone", "text": "Office engineers can badge into the zone from 7:30. The shift change happens at 6:00, and the door rejects their badges before the building opens. An Operations engineer saved the denied-entry log from Tuesday at 5:50."},
          {"id": "timeline", "label": "Follow the Facilities ticket", "icon": "clock", "title": "The Facilities ticket", "text": "Facilities closed the desk ticket once the zone opened in office hours. Operations raised an early-access request the same day and attached the denied log. Nobody in Facilities or Security has picked up that request."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, on the handover", "text": "Dee says: ‘Sam tried on Tuesday. Here is the log from the door. Give two engineers access from 5:30 and Sam will host Thursday’s 6:00 handover.’ Sam already has a desk booked."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Operations is recycling an old excuse.", "correct": false, "why": "The ticket is closed, but a badge refused at the real handover time is a live problem."},
          {"id": "impossible", "label": "In-person handovers cannot work for Operations.", "correct": false, "why": "The problem is getting in early, which can be fixed. Nothing shows that handovers in the zone can’t work."},
          {"id": "interface", "label": "The zone works in office hours but not for the shift change.", "correct": true, "why": "Office engineers can use the zone during the day. The 6:00 handover needs them in earlier, and nobody owns that fix."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Operations to the original start date.", "detail": "Treat the closed desk ticket as proof that the zone is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The door stays shut before dawn", "outcome": "Sam badges in again before the shift change and is refused again. Dee stops believing that ‘delivered’ means anything. The deadline did nothing to the door’s access hours.", "lesson": "Something is delivered when it works at the time and place the work happens."},
          {"id": "manual", "label": "Run this week’s handover by phone.", "detail": "Let the teams practice the checklist while Security looks at access.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Some practice, a door still locked", "outcome": "The teams go through the checklist on a call and find two gaps in it, which helps. But nobody is in the zone together, and “Security looks at it” has no owner or date, so next week starts in the same place.", "lesson": "A stopgap is fine if everyone knows its limits and someone named still owns the real fix."},
          {"id": "rebuild", "label": "Ask Operations to set up its own desks inside the plant.", "detail": "Avoid relying on Facilities by moving the handover onto the floor.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A door problem becomes a fit-out project", "outcome": "Operations starts clearing a storeroom and needs power, network and safety sign-off. It might give them independence later, but you have added a building project before trying the small fix everyone already knows about.", "lesson": "Moving the work to another team is rarely the quickest way to fix a door."},
          {"id": "fix", "label": "Assign the early-access change and a live test.", "detail": "Give one person in Security the change, and have Sam test it with his badge before the next 6:00 shift change.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready at 6:00", "outcome": "Security extends access for two engineers from 5:30, and Sam badges in the next morning. Thursday’s handover runs at the desks with the shift log open. Both teams agree to test future changes at the hour the work happens.", "lesson": "Check that a fix works at the hour and place the work happens, and keep that test for next time."}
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
    "pattern": "The review that never ends",
    "opening": "“Before we approve this pattern, I’d like to be sure we’ve got it right.”",
    "mission": "Settle one team’s working pattern responsibly.",
    "takeaway": "A useful review says what the worry is and who can sign it off. Check the worry before deciding the process is the problem.",
    "transferQuestion": "A warehouse team’s request for staggered start times has waited five weeks for sign-off. Which question best separates necessary review from an endless one?",
    "transferOptions": [
      {"label": "What specific concern is still open, what would settle it, and who can sign it off?", "correct": true, "why": "Once a review knows when it is finished, it can protect the organization and still reach a decision."},
      {"label": "How many managers have already said they support the request?", "correct": false, "why": "Support is useful to know. It doesn’t settle an open concern or say when the review ends."},
      {"label": "Can the team start the new times now and finish the review later?", "correct": false, "why": "That assumes the review is pointless before you have checked what it is protecting."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "A Finance analyst team wants to move its office days to Tuesday through Thursday. The request has passed two reviews. Martin now wants a third: a divisional panel to check it for ‘consistency’.",
        "opening": "“Before we approve this pattern, I’d like one more review for consistency.”",
        "firstLine": "“Before you take that through, I want one more look for consistency.”",
        "takeaway": "When every finished review leads to another, ask two questions: what worry is still open, and who is able to sign it off?",
        "noteTitle": "The review that never ends",
        "unlockLine": "“Good. It’s approved, and it’s clear who signed it. I can stop worrying about precedent.”",
        "mixedLine": "“We’ve made headway. I still couldn’t tell you when this review is finished.”",
        "weakLine": "“I found out from the new schedule. That isn’t how decisions should be made here.”",
        "evidence": [
          {"id": "work", "label": "Read the request file", "icon": "file", "title": "The request file", "text": "The request keeps three office days and full cover for month-end. The team manager and the HR policy reviewer both signed the agreed checklist. The new request asks for ‘cross-divisional consistency’ but names no new concern, no evidence needed and no end point."},
          {"id": "timeline", "label": "Trace the sign-offs", "icon": "clock", "title": "Sign-off history", "text": "After the HR check closed, a cover schedule check was added. After that closed, a divisional panel was proposed. No document says who can finally approve this one team’s pattern."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘The checks are fine. What worries me is setting a precedent for the whole division. I’d feel better if a divisional panel looked at it too.’ Asked what the panel should check, he can’t name an open concern."}
        ],
        "diagnoses": [
          {"id": "breach", "label": "The pattern breaks the three-day policy.", "correct": false, "why": "The team still comes in three days a week, and two reviews have passed it. Nothing here breaks the policy."},
          {"id": "closure", "label": "Nobody is authorized to close the review.", "correct": true, "why": "Each finished check turns into a new one, and nobody is named to say it is done. That is the process problem you can actually see."},
          {"id": "remove", "label": "Working-pattern requests need no review at all.", "correct": false, "why": "The brief says the request passed two reviews, and those did real work. The review needs an end point. It doesn’t need scrapping."}
        ],
        "actions": [
          {"id": "committee", "label": "Convene the divisional panel to settle it.", "detail": "Add HR, Facilities, and the sponsor to a new review meeting.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Wider agreement, still no decider", "outcome": "The panel asks sensible questions and books a follow-up. Nobody agreed what would end the review or who decides, so the panel becomes one more stage to get through.", "lesson": "More reviewers do not give you someone who can decide."},
          {"id": "bypass", "label": "Let the team switch days without another approval.", "detail": "Treat the two completed reviews as enough and tell Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A new schedule, a damaged agreement", "outcome": "The team moves to Tuesday through Thursday, and Martin finds out from the new schedule. Your next conversation is about trust and who decides, instead of how the team is working. Naming one approver would have avoided the clash.", "lesson": "When nobody knows who can approve, settle that openly. A surprise workaround costs more trust than it saves time."},
          {"id": "close", "label": "Name any remaining concern and the final approver.", "detail": "Use the two completed reviews to agree a clear yes or no for this one team.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with an end", "outcome": "Martin confirms there is no new concern. The division head accepts the signed checklist and approves this team’s pattern only. A request from another team will get its own review, and this one can close.", "lesson": "Once the checks are done, name the one person who can say yes or no, and let them decide."},
          {"id": "deadline", "label": "Give the panel a deadline.", "detail": "Ask the panel to return every comment by Friday.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Faster comments, no rule for finishing", "outcome": "Comments arrive sooner. Then a new question opens another round, because nobody agreed what evidence would be enough. The deadline cut the waiting but did not stop the review reopening.", "lesson": "A deadline speeds things up only when someone can actually make the decision."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Yesterday the manager resubmitted the analyst team’s approved Tuesday-through-Thursday pattern with a column explaining each person’s chosen days, including two health adjustments. Martin has not signed the new version. He says he can approve the team pattern today once the personal notes are off the form, and the sponsor sees another Finance delay.",
        "opening": "“I’m close to approving this. There’s one thing on the new form I need sorted first.”",
        "firstLine": "“Before you take that through, one thing on the latest file needs fixing.”",
        "takeaway": "When a reviewer names one specific worry and a clear fix, deal with that worry and approve the rest.",
        "noteTitle": "A genuine privacy risk",
        "unlockLine": "“The notes are off the form, so I’ve signed it. HR will look after the two adjustments.”",
        "mixedLine": "“The private details are safe. I’d still rather the team weren’t kept waiting.”",
        "weakLine": "“Pushing it through from above doesn’t make those notes any less private.”",
        "evidence": [
          {"id": "work", "label": "Read the request file", "icon": "file", "title": "The request file", "text": "The revised spreadsheet lists each analyst’s reason for their chosen days, including two health-related adjustments. The form goes to the division’s scheduling team, eleven people in all. HR policy says health adjustments are recorded only in HR’s confidential system. Martin has hidden the column and drafted an approval of the team pattern without it."},
          {"id": "timeline", "label": "Trace the sign-offs", "icon": "clock", "title": "Sign-off history", "text": "The original review approved a team-level pattern. Yesterday the manager resubmitted it with individual notes attached. Martin replied the same day: remove the personal notes, send adjustments through HR’s confidential route, and he will approve the team pattern."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m not asking for a panel. I’ll approve the team pattern today, and HR can agree the two individual adjustments privately. I just need the personal notes off the form first.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "The revised file added private details that need another route.", "correct": true, "why": "The approval covered a team pattern. The new file carries private notes about individuals, and Martin has said exactly what would let him sign."},
          {"id": "endless", "label": "Martin keeps adding approval gates.", "correct": false, "why": "This hold-up follows a real change to the file, and it has one clear fix. Martin is ready to approve once it’s done."},
          {"id": "stop", "label": "Nothing can be approved until each case is settled.", "correct": false, "why": "The team pattern can be approved now. Individual adjustments go through HR, privately and separately."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to approve the file as submitted.", "detail": "Stress how important it is to show the policy working in Finance.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not make the notes private", "outcome": "The sponsor asks why health details were circulating on a team form. The approval stops while HR contacts the two analysts and the team rebuilds confidence in how personal information is handled.", "lesson": "A real, specific risk needs the right route. Pushing harder from above does not fix it."},
          {"id": "safe", "label": "Approve the team pattern without the personal notes.", "detail": "Start the new days now, and let HR handle the individual adjustments privately.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The team starts, the private notes stay private", "outcome": "The team starts its Tuesday-through-Thursday pattern that week. Martin signs the approval, and HR meets the two analysts privately to agree their adjustments. Nobody’s circumstances appear on a shared form again.", "lesson": "Approve the part you can approve now, and send the sensitive part down its proper route."},
          {"id": "delay", "label": "Hold the whole pattern until both adjustments are agreed.", "detail": "Keep everything in one decision, even if it takes longer.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Careful, but more waiting than needed", "outcome": "The private details are protected. The whole team also waits on two individual conversations that never needed to hold up the team pattern, and the two analysts feel their situations are holding everyone up.", "lesson": "Split what can be decided now from what needs the slower route."},
          {"id": "policy", "label": "Review every flexible-working form company-wide.", "detail": "Clarify what every future request should and should not include.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A sensible project, a stalled team", "outcome": "Clearer forms may help later. This request already has a clear route to approval, so the new project takes up attention and leaves the team still waiting.", "lesson": "Keep a small decision small unless the evidence says the problem is bigger."}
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
    "pattern": "Knowledge in one head",
    "opening": "“Which sessions need people in the room is a judgment call. We’re handling it.”",
    "mission": "Make one week’s in-person plan something others can repeat.",
    "takeaway": "A team owns a judgment call once someone else is able and allowed to make it, and knows where the usual rules stop working.",
    "transferQuestion": "Only the head of quality decides which inspections need a second person on site. What should the learning aim be?",
    "transferOptions": [
      {"label": "Have a deputy make next week’s call and explain when the usual criteria don’t apply.", "correct": true, "why": "Making the call and knowing its limits passes on the skill itself. A document on its own would not."},
      {"label": "Circulate the head of quality’s slide deck on inspection standards.", "correct": false, "why": "A deck can explain past decisions without helping anyone make the next one safely."},
      {"label": "Leave the head of quality out of next week’s decision.", "correct": false, "why": "That tests independence by holding back knowledge the deputy may need."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz picks each Monday’s in-person sessions for Supply Planning. During his last two absences no list went out, and the team’s office days had nothing planned together. A senior planner already runs half of those sessions. The team’s role descriptions, set by the planning director, name Tomasz as the only person who can issue the list.",
        "opening": "“Which sessions need people in the room is a judgment call. It’s my call, and I have it covered.”",
        "firstLine": "“Deciding which sessions need people together takes judgment. That’s my job here, and I have it covered.”",
        "takeaway": "When a written rule says only one person may make a call, coaching someone else won’t stick until whoever owns the rule changes it. Go to them first, then teach.",
        "noteTitle": "Knowledge in one head",
        "unlockLine": "“If the director wants her issuing the list, fine. I’ll take her through my notes this week.”",
        "mixedLine": "“That’s fine as far as it goes. The list still has my name on it, and when I’m away it won’t go out.”",
        "weakLine": "“That went about as I expected. The list was never hers to send.”",
        "evidence": [
          {"id": "work", "label": "Inspect the planning criteria", "icon": "file", "title": "The planning criteria", "text": "The team sees a weekly list of in-person sessions. The reasons behind it sit in Tomasz’s private notes: which forecasts need a whiteboard, which suppliers join, which reviews work fine remotely. The role descriptions, signed by the planning director three years ago, say the list is ‘issued by the Supply Planning Lead only’. The senior planner has asked to see the notes twice."},
          {"id": "timeline", "label": "Check the cover record", "icon": "clock", "title": "Cover record, last two months", "text": "During Tomasz’s last two absences no list went out. Both times the senior planner offered to draft one, and both times she was told the role description reserves the list for him. A planned walkthrough of his criteria turned into a review of last quarter’s results."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the senior planner", "text": "Tomasz says: ‘It’s quicker if I just decide. And the role description says it’s mine.’ The senior planner says: ‘I already run half these sessions and I’d learn the rest. But I’m not allowed to send the list, so there’s not much point unless the director changes that.’"}
        ],
        "diagnoses": [
          {"id": "share", "label": "Only Tomasz is able, and allowed, to plan the office days.", "correct": true, "why": "The brief says the role descriptions let only him issue the list, and nothing went out while he was away. Until that rule changes, the knowledge stays in one head even if someone else learns it."},
          {"id": "obsolete", "label": "The policy makes his judgment unnecessary: meet in person.", "correct": false, "why": "Some sessions really do work better remotely. His judgment has value. The job is to get it into more than one head."},
          {"id": "unqualified", "label": "No colleague has the experience to make the call.", "correct": false, "why": "The brief mentions a senior planner who already runs half these sessions. She lacks the notes and the permission. Nothing shows she couldn’t learn."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to walk the team through his notes.", "detail": "Have him explain how he chose last month’s in-person sessions.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Clearer reasoning, the same single decider", "outcome": "The team understands last month’s choices better. Next Monday’s list still waits for Tomasz, and when he is away it still can’t go out, because the role description gives the job to him alone.", "lesson": "Hearing how someone decides doesn’t mean you can make the decision, or that you’re allowed to."},
          {"id": "remove", "label": "Hand next week’s list to the senior planner at once.", "detail": "Tell Tomasz to step back and let her send it.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A list sent without the reasons", "outcome": "The planner guesses at the criteria and books a supplier review in the office at an hour the supplier can’t join. Tomasz points out that the role description never allowed it, and the director asks why the rule was ignored. The bottleneck is now harder to shift.", "lesson": "Changing who decides without the method or the permission sets the new person up to fail."},
          {"id": "copy", "label": "Have the senior planner draft next week’s list with Tomasz coaching.", "detail": "Let her reproduce last week’s plan while he explains the exceptions.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "She learns the call but can’t make it", "outcome": "The coached week goes well. She reproduces last week’s plan, and they write down two rules Tomasz had never said out loud. But the list still goes out under his name, and the next time he is away she still isn’t allowed to send it. Tomasz also feels the director’s rule was quietly worked around.", "lesson": "Teaching someone a call only helps if they are allowed to make it. Sort out the permission first, or the training sits unused."},
          {"id": "pair", "label": "Ask the planning director to make the list a shared job.", "detail": "Propose that the senior planner can issue the list, with Tomasz coaching her for the first month.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The director changes the rule", "outcome": "The director agrees the old wording no longer fits and updates both role descriptions that afternoon. With the rule changed, Tomasz shares his notes and coaches the planner through a real week. When he is out the following month, she sends the list on time.", "lesson": "When a rule set above the room keeps a decision in one person’s hands, take it to whoever owns the rule."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has been teaching a senior planner to set the weekly in-person plan. She now plans ordinary weeks with him, but last week her plan put a supplier review at an hour the overseas supplier team couldn’t join. Tomasz starts four weeks of planned medical leave on Wednesday, and the next supplier week falls while he is away. The sponsor worries he is guarding his territory.",
        "opening": "“The handover is going well. There’s one kind of week still to sort before I go on leave.”",
        "firstLine": "“Deciding which sessions need people together takes judgment. We’re sharing it, and there’s one piece left before Wednesday.”",
        "takeaway": "When a fixed date leaves no time to finish teaching, hand over what is ready and use a simple workaround for the rest. Agree when the workaround ends.",
        "noteTitle": "A known exception still being taught",
        "unlockLine": "“Good. She takes the ordinary weeks, supplier reviews stay on video while I’m off, and we finish the rest when I’m back.”",
        "mixedLine": "“That helps a little. I go on Wednesday, and I’m still not sure what happens to the plan while I’m away.”",
        "weakLine": "“That leaves people with more than they’re ready for while I’m away.”",
        "evidence": [
          {"id": "work", "label": "Inspect the planning criteria", "icon": "file", "title": "The planning criteria", "text": "The criteria and two worked weeks are in the shared folder. The senior planner reproduced a standard week without help. Her supplier-week plan failed: the key people at the supplier are seven hours behind, so a 10:00 office session was 3:00 in the morning for them. Tomasz logged the case and drafted a rule, which hasn’t been tried on a real week yet."},
          {"id": "timeline", "label": "Check the cover record", "icon": "clock", "title": "Cover record, last two months", "text": "Two coached planning weeks took place this month. Tomasz’s leave starts on Wednesday and lasts four weeks, and the next real supplier week falls in the second week of it. For most of last year, supplier reviews ran by video with no complaints from either side."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "The senior planner", "text": "The senior planner says: ‘I can plan ordinary weeks. I can’t yet tell when a supplier session should move, and there’s no supplier week to practice on before Tomasz goes. If supplier reviews ran on video while he’s away, the way they used to, I’d be fine.’ Tomasz agrees."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is withholding the criteria from qualified colleagues.", "correct": false, "why": "The brief says he has been teaching her and she plans ordinary weeks with him. One kind of week is unfinished, and his leave leaves no time to finish it."},
          {"id": "boundary", "label": "Ordinary weeks are ready to hand over; the supplier case isn’t, and time has run out.", "correct": true, "why": "The brief says she plans ordinary weeks, her supplier plan failed once, and his leave starts Wednesday with a supplier week inside it. Hand over what works, and find a safe way through that one week."},
          {"id": "abandon", "label": "One failed week shows the team cannot plan without him.", "correct": false, "why": "She already plans ordinary weeks with him. One failure calls for a rule about supplier weeks. It is no reason to go back to relying on him for everything."}
        ],
        "actions": [
          {"id": "publish", "label": "Let every planner set in-person sessions while Tomasz is away.", "detail": "Spread the work so nobody depends on one person during his leave.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "The supplier mistake spreads", "outcome": "Several planners book office sessions for supplier reviews at hours the overseas team can’t join. The rule Tomasz had drafted got lost in the rush, and two supplier calls have to be rearranged at short notice.", "lesson": "Spread a method widely only once people know where it goes wrong."},
          {"id": "expert", "label": "Pause the handover until Tomasz is back.", "detail": "Ask Tomasz to write the next four weeks of plans before he goes.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Four weeks planned in advance", "outcome": "Tomasz spends his last two days writing plans for weeks he won’t see. One goes stale when a supplier moves a delivery, and nobody feels able to change it. The planner stops practicing the ordinary weeks she can already handle.", "lesson": "Don’t let one unfinished case stop someone doing the work they can already do."},
          {"id": "bounded", "label": "Hand over ordinary weeks and run supplier reviews on video for now.", "detail": "The planner takes ordinary weeks from Monday. Supplier reviews go on video until Tomasz is back to finish teaching that case.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "A plan for the four weeks", "outcome": "The planner sends the next list on time. The supplier week during the leave runs on video at an hour that suits both sides, which the cover record shows worked for most of last year. When Tomasz returns, they plan a real supplier week together and she takes those over too.", "lesson": "When a fixed date cuts teaching short, hand over what’s ready and use a plain workaround for the rest, with an end date."},
          {"id": "video", "label": "Have them practice a mock supplier week on Tuesday.", "detail": "Tomasz sets a made-up supplier week, and the planner plans it with the new rule.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good practice run, and no plan for the leave", "outcome": "She gets the mock week right on paper, which is encouraging. Nobody knows yet whether she will catch the problem on a real week, and nothing has been decided for the supplier week that falls during the leave.", "lesson": "A practice run helps when there is time to follow it up. With the leave starting Wednesday, the real question was what happens while he is away."}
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
    "pattern": "The plan that keeps growing",
    "opening": "“The team is keen. We’ve got a plan for the bench days, and a few things to talk through.”",
    "mission": "Get dispatchers and route planners working side by side.",
    "takeaway": "Tell optional extras apart from a change the work really needs. Start the useful test, or make the smallest change that makes it useful.",
    "transferQuestion": "A lab’s plan for its shared office days keeps adding events and fit-out work. When is one more addition justified before the first day?",
    "transferOptions": [
      {"label": "When a senior leader says it would make the office feel more inspiring.", "correct": false, "why": "Enthusiasm from above does not show that the first shared day needs the addition to work."},
      {"label": "When evidence shows the first day cannot achieve its purpose without it, and the change is small.", "correct": true, "why": "Then it is a fix that makes the test useful. It isn’t being added just because more might be better."},
      {"label": "Never; the original plan must stay fixed whatever happens.", "correct": false, "why": "A rigid plan can protect a test that evidence has already shown will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed fix was one shared bench where dispatchers and planners sit together two days a week. The plan now has seven workstreams, including a lounge refit and a relaunch event, and the first regular bench day has not happened. The dispatchers want to start on Tuesday.",
        "opening": "“The energy is great. We’ve got ideas that would make the whole office worth coming back to.”",
        "firstLine": "“Look at what the office could become. There’s one more thing I’d love to add before the bench days start.”",
        "takeaway": "When a plan keeps growing and the first useful step keeps moving, take the step. Add things later when the people using it ask for them.",
        "noteTitle": "The plan that keeps growing",
        "unlockLine": "“Tuesday went well. They want a better view of the load board, so that’s my next change.”",
        "mixedLine": "“Something has moved. I’m not sure it’s what the dispatchers needed.”",
        "weakLine": "“The relaunch will be worth it. The bench just has to wait a little longer.”",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The scope board", "text": "Dispatchers and planners sat together once at the shared bench and solved two route clashes in an hour. A dispatcher marked it useful. The newest board adds a lounge refit, Friday socials, a wellness week and a branded campaign. None of them is needed to use the bench."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Scope changes, last month", "text": "The first regular bench day was moved twice to wait for new furniture and the relaunch event. Each addition brings its own suppliers and approvals. No regular day has run yet. Nobody chose to wait; the start date just keeps sliding."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and a dispatcher", "text": "Carla says: ‘They could use the bench now. But if we wait for the lounge, the relaunch will feel like a real moment.’ The dispatcher still wants to sit with the planners on Tuesday."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The bench cannot work without the wider program.", "correct": false, "why": "The bench is ready and the dispatchers want to use it. A lounge and a relaunch are not needed to sit together."},
          {"id": "lack", "label": "The team has no reason to share an office.", "correct": false, "why": "The dispatchers want to sit with the planners. The need is there. It keeps getting pushed back for extras."},
          {"id": "expansion", "label": "Optional extras keep pushing back the first useful change.", "correct": true, "why": "The brief says the bench was the agreed fix and the dispatchers want to start. Each new workstream moves its first regular day further out."}
        ],
        "actions": [
          {"id": "first", "label": "Start the bench days on Tuesday.", "detail": "Park the other workstreams and add nothing until the bench has run for a few weeks.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "The bench gets used", "outcome": "Dispatchers and planners share the bench and settle the week’s routing clashes face to face. They also find one gap: the planners’ load board can’t be seen from the far end. Carla now has evidence for her next change, and the other ideas go on a list for later.", "lesson": "Start with the agreed change, and let the people using it tell you what to fix next."},
          {"id": "vision", "label": "Help Carla turn the program into a compelling proposal.", "detail": "Phase the seven workstreams into a polished leadership pitch.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger pitch, still no shared day", "outcome": "The proposal attracts interest and may win budget later. Dispatchers and planners still sit on separate floors, and the pitch rests on guesses that a single bench day could test.", "lesson": "A roadmap organizes ambition. It can’t tell you what real use would."},
          {"id": "ban", "label": "Start Tuesday and freeze the bench layout for four weeks.", "detail": "Allow no changes at all, so the first month runs exactly as agreed.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Movement returns; feedback feels unwelcome", "outcome": "The bench days start, but when the dispatchers find they can’t see the planners’ load board from the far end, Carla hesitates to raise it. A firm first step helped. The four-week freeze made it harder to fix a real problem.", "lesson": "Protect the first step, but leave room for a fix the people doing the work ask for."},
          {"id": "all", "label": "Wait and launch the full program together.", "detail": "Keep everything so the relaunch makes a stronger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The relaunch grows; the bench waits", "outcome": "New suppliers and approvals appear, and the first bench day moves again. The team is visibly busy, yet no dispatcher has spent a full day beside a planner.", "lesson": "A bigger plan does not make the work any better this week."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Before the regular bench days start, Carla wants one change: a line from the carrier radio to the shared bench. She says dispatchers missed driver delay calls when they tried the bench. The sponsor sees one more delay to a plan that was meant to be simple.",
        "opening": "“The team is keen. There’s one thing to sort before the regular bench days start.”",
        "firstLine": "“Come in. The bench is nearly ready. There’s one thing we need before the regular days start.”",
        "takeaway": "When the people doing the work show you a specific gap, make that one fix, test it for a day, and stop there.",
        "noteTitle": "A needed fix",
        "unlockLine": "“The radio line works. Every delay call came through at the bench.”",
        "mixedLine": "“That gets us through a day or so. The bench still can’t hear the drivers properly.”",
        "weakLine": "“We’re sitting together, and we’re still missing the drivers’ calls.”",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The scope board", "text": "On the trial day, dispatchers at the shared bench missed four driver delay calls because the carrier radio console stays on the dispatch floor. The proposed change is one radio extension at the bench. The board shows nothing else new."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Scope changes, last month", "text": "Carla logged the missed calls and asked for a one-day test with an approved radio extension. A dispatcher owns the test, and it passes if every delay call is caught at the bench. Nothing else has been added to the plan."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and a dispatcher", "text": "The dispatcher says: ‘If I can’t hear the drivers at the bench, I miss the delays I’m there to solve with the planners.’ Carla proposes one trial day with the extension, checked against every delay call, before deciding."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "One small change is needed to make the bench usable.", "correct": true, "why": "The brief says dispatchers missed delay calls when they tried the bench. Carla is asking for one change that fixes exactly that."},
          {"id": "expansion", "label": "Carla is adding extras to avoid starting.", "correct": false, "why": "This is one change tied to a failure the dispatchers hit on a real day. Nothing optional is being added."},
          {"id": "failure", "label": "The missed calls prove that sitting together doesn’t work for dispatch.", "correct": false, "why": "The missed calls point to a missing radio line. A one-day test can show whether adding it fixes the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Start the bench days exactly as planned.", "detail": "Protect the scope and collect feedback once the days are running.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A shared bench that misses the point", "outcome": "Dispatchers sit with planners but keep running back to the radio console. Delay calls still slip through. The team learns that you care more about sticking to the plan than about whether the day helps.", "lesson": "Don’t protect a plan at the cost of the reason you made it."},
          {"id": "platform", "label": "Commission a full dispatch-floor redesign.", "detail": "Use this discovery to rethink the whole floor around collaboration.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A redesign before the one-day test", "outcome": "A redesign might be worthwhile one day. It also puts off the one-day test that would show whether a radio line solves this problem.", "lesson": "A real problem justifies a small fix. It doesn’t automatically justify a big project."},
          {"id": "test", "label": "Test the radio extension against every delay call.", "detail": "Keep it to one day, and count it a pass if the bench catches every driver call.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Every delay call caught at the bench", "outcome": "With the extension at the bench, dispatchers catch every delay call and settle three reroutes with planners on the spot. The next day repeats the result, and the dispatcher notes what still needs the main console. The plan changed because of evidence and stayed small.", "lesson": "When evidence calls for a change, give it one clear question and a point where you stop."},
          {"id": "manual", "label": "Have a runner relay radio calls to the bench.", "detail": "Keep the current set-up and note how often calls are relayed.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A bridge that costs a person a day", "outcome": "Dispatchers can stay at the bench, but one person spends the whole day walking between floors, and two calls arrive too late to reroute the truck. It gets you through one day. It is no way to run bench days every week, and nobody is fixing the radio.", "lesson": "Count what a workaround costs before you call it a fix."}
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
    "pattern": "Activity instead of change",
    "opening": "“The office days are part of our rhythm now. Happy to show you what we have.”",
    "mission": "Improve one real account review through time together.",
    "takeaway": "Badge numbers tell you who came in. Follow one real piece of work to see what changed and what it cost.",
    "transferQuestion": "A customer-service team posts top badge numbers and upbeat survey scores. What is the strongest next evidence that its office days help?",
    "transferOptions": [
      {"label": "A higher share of the team badging in every day.", "correct": false, "why": "More swipes could mean more value, more commuting, or a target. The number can’t tell you which."},
      {"label": "A before-and-after comparison of one real task, including travel time and the quality of the result.", "correct": true, "why": "That shows whether the work got better. People being in the building doesn’t."},
      {"label": "A quote from the team member who most enjoys the office.", "correct": false, "why": "A quote is a lead worth following up. The work itself is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Sales’ badge chart rises every week, and the steering deck calls it ‘collaboration delivered’. Priya’s team has not yet shown one account plan that got better because people worked on it together in person.",
        "opening": "“Attendance is excellent. The office days are really part of our rhythm now.”",
        "firstLine": "“Attendance is looking great. I’ve brought the badge chart, and there are account plans here if you want to look.”",
        "takeaway": "A rising badge chart shows people came in. To see whether it helped, follow one real task, count the time and travel, and have someone judge the result.",
        "noteTitle": "Activity instead of change",
        "unlockLine": "“Fine. We’ll report the renewal we followed, travel time included, next to the chart.”",
        "mixedLine": "“That’s a useful lead. I don’t want the story to run ahead of the work.”",
        "weakLine": "“The numbers will go up. I’m not sure the plans will change.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "Recent account plans", "text": "The showcased ‘collaboration day’ was a team lunch built around a made-up practice account. The last three real renewal plans were put together over chat, each person on video from a separate desk. No one can point to a plan that changed because the team was together."},
          {"id": "timeline", "label": "Read the badge-chart notes", "icon": "clock", "title": "Notes behind the badge chart", "text": "The reported number counts badge swipes. A weekly reminder asks everyone to badge in three times before Friday. Nothing records joint work or its results."},
          {"id": "conversation", "label": "Ask a sales representative", "icon": "chat", "title": "A sales representative", "text": "A representative says: ‘I come in for the count, then sit on calls with headphones all day. I still build renewal plans alone. I’d try one with the account team in a room if we set the time aside.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The badge trend proves the office days are improving collaboration.", "correct": false, "why": "The chart counts swipes. It doesn’t show joint work or better plans, and none has been shown."},
          {"id": "failure", "label": "Office days are proven useless for Sales.", "correct": false, "why": "The brief says the team hasn’t shown one plan that improved from working together. Nobody has really tried yet. That is a gap in practice and measurement. It isn’t a verdict."},
          {"id": "ceremony", "label": "Visible attendance is being mistaken for changed work.", "correct": true, "why": "The brief says the deck calls the badge chart ‘collaboration delivered’, yet no plan has been shown to improve. Swipes are being reported as changed work."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live renewal plan worked on together.", "detail": "Count everyone’s time, including travel, and have a reviewer judge the plan.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One renewal, followed from start to finish", "outcome": "Three colleagues build a renewal plan together in a room, with a reviewer. You see where it helps, with two pricing conflicts settled in minutes, and where one person’s commute outweighed the gain. Priya now reports one observed result and its limits next to the swipes.", "lesson": "Follow the whole task and judge its quality before you claim people are collaborating."},
          {"id": "target", "label": "Raise the attendance target to four days.", "detail": "Build the habit first and judge the effect on account work later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The number rises on command", "outcome": "More swipes appear by Friday. Renewal plans are still made the old way, and representatives learn that being seen is what gets rewarded.", "lesson": "A target can push the number up without improving the work."},
          {"id": "survey", "label": "Send the team a five-question survey on Friday.", "detail": "Ask representatives what helps on office days and what gets in the way.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Useful leads, no observed result", "outcome": "The survey brings up complaints about noisy desks and ideas for team rooms. It helps you choose what to try. It still doesn’t show what working one account together costs or gains.", "lesson": "Opinions can point you in the right direction. You still have to look at the work."},
          {"id": "cancel", "label": "Exempt Sales from the office policy.", "detail": "Redirect attention to teams with clearer results.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "An empty claim ends, and so does a chance", "outcome": "The misleading ‘collaboration delivered’ label goes. So does the chance to test a real renewal together. A small trial would have told you whether to keep the days or drop them.", "lesson": "No evidence yet is different from evidence that something can’t help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s badge numbers look modest next to other departments. Her team has had two account teams work on complex renewals together in a room. Field representatives spend two days a week at customer sites. The sponsor wants every representative in three days a week.",
        "opening": "“The badge chart isn’t our best page, but the office days are part of our rhythm now.”",
        "firstLine": "“Our badge numbers are modest, I know. There are account plans here if you want to look.”",
        "takeaway": "Two good results are a reason to try a third. Grow a practice one team at a time, and report what it costs along with what it gains.",
        "noteTitle": "An early result worth testing",
        "unlockLine": "“A third team tried it, and the guide is better for it. Now I can say more with a straight face.”",
        "mixedLine": "“That’s kind, but it doesn’t get us a third team trying it.”",
        "weakLine": "“My field reps will move customer visits just to badge in. That can’t be the point.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account plan", "icon": "file", "title": "Recent account plans", "text": "Two account teams show real renewal plans built together in a room, beside their earlier solo versions. A reviewer rated them stronger on pricing risk. Their time logs include travel and show less total effort on these two renewals. One shared assumption was caught and corrected."},
          {"id": "timeline", "label": "Read the badge-chart notes", "icon": "clock", "title": "Notes behind the badge chart", "text": "The trial covered two account teams and one kind of task: complex renewals. Field representatives spend two days a week at customer sites, which the badge chart records as absence. Priya’s notes say two renewals don’t prove much yet. A third team is scheduled next."},
          {"id": "conversation", "label": "Ask a sales representative", "icon": "chat", "title": "A sales representative", "text": "The representative says: ‘Working in a room helps on complex renewals. It doesn’t help on every account, and two of my days are at customer sites. We want another team to try it before we ask everyone to change.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "Low badge numbers show the team is resisting the policy.", "correct": false, "why": "Badge numbers alone can’t show resistance, least of all when the team can point to real work it did together."},
          {"id": "early", "label": "There is promising task evidence, with limited reach so far.", "correct": true, "why": "Two real renewals went better when people worked on them together. That is promising, and two is still a small number."},
          {"id": "scaled", "label": "Two good renewals prove all of Sales should be in three days.", "correct": false, "why": "Two renewals don’t show the benefit carries over to other accounts, other roles, or people who spend days at customer sites."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every representative in three days a week.", "detail": "Scale the result and make attendance easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A rule that runs ahead of the evidence", "outcome": "Field representatives move customer visits so they can badge in, and some spend their office days on calls. The small success gets lost under a rule the evidence never supported.", "lesson": "Don’t turn a small result into a rule for everyone until you have checked it works elsewhere."},
          {"id": "story", "label": "Write up the two renewals for Friday’s sales meeting.", "detail": "Share the examples and invite other teams to volunteer.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows, but nobody runs the next test", "outcome": "The examples spark interest, and a few teams say they would like to try. Nobody picks a team, a date or a way to check the result, and some colleagues start assuming it works on every account, which Priya never claimed. You have interest and still no next test.", "lesson": "Share early wins with their limits, and name the team and date for the next test."},
          {"id": "replicate", "label": "Repeat the renewal session with a new account team.", "detail": "Judge the plan’s quality, count everyone’s time including travel, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "A third team runs the session", "outcome": "A third team runs a renewal session and shows that the first two always prepared a one-page brief beforehand. Priya adds it to the guide, keeps the check honest, and has firmer ground for widening the practice.", "lesson": "Get one more team to repeat the result before you ask everyone to do it."},
          {"id": "wait", "label": "Wait for a much larger sample before acting.", "detail": "Avoid drawing conclusions from two renewals.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no next test", "outcome": "You rightly avoid overclaiming. But nobody is running a next trial, so the sample won’t grow on its own.", "lesson": "When you’re unsure, plan the next test. Waiting alone teaches you nothing."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Ten weeks into the office policy",
  "brief": "The elevator opens onto a fuller office than last spring. Desks are booked. Badge readers chirp. Six teams agreed to use their three office days for real work together. The board meets this afternoon, and the attendance chart does not tell you what has actually changed.",
  "goal": "Walk the floor. Listen to people. Look at the work. Help the teams work together better without losing their trust.",
  "endQuestion": "When you reach the boardroom, what will you be able to show beyond the badge count?",
  "arrivalLine": "“You wanted to see how the office policy is going? Everyone’s in today.”",
  "orientationLine": "Take the offices in any order. Every update has more than one possible explanation. The calendars, logs, and people can help you tell them apart.",
  "learningPromise": "Learn to spot stalled change, tell a real obstacle from an empty explanation, and choose a response that helps people work better together."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "The anchor day is on the calendar, but nobody has met in the room yet.",
    "ambientLines": [
      "“Which day are we all in this week?”",
      "“I’ve moved the anchor-day invitation again.”",
      "“Someone wants another update on the move.”"
    ],
    "firstLine": "“Come in. We’re close to settling our anchor day.”",
    "sensoryBefore": "A brass calendar flips the anchor day forward beside a ticking desk clock. A paper tray slides an agenda between the desk and the printer, but no session plan reaches the OUT shelf. The charter draft and the room bookings are within reach.",
    "sensoryAfter": "One session plan rests on the OUT shelf with a named host and a fixed date. The calendar holds still. A colleague collects the page, leaving a handwritten note about what the next session should tackle.",
    "objective": "Get one real working session off the calendar and into a room.",
    "unlockLine": "“That gives us a session we can actually hold. Here’s the plan.”",
    "mixedLine": "“I can move some of this forward. Let’s be clear about what’s still open.”",
    "weakLine": "“I’ll send the update. The thing we talked about hasn’t changed.”",
    "lessonVerb": "Find what it waits on"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Both teams say they’re ready. The handover still hasn’t happened in person.",
    "ambientLines": [
      "“Facilities said the desks were done.”",
      "“Whose badge did you try?”",
      "“Shift change is at six. Who’s coming over?”"
    ],
    "firstLine": "“We’re ready our end. Ask me whatever you need about the handover.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations, the engineering desks and the plant floor, and returns unopened. A handover folder sits between them. Beside it are the closed Facilities ticket, the badge log, and the current shift log.",
    "sensoryAfter": "This time the capsule is opened on arrival. A shift log walked through in person reaches a supervisor, and the handover folder carries the next host’s name. Both stations show the same completed handover.",
    "objective": "Follow the handover until a real shift change happens in person.",
    "unlockLine": "“That’s a handover we can actually run. And we know who hosts the next one.”",
    "mixedLine": "“That may help. I still want both teams standing at the same handover.”",
    "weakLine": "“Another message has gone out. We still haven’t settled what happens at the real shift change.”",
    "lessonVerb": "Check the handover"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A schedule request waiting for a final signature.",
    "ambientLines": [
      "“Which version does that approval cover?”",
      "“Leave the file here. I’ll read the note.”",
      "“Who actually signs this line?”"
    ],
    "firstLine": "“Before you take that through, I want one more look.”",
    "sensoryBefore": "A green desk lamp lights a review packet holding the team’s schedule request. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the booking workstation; the approved pattern and the latest file are on the desk.",
    "sensoryAfter": "A specific team pattern and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the booking workstation. A separate sealed tray holds individual matters and any future requests.",
    "objective": "Find a responsible route to one settled working pattern.",
    "unlockLine": "“Good. This one is settled, and we know what would need a fresh decision.”",
    "mixedLine": "“We’ve made headway. I still need a clear way to call this review finished.”",
    "weakLine": "“I’m uneasy about how that was decided. We’ll need to agree how decisions get made.”",
    "lessonVerb": "Agree when it’s finished"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "One person’s judgment plans the office days, and a second chair sits empty beside it.",
    "ambientLines": [
      "“Is this a normal week or a supplier week?”",
      "“I booked the room for a different session.”",
      "“How did you decide that one was remote?”"
    ],
    "firstLine": "“Deciding which sessions need people together takes judgment. Ask me whatever you need.”",
    "sensoryBefore": "A single reading lamp lights the archive. A closed glass cabinet holds the criteria folders, while a second chair faces an unfinished weekly session sheet. The schedule, the working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp comes on. A colleague reproduces a routine week’s plan at the spare desk, then places a time-zone exception card in an expert-review tray. The criteria stay usable after their author leaves the chair.",
    "objective": "Help a colleague plan the week and recognize where the rules stop.",
    "unlockLine": "“Now someone else can plan the routine weeks, and knows when to bring me in.”",
    "mixedLine": "“They have more to go on. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t leave us with a handover we can rely on. We need to see what she can actually do.”",
    "lessonVerb": "Pass the judgment on"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The plan covers the drafting table while the dispatchers wait for one bench.",
    "ambientLines": [
      "“Has the plan changed again?”",
      "“Which calls were we meant to catch?”",
      "“Can we sit with the planners on Tuesday?”"
    ],
    "firstLine": "“Come in. There’s something to talk through before the bench days start.”",
    "sensoryBefore": "Blueprint pages spread across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up seating sample sits at the edge. A loose input tab might be a necessary fix, or just one more extra.",
    "sensoryAfter": "A clip holds the bench plan in place. One checked day’s plan leaves the drafting table for the dispatch desk. Extra ideas stay on a separate roll, and the dispatcher’s notes are written beside the finished trial.",
    "objective": "Give dispatchers and planners one useful day side by side.",
    "unlockLine": "“We’ve tried it on a real day. Any next change has to prove itself.”",
    "mixedLine": "“There’s something useful there. We still need to see what it does for the dispatchers.”",
    "weakLine": "“We’ve decided something about the plan. I’m not sure we’ve solved the dispatchers’ problem.”",
    "lessonVerb": "Let the trial decide"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "A wall display counts swipes, and the account plans sit in a folder below it.",
    "ambientLines": [
      "“Do you want the badge chart or an actual plan?”",
      "“That assumption needed checking.”",
      "“Was that a real renewal or the practice one?”"
    ],
    "firstLine": "“I’ve brought the badge chart, and there are account plans here if you want to look.”",
    "sensoryBefore": "A wall display cycles through badge-swipe totals. Below it, an ordinary folder of account plans stays closed beside a stopwatch and a reviewer’s pencil. The bright display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real renewal plan lies open beside its earlier version, the review notes, and total effort including travel. The wall display makes room for the observed result and its limits. One unsupported assumption stays visibly crossed out.",
    "objective": "Discover what changed in one real piece of account work.",
    "unlockLine": "“Now there’s real work to look at. I’ll report it straight, costs included.”",
    "mixedLine": "“That’s a useful lead. I don’t want the story to run ahead of the work.”",
    "weakLine": "“People notice what we reward here. I’m not sure this shows whether the work got better.”",
    "lessonVerb": "Follow the actual task"
  }
];

window.OFFICE_FINALE = {
  "title": "The board is assembling.",
  "kicker": "Your week-ten briefing",
  "brief": "You have heard the updates and seen the work behind the badge numbers. Go in with evidence, including the real obstacles you chose to respect and the first reads you had to change.",
  "goal": "Explain what changed in how people work together, what is still uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know the collaboration lasted?",
  "outcomes": {
    "strong": {
      "title": "The office has real work to show.",
      "line": "People are solving problems together that used to stall in chat, and they still tell you what is hard. Take the concrete results to the board, along with their limits."
    },
    "mixed": {
      "title": "Some teams moved. Some questions remain.",
      "line": "Your decisions helped, but a few commitments still need evidence or an owner. An honest account of those gaps is worth more than declaring the policy a success."
    },
    "weak": {
      "title": "The badge count changed more than the work.",
      "line": "Several obstacles remain, and some people are now warier of raising them. Look again at the moments where pressure, attendance numbers, or a bigger plan took the place of checking the actual work."
    }
  },
  "reflectionPrompts": [
    "Which detail made you rethink your first read of a team?",
    "Where was the right move to remove a genuine obstacle?",
    "What can people now do together that they could not before?"
  ],
  "nextWeekChecklist": [
    "One real piece of work that improved because people did it together.",
    "A named owner and a realistic next session.",
    "The costs, such as travel and time, and the limits of the result."
  ],
  "replayLine": "Walk the floor again. The same reassuring words may rest on different evidence.",
  "closingLine": "Attendance is easy to count. To know whether people work better together, you have to look at the work."
};

window.SCENARIO_TEXT = {
  "id": "return-to-office",
  "title": "Return to office",
  "introLines": ["Ten weeks into the new office policy.", "Six teams. Badge numbers up.", "So what has actually changed?"],
  "boardLine": "Six teams, each with one real piece of shared work to show, in ten weeks.",
  "classic": {
    "lede": "Six leaders and one office policy. You have ten weeks to turn full desks into work that people really do better together.",
    "resume": "Continue your review",
    "briefingVoice": "“Every team is meant to use its three office days for real work together. The badge numbers are excellent. The collaboration is harder to find.”",
    "briefingRole": "You lead the policy review. Before the week-ten board meeting, investigate six departments and choose an intervention for each.",
    "hudLabel": "THE POLICY",
    "weeks": 10,
    "reviewButton": "Enter the week-ten review",
    "reviewEyebrow": "WEEK TEN · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-TEN DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The office days start to matter.", "summary": "You made real joint work visible and kept enough trust for the next step. The policy now has a purpose people can see beyond the badge count."},
      "fragile": {"title": "Movement, with loose ends.", "summary": "Some teams now work together better, but your choices left blockers or strained relationships. Your case notes show where another move would help."},
      "stalled": {"title": "Full desks. Unchanged work.", "summary": "The attendance chart stayed ahead of the collaboration. Use the case notes to see which assumptions and choices kept the teams stuck."}
    },
    "restart": "Try a different review",
    "restartTitle": "Start another review?"
  }
};
