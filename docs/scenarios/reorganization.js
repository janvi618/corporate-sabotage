/* Scenario pack: Reorganization. Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Team Lead, Rail Systems",
    "department": "Rail Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The moving date",
    "opening": "“The team charter is coming along. We expect to close it out shortly.”",
    "mission": "Publish one decision-rights page the team can use.",
    "takeaway": "When a document stays “nearly final” for weeks, ask what exactly is left, who is doing it, and what is in their way.",
    "transferQuestion": "A laboratory’s new working agreement has been “almost agreed” for five weeks. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "Whether the lab manager sounds confident at the next review.", "correct": false, "why": "Confidence does not show what is written, what is missing, or who has time to finish it."},
      {"label": "The smallest usable version of the agreement, who owns it, and when they can write it.", "correct": true, "why": "That gives you a piece of work you can check and a person who can realistically deliver it."},
      {"label": "How the lab’s delay compares with other new teams.", "correct": false, "why": "A comparison can raise a flag. It does not tell you what would move this team forward."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The sponsor has read five updates calling the Rail Systems charter “nearly finalized.” Yuki is writing it with the team’s HR partner, and a workshop is booked for Thursday. Nobody in the team has used the charter to make a decision yet.",
        "opening": "“The team charter is nearly finalized. We expect to close it out shortly.”",
        "firstLine": "“Come in. I was just moving the charter date. It’s nearly finalized, and we should close it out shortly.”",
        "takeaway": "When a document stays “nearly final” for weeks, agree the smallest version people can use, put one name on it, and pick the day it gets done.",
        "noteTitle": "The moving date",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "The charter folder", "text": "The folder holds the reorganization launch deck and a fourteen-page charter template with every heading in place. A list of the team’s six recurring decisions has been ready for three weeks. No decision has an owner written beside it."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "Charter log, last five updates", "text": "The final-draft date moved from the 4th to the 11th, then to “after the offsite.” Two half-day charter workshops are still booked. Each update says ‘nearly finalized.’ None says what is left or who is writing it."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘I thought our HR partner would fill in the decision table from the template. She thought I wanted the whole charter agreed by the team first. We have Thursday’s workshop, but we never agreed what version one had to cover.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The team has no time to write the charter.", "correct": false, "why": "Two workshops are still booked and Yuki confirms the time exists. What is missing is an agreed first version and someone who owns it."},
          {"id": "unowned", "label": "The charter has no agreed first version or owner.", "correct": true, "why": "The decision list and the workshop time are there, but nobody has agreed what version one covers or who writes it. From the outside, that is what a slow walk looks like."},
          {"id": "intent", "label": "Yuki is quietly stalling the reorganization.", "correct": false, "why": "The evidence shows a task nobody owns. It does not show a private decision to resist the new model."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the team two more weeks.", "detail": "Keep the full charter scope and ask for a clearer status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A clearer note, the same empty table", "outcome": "Yuki appreciates the room and writes a more precise update. Nobody has been asked to own the decision table, so it stays empty. Goodwill is intact, and so is the gap.", "lesson": "More time helps once everyone knows what the work is and who is doing it."},
          {"id": "escalate", "label": "Put the charter delay on the executive agenda.", "detail": "Ask Yuki to explain the slippage at the next operating committee.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A new deck, no new decisions", "outcome": "An explanation deck appears within a day. Yuki chooses every word with care. The six decisions still have no owners, and your next conversation with her is more guarded.", "lesson": "Pressure on the status report does not make anyone own the work behind it."},
          {"id": "page", "label": "Agree one page, one owner, and Thursday.", "detail": "Use Thursday’s workshop to put one name beside each of the team’s recurring decisions.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The first decision gets made the new way", "outcome": "Yuki and the HR partner agree a one-page table: six decisions, one name each. The HR partner owns the draft, and the longer charter sections wait for version two. The following week a planner uses the page to approve a schedule change without escalating.", "lesson": "Swap an open-ended promise for the smallest useful piece of work, with a name and a date on it."},
          {"id": "draft", "label": "Have your office write the charter for them.", "detail": "Show what a finished charter looks like and hand it to Rail Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A tidy document nobody owns", "outcome": "Your team produces a clean charter in a week. It proves the job is manageable, but Rail Systems calls it “head office’s charter.” When a decision row needs changing, nobody in the team feels it is theirs to change.", "lesson": "Writing a team’s document for them shows what good looks like. It does not make it theirs."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The Rail Systems charter is late, and the sponsor is asking whether Yuki is taking the new model seriously. One row of the charter covers approving customer price changes, which the Rail commercial manager is meant to own.",
        "opening": "“The team charter is almost there. Most of it is agreed, and we just need one last piece in place.”",
        "firstLine": "“Come in. The charter is nearly done. We just need one last piece in place before we publish.”",
        "takeaway": "When someone shows you exactly what is blocking them, fix that. Pressing them harder only teaches them to stop telling you.",
        "noteTitle": "An empty seat on the team",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "The charter folder", "text": "The decision table names an owner for five of six recurring decisions. The sixth, approving customer price changes, belongs to the Rail commercial manager role. That role has been vacant since the reorganization took effect."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "Charter log, last five updates", "text": "The charter date moved after the commercial manager candidate withdrew in week five. The vacancy was reopened with a ten-week hiring estimate. Yuki asked twice for a stand-in owner for pricing decisions, naming the regional sales director."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki shows the empty row: ‘Everything else is agreed. I can’t write a name against pricing until someone holds that seat. If the sales director covers it until the hire starts, we publish this week. I’ve asked in my last two updates.’"}
        ],
        "diagnoses": [
          {"id": "vacancy", "label": "A clear task is blocked by an empty role.", "correct": true, "why": "Five rows have owners. The sixth needs a role nobody holds, and Yuki has asked for a stand-in. The gap is a missing person."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the charter.", "correct": false, "why": "Yuki owns the charter, most decisions have names, and she can point to the exact gap. Ownership is what this team does have."},
          {"id": "pressure", "label": "The team needs a firmer publication deadline.", "correct": false, "why": "A deadline does not fill an empty seat. Nothing here shows a lack of urgency."}
        ],
        "actions": [
          {"id": "interim", "label": "Name a stand-in owner for pricing decisions.", "detail": "Ask the regional sales director to approve Rail price changes until a new commercial manager starts.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The empty row gets a name", "outcome": "The sales director agrees to cover Rail pricing, with a review when the new manager arrives. Yuki publishes the charter at the end of the week. The team sees that naming a gap gets it fixed, so the next one gets raised sooner.", "lesson": "When someone reports a real, specific blocker, remove it. Don’t lean on the person who told you."},
          {"id": "recommit", "label": "Ask Yuki to commit firmly to Friday.", "detail": "Make publication non-negotiable and leave the pricing row as it is.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A published page with a hole in it", "outcome": "Yuki publishes on time with “to be confirmed” in the pricing row. The first price request the following week stalls exactly where it did before. She is less inclined to raise the next gap.", "lesson": "A forced deadline can hide a missing role. It won’t fill it."},
          {"id": "pause", "label": "Pause the charter until a manager is hired.", "detail": "Take the pressure off and come back to it after the hire.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and weeks of waiting", "outcome": "The team is relieved. A charter with five settled decisions then sits unused for the whole hiring search, when one stand-in name would have been enough. The pause is defensible but bigger than the problem.", "lesson": "Make your response the same size as the problem."},
          {"id": "central", "label": "Pass the pricing row to central HR to resolve.", "detail": "Let Yuki get on with running the team while HR decides who owns pricing.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff adds its own delay", "outcome": "HR proposes an owner, but first needs a briefing on Rail pricing and then asks Yuki to confirm the choice. The row is filled, more slowly than if you had named a stand-in yourself.", "lesson": "Handing work to another team can help. Count the briefing and checking it adds."}
        ]
      }
    ]
  },
  {
    "id": "dee",
    "name": "Dee Okafor",
    "role": "Operations Lead, Water Networks",
    "department": "Water Networks",
    "location": "The Handover Station",
    "portrait": "dee",
    "pattern": "The handoff nobody owns",
    "opening": "“Our side is set up. There’s one part of the returns handover we’re still sorting out.”",
    "mission": "Clear one batch of warranty returns in the new team.",
    "takeaway": "When work sits between two new teams, check the handover with one person from each before you decide whose problem it is.",
    "transferQuestion": "Customer Care says a complaint fix is waiting on Quality. Quality says it sent the root-cause report a week ago. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the operations director which team should be held responsible.", "correct": false, "why": "That escalates two competing accounts before anyone has checked what was actually sent."},
      {"label": "Give both teams a date by which the disagreement must end.", "correct": false, "why": "A date may help later. It does not show what is missing right now."},
      {"label": "Read the delivered report together with one person from each team.", "correct": true, "why": "Looking at it together shows whether the blocker is out of date or whether the report really cannot be used."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Spares & Service says it handed the warranty-returns queue to Water Networks. Water’s status report still says it is waiting on Spares & Service. Seventeen Water returns are sitting in the queue.",
        "opening": "“That belongs to Spares & Service now. We can’t pick it up until they finish handing it over.”",
        "firstLine": "“We’re set up on our side. You’ll want Spares & Service for the part we’re still waiting on.”",
        "takeaway": "Before you chase another team, check the blocker still exists. A status line can stay the same long after the work has moved.",
        "noteTitle": "The handoff nobody owns",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The returns queue", "text": "The returns queue opens with a Water Networks login. The process notes and a worked example of a credit note are attached. Spares & Service transferred the queue eleven days ago, but no Water user has opened a return."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "Handover history, last two weeks", "text": "Spares & Service sent the queue, the notes, and a request for Water to name a returns owner. Water’s next two status reports repeated ‘awaiting handover from Spares & Service.’ No new gap or missing item was raised."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at her desk", "text": "Dee says: ‘I copied that from last month’s report. I didn’t know the queue had moved across. We never decided who on my team takes the returns.’ She opens the queue and finds the seventeen cases while you talk."}
        ],
        "diagnoses": [
          {"id": "spares", "label": "Spares & Service has not handed over the returns work.", "correct": false, "why": "The working login and the transfer record say otherwise. The status report is behind the real state of the handover."},
          {"id": "stale", "label": "An out-of-date “waiting on them” line is hiding a task nobody owns.", "correct": true, "why": "The handover arrived, but nobody on Water’s side took the next step. Work can stall between new teams like this without anyone deliberately passing blame."},
          {"id": "training", "label": "Water Networks needs a full new-model induction first.", "correct": false, "why": "Nothing here shows that training is what is holding things up. The immediate gap is a named person for a queue that already works."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the late handover to Spares & Service.", "detail": "Ask their lead to prioritize finishing the transfer to Water.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong team gets chased", "outcome": "Spares & Service resends the transfer record and the same login details. Both teams spend a morning defending their reports. Water still has not named a returns owner.", "lesson": "Check that a dependency still exists before you escalate it."},
          {"id": "joint", "label": "Clear one return together.", "detail": "Have one person from each team open the queue and process a single case.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The handover becomes a finished return", "outcome": "The pair confirms the login works, issues one credit note, and assigns the rest of the batch to a Water supervisor. The status line changes from ‘awaiting handover’ to a named owner and a date.", "lesson": "Look at the real work with both teams together. It settles competing claims faster than any report."},
          {"id": "matrix", "label": "Build a responsibility chart for the two teams.", "detail": "Ask both teams to fill in owners for every activity that moved, before next week.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "A clearer chart, a slower check", "outcome": "The chart shows returns are Water’s. Building it takes a week and another meeting, and in that time nobody opens the queue. Here a ten-minute look at the queue would have settled the question, so the chart mostly delayed it.", "lesson": "A chart of who does what is useful. It shouldn’t replace a quick look at the work itself."},
          {"id": "induction", "label": "Run a short returns session for Water.", "detail": "Walk the team through the process notes and the worked example.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Understanding grows, the owner stays vague", "outcome": "The team understands the process and someone tries the example. Nobody has been named to take the real batch, so the seventeen returns can still sit after the session.", "lesson": "Training helps. Someone still has to own the real returns."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Spares & Service says the returns handover is done. Dee says her team still cannot clear a single return. Her supervisor, Sam, has time set aside this week to clear the waiting batch.",
        "opening": "“We’re working the new returns queue now. There’s one snag left, and I’ve sent it to the people who can fix it.”",
        "firstLine": "“We’re working in the new queue. There’s one snag left, and I’ve already sent it to the people who can fix it.”",
        "takeaway": "A handover is finished when the receiving team can do the real work. Test that with them before you call it done.",
        "noteTitle": "A real system gap",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The returns queue", "text": "Water can view and assess returns. When its supervisor approves a credit note, the returns system rejects it: approval is still tied to the old Plant Operations cost center, which closed in the reorganization. The rejected note is saved."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "Handover history, last two weeks", "text": "Spares & Service closed the handover after the process walkthrough. Water raised a request for approval rights the same afternoon, with the rejected note attached. That request has no owner in Business Systems."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at her desk", "text": "Dee says: ‘We tried on Tuesday. Here’s the note it rejected. Give Sam approval rights in the returns system, or a checked stopgap, and Sam clears the batch on Thursday.’ Sam has the afternoon blocked out."}
        ],
        "diagnoses": [
          {"id": "excuse", "label": "Water is repeating an old excuse to avoid the work.", "correct": false, "why": "A saved rejection from the live system is evidence of a current blocker, even though the handover itself is closed."},
          {"id": "unworkable", "label": "Returns cannot work inside a product team.", "correct": false, "why": "The evidence points to one missing approval right. Nothing shows the whole arrangement is unworkable."},
          {"id": "rights", "label": "The handover moved the process but not the system rights.", "correct": true, "why": "Water can assess returns but cannot approve them in the system, and nobody owns the fix."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Water to the original handover date.", "detail": "Treat the closed handover as proof the team is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same note bounces again", "outcome": "Sam approves the batch and every credit note is rejected. Dee stops believing that ‘handed over’ means anything. The deadline does not change the system setting.", "lesson": "A closed handover does not prove the receiving team can do the work."},
          {"id": "manual", "label": "Ask an approver from the old department to sign this batch.", "detail": "Clear the waiting returns now and let the systems team look at the rights.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Returns move, the gap stays open", "outcome": "The waiting customers get their credits. Nobody has been asked to own the rights change, so it sits, and every future batch needs someone outside Water to sign it. The quick fix helps today and hides the real one.", "lesson": "A workaround is fine if someone still owns the proper fix and a date is set for it."},
          {"id": "rebuild", "label": "Ask Water to run returns in its own spreadsheet.", "detail": "Keep approvals inside the team and rely less on the central system.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small setting becomes a second system", "outcome": "Water starts tracking approvals by hand and needs Finance to reconcile them every month. The team may gain some independence, but a single permission change has turned into a parallel process.", "lesson": "Moving work out of a system is rarely the smallest fix for a missing permission."},
          {"id": "fix", "label": "Get the rights changed and test it on a real return.", "detail": "Pair someone from the systems team with Sam and resubmit the rejected credit note as the test.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Handed over means usable", "outcome": "The pair moves the approval to Water and resubmits the saved note. It goes through. Sam clears the batch later that week, and both teams agree to use the same test for the next transfer.", "lesson": "Count a handover as done when the receiving team can do its real work, and check that with them."}
        ]
      }
    ]
  },
  {
    "id": "martin",
    "name": "Martin Halloran",
    "role": "Finance Business Partner",
    "department": "Finance",
    "location": "The Review Room",
    "portrait": "martin",
    "pattern": "The review that never ends",
    "opening": "“Before we delegate this, I want to be sure the review is complete.”",
    "mission": "Let one product team approve its own standard quotes.",
    "takeaway": "A useful review says what the risk is, what would settle it, and who can sign it off. Check whether a real risk is open before you decide the review is the problem.",
    "transferQuestion": "A warehouse layout change has waited six weeks for a safety sign-off. Which question best separates a necessary review from one that never ends?",
    "transferOptions": [
      {"label": "What risk is still open, what would show it is under control, and who can sign that off?", "correct": true, "why": "A review with a clear end point can protect people and still let the work go ahead."},
      {"label": "How many managers have said they support the new layout?", "correct": false, "why": "Support is useful context. It does not settle an open risk or say when the review ends."},
      {"label": "Could the team move the racking now and finish the review later?", "correct": false, "why": "That assumes the review is unnecessary before anyone has looked at what it protects."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Rail Systems wants to approve its own standard quotes under $50,000 for an eight-week trial. The request has passed two reviews. Martin now wants a new architecture review group for the operating model to see it too.",
        "opening": "“Before we delegate this, I’d like the new review group to look at it once more.”",
        "firstLine": "“Before you take that forward, I’d like the review group to look at it once more.”",
        "takeaway": "When a review keeps finding new places to go, ask who can say yes and what they need to see. Then put it in front of them.",
        "noteTitle": "The review that never ends",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The delegation packet", "text": "The trial covers standard catalog parts under $50,000, with monthly sampling. The financial controller and internal audit both signed the agreed checklist. The new request asks for ‘wider agreement across the business’ but names no risk, no evidence needed, and no end point."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record since the request", "text": "When the controls check closed, a review of the chart of who decides what was added. When that closed, the new architecture review group was asked to see it. No document says who can give final approval for this limited eight-week trial."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m content with the controls as written. I’m less content being the one whose name is on it. Perhaps the review group should be comfortable too.’ Asked directly, he cannot name a risk that is still open."}
        ],
        "diagnoses": [
          {"id": "exposure", "label": "The trial hands the team unlimited spending authority.", "correct": false, "why": "The trial is capped at $50,000 on standard quotes. Nothing in the evidence shows uncontrolled authority."},
          {"id": "closure", "label": "Nobody has been named who can close the review.", "correct": true, "why": "Completed checks keep turning into new reviews, and nobody is clearly allowed to accept the result. That is the process problem you can see."},
          {"id": "remove", "label": "Governance reviews are pointless in the new model.", "correct": false, "why": "The earlier checks did real work. What is missing is a point where the review ends."}
        ],
        "actions": [
          {"id": "forum", "label": "Send it to the review group as well.", "detail": "Add the group’s members, Legal, and the sponsor to one more review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More comfort, still no decision", "outcome": "The group asks sensible questions and books a follow-up for next month. Nobody has said what would close the review or who decides, so its reassurance just becomes the next gate.", "lesson": "Adding reviewers does not add someone who can decide."},
          {"id": "bypass", "label": "Start the trial without another approval.", "detail": "Treat the two completed reviews as enough and tell Martin afterwards.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "Quotes move, the working agreement breaks", "outcome": "Rail Systems approves four quotes in the first week, but Martin hears about it second-hand. The next meeting is about governance and trust instead of what the trial showed. A clear go-or-stop decision would have avoided the clash.", "lesson": "When nobody knows who approves something, get that settled. Going around people makes it worse."},
          {"id": "close", "label": "Name any open risk and who gives final approval.", "detail": "Use the signed checklist to agree a go-or-stop decision on this eight-week trial only.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with a finish line", "outcome": "Martin confirms no risk is open. The chief financial officer reads the signed checklist and approves the trial as scoped at her weekly sign-off. Any change in limit or part type will need a fresh review, and this one is closed.", "lesson": "Ask who can say yes and what they need to see. Then put it in front of them."},
          {"id": "deadline", "label": "Give the review group two weeks to respond.", "detail": "Ask the group to send its comments by the end of the month.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Faster comments, no end point", "outcome": "Comments arrive on time. One new question starts another round, because nobody agreed what evidence would be enough or who could close the review. The deadline shortened the wait, but it did not decide anything.", "lesson": "A deadline speeds up a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Rail Systems was approved for a trial on standard quotes under $50,000. It now wants the trial to cover every quote it sends, including signaling parts that are on export-control lists. Martin has not signed the wider version.",
        "opening": "“Before we delegate this, I need one thing written into it. Then I can sign.”",
        "firstLine": "“Before you take that forward, there’s one line I need added. Then it’s ready to sign.”",
        "takeaway": "If part of a change is blocked for a good reason, go ahead with the rest and keep the check where it is needed.",
        "noteTitle": "A genuine legal check",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The delegation packet", "text": "Three of last month’s Rail quotes include export-controlled signaling components. The wider delegation would drop Trade Compliance’s license check on those lines. Martin has marked the parts and proposed keeping the trial to standard catalog quotes."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record since the request", "text": "The approved trial covered standard parts under $50,000. On Monday the team asked to include all quotes. Trade Compliance replied the same day: keep its check on controlled lines, record that in the delegation, and the trial can run."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m not asking for another review. Run the trial on standard quotes now, or keep Compliance’s check on the controlled lines. I’ll sign as soon as that’s written in.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A change in scope ran into a check the law requires.", "correct": true, "why": "The approval covered standard parts. Export-controlled parts need a license check, and Compliance has said how to keep it in place."},
          {"id": "gates", "label": "Martin keeps inventing new governance gates.", "correct": false, "why": "This check follows a real change in scope, has a clear owner, and has a short way to finish. A review that never ends looks different."},
          {"id": "central", "label": "Product teams cannot hold commercial decisions at all.", "correct": false, "why": "The evidence supports a narrower delegation. It does not justify taking all quoting authority back to head office."}
        ],
        "actions": [
          {"id": "overrule", "label": "Ask the sponsor to overrule the compliance check.", "detail": "Stress how much the new model depends on teams owning their quotes.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not change the law", "outcome": "The sponsor asks why controlled parts were in scope at all. The whole trial is put on hold while Legal reviews last month’s quotes, and the team spends two weeks explaining instead of quoting.", "lesson": "A real legal risk needs a check or a different route. A more senior voice doesn’t remove it."},
          {"id": "standard", "label": "Start the trial on standard quotes and keep the license check.", "detail": "Write Compliance’s check on controlled parts into the delegation.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Ownership grows inside a clear limit", "outcome": "Martin writes the rule for controlled parts into the delegation and signs. Rail Systems approves its first standard quote within the week. Trade Compliance agrees to aim for five working days on controlled lines, and the team and the legal check now sit side by side.", "lesson": "If part of a change is blocked for a good reason, go ahead with the part that isn’t."},
          {"id": "wait", "label": "Hold the whole trial until every quote can be delegated.", "detail": "Keep the trial realistic, even if that takes longer.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, but more waiting than needed", "outcome": "Nothing controlled slips through, and nothing else moves either. The team cannot learn from standard quotes it could already approve safely while the controlled-parts question is settled.", "lesson": "Work out what can safely change now and what really has to wait."},
          {"id": "redesign", "label": "Commission a full redesign of who can approve what.", "detail": "Set out the rules for every product team and decision type at once.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthy project, an untouched trial", "outcome": "A wider redesign may be needed eventually. This trial already has a clear permitted route, so the new project takes up attention without settling anything that was still open here.", "lesson": "Don’t turn a small decision into a big project unless the evidence calls for it."}
        ]
      }
    ]
  },
  {
    "id": "tomasz",
    "name": "Tomasz Wieczorek",
    "role": "Planning Lead, Water Networks",
    "department": "Water Networks",
    "location": "The Planning Archive",
    "portrait": "tomasz",
    "pattern": "Knowledge in one head",
    "opening": "“Allocation is specialist work. I ran Supply Planning for nine years, so I keep a close eye on it.”",
    "mission": "Let a product-team planner run one allocation round.",
    "takeaway": "Expertise belongs to a team when other people can repeat the method and know when to stop and ask.",
    "transferQuestion": "One senior tax specialist is the only person who can prepare a complex annual filing. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "Have a colleague prepare a past filing and explain when the method would not apply.", "correct": true, "why": "Doing the work and knowing its limits passes on the skill. Documents alone don’t."},
      {"label": "Store the specialist’s working papers in a shared drive.", "correct": false, "why": "Papers may show the answer without showing anyone how to reach it safely."},
      {"label": "Leave the specialist out of the next filing.", "correct": false, "why": "That tests independence by holding back knowledge that may be essential, when you could pass it on deliberately."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz ran the Supply Planning department for nine years until the reorganization folded it into the product teams. He still decides how scarce castings are split between the teams, and allocation stops whenever he is away. The Water Networks planner has offered to take some of it on.",
        "opening": "“Allocation is specialist work. I ran Supply Planning for nine years. It’s simplest if it still comes through me.”",
        "firstLine": "“Allocation takes specialist judgment. I have it in hand, but tell me what you need to understand.”",
        "takeaway": "Turn the expert into the coach, tell them plainly that this is now their job, and check that someone else can repeat the result.",
        "noteTitle": "Knowledge in one head",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "The allocation folder", "text": "Every team can see the weekly allocation table. The priority rules, supplier lead-time notes, and exception list sit in Tomasz’s personal files. The Water Networks planner has asked for them twice and has not received them."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record, last two months", "text": "The last two allocation rounds slipped while Tomasz was on leave, and Rail Systems waited four days for castings. A planned handover session turned into a briefing on results. No planner has run a round with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Water planner", "text": "Tomasz says: ‘They could pick up the routine steps. It’s quicker if I just do it. And honestly, since Supply Planning was split up, this is the part of the job I know is still mine.’ The Water planner says she has eight years of planning experience but has never seen how a round is actually worked out."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The decision rests on one person’s unshared method.", "correct": true, "why": "The results are visible, but nobody else has the rules or has practiced a round. The teams cannot run or question allocation on their own."},
          {"id": "redundant", "label": "The new structure makes Tomasz’s expertise unnecessary.", "correct": false, "why": "The allocations rely on his judgment. The job is to make that judgment teachable, which still needs him."},
          {"id": "unqualified", "label": "No product-team planner could learn the method.", "correct": false, "why": "An experienced planner has offered. She has never been given the rules or a chance to practice, so nobody knows yet what she could do."}
        ],
        "actions": [
          {"id": "briefing", "label": "Ask Tomasz for a detailed briefing.", "detail": "Have him explain the allocation logic to all three product teams.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding improves, dependence stays", "outcome": "The teams understand last month’s allocations better. The next round still needs Tomasz, because nobody else has worked one out or tested what they understood.", "lesson": "Explaining a decision does not give anyone else the ability to make it."},
          {"id": "remove", "label": "Hand the next round to the planner straight away.", "detail": "Make independence the rule and ask Tomasz to step back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The planner guesses at supplier lead times and short-ships Rail Systems. Tomasz sees the shortfall as proof that only he can do it, and the move as a sign his job is being taken away without anyone saying so.", "lesson": "Give people the method and a chance to practice before you test whether they can work alone."},
          {"id": "files", "label": "Move the rule files to a shared folder.", "detail": "Give the planner the same priority rules and exception list.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "The files are open, the judgment isn’t", "outcome": "The planner can read the rules, which is progress. She still cannot tell which exceptions need a judgment call. She needs a coached round before allocation can rely on her.", "lesson": "Files pass on information. Practice shows the judgment the files leave out."},
          {"id": "pair", "label": "Let the planner run a coached round.", "detail": "Have Tomasz talk through the exceptions while the planner works a past week.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The expertise starts to spread", "outcome": "The planner works the round while Tomasz coaches. They write down two unwritten rules, match last month’s result, and agree when to call him in. You tell Tomasz plainly that coaching and the hard cases are now his job, and he visibly relaxes. The next routine round has real cover.", "lesson": "Make the expert the coach and say clearly what their job is now. Then check others can repeat the result."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of allocation to the product teams, and the sponsor worries he is protecting his old territory. A Water Networks planner has been practicing rounds with him, and they have another paired session booked for Thursday.",
        "opening": "“Allocation is specialist work. I ran Supply Planning for nine years, and I’d rather hand it over properly than quickly.”",
        "firstLine": "“Allocation takes specialist judgment. I’d rather hand it over properly than quickly. Ask me anything you need.”",
        "takeaway": "Hand over the routine work and teach exactly when to stop and ask. One known exception is a reason to teach it, not to hold everything back.",
        "noteTitle": "A known gap in the handover",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "The allocation folder", "text": "The rules, lead-time notes, and a worked round are shared. The Water planner repeated a standard round correctly. In one practice case she missed a contract clause that reserves 30 percent of a foundry’s output for Spares & Service. Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record, last two months", "text": "Two coached rounds took place last week. Tomasz proposed one more paired round on contract-clause cases, then a handover of routine rounds on Friday. The open issue has an owner and a specific check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Water planner", "text": "The planner says: ‘I can run an ordinary week. I can’t yet spot when a supply contract overrides the priority rules. Tomasz is going through those with me on Thursday.’ Tomasz adds that he wants the routine rounds off his desk, as long as the contract cases still come to him."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is keeping the method from qualified planners.", "correct": false, "why": "The rules are shared and a planner has repeated a round. The remaining limit is one specific, logged exception."},
          {"id": "boundary", "label": "Routine allocation is moving across; contract cases still need checking.", "correct": true, "why": "Standard rounds work and the failed case is written down. The next step is small and already has an owner."},
          {"id": "centralize", "label": "One missed clause means allocation must stay central.", "correct": false, "why": "Routine rounds have been repeated correctly. The miss calls for a rule about when to ask Tomasz, and the handover can go on."}
        ],
        "actions": [
          {"id": "release", "label": "Hand allocation to all three teams this week.", "detail": "Let wider use show up any remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known gap spreads with the method", "outcome": "Two teams claim the reserved foundry output for their own orders, and Spares & Service misses a contracted delivery. The logged warning was lost in the rush to hand over.", "lesson": "Sharing the method widely does not help if the known limits are not taught and checked."},
          {"id": "keep", "label": "Keep every round with Tomasz until it is flawless.", "detail": "Avoid any chance of a contract clause being missed.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution becomes permanent dependence", "outcome": "The contract risk stays contained, but the planner stops practicing routine rounds she can already run. One exception turns into a blanket restriction.", "lesson": "Don’t let one exception stop all independent practice."},
          {"id": "bounded", "label": "Settle the contract cases and hand over routine rounds.", "detail": "Use Thursday’s paired session to write a rule for when to call Tomasz in, and test it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest limit", "outcome": "The pair writes down which supply contracts need expert review. The planner runs the next routine round and correctly flags a contract case for Tomasz. He keeps the contract reviews, which gives him a clear part in the new setup, and the teams no longer wait on him for ordinary weeks.", "lesson": "Hand over the routine work and teach exactly when to stop and ask."},
          {"id": "record", "label": "Record Tomasz explaining the contract clauses.", "detail": "Give planners a video to watch before running a round.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference needs a practice test", "outcome": "The recording explains the clauses clearly. You still do not know whether a planner would spot one in a fresh week. A short practice round would finish the handover.", "lesson": "Watching an explanation tells you less about learning than seeing someone apply it."}
        ]
      }
    ]
  },
  {
    "id": "carla",
    "name": "Carla Benítez",
    "role": "Change Lead, Spares & Service",
    "department": "Spares & Service",
    "location": "The Dispatch Studio",
    "portrait": "carla",
    "pattern": "The plan that keeps growing",
    "opening": "“The energy is fantastic. The new team is nearly ready for its first order.”",
    "mission": "Get one spares order through the new team, end to end.",
    "takeaway": "Before adding to a plan, ask whether the first real test needs it. If it does, make the smallest change that lets the test run. If it doesn’t, run the test.",
    "transferQuestion": "A new graduate academy keeps adding modules before its first cohort. When is adding one more justified before launch?",
    "transferOptions": [
      {"label": "When a senior leader says it would make the academy more strategic.", "correct": false, "why": "Sounding strategic does not show the first cohort needs the module to learn the basics."},
      {"label": "When evidence shows the first cohort cannot do the core job without it, and the addition is small.", "correct": true, "why": "That is a small correction that makes the first run work. It isn’t growth for its own sake."},
      {"label": "Never; the first design must stay fixed whatever happens.", "correct": false, "why": "A rigid plan can protect a first run that the evidence already says will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed first step was one spares order run end to end by the new team. The latest plan has nine workstreams. The team’s dispatcher is ready to ship an order through the new route.",
        "opening": "“The energy is fantastic. We’ve mapped out a whole transformation program around the new team.”",
        "firstLine": "“Look at what this could become. There’s one more piece I want to talk through before the first order goes.”",
        "takeaway": "Run the first real test before adding more. Let the result tell you which idea deserves attention next.",
        "noteTitle": "The plan that keeps growing",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The program board", "text": "The team has mapped a spares order from enquiry to dispatch on one page. A dispatcher reviewed the route and marked it workable. The newest board adds a culture program, a work-management tool, and a team scorecard. None of them is needed for the order."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Plan changes since launch", "text": "The first live order was rescheduled twice to fit new workstreams. Each workstream has its own launch date and sponsors. No order has gone through the new team yet."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and the dispatcher", "text": "Carla says: ‘The team could run an order tomorrow. But if we launch the full program first, the story for the board is far stronger.’ The dispatcher still wants to ship a real order through the new route tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The new team cannot run an order without the extra workstreams.", "correct": false, "why": "The dispatcher is ready, and none of the additions is needed for the first order."},
          {"id": "unclear", "label": "The new model has no workable route for spares orders.", "correct": false, "why": "A route and a willing dispatcher already exist. The problem is that the test keeps being put off for optional additions."},
          {"id": "expansion", "label": "Optional workstreams keep pushing back the first real test.", "correct": true, "why": "The first order could run now, but each new idea pushes it further out."}
        ],
        "actions": [
          {"id": "first", "label": "Run the next order through the new team.", "detail": "Park the workstreams and let the first order decide what comes next.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One order goes out the new way", "outcome": "The order ships a day faster than the old route and shows one missing handoff at the warehouse. Carla now has evidence for the next improvement instead of nine untested launches. The other ideas stay on a visible list.", "lesson": "Let real work show which idea deserves attention next."},
          {"id": "vision", "label": "Help Carla make the program compelling.", "detail": "Turn the nine workstreams into a phased proposal for the board.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A sharper proposal, still no order", "outcome": "The proposal draws interest and may secure future funding. Orders still go the old way, and the plan still rests on guesses a single order could test.", "lesson": "A roadmap can organize ideas. It can’t tell you whether the first order works."},
          {"id": "freeze", "label": "Freeze all changes until the first order ships.", "detail": "Make the original one-order scope a strict rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Movement returns, feedback feels unwelcome", "outcome": "The order runs, but Carla holds back the dispatcher’s fair point about the warehouse handoff. A firm first scope helped. A blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first test, and still leave room for a change the evidence backs."},
          {"id": "all", "label": "Move the start date to fit the full program.", "detail": "Keep every workstream so the launch makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows, the learning waits", "outcome": "New dependencies appear and the first order slips again. The team looks busy, but the dispatcher still cannot point to a single order that moved differently.", "lesson": "More planned change is not the same as more delivered change."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change before the first order runs: an order clerk working inside the new team. A dry run of four test orders stalled yesterday. The order clerks still sit in central Customer Service, waiting to hear whether their jobs move across.",
        "opening": "“The energy is fantastic. We’ve trimmed the plan back, and there’s one change I want before the first order goes.”",
        "firstLine": "“Come and look. We’ve cut the plan down, and there’s one change I want to talk through before the first order goes.”",
        "takeaway": "If a real test shows the plan needs one change, make that change, keep it small, and set a date to check it worked.",
        "noteTitle": "A missing role in the route",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The program board", "text": "Yesterday’s dry run stalled on all four test orders at order entry. The clerks who enter orders still report to central Customer Service, and their move to Spares & Service has not been decided. Two of them have asked Carla whether their jobs are safe. The proposed change is one clerk on loan for a week."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Plan changes since launch", "text": "Carla logged the failed dry run, dropped two optional workstreams, and asked to borrow one clerk for a week. Customer Service agreed in principle. She has named who runs the test and how they will tell if it worked, and put the wider program on hold."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and the dispatcher", "text": "The dispatcher says: ‘If nobody in the team can enter an order, nothing ever reaches me to ship.’ Carla wants to rerun only the four stalled orders with a clerk on loan. She adds: ‘And I want the clerks told straight that this is a one-week test. It decides nothing about their jobs.’"}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A small staffing change is needed for the first test to work.", "correct": true, "why": "A real dry run found a specific gap. The proposed change fixes it directly, with an owner and a clear end."},
          {"id": "expansion", "label": "Carla is adding workstreams to avoid going live.", "correct": false, "why": "The evidence shows one needed role and a deliberately small test. Carla has cut workstreams, not added them."},
          {"id": "failure", "label": "The stalled dry run proves product teams cannot work.", "correct": false, "why": "The stall points to one missing role. A small test can show whether filling it fixes the route."}
        ],
        "actions": [
          {"id": "original", "label": "Insist the first order runs without the clerk.", "detail": "Protect the agreed scope and sort out staffing after launch.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A launch that stalls where expected", "outcome": "The order sits at entry for three days until someone in Customer Service notices it. The team learns that sticking to the plan matters more to you than whether the route works.", "lesson": "Don’t protect a plan at the expense of what it was meant to achieve."},
          {"id": "transfer", "label": "Launch a full program to move staff between teams.", "detail": "Use this finding to move every misplaced role across all product teams.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue grows faster than the evidence", "outcome": "A wider transfer may well be needed. It also puts off the small test that would show whether one clerk is enough, and it leaves the clerks waiting months to hear about their jobs.", "lesson": "A real problem can justify a small change without justifying a much larger project."},
          {"id": "test", "label": "Rerun the four stalled orders with one clerk on loan.", "detail": "Keep it to one week, use those four orders to see whether it works, and tell the clerks plainly what the test does and does not decide.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The change earns its place", "outcome": "All four orders reach dispatch within two days, and the dispatcher then ships a fresh order. The clerks know the test was not a decision about their jobs, and you set a date for answering the permanent staffing question.", "lesson": "If a real test shows the plan needs one change, make it, and set a date to check whether it worked."},
          {"id": "manual", "label": "Have the dispatcher enter the orders too.", "detail": "Keep the current team and note where the extra work falls.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A workaround with a visible cost", "outcome": "Only trained order clerks are allowed to enter customer orders, so a supervisor in Customer Service has to re-check each one the dispatcher enters. Orders move, slowly, and the dispatcher loses a morning a day to entry instead of shipping. The question of who enters orders is still open.", "lesson": "Before choosing a workaround, check who is allowed to do the work and what it costs the person taking it on."}
        ]
      }
    ]
  },
  {
    "id": "priya",
    "name": "Priya Raman",
    "role": "Commercial Lead, Rail Systems",
    "department": "Rail Systems",
    "location": "The Account Room",
    "portrait": "priya",
    "pattern": "Activity instead of change",
    "opening": "“The new team rhythm is settling in. I’ve brought the embedding score.”",
    "mission": "Run one real customer quote through the new team.",
    "takeaway": "A score tells you what it counts. Follow one real piece of work to see what changed and where the old route still runs.",
    "transferQuestion": "A new shared-services center reports high ticket numbers and glowing feedback. What is the strongest next evidence that the change is working?",
    "transferOptions": [
      {"label": "A higher share of staff logging tickets with the center each week.", "correct": false, "why": "More tickets may mean more value, more rework, or people chasing a target. The number cannot tell them apart."},
      {"label": "A before-and-after comparison of one request, including rework and quality.", "correct": true, "why": "That shows whether the whole piece of work improved, beyond the fact that the new channel was used."},
      {"label": "A quote from the center’s most enthusiastic customer.", "correct": false, "why": "A testimonial is a lead worth following, but the work itself is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The steering deck shows Rail Systems as “embedded.” Priya’s team has not yet shown a real quote produced by the new team.",
        "opening": "“The new team rhythm is well established. Stand-up attendance is excellent.”",
        "firstLine": "“The team rhythm is really encouraging. I’ve brought the embedding score, and the stand-ups are full every day.”",
        "takeaway": "Attendance tells you people came to the meeting. Follow one real quote to see whether the work changed.",
        "noteTitle": "Activity instead of change",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "A Rail customer quote", "text": "The quote shown at the launch event was a walkthrough with a made-up customer. The last three real Rail quotes went through the old central pricing desk, as they did before the reorganization. Nobody can name a live quote the new team handled."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Notes on the embedding score", "text": "The ‘embedded’ score counts stand-ups held and people mapped to the team in the HR system. A Thursday reminder asks everyone to log attendance. Quotes and turnaround are not recorded. The slide calls the score ‘new model live.’"},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "A Rail sales engineer", "text": "A sales engineer says: ‘I go to the stand-up every day. Then I send quotes to the old pricing desk, because I’m not sure who in the team can sign a price. I’d try one through the team if someone sat in with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "Stand-up attendance proves the new model is working.", "correct": false, "why": "The score counts meetings and names on a chart. Real quotes still follow the old route."},
          {"id": "failure", "label": "Product teams have been shown not to work for sales.", "correct": false, "why": "Nobody has tried a real quote through the team with support. The evidence shows a gap in measuring and learning, and says nothing yet about the model."},
          {"id": "ceremony", "label": "New routines are being mistaken for a new way of working.", "correct": true, "why": "Stand-ups and a demo quote are reported as embedding, while live quotes still take the old path."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live quote from enquiry to customer.", "detail": "Include pricing checks, turnaround, and a reviewer’s view of quality.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The score gets an honest companion", "outcome": "A sales engineer runs a real quote through the team with Priya sitting in. You see where it is faster and where the pricing sign-off still loops back to the old desk. Priya reports one observed quote and its limits beside the attendance score.", "lesson": "Follow a real piece of work, and check its quality, before you say the change has landed."},
          {"id": "target", "label": "Raise the stand-up attendance target.", "detail": "Build the habit before judging what it does for quoting.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The score improves on request", "outcome": "Attendance reaches 100 percent by Thursday. Quotes still go to the old pricing desk, and the team learns that being seen at the stand-up is what counts.", "lesson": "A target can raise the number without changing the work."},
          {"id": "survey", "label": "Survey the team about the new model.", "detail": "Ask what helps and what stops them using the new route.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet a result", "outcome": "The survey turns up confusion about who signs prices and ideas for the stand-up. It helps you pick a quote to follow, but it still does not show the time, quality, or checking a real quote needs.", "lesson": "What people say in a survey can point you somewhere. You still have to go and look at the work."},
          {"id": "revert", "label": "Return Rail quoting to the central desk.", "detail": "Accept that the work has not moved and stop counting stand-ups.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You end a false claim and an untested chance", "outcome": "The misleading ‘live’ label goes. So does the chance to try a real quote with a willing seller. A small, supported trial would have given you a better basis for that decision.", "lesson": "Having no evidence yet is different from having evidence that something cannot work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s embedding score is the lowest on the steering deck. Her team has put two real quotes through the new team as a small trial. The sponsor wants every Rail seller in the new stand-ups each week.",
        "opening": "“I know the embedding score looks low. I can walk you through what the team has actually done.”",
        "firstLine": "“I know our embedding score is the lowest. I’ve brought the two quotes the team has worked on, if you want to look.”",
        "takeaway": "A small, honest result is worth more than a big score. Get one more person to repeat it before you ask everyone to do it.",
        "noteTitle": "An early result, still small",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "Two Rail customer quotes", "text": "Two sales engineers each produced one real standard-spares quote through the team. Each sits next to an earlier version from the central desk. A pricing reviewer judged both equal in quality. Turnaround fell from six days to three, including the margin check, which caught one error."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Notes on the embedding score", "text": "The trial was limited to two sales engineers and one quote type, which keeps the score low. Priya’s notes say two quotes do not prove the model works for tenders. A third quote with a new sales engineer is booked to see whether the result repeats."},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "A Rail sales engineer", "text": "The sales engineer says: ‘It’s faster for standard quotes, once pricing has checked the margin. Big tenders still need the bid team. We want someone else to try it before we change the whole team’s routine.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The low score shows the team is resisting the new model.", "correct": false, "why": "The trial was kept small, and the team can show real work done the new way. A low score alone does not show resistance."},
          {"id": "early", "label": "There is promising evidence from real work, still narrow in scope.", "correct": true, "why": "The team has real quotes done the new way and is careful about what they prove. Two quotes still need repeating."},
          {"id": "scaled", "label": "Two good quotes prove every Rail quote should move now.", "correct": false, "why": "Two standard quotes do not show the benefit holds for other people, customers, or tenders."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every Rail seller to quote through the team.", "detail": "Scale up the promising result and make attendance easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach outruns what you have learned", "outcome": "Sellers push tenders through a route built for standard quotes. Some wait longer than before for margin checks. The small early success is buried under a rule that ran ahead of the evidence.", "lesson": "Don’t turn a small result into a rule for everyone until you know it repeats."},
          {"id": "story", "label": "Celebrate the two quotes and invite volunteers.", "detail": "Share the examples and ask other sellers to try the new route.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows, the next test has no owner", "outcome": "The examples spark curiosity and a few sellers volunteer. Some assume tenders will be faster too, which Priya never claimed. Nobody has chosen the next quote or who will check it, so the volunteers try different things and the results can’t be compared. You still only know about two quotes.", "lesson": "Share early wins with their limits, and name the next test and who runs it."},
          {"id": "replicate", "label": "Repeat the quote with a new sales engineer.", "detail": "Keep quality and total turnaround in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result holds up with someone new", "outcome": "A new sales engineer completes the third quote and hits a step the first two had done from habit. Priya adds it to the team’s guide, keeps the margin check explicit, and has firmer grounds for widening the trial.", "lesson": "Get one more person to repeat the result before you ask everyone to do it."},
          {"id": "wait", "label": "Wait for a full quarter of data before acting.", "detail": "Avoid drawing conclusions from two quotes.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution without a plan", "outcome": "You rightly avoid overclaiming. With no next test planned, though, the sample does not grow, and a quarter from now you know little more than today.", "lesson": "When you are unsure, plan the next test. Waiting on its own won’t tell you anything new."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Twelve weeks into the new operating model",
  "brief": "The elevator opens onto a familiar floor with new signs on the doors. Phones ring. Printers run. Six leaders promised to run real work through the new product teams. The board meets this afternoon, and reports calling the model “embedded” do not tell you how the work actually flows.",
  "goal": "Walk the floor. Listen to people. Look at the work. Help the new teams make real progress without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the new structure is settling in? Everyone’s here.”",
  "orientationLine": "Visit the leaders in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to spot work stuck in the old shape, tell a real obstacle from an empty explanation, and choose a response that helps."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Rail Systems Office",
    "subtitle": "A charter date on the calendar. A decision table on the desk.",
    "ambientLines": [
      "“Is that the final draft or the nearly-final one?”",
      "“I’ve moved the charter workshop again.”",
      "“Who signs off pricing now?”"
    ],
    "firstLine": "“Come in. The team charter is coming along, and we should close it out shortly.”",
    "sensoryBefore": "A brass calendar flips forward beside a ticking desk clock. A paper tray slides between the desk and the printer, but no charter page reaches the OUT shelf. The decision list and the workshop calendar are within reach.",
    "sensoryAfter": "One decision-rights page rests on the OUT shelf with a name beside every row. The calendar stops advancing. A planner collects the page, leaving a small handwritten question for version two.",
    "objective": "Get one usable charter page beyond this desk.",
    "unlockLine": "“That gives us something we can actually use. Here’s the page the team can decide from.”",
    "mixedLine": "“I can move part of this forward. Let’s be clear about what’s still open.”",
    "weakLine": "“I’ll send the update. The gap we talked about is still there.”",
    "lessonVerb": "Make it concrete"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Two teams, one returns queue, and work between them.",
    "ambientLines": [
      "“They said the queue was moved across.”",
      "“Whose cost center is that now?”",
      "“Customers are chasing those credits.”"
    ],
    "firstLine": "“Our side is set up. There’s one part of the returns handover we’re still sorting out.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations and returns unopened. A handover folder sits between the desks. Beside it are the transfer record, the returns queue, and a stack of customer credit requests.",
    "sensoryAfter": "The capsule is received and opened. A cleared credit note reaches a supervisor, and the handover folder carries the returns owner’s name. Both stations show the same finished return.",
    "objective": "Follow the handover until a real return is cleared.",
    "unlockLine": "“We’ve done one together. Now we know what works and who owns the rest.”",
    "mixedLine": "“That may help. I still want both teams looking at the same handover.”",
    "weakLine": "“We’ve sent another note. We still haven’t sorted out what happens to the real returns.”",
    "lessonVerb": "Check the handover"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A delegation waiting for someone to sign it.",
    "ambientLines": [
      "“Which quotes does that approval cover?”",
      "“Leave the packet. I’ll read the compliance note.”",
      "“Who actually signs this off now?”"
    ],
    "firstLine": "“Before you take that forward, I want to be sure the review is complete.”",
    "sensoryBefore": "A green desk lamp lights a delegation packet. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the team’s quoting desk; the approved scope and the latest quote list are on the desk.",
    "sensoryAfter": "A specific delegation scope and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the agreed trial on the quoting desk. A separate tray holds any future change in scope.",
    "objective": "Find a responsible route to one team-approved quote.",
    "unlockLine": "“That limit is clear. The team can approve these, and we know what would need a new decision.”",
    "mixedLine": "“We’ve made some headway. I still need a clear way to call this review complete.”",
    "weakLine": "“I’m uneasy about how this was decided. We need to rebuild a clear agreement.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "Nine years of method. A second chair at the desk.",
    "ambientLines": [
      "“Is this an ordinary week or a contract week?”",
      "“I got a different split on that example.”",
      "“Can you show me the step before this one?”"
    ],
    "firstLine": "“Allocation takes specialist judgment. I’m keeping a close eye on it. Tell me what you need to understand.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds the old Supply Planning method folders, while a second chair faces an unfinished practice sheet. Allocation tables, working rules, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp switches on. The Water planner works a routine allocation at the spare desk, then places a contract-clause card in an expert-review tray. The method stays available after its author leaves the chair.",
    "objective": "Help a planner repeat the work and recognize its limits.",
    "unlockLine": "“Now someone in the teams can run the routine rounds, and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t give us a dependable handover. We need to look at what the planner can actually do.”",
    "lessonVerb": "Make expertise transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "Plans on the drafting table. A dispatcher waiting for an order.",
    "ambientLines": [
      "“Is that another page for the plan?”",
      "“Who actually enters the order now?”",
      "“Can I ship one through the new route tomorrow?”"
    ],
    "firstLine": "“Come and look. There’s something I want to talk through before the first order goes.”",
    "sensoryBefore": "Blueprint pages extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up order route sits at the edge. A loose staffing tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the trial scope in place. One completed order leaves the drafting table for the dispatch desk. Additional workstreams stay on a separate roll, while the dispatcher’s notes are written beside the finished trial.",
    "objective": "Put one real order through the new team.",
    "unlockLine": "“We’ve run real work through it. Now the next change has to earn its place.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatcher.”",
    "weakLine": "“We’ve made a decision about the plan. I’m not sure we’ve shipped anything differently.”",
    "lessonVerb": "Let the test earn expansion"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The wall shows a score. The folder holds the quotes.",
    "ambientLines": [
      "“Do you want the embedding score or an actual quote?”",
      "“That margin needed checking.”",
      "“This tender was different from the example.”"
    ],
    "firstLine": "“The new team rhythm is settling in. I’ve brought the embedding score.”",
    "sensoryBefore": "A wall display cycles through stand-up attendance totals. Below it, an ordinary folder of customer quotes stays closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real quote lies open beside its earlier central-desk version, the margin check, and total turnaround. The wall display makes room for the observed result and its limits. One wrong margin figure stays visibly crossed out.",
    "objective": "Find out what changed in one real customer quote.",
    "unlockLine": "“Now we have work to look at. I’ll report what moved, what still needs checking, and what we don’t know yet.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People will notice what we reward here. I’m not sure this tells us whether the work has changed.”",
    "lessonVerb": "Follow the actual work"
  }
];

window.OFFICE_FINALE = {
  "title": "The boardroom is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard the updates and seen the work behind the new org chart. Return to the table with evidence, including the obstacles you chose to respect and the assumptions you had to revise.",
  "goal": "Explain what now flows through the new teams, what is still uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know the new model is really carrying the work?",
  "outcomes": {
    "strong": {
      "title": "The new structure is carrying real work.",
      "line": "Work has moved through the new teams, and people are still willing to tell you what is hard. Take the concrete results to the boardroom, and keep the limits attached."
    },
    "mixed": {
      "title": "Some work moved. Some boxes are still empty.",
      "line": "Your decisions created openings, but a few handovers still need evidence or an owner. An honest account of those gaps is more useful than declaring the model embedded."
    },
    "weak": {
      "title": "The org chart changed more than the work.",
      "line": "Several obstacles remain, and some people are now less willing to raise them. Look again at the decisions where pressure, ceremony, or a bigger program took the place of checking the actual work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to remove a real obstacle created by the new structure?",
    "What can a new team now do that it could not do before?"
  ],
  "nextWeekChecklist": [
    "One real piece of work that went through a new team end to end.",
    "A named owner for every decision that moved between teams.",
    "The vacancies, system gaps, and limits that still hold the old route in place."
  ],
  "replayLine": "Walk the floor again. The same reassuring words may have different evidence behind them.",
  "closingLine": "An org chart is easy to redraw. Changed work leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "reorganization",
  "title": "Reorganization",
  "introLines": ["Twelve weeks into the new operating model.", "Six leaders. Reassuring updates.", "So why does the work still flow the old way?"],
  "boardLine": "Six leaders. One real piece of work each. Twelve weeks.",
  "classic": {
    "lede": "Six leaders. One reorganization. Twelve weeks to turn a new org chart into work that actually flows differently.",
    "resume": "Continue your reorganization",
    "briefingVoice": "“Every leader has committed to running one piece of real work through the new model each week. The reports say it is embedded. The evidence is harder to find.”",
    "briefingRole": "You’re the operating-model lead. Before the week-twelve review, visit six leaders and choose an intervention for each.",
    "hudLabel": "THE REORGANIZATION",
    "weeks": 12,
    "reviewButton": "Enter the week-twelve review",
    "reviewEyebrow": "WEEK TWELVE · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-TWELVE DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The new model carries the work.", "summary": "You made changed work visible and kept enough trust for the next step. The new teams have a credible path forward."},
      "fragile": {"title": "Movement. With unfinished handovers.", "summary": "Some work moved into the new teams, but your interventions left gaps or cost you some trust. Your case notes show where a different move would help."},
      "stalled": {"title": "New chart. Old work.", "summary": "The reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the old route in place."}
    },
    "restart": "Try a different reorganization",
    "restartTitle": "Start another reorganization?"
  }
};
