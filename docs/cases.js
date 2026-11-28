/* Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Business Systems Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The moving date",
    "opening": "“The pilot is moving. You’ll have the first report draft soon.”",
    "mission": "Deliver one usable weekly-report draft.",
    "takeaway": "When a date keeps moving, find out what the next piece of work is and whether the person doing it has the time.",
    "transferQuestion": "A packaging team has moved its prototype date twice. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "A revised plan from the team lead, with a date for each remaining step.", "correct": false, "why": "A new plan with new dates can look as reassuring as the old one. It still does not show what has been built, who is building it, or whether they have the hours."},
      {"label": "The smallest prototype they could test, who is making it, and when they can work on it.", "correct": true, "why": "This ties the next step to something you can see and to a person with real time to do it. It helps whether the problem turns out to be ownership or hours."},
      {"label": "An account of what pulled the team off the prototype each time the date moved.", "correct": false, "why": "The reasons are worth knowing, but this looks backward. You can learn every reason and still have no agreed next piece of work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The first weekly-report draft has slipped three times. Yuki leads the pilot, and an analyst on her team is working on it with her. She says the team has been stretched. The sponsor has had three upbeat updates, and nobody outside Systems has seen a draft yet.",
        "opening": "“It’s been a heavy few weeks, but we’ve booked time for the pilot now. The draft should come together quickly.”",
        "firstLine": "“Come in. It’s been a heavy few weeks, but the time is booked now. The draft should come together quickly.”",
        "takeaway": "When the time is there and the date still moves, the first piece of work may have no owner. Agree what the draft contains and who writes it, then set a day for a colleague to read it.",
        "noteTitle": "The moving date",
        "unlockLine": "“He’s writing it, and Finance reads it on Friday. I should have pinned that down weeks ago.”",
        "mixedLine": "“That buys us some room. I’m still not sure who writes the next one.”",
        "weakLine": "“I’ll explain it to the sponsor. The draft still has nobody’s name on it.”",
        "evidence": [
          {"id": "work", "label": "Open the draft folder", "icon": "file", "title": "The shared draft folder", "text": "The folder holds a kickoff deck, a workflow diagram and a test dataset saved two weeks ago. There is no report draft. The task list says “Draft report: Systems” with no person’s name against it."},
          {"id": "timeline", "label": "Read the delivery log", "icon": "clock", "title": "Delivery log, last three weeks", "text": "The date moved from Tuesday to Friday, then to “next week.” Each update says “in progress” and gives no reason. The team calendar shows two four-hour pilot blocks every week. The last two were spent revising the workflow diagram."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: “Things have been busy. I assumed the analyst would start the first version. He thought I wanted the whole process mapped out first. I suppose we never agreed what the first draft should contain.” She adds that he has had a lot on."}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The team is too stretched to give the draft real time.", "correct": false, "why": "Yuki does say things have been busy. But the delivery log shows two four-hour pilot blocks every week, spent on the diagram, and neither the folder nor Yuki points to anyone short of hours."},
          {"id": "unowned", "label": "Nobody has agreed what the first draft is or who writes it.", "correct": true, "why": "The draft folder’s task list says “Systems” and names no person. In private, Yuki says she and the analyst were each waiting for the other, and the delivery log shows the booked hours went into the diagram. That is what a moving date looks like in the work. It says nothing about anyone’s motives."},
          {"id": "intent", "label": "The draft is waiting for the process design, which has to come first.", "correct": false, "why": "In private, Yuki says the analyst thought the process had to be mapped first, while she expected a draft. Nobody decided it. The delivery log shows two weeks of booked time went into the diagram, and no draft came out."}
        ],
        "actions": [
          {"id": "extend", "label": "Give Yuki one more week, with a check-in on Friday.", "detail": "Keep the scope as it is and ask her what she will be able to show you then.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A better plan, still no draft", "outcome": "Yuki is grateful and brings a clearer plan to Friday’s check-in. The analyst still does not know the draft is his to write, so there is nothing for anyone to read. You kept goodwill and lost a week.", "lesson": "More time only helps once someone knows the work is theirs to do."},
          {"id": "escalate", "label": "Ask Yuki to explain the delay to the sponsor herself.", "detail": "Put it on next week’s steering agenda so the sponsor hears the reasons first-hand.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A careful explanation, no draft", "outcome": "Yuki prepares a polished explanation and chooses every word with care. The meeting goes smoothly. The draft is still unassigned, and your next conversation with her is guarded.", "lesson": "Asking someone to explain a delay in public gets you a better explanation. It does not get the draft written."},
          {"id": "small", "label": "Agree a one-page draft for Friday, written by the analyst.", "detail": "Use this week’s booked hours, and have a colleague read it that afternoon.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "Finance reads a first draft", "outcome": "Yuki and the analyst agree what goes on the page and that he writes it. She drops two optional sections. On Friday a colleague in Finance reads a real draft and sends back three useful questions.", "lesson": "Swap an open promise for the smallest draft someone can read, and make sure one person knows it is theirs."},
          {"id": "takeover", "label": "Lend Yuki an analyst from your team to write the first draft.", "detail": "Show what a good first draft looks like, then hand the next one back to Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A useful example, unclear ownership", "outcome": "Your analyst produces a draft. It proves the task can be done, but Systems now sees the pilot as your project. Next week’s report has no owner unless you hand it back clearly.", "lesson": "Doing the first one for a team proves it can be done. The team still has to own the second one."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The first weekly-report draft has slipped three times. Yuki leads the pilot, and an analyst on her team is writing it. Two of her colleagues are on emergency leave, so the analyst has been covering the service desk. The sponsor is asking whether Systems is taking the pilot seriously.",
        "opening": "“We’re nearly there. Two quiet hours on Thursday morning and the draft is done.”",
        "firstLine": "“Come in. We’re nearly there. If the analyst gets two quiet hours on Thursday morning, the draft is done.”",
        "takeaway": "A date can slip for a real reason. Ask what the person needs to finish before you ask why it is late.",
        "noteTitle": "A real capacity gap",
        "unlockLine": "“Two quiet hours was all he needed. The draft is with Finance.”",
        "mixedLine": "“That takes some pressure off. The draft still isn’t finished.”",
        "weakLine": "“I’ll hold to the date. I just don’t know where the hours are coming from.”",
        "evidence": [
          {"id": "work", "label": "Open the draft folder", "icon": "file", "title": "The shared draft folder", "text": "Four of the five report sections are written, each with the analyst’s name on it. The last section, the summary, has a checklist and an estimate of two hours. A note at the top of the draft says “paused for desk cover.”"},
          {"id": "timeline", "label": "Read the delivery log", "icon": "clock", "title": "Delivery log, last three weeks", "text": "The date first moved the day two colleagues went on emergency leave. Every booked pilot block since then went to covering the service desk. Yuki’s last two updates ask for someone to cover the desk on Thursday morning. Neither request got a reply."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki opens the draft on her screen: “He’s done the hard part. Only he can write the summary. I’ve asked twice for cover on Thursday morning. If that doesn’t happen, I honestly don’t know when he’ll get two free hours.”"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The draft is nearly done, and the hours to finish it were taken away.", "correct": true, "why": "The folder shows four of five sections done under the analyst’s name. The log shows the pilot time going to desk cover after the emergency leave, and Yuki has asked for cover twice."},
          {"id": "unowned", "label": "Nobody has agreed what the first draft is or who writes it.", "correct": false, "why": "That would fit a moving date. But the draft folder shows the analyst’s name on four finished sections, and the last one has a checklist. The work has an owner. What went missing was his time."},
          {"id": "pressure", "label": "The date keeps sliding because nothing holds the team to it.", "correct": false, "why": "A firmer date would not bring back the hours that went to desk cover. The brief says the analyst has been covering the service desk, and the delivery log shows each slip followed a loss of booked time."}
        ],
        "actions": [
          {"id": "protect", "label": "Find someone to cover the service desk on Thursday morning.", "detail": "Keep the analyst on the draft, and ask Yuki to send it to a reader that afternoon.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The draft is finished on Thursday", "outcome": "You borrow a colleague from another team for the desk. The analyst finishes the draft by noon, and a reader in Finance has it by two. You show the sponsor the draft and explain the emergency leave. Yuki says she will raise the next problem sooner.", "lesson": "When the work exists and the gap is a few hours, find the hours. Pushing harder on the person will not create them."},
          {"id": "recommit", "label": "Ask Yuki to commit to a firm date in front of the sponsor.", "detail": "It answers the sponsor’s question and gives the team a fixed day to plan the desk around.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A promise without the hours", "outcome": "Yuki agrees in the meeting. The desk still needs covering, so the analyst finishes the draft late in the evening between calls. You get a draft with mistakes in it, and Yuki stops asking you for help.", "lesson": "A public promise does not add hours to anyone’s week. Check what the promise is up against first."},
          {"id": "pause", "label": "Pause the pilot until both colleagues are back from leave.", "detail": "Tell the sponsor the new date and take the pressure off a short-staffed team.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a missed chance", "outcome": "The team is grateful. A draft that needed two hours sits untouched for two weeks, and the sponsor’s doubts grow while nothing moves. The pause was fair, just much bigger than the problem.", "lesson": "Size the fix to the gap. Two missing hours do not need a two-week pause."},
          {"id": "handoff", "label": "Have an analyst from another team finish the draft.", "detail": "Leave Yuki’s analyst on the desk, and have the new person finish it this week.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "The handoff eats some of the time saved", "outcome": "The new analyst needs a briefing and then asks Yuki’s analyst to check the work. The draft moves forward, but it takes more of his time than the desk cover would have.", "lesson": "Handing work to someone new has a cost. Count the briefing and checking before you assume it is faster."}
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
    "opening": "“Our side is ready. The part we’re waiting on sits with Systems.”",
    "mission": "Complete one useful shift-handover summary.",
    "takeaway": "When one team says it is waiting on another, try the handoff with someone from each side before you decide who needs to act.",
    "transferQuestion": "Marketing says a concept test is waiting on Research. Research says it delivered the questionnaire. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the sponsor to decide which team owns the delay.", "correct": false, "why": "That asks someone further from the work to judge between two accounts. Looking at the questionnaire would tell you more, and sooner."},
      {"label": "Ask both teams for a written timeline of what was sent and when.", "correct": false, "why": "A timeline helps, but each team will write its own version. It still will not show whether the questionnaire works for the test."},
      {"label": "Sit down with one person from each team and try the questionnaire.", "correct": true, "why": "Trying it together shows whether the delivery works, is missing something, or was never picked up. Both teams see the same answer at once."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Dee says Operations still cannot get into the new handover-summary workflow. Systems says it was delivered and the access ticket is closed. The pilot has not run on a single shift.",
        "opening": "“We’re ready on our side. The minute Systems sorts out access, we’ll run it.”",
        "firstLine": "“Come in. We’re ready on our side. The minute Systems sorts out access, we’ll run it.”",
        "takeaway": "A blocker can stay in the updates after it is gone. Check the handoff together and name the person who takes the next step.",
        "noteTitle": "The handoff nobody owns",
        "unlockLine": "“The link worked first time. One of my supervisors has the next shift.”",
        "mixedLine": "“That helps a bit. Nobody on my side owns the first real shift yet.”",
        "weakLine": "“Systems says the ticket is closed, and my team feels blamed. We’re no closer to running it.”",
        "evidence": [
          {"id": "work", "label": "Inspect the shared workspace", "icon": "file", "title": "The shared workspace", "text": "The workspace opens with Operations’ test account. Today’s shift log and a sample summary are both there. The access record shows that no Operations user has signed in since the link was sent."},
          {"id": "timeline", "label": "Follow the ticket history", "icon": "clock", "title": "Ticket history", "text": "Systems closed the access ticket nine days ago, sent the link, and asked Operations to name a tester. Operations’ next two updates still said “waiting for access.” Neither side logged a new error or request."},
          {"id": "conversation", "label": "Ask Dee about the handoff", "icon": "chat", "title": "Dee, at the handover desk", "text": "Dee says: “I carried the blocker over from last week’s note. I didn’t know the ticket had closed. We never decided who on my side would try it, and the supervisors worry it’s one more screen to learn.” She opens the link while you watch. It works."}
        ],
        "diagnoses": [
          {"id": "systems", "label": "Systems has handed over a workflow that does not work yet.", "correct": false, "why": "The shared workspace opens with Operations’ account, and the ticket history shows no error was ever logged. Nobody in Operations has tried it, so nothing has had the chance to fail."},
          {"id": "stale", "label": "An old blocker is still in the updates, and nobody has taken the next step.", "correct": true, "why": "Systems says the ticket is closed, yet Dee still talks about waiting for access. The ticket history shows it closed nine days ago, with a request for a tester that nobody answered. The handoff is sitting between the two teams."},
          {"id": "training", "label": "The supervisors need training before anyone can try it.", "correct": false, "why": "In private, Dee mentions a worry about one more screen. But nobody has tried it yet, so there is no sign that skills are the gap. What is missing is a person whose job it is to run the first shift."}
        ],
        "actions": [
          {"id": "escalate", "label": "Ask the Systems director to confirm that access is working.", "detail": "A note from the top settles the question and stops the two teams going back and forth.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong team gets chased", "outcome": "The director replies that the ticket is closed and resends the link. Operations hears it as blame, and both teams spend the week defending their updates. Nobody on Dee’s team has been asked to try it.", "lesson": "Before you chase another team, check whether the thing you are waiting for is already there."},
          {"id": "joint", "label": "Have one person from each team produce one summary together.", "detail": "Use a real shift log, and agree before they leave who runs the next shift’s summary.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The handoff gets done", "outcome": "The link works first time. Together they produce a summary from today’s log, and an Operations supervisor takes the next shift’s trial. Dee’s update changes from “waiting” to a name and a date.", "lesson": "When two teams disagree about a handoff, have them try it together. It takes minutes and settles the question for both."},
          {"id": "tracker", "label": "Set up a shared tracker of open items between the two teams.", "detail": "Each team lists what it is waiting for and who owns it, reviewed at Monday’s meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Clearer records, a slower answer", "outcome": "The tracker shows the two teams describe the same item differently. It takes until Monday’s meeting to learn the link works, and another week has gone.", "lesson": "A tracker is good for keeping track. When a five-minute check would answer the question, do the check first."},
          {"id": "training", "label": "Book the supervisors a one-hour session on the new workflow.", "detail": "Use a sample shift log, so they see it working before anyone tries a live shift.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "More confidence, no owner", "outcome": "The supervisors like what they see, and one of them tries the sample. Nobody leaves the session owning the next live shift, so the pilot drifts again within a week.", "lesson": "Training helps people feel ready. Someone still has to own the first real run."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Dee says the new handover-summary workflow fails when Operations loads a real shift log. Systems says it was delivered and the access ticket is closed. The pilot has not run on a single shift.",
        "opening": "“We’re ready on our side. Once Systems fixes its end, we’ll run it on a real shift.”",
        "firstLine": "“Come in. We’re ready on our side. Once Systems fixes its end, we’ll run it on a real shift.”",
        "takeaway": "When a tool that was handed over fails on real work, give the fix one owner and test it with the file that broke.",
        "noteTitle": "A real gap in the handoff",
        "unlockLine": "“Systems fixed the import, and today’s log runs. We’ll use it on the next live shift.”",
        "mixedLine": "“We can keep going for now. The import still breaks on a real log.”",
        "weakLine": "“Same file, same error. I’ll stop believing ‘delivered’ until I see it run.”",
        "evidence": [
          {"id": "work", "label": "Inspect the shared workspace", "icon": "file", "title": "The shared workspace", "text": "The sample summary runs on last month’s shift log. Today’s log has a new column layout, and the import stops with an error before any summary appears. An Operations tester saved the error and the file that fails."},
          {"id": "timeline", "label": "Follow the ticket history", "icon": "clock", "title": "Ticket history", "text": "Systems closed the access ticket when the sample ran. The same day, Operations opened a second ticket about the log format, with the failing file attached. The second ticket has no owner in Systems. Operations’ updates since then say “waiting on Systems.”"},
          {"id": "conversation", "label": "Ask Dee about the handoff", "icon": "chat", "title": "Dee, at the handover desk", "text": "Dee says: “We tried it on Tuesday with a real log and it fell over. Sam has Thursday’s shift booked to try again. If Systems can fix the format, or give us a checked way to convert the file, we’re ready.”"}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Operations is still pointing at a ticket that has already closed.", "correct": false, "why": "The access ticket did close. But the ticket history shows Operations opened a second ticket the same day, with the failing file attached, and that one has no owner. The blocker is new, and it is real."},
          {"id": "impossible", "label": "The workflow does not suit the way Operations runs its shifts.", "correct": false, "why": "The workflow fails on one kind of file, and the brief says that is a real shift log. A fault that specific points to a fix in the import. It does not show the whole workflow is wrong for Operations."},
          {"id": "interface", "label": "The workflow handles the sample but not the current shift logs.", "correct": true, "why": "Operations is ready, and the workflow fails when it loads a real shift log. The shared workspace shows the sample runs and today’s log stops at the import. The ticket history shows nobody in Systems has picked up the second ticket."}
        ],
        "actions": [
          {"id": "push", "label": "Ask Operations to run the live trial on the agreed date.", "detail": "Systems has closed its ticket, so hold both teams to the plan and review what happens.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same file fails again", "outcome": "The tester loads a real log and gets the same error. Dee stops believing that “delivered” means anything, and the problem with real logs still has no owner.", "lesson": "A closed ticket tells you a job was marked done. Check it with the file the other team will really use."},
          {"id": "manual", "label": "Have Systems convert this week’s shift logs by hand.", "detail": "Operations can start learning the summary step while Systems looks into the failure.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Some learning, the fix still open", "outcome": "The team tries the summary on a converted log and gives useful feedback. The conversion takes an hour a day, and the real fix still has no owner.", "lesson": "A stopgap is fine for a week. Give the real fix an owner on the same day."},
          {"id": "rebuild", "label": "Let Operations build its own version of the workflow.", "detail": "Give Dee a small budget, so her team stops waiting in another department’s queue.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small fix becomes a second project", "outcome": "Operations starts its own version and soon needs help to keep it running. You may gain independence later, but a small fix has turned into a build project.", "lesson": "Moving the work to another team is a big change. Try the small fix first."},
          {"id": "fix", "label": "Ask Systems to own the fix and test it on the log that failed.", "detail": "Then Operations tries it on the next live shift, as a second check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Today’s log runs", "outcome": "A Systems developer takes the problem and fixes the column mapping. The failing file now runs. On the next live shift Operations produces its first real summary, and both teams agree to test future handoffs on a real log.", "lesson": "Count a handoff as done when the receiving team has run it on its own real work."}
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
    "opening": "“Before this goes further, I’d like one more look at the data and controls.”",
    "mission": "Test one spend summary responsibly.",
    "takeaway": "A useful review names the risk it is checking and who can sign it off. Look at the risk before you decide the process is the problem.",
    "transferQuestion": "A procurement pilot has been waiting for sign-off for a month. Which question best separates necessary review from an endless process?",
    "transferOptions": [
      {"label": "What risk is still open, what would settle it, and who can sign it off?", "correct": true, "why": "A review that can say what would close it can protect the company and still let the work move."},
      {"label": "Could a smaller version of the pilot go ahead while the review continues?", "correct": false, "why": "Sometimes that helps, but you do not yet know what the review is checking. A smaller pilot may carry the same risk."},
      {"label": "Can the review run alongside the pilot, with a firm date to finish?", "correct": false, "why": "That assumes the pilot is safe to run while the review is open. You need to know what the review protects first."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The spend-summary test has passed two reviews using sample records. The team has since added another month of sample records, and Martin has asked for one more, wider review before it runs. The test uses both Finance and Procurement data.",
        "opening": "“The checks so far look good. I’d just like the wider group to be comfortable before we go ahead.”",
        "firstLine": "“Come in. The checks so far look good. I’d just like the wider group comfortable before we go ahead.”",
        "takeaway": "When every finished check leads to a new one, find out who has the power to give the final yes. If nobody in the room has it, ask the sponsor to name someone.",
        "noteTitle": "The review that never ends",
        "unlockLine": "“Good. I can sign this now, and we know what would need a fresh review.”",
        "mixedLine": "“That helped. I still don’t know who can sign for the whole test.”",
        "weakLine": "“I wish I’d heard about that before it happened. We need to talk about how decisions get made.”",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The data owner and the control reviewer both signed the checklist, which covers any sample records in the approved workspace. The extra month uses the same sample fields. Martin’s new request asks for “broader assurance” and lists no new risk. On the cover sheet, the final approval line is blank and marked “to be named by the sponsor.”"},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval history", "text": "After the data check closed, a controls check was added. After that closed, Martin asked for a steering review. The rollout rules say the sponsor names the final approver for any test that uses more than one department’s data. The sponsor has not named one."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: “I’m comfortable with the controls we documented. I can sign for Finance. I can’t sign for Procurement, and nobody has told me who can. So I ask for the wider group. The extra month is more of the same, really.”"}
        ],
        "diagnoses": [
          {"id": "privacy", "label": "The extra month of records changes what the earlier reviews covered.", "correct": false, "why": "The review packet shows the extra month uses the same sample fields, and Martin’s request names no new risk. In private, Martin calls it more of the same."},
          {"id": "closure", "label": "Nobody has the power to say the review is finished.", "correct": true, "why": "Two checks are signed and no new risk has been raised. The test uses Finance and Procurement data, and nobody has been named to give the final yes for both. Until the sponsor names someone, each finished check leads to another."},
          {"id": "remove", "label": "Finance’s approval steps are too heavy for a small test like this.", "correct": false, "why": "The two checks did real work and finished. A lighter process would still need someone with the power to give the final yes, and nobody has it yet."}
        ],
        "actions": [
          {"id": "committee", "label": "Take the test to the wider group Martin asked for.", "detail": "Invite Legal, Procurement and IT to one meeting, so everyone sees the same evidence.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More reassurance, still no decision", "outcome": "The group asks good questions and books a follow-up. Nobody in the room can give the final yes for both departments, so the follow-up becomes the next review.", "lesson": "Adding reviewers does not give you a decision. Make sure someone in the room is able to make it."},
          {"id": "bypass", "label": "Run the test now, since two reviews have already passed.", "detail": "Tell Martin you are treating the signed checks as enough, and send him the results.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A result, and a damaged working relationship", "outcome": "The test runs, but Martin hears about it afterward. Your next meeting is about how decisions get made, and from then on he copies more people into every review.", "lesson": "Going around a slow review fixes this week and makes the next review slower."},
          {"id": "close", "label": "Ask the sponsor to name who gives the final yes.", "detail": "Bring the two signed checks and Martin’s request, and ask for a decision this week.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "The sponsor names an approver", "outcome": "The sponsor names Martin as the final approver for this test, Procurement data included. Martin confirms he has no new risk to raise and signs that afternoon. The test runs on sample records, and any move to real data will need a fresh review.", "lesson": "When nobody at the table can close a review, go to the person who decides who can."},
          {"id": "deadline", "label": "Have a Procurement reviewer check one sample summary with Martin.", "detail": "Make Martin the owner, and aim to clear Procurement’s part by Friday.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Two happy reviewers, no final yes", "outcome": "Martin and the reviewer go through a sample summary on Thursday and find nothing new. Both say they are happy. Neither of them can give the final yes for a test that crosses two departments, so the packet waits for the wider group again.", "lesson": "A small check helps when something is left to check. Here the question was who decides, and only the sponsor could answer it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The spend-summary test has already run twice on approved sample records. The team has now swapped in a fresh export of last month’s spending, to try it on real numbers, and Martin has asked for one more review before it runs. The data owner says a cleaned version of the export will be ready tomorrow morning.",
        "opening": "“The checks so far look good. The new data needs one more look, and the data owner is already on it.”",
        "firstLine": "“Come in. The checks so far look good. The new data needs one more look, and the data owner is on it.”",
        "takeaway": "When the data changes after sign-off, a new review may be doing its job. If the fix is a day away and the shortcut is risky, wait the day.",
        "noteTitle": "A genuine data risk",
        "unlockLine": "“That file is clean. I’ve signed it, so run the real numbers this afternoon.”",
        "mixedLine": "“That keeps people busy. The real-data run still depends on the cleaned file.”",
        "weakLine": "“The sponsor’s yes doesn’t change what’s in that file. We have to sort out the data first.”",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The review packet", "text": "The new export includes supplier bank details and staff expense descriptions. The outside service the test uses is not approved for those fields. Martin has highlighted the columns. A note from the data owner says the cleaned file, without them, will be ready at nine tomorrow."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval history", "text": "The first review approved sample records only, and the test has run twice on them since. Yesterday the team swapped in the full export. Martin replied the same day that it holds bank details, and that he will close the review the morning the cleaned file arrives. Nobody has run the full export yet."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: “The sample runs have told us what they can. The real numbers are the point now, just without supplier bank details in them. Give the data owner until tomorrow morning. I’ll check the cleaned file and sign it off before lunch.”"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "The new export brings in data the first review never covered.", "correct": true, "why": "The first review covered sample records only. The new export holds restricted fields, including supplier bank details, and the review has a clear end: the cleaned file the data owner has promised for tomorrow morning."},
          {"id": "endless", "label": "Each sign-off leads to another review, so the test never runs.", "correct": false, "why": "This review follows a real change in the data, and it has an end in sight. The data owner’s cleaned file is due tomorrow morning, and that is what the review is waiting for."},
          {"id": "stop", "label": "Real finance data is too sensitive to use in a pilot this early.", "correct": false, "why": "The trouble is a few restricted fields, and the data owner is already taking them out. Once they are gone, the real numbers can be used."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to approve the full export today.", "detail": "The sponsor can weigh the risk against the value of real numbers and decide.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "A senior yes does not remove the risk", "outcome": "The sponsor asks what is in the export. The answer stops the test, and the team spends the week explaining how it handles data. That costs far more than the one day it was meant to save.", "lesson": "When a review names a real risk, deal with the risk. A more senior yes does not make it go away."},
          {"id": "safe", "label": "Wait one day for the data owner’s cleaned file.", "detail": "Tell the team to leave the full export alone, and book the real-data run for tomorrow afternoon.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "One day’s wait, then real numbers", "outcome": "The cleaned file arrives at nine. Martin checks it and signs off before lunch, and the team runs the summary on real spending that afternoon. Nothing restricted left the company, and the wait cost one day.", "lesson": "When the fix is already on its way and the shortcut carries real risk, waiting a day is the fastest safe choice."},
          {"id": "delay", "label": "Run the summary on sample records again today, with one analyst owning it.", "detail": "The team keeps moving while the file is cleaned, and the analyst reports back by five.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "A busy day with nothing new learned", "outcome": "The run goes smoothly and gives the same results as the two sample runs before it. The analyst loses a day of other work, and the real-data run still waits for tomorrow’s file.", "lesson": "A small test is worth running when it can tell you something new. A third run on the same sample could not."},
          {"id": "policy", "label": "Ask Finance to write rules for using real data in pilots.", "detail": "Martin and the data owner draft guidance, so every future test knows the limits.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "Useful rules, a stalled test", "outcome": "The guidance will help later. This test already had a clear way forward, so the work takes up Martin’s time without moving it.", "lesson": "Save the wider rulebook for questions nobody has answered yet. This one already had an answer."}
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
    "opening": "“It’s specialist work, and it’s in hand. Tell me what you need to understand.”",
    "mission": "Make one planning recommendation reproducible.",
    "takeaway": "Expertise belongs to the team once someone else can repeat the method and knows when to stop and ask.",
    "transferQuestion": "A senior sensory scientist is the only person who can run a valuable analysis. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "A colleague runs one analysis while the scientist watches, and notes its limits.", "correct": true, "why": "Doing it once, with the limits written down, passes on the skill itself. Files and talks pass on information."},
      {"label": "The scientist writes a full step-by-step guide to the method for the team.", "correct": false, "why": "A guide is useful, but nobody knows what it leaves out until someone tries to follow it. Practice shows the gaps."},
      {"label": "A colleague sits in on every analysis the scientist runs next quarter.", "correct": false, "why": "Watching builds familiarity, but the colleague may never take the controls. You only learn whether they can do it when they run one."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz produces useful weekly planning recommendations. The pilot has stalled twice while he was away. He says a second planner will take over routine weeks once she is ready.",
        "opening": "“Our second planner will get there. It takes judgment, especially in the unusual weeks. Until then, I have it in hand.”",
        "firstLine": "“Come in. Our second planner will get there. It takes judgment in the unusual weeks, but I have it in hand.”",
        "takeaway": "If the work stops when one person is away, nobody else has been let in to practice. Give a colleague the files and a coached run.",
        "noteTitle": "Knowledge in one head",
        "unlockLine": "“She matched my result. Routine weeks are hers now, and the odd ones come to me.”",
        "mixedLine": "“She has more to go on. She still hasn’t run a week herself.”",
        "weakLine": "“That’s what I was worried about. Without the working files, she was guessing.”",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The method folder", "text": "The team folder holds the finished recommendations. The prompts, data-cleaning rules and notes on unusual weeks are in Tomasz’s personal folder. The second planner has asked for access twice. Both requests are still open."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record", "text": "The last two runs were missed while Tomasz was out. A handover session last month turned into a presentation of results. The second planner has never run the method herself, with or without Tomasz there."},
          {"id": "conversation", "label": "Ask about a second operator", "icon": "chat", "title": "Tomasz and the second planner", "text": "Tomasz says: “She could learn the routine steps. It’s just quicker if I do it, and promotion weeks need care.” The second planner says she has built plans like this before but has never seen the working files."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The method lives with Tomasz, and nobody else has had a chance to practice.", "correct": true, "why": "The pilot stalls whenever Tomasz is away, so nobody else can run it yet. The method folder shows his working files sit in his personal folder, and the coverage record shows the second planner has never run the method herself."},
          {"id": "obsolete", "label": "Ordinary weeks could be handed over, but unusual weeks still need his judgment.", "correct": false, "why": "That would explain some caution. But the second planner says she has never seen the working files, so she has not had the chance to learn even the ordinary weeks."},
          {"id": "unqualified", "label": "The second planner does not yet have the experience to take it on.", "correct": false, "why": "In conversation, she says she has built plans like this before. She has never had the files or a turn at the method, so nobody knows yet what she can do."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to walk the team through his method in detail.", "detail": "Book an hour, so the second planner hears how he handles the unusual weeks.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Better understanding, same dependence", "outcome": "The team understands the recommendations better. The next run still needs Tomasz, because nobody has done one themselves.", "lesson": "Hearing how a result was made is different from being able to make it."},
          {"id": "remove", "label": "Give the second planner next week’s run on her own.", "detail": "Ask Tomasz to stay out of it, so you find out what she can really do.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Thrown in without the method", "outcome": "She has to guess at the cleaning steps and gets a different answer. Tomasz takes it as proof that only he can do it, and the gap you wanted to close gets wider.", "lesson": "Test whether someone can work alone after they have had the files and some practice."},
          {"id": "copy", "label": "Move Tomasz’s working files into the shared team folder.", "detail": "Give the second planner the same prompts, rules and notes he uses each week.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "She has the files and still needs the judgment", "outcome": "She can read the files, which is a real step. She still cannot tell which weeks need judgment. A run with Tomasz beside her would show what the files leave out.", "lesson": "Files pass on the steps. Practice shows the judgment the files skip."},
          {"id": "pair", "label": "Have the second planner run this week’s plan with Tomasz coaching.", "detail": "She does the work while he explains the unusual weeks.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "A second person can run it", "outcome": "She runs the method while Tomasz coaches. They write down two rules that were only in his head, match his result, and agree which weeks still come to him. The next routine run has real cover.", "lesson": "Make the expert the coach. Then check the learner can repeat a result and knows when to call for help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz produces useful weekly planning recommendations. He has held back a full handover to a second planner, and the sponsor worries he is protecting his turf.",
        "opening": "“Our second planner is doing well on ordinary weeks. Promotion weeks are the tricky part, and we’re working on that.”",
        "firstLine": "“Come in. Our second planner is doing well on ordinary weeks. Promotion weeks are the tricky part.”",
        "takeaway": "A careful handover can look like holding on. Hand over what the learner can already do, and test the hard case together.",
        "noteTitle": "A handover with one hard case",
        "unlockLine": "“She has ordinary weeks from Friday, and she spotted the promotion week. That’s the handover.”",
        "mixedLine": "“It’s a step. I still want to see her handle a promotion week with me first.”",
        "weakLine": "“I wish we’d waited. The promotion-week problem is in other people’s plans now.”",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The method folder", "text": "The prompts, cleaning rules and a worked example are in the team folder. The second planner repeated a standard week correctly last Tuesday. A recent promotion week went wrong when the tool read a short spike in demand as a lasting change. Tomasz logged the case."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record", "text": "Two coached runs took place last week. Tomasz has booked a paired run on the promotion-week case for this afternoon, and a handover of routine weeks on Friday. The sponsor’s note asking for a full handover now is still unanswered."},
          {"id": "conversation", "label": "Ask about a second operator", "icon": "chat", "title": "Tomasz and the second planner", "text": "The second planner says: “I can do the ordinary weeks. I can’t yet tell when a demand spike needs different handling. We’re testing that this afternoon.” Tomasz adds: “I’d rather she meets that case with me than on a live plan.”"}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is slowing the handover so he stays the one everyone needs.", "correct": false, "why": "The sponsor’s worry is understandable, and his reply is overdue. But Tomasz says she is doing well on ordinary weeks, and the folder and the coverage record show the files are shared, coached runs have happened and the routine handover has a date."},
          {"id": "boundary", "label": "Ordinary weeks are ready to hand over; promotion weeks still need testing.", "correct": true, "why": "She handles ordinary weeks, and promotion weeks are the one hard case. The method folder shows the promotion-week failure is logged, and the coverage record shows a paired test is booked. The gap is specific, and someone owns it."},
          {"id": "abandon", "label": "The promotion-week failure shows the tool is not ready for planners.", "correct": false, "why": "Ordinary weeks are going well. The trouble is one kind of week, and Tomasz and the second planner are already working on it."}
        ],
        "actions": [
          {"id": "publish", "label": "Share the method with every planner this week.", "detail": "More users will find the remaining problems faster, and it answers the sponsor’s worry.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known problem spreads", "outcome": "Several planners use it on promotion weeks and get misleading plans. The warning about demand spikes got lost in the rush.", "lesson": "Before you share a method widely, make sure people know the case where it goes wrong."},
          {"id": "expert", "label": "Keep every run with Tomasz until promotion weeks are solved.", "detail": "No wrong plan goes out while the hard case is being tested.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Safe, and stuck", "outcome": "No bad plans go out. But the second planner stops practicing weeks she can already handle, and one hard case now holds back all the rest.", "lesson": "Do not let one hard case stop people practicing the easy ones."},
          {"id": "bounded", "label": "Hand over ordinary weeks now, and test promotion weeks together.", "detail": "Use the test to agree which weeks still go back to Tomasz.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "A handover with a clear stopping point", "outcome": "They write a short rule for when a plan goes back to Tomasz. The second planner takes ordinary weeks from Friday and correctly flags a promotion week in practice. You show the sponsor the rule and the date, and the worry about turf fades.", "lesson": "Write down when a plan should go back to the expert. That rule is what makes the handover safe."},
          {"id": "video", "label": "Record Tomasz explaining the promotion-week failure.", "detail": "Planners watch it before using the tool, and the sponsor sees real progress.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good recording, untested", "outcome": "The recording is clear. You still do not know whether the second planner would spot the problem in a new case. One practice run would tell you.", "lesson": "Watching an explanation is weaker proof than doing it once."}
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
    "opening": "“The summary is coming along well. We’ve learned a lot about what it needs.”",
    "mission": "Give a dispatcher one useful exception summary.",
    "takeaway": "Tell apart the extras that would be nice from a change the first test really needs. Run the test, or make the one change that makes it worth running.",
    "transferQuestion": "An insights pilot keeps gaining new data sources. When is adding another source justified before the first test?",
    "transferOptions": [
      {"label": "When the source is cheap to add and the team already has access to it.", "correct": false, "why": "Easy additions still push back the first result, and they make it harder to tell what helped."},
      {"label": "When the first test cannot work without it, and adding it is a small change.", "correct": true, "why": "Then the change repairs the test. Adding a source because more might be better only delays it."},
      {"label": "When the people who will use the pilot have asked for it in feedback.", "correct": false, "why": "User requests are worth hearing, but users ask for many things. The question is whether the first test can work without it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed task is one daily exception summary for the dispatcher, who has tried a sample and marked it up. Carla wants to link in forecasting data before the first live trial.",
        "opening": "“The dispatcher liked the sample. With forecasting linked in, it could be much more than a summary.”",
        "firstLine": "“Come in. The dispatcher liked the sample. Link in forecasting and it could be much more than a summary.”",
        "takeaway": "When the first test could run now, run it. Keep the new ideas on a list, and choose the next one after the dispatcher has used the summary on a live day.",
        "noteTitle": "The plan that keeps growing",
        "unlockLine": "“The dispatcher used it on a live day and found one gap. That’s the next change. The rest can wait.”",
        "mixedLine": "“That settles something about the plan. I’m not sure it got the dispatcher what they need.”",
        "weakLine": "“Forecasting needs more data than I thought. The dispatcher is still waiting.”",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The scope board", "text": "The dispatcher marked the sample “useful as is” and asked to try it on a live day. The board now also lists route planning, supplier messages and a forecasting dashboard. None of them is needed for the summary to run."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Scope changes, this month", "text": "The first live trial has moved twice, each time to fit in a new feature. Forecasting is the third addition this month. Each one brought its own data requests."},
          {"id": "conversation", "label": "Ask Carla what must ship", "icon": "chat", "title": "Carla, at the drafting table", "text": "Carla says: “Honestly, the dispatcher could try it now. But with forecasting in, the launch would really stand out.” She adds that forecasting would help the dispatcher plan the week ahead."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The summary needs forecasting data to be useful to the dispatcher.", "correct": false, "why": "Carla says the dispatcher liked the sample, and the scope board shows it was marked “useful as is.” Forecasting might add something, but the summary works without it."},
          {"id": "lack", "label": "Carla is right to wait, since a weak first trial could set the pilot back.", "correct": false, "why": "A first trial can be small. The dispatcher already liked the sample, and the scope changes show every delay so far was to fit in an extra feature."},
          {"id": "expansion", "label": "New additions keep pushing back a trial that could run now.", "correct": true, "why": "The dispatcher liked the sample, and Carla wants one more addition before anyone uses it. The scope changes show the trial has already moved twice for new features, and forecasting is the latest."}
        ],
        "actions": [
          {"id": "first", "label": "Run the live trial this week, with the summary as it is.", "detail": "Put forecasting on a list of ideas to weigh after the dispatcher’s feedback.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "The dispatcher uses it on a live day", "outcome": "The dispatcher uses the summary on a live day and finds one missing cue that matters. Carla now has real evidence for the next change. The other ideas stay on the list.", "lesson": "Make the next addition the one the dispatcher asks for after using it."},
          {"id": "vision", "label": "Help Carla turn her ideas into a phased plan for the sponsor.", "detail": "Put the trial in phase one and forecasting in phase two, so both get funded.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A strong plan, no user evidence", "outcome": "The plan draws interest from the sponsor. It took two weeks to write, and the trial waited behind it. The plan still rests on guesses a small trial could have tested.", "lesson": "A plan can organize ideas. Only use can tell you what the dispatcher needs."},
          {"id": "ban", "label": "Freeze the scope until the first trial is finished.", "detail": "Tell Carla that no changes of any kind go in until the dispatcher has used it live.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "The trial runs, and feedback goes quiet", "outcome": "The trial runs. Carla then sits on a fair point from the dispatcher’s feedback because changes are frozen. The firm scope helped. The blanket ban made learning harder.", "lesson": "Protect the first test, but leave room for a change the user shows you is needed."},
          {"id": "all", "label": "Give Carla two more weeks to add forecasting first.", "detail": "A stronger first version may win the dispatcher over and avoid a second launch.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The trial waits again", "outcome": "Forecasting brings new data requests and the trial moves again. The team is busy, and the dispatcher still has nothing to use.", "lesson": "Adding features to the plan does not help the dispatcher today. Put the part that works in front of them first."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The agreed task is one daily exception summary for the dispatcher, who has tried a sample and marked it up. Carla wants to link in carrier status data before the first live trial.",
        "opening": "“The dispatcher’s notes were really useful. With carrier status linked in, the summary will do its job.”",
        "firstLine": "“Come in. The dispatcher’s notes were really useful. Link in carrier status and the summary will do its job.”",
        "takeaway": "Sometimes the first test really does need a change. Make that one change, test it on the cases that failed, and keep everything else for later.",
        "noteTitle": "A change the test needs",
        "unlockLine": "“It caught the delays the dispatcher marked. We’re trying it on a fresh day tomorrow.”",
        "mixedLine": "“That keeps something moving. We still don’t know if carrier data fixes this summary.”",
        "weakLine": "“It missed the same delays again. The dispatcher has stopped reading it.”",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The scope board", "text": "The dispatcher checked yesterday’s sample against what really happened. It missed four delayed loads, because the internal file does not have the carriers’ latest status. The board lists one change: add the carrier status feed."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Scope changes, this month", "text": "Carla logged the missed loads, dropped two extras she had planned, and asked for a one-day test with an approved carrier export. Her wider ideas are marked “later.” The trial date has moved once, for this change."},
          {"id": "conversation", "label": "Ask Carla what must ship", "icon": "chat", "title": "Carla and the dispatcher", "text": "Carla says: “The dispatcher spotted this one. Let’s test only those four loads with the extra data before we decide anything else.” The dispatcher adds: “Without carrier status, it misses exactly the delays I need to act on.”"}
        ],
        "diagnoses": [
          {"id": "correction", "label": "Without carrier data, the summary misses the delays it exists for.", "correct": true, "why": "The dispatcher’s notes are why Carla wants carrier status. The scope board shows the sample missed four delayed loads for lack of it, and the scope changes show Carla dropped her extras to test that one change."},
          {"id": "expansion", "label": "This is one more addition ahead of a trial that could run now.", "correct": false, "why": "This change comes from the dispatcher’s own check of the sample, and Carla wants to test only that. Running the summary as it is would test something the dispatcher has already found wanting."},
          {"id": "failure", "label": "The missed loads show the summary is not reliable enough to trial.", "correct": false, "why": "The misses have a known cause, the missing carrier status. A small test with that data can show whether it fixes them."}
        ],
        "actions": [
          {"id": "original", "label": "Run the live trial this week, with the summary as it is.", "detail": "Add carrier data after launch, once you have feedback on the basic version.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A trial that misses the point", "outcome": "The dispatcher gets a summary that still misses the loads the dispatcher marked. You learn little you did not already know, and the team concludes that the plan matters more to you than being useful.", "lesson": "Hold to the plan only while it still does the job it was made for."},
          {"id": "platform", "label": "Start a project to bring carrier data into every dispatch tool.", "detail": "Every route needs carrier status, so fix it once for every dispatch tool.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real problem grows too fast", "outcome": "The project may be worth doing. It also puts off the small test that would show whether carrier data fixes this summary.", "lesson": "A real gap can justify one small change without justifying a big project."},
          {"id": "test", "label": "Test the summary with carrier data on the loads the dispatcher marked.", "detail": "If it catches them, try a fresh day; if it misses, stop and rethink.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The marked delays show up", "outcome": "The revised summary catches the marked delays. The dispatcher tries it on a new day and notes what still needs a person’s judgment. The plan changed because of evidence, and the test stayed small.", "lesson": "Before you test a change, decide what result would make you stop."},
          {"id": "manual", "label": "Have the dispatcher check carrier status by hand during the trial.", "detail": "Run the summary as it is, and note each delay the dispatcher has to add.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A workable stopgap with a cost", "outcome": "The dispatcher can use the summary but has to redo the checking it was meant to save. It is a fair stopgap if you count that extra work and keep the data fix moving.", "lesson": "Judge a workaround by the work it saves after you count the work it adds."}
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
    "opening": "“The team is using the assistant, and we’re learning what it’s good for.”",
    "mission": "Improve one real account-preparation task.",
    "takeaway": "Usage numbers count activity. Look at the real work behind them before you decide what the numbers mean.",
    "transferQuestion": "A research assistant has high logins and enthusiastic feedback. What is the strongest next evidence of useful adoption?",
    "transferOptions": [
      {"label": "A rise in the share of staff who use it at least three times a week.", "correct": false, "why": "Regular use may mean it helps, or that people are told to use it. The number cannot tell those apart."},
      {"label": "A before-and-after look at one real task, counting checking time and quality.", "correct": true, "why": "That shows whether the whole task got better, including the time spent checking the tool’s work."},
      {"label": "Interviews with the heaviest users about how it has changed their work.", "correct": false, "why": "Interviews give good leads, but people misjudge their own time and quality. Look at the work itself."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Priya’s team has the highest usage in the rollout, and it rises every week. The team writes account briefs before client meetings. All six teams are judged on the same usage chart, with a weekly log-in challenge and a Friday reminder, and the sponsor wants every team logging in weekly.",
        "opening": "“Usage is up again this week. The team is using it on account briefs, and engagement is strong.”",
        "firstLine": "“Come in. Usage is up again this week. The team is using it on account briefs, and engagement is strong.”",
        "takeaway": "A rising usage chart tells you people opened the tool. When every team is judged on that chart, change what the rollout counts before you trust anyone’s number.",
        "noteTitle": "Activity instead of change",
        "unlockLine": "“Honestly, it’s a relief. Now we report real briefs, and the numbers mean something.”",
        "mixedLine": "“That changes something. The chart on the wall still says the same thing, though.”",
        "weakLine": "“People will notice what we reward. I’m not sure this tells us whether the briefs got better.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account brief", "icon": "file", "title": "An account brief", "text": "The brief Priya shows off was written in training, for a made-up customer. The last three briefs sent to real clients use the old template, with no sign of the assistant. One representative has a half-finished draft from the tool that he never used."},
          {"id": "timeline", "label": "Read the adoption chart notes", "icon": "clock", "title": "Usage chart notes", "text": "The chart counts people who open the assistant, in every team. Completed tasks and checking time are not recorded anywhere. Log-ins jump each Friday after the reminder, in Sales and in the other five teams. The steering deck labels the whole chart “value delivered.”"},
          {"id": "conversation", "label": "Talk with a sales representative", "icon": "chat", "title": "A sales representative", "text": "A representative says: “I open it for the challenge, like everyone else in the building. It’s the same challenge for every team. I still write briefs the old way, because I’m not sure which facts I can trust.”"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "High, rising use means the team is finding it useful.", "correct": false, "why": "The chart counts log-ins, and the weekly challenge and Friday reminder push them up. The account briefs that went to real clients still use the old template."},
          {"id": "failure", "label": "The team has tried it and does not trust it for client work.", "correct": false, "why": "The doubt is real, but nobody has tried it on a live brief with someone checking. There is no result yet, good or bad."},
          {"id": "ceremony", "label": "Logging in is being counted as using it on real work.", "correct": true, "why": "The chart counts log-ins, and the challenge and the Friday reminder push them up. Nothing on it shows whether a brief or any other task changed. All six teams are judged on the same chart, so the same gap is in every team’s numbers."}
        ],
        "actions": [
          {"id": "trace", "label": "Change what the rollout measures, for all six teams.", "detail": "Drop the challenge and the Friday reminder, and have each team report one real task a week, with checking time.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Every team reports real work", "outcome": "The sponsor agrees once you show that the chart counts log-ins and nothing else. Log-ins fall by half the next week. Each team sends in one real task, and Sales’ first one shows where the assistant helps on a brief and where checking eats the time saved. Two other teams’ reports show the same gap the chart was hiding.", "lesson": "When the same measure misleads every team, fix the measure. Fixing one team’s numbers leaves the other five reporting the wrong thing."},
          {"id": "target", "label": "Back the sponsor’s target and keep weekly log-ins rising.", "detail": "Let the habit form for a month before you judge what it does for briefs.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The number goes up on request", "outcome": "More people log in each week. The briefs still use the old process, and the team learns that being seen to use it is what counts.", "lesson": "A target raises the number you measure. Check that the work changed along with it."},
          {"id": "survey", "label": "Follow one live account brief with a reviewer, owned by one representative.", "detail": "Time the whole job against the last brief, and show the result to Priya by Friday.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "One good brief while every team still counts log-ins", "outcome": "The representative writes a real brief with the assistant while a reviewer checks it, and you learn where it helps. Then the Friday reminder goes out to every team again, and next week’s chart still counts log-ins for all six. One honest brief cannot fix a measure the whole rollout uses.", "lesson": "A small test tells you about one task. When the fault is in how every team is measured, change the measure."},
          {"id": "cancel", "label": "Move the pilot time to a team with clearer results.", "detail": "Tell the sponsor that Sales has not shown changed work, and focus elsewhere.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You stop a weak claim and a real chance", "outcome": "The misleading claim from Sales stops. But every team is judged on the same chart, so you cannot tell which one really has clearer results. You have moved the problem to another room.", "lesson": "Before you move time to another team, check that you are judging that team on something better."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s team has the lowest usage in the rollout. The team writes account briefs before client meetings, and two representatives have been trying the assistant on them, with a third brief booked for a new representative next week. The sponsor wants every team logging in weekly, and the steering review on Monday will move pilot hours away from the lowest team.",
        "opening": "“Our numbers are smaller than the others’. We’ve kept it to two people on account briefs, and it’s going well.”",
        "firstLine": "“Come in. Our numbers are smaller than the others’. We’ve kept it to two people, working on account briefs.”",
        "takeaway": "Low usage can mean a careful test. If a rule set above the team is about to end it, show the results to the person who owns the rule.",
        "noteTitle": "A small test worth protecting",
        "unlockLine": "“Thank you. We keep the hours, and next week’s brief goes ahead.”",
        "mixedLine": "“That helps a little. Monday’s review still counts log-ins.”",
        "weakLine": "“We’ll clear the target. I doubt we’ll learn much from the next month.”",
        "evidence": [
          {"id": "work", "label": "Inspect an account brief", "icon": "file", "title": "An account brief", "text": "Two representatives show real briefs next to the versions they wrote before. A reviewer rated the new ones as good as the old, and their time logs, checking included, show the new ones took less time. One made-up claim from the tool was caught and removed. Clipped to the folder is the sponsor’s steering memo on the log-in rule."},
          {"id": "timeline", "label": "Read the adoption chart notes", "icon": "clock", "title": "Usage chart notes", "text": "Priya limited the trial to two representatives and one type of brief, and booked the third brief for next Wednesday. Sales sits last on the chart, so Monday’s review will move its pilot hours before Wednesday. Priya asked to be judged on the briefs instead. The reply says only the sponsor can change the rule."},
          {"id": "conversation", "label": "Talk with a sales representative", "icon": "chat", "title": "A sales representative", "text": "A representative says: “It helps with these briefs once I check the source facts. Someone new tries it on Wednesday. If we lose the hours on Monday, that never happens. Priya’s asked for an exception, and it needs the sponsor.”"}
        ],
        "diagnoses": [
          {"id": "low", "label": "Low use shows the team has been slow to take it up.", "correct": false, "why": "Two representatives on real briefs, with a third booked, is a small test by design. The low number reflects that."},
          {"id": "early", "label": "A careful test is working, and the log-in rule could end it before the next brief.", "correct": true, "why": "Two representatives are trying it on real briefs, and a third brief is booked for next week. Monday’s review moves hours away from the lowest team, which is Sales, so the rule would end the trial before the next brief runs. It is the sponsor’s rule, so only the sponsor can change it."},
          {"id": "scaled", "label": "The two good briefs are enough to roll it out across Sales.", "correct": false, "why": "Two briefs from two people on one type of account cannot show it will help everyone. Priya herself booked a third brief to check."}
        ],
        "actions": [
          {"id": "mandate", "label": "Ask every representative to log in weekly, so Sales clears the target.", "detail": "It keeps the pilot hours, and the sponsor gets the numbers they asked for.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Sales hits the target and loses the result", "outcome": "Sales clears the target on Monday. Representatives open the tool to be counted and try it on briefs it was never tested on. Some spend longer checking than they save, and the careful trial gets lost in the noise.", "lesson": "Gaming a bad target can keep the hours. It also buries the result that made them worth keeping."},
          {"id": "story", "label": "Share the two representatives’ briefs with the whole team.", "detail": "Show what changed in them, so the team is behind the trial before Monday.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "More interest, the same rule", "outcome": "The examples spark interest, and a few colleagues log in to look. It is not enough to lift Sales off the bottom, so Monday’s review still moves the hours, and Priya spends the next week asking for them back.", "lesson": "Good news inside a team does not change a rule set above it. Take the result to the person who set the rule."},
          {"id": "replicate", "label": "Take the two briefs to the sponsor before Monday’s review.", "detail": "Ask for Sales to be judged on finished briefs this month, with next week’s brief as the next check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The sponsor reads the briefs", "outcome": "The sponsor reads the two briefs and the time logs, and lets Sales skip the log-in rule for a month. The next week the new representative finishes the third brief and finds a step the first two took for granted. Priya fixes the guide, and the sponsor asks the other teams for one real brief each.", "lesson": "When a rule from above is about to end good work, show the work to whoever made the rule, before the rule takes effect."},
          {"id": "wait", "label": "Move the new representative’s brief up to Friday, with Priya owning it.", "detail": "That gives you a third real result before Monday’s review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A third good brief nobody upstairs sees", "outcome": "The new representative finishes a good brief on Friday. On Monday the review looks only at log-ins, Sales is still last, and the pilot hours move to another team. Three good briefs did not count, because the person who sets the rule never saw them.", "lesson": "A better test does not help when the person deciding is not looking at tests. Find out who sets the rule and show them."}
        ]
      }
    ]
  }
];
