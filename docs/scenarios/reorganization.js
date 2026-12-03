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
      {"label": "Whether the lab manager has set aside enough staff time to finish it.", "correct": false, "why": "Time matters, but five weeks is already a lot of it. First find out what is left to write and who is writing it."},
      {"label": "The smallest usable version, who owns it, and when they can write it.", "correct": true, "why": "That gives you a piece of work you can check and a person who can realistically deliver it."},
      {"label": "How the lab’s delay compares with other new teams’ agreements.", "correct": false, "why": "A comparison can tell you this lab is unusual. It does not tell you what would move this one forward."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The sponsor has read five updates calling the Rail Systems charter “nearly finalized.” Yuki and the team’s HR partner have both been working on it, and a workshop is booked for Thursday. The charter has to name an owner for each of the team’s six recurring decisions, and nobody has used it to make one yet.",
        "opening": "“The team charter is nearly finalized. We expect to close it out shortly.”",
        "firstLine": "“Come in. I was just moving the charter date. It’s nearly finalized, and we should close it out shortly.”",
        "takeaway": "When a document stays “nearly final” for weeks, ask what is actually left and whose name is on it.",
        "noteTitle": "The moving date",
        "unlockLine": "“We have one page with six names on it, and a planner has already used it.”",
        "mixedLine": "“That helps a bit. We still haven’t agreed who writes the decision table.”",
        "weakLine": "“I’ll prepare the explanation. The decision table is still empty.”",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "The charter folder", "text": "The folder holds the reorganization launch deck and a fourteen-page charter template with every heading in place. A list of the team’s six recurring decisions has been ready for three weeks. None of the six has an owner written beside it, though every role in the team is filled."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "Charter log, last five updates", "text": "The final-draft date moved from the 4th to the 11th, then to “after the offsite.” Two half-day charter workshops are still booked. Each update says ‘nearly finalized.’ None says what is left or who is writing it, and none mentions a missing person or a blocked decision."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘I thought our HR partner would fill in the decision table from the template. She thought I wanted the whole charter agreed by the team first. We have Thursday’s workshop, but we never agreed what version one had to cover.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "Yuki and the HR partner are too stretched to write it.", "correct": false, "why": "The brief says both have been working on it for weeks, and a workshop is booked for Thursday. The time is being spent. What nobody has settled is what version one covers and who writes the table."},
          {"id": "unowned", "label": "Nobody has agreed what version one covers or who writes it.", "correct": true, "why": "Two people have worked on it for weeks, and nobody has used it to make a decision. The charter log shows five updates that never say who is writing what. In private, Yuki says each of them thought the other was doing the table."},
          {"id": "intent", "label": "One decision is stuck because a role in the team is empty.", "correct": false, "why": "The folder shows all six decisions blank with every role filled, and the log never mentions a missing person. In private, Yuki talks about a mix-up over who writes the table, with no gap in the team."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the team two more weeks.", "detail": "Keep the full charter scope and ask for a clearer status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A clearer note, the same empty table", "outcome": "Yuki appreciates the room and writes a more precise update. Nobody has been asked to own the decision table, so it stays empty. Goodwill is intact, and so is the gap.", "lesson": "More time helps once everyone knows what the work is and who is doing it."},
          {"id": "escalate", "label": "Put the charter delay on the executive agenda.", "detail": "Ask Yuki to explain the slippage at the next operating committee.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A new deck, no new decisions", "outcome": "An explanation deck appears within a day. Yuki chooses every word with care. The six decisions still have no owners, and your next conversation with her is more guarded.", "lesson": "Pressure on the status report does not make anyone own the work behind it."},
          {"id": "page", "label": "Agree one page, one owner, and Thursday.", "detail": "Use Thursday’s workshop to put one name beside each of the team’s six recurring decisions.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The first decision gets made the new way", "outcome": "Yuki and the HR partner agree a one-page table: six decisions, one name each. The HR partner owns the draft, and the longer charter sections wait for version two. The following week a planner uses the page to approve a schedule change without escalating.", "lesson": "Cutting the charter to one page gave the HR partner a job small enough to finish by Thursday."},
          {"id": "draft", "label": "Have your office fill in the decision table by Friday.", "detail": "Write an owner beside each of the six decisions and send the page to Rail Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A quick table the team didn’t choose", "outcome": "Your team fills in six names in a day, which proves the job is small. Rail Systems calls it “head office’s table,” and two of the names belong to people nobody asked. When a row needs changing, nobody in the team feels it is theirs to change.", "lesson": "Filling in a team’s page for them is fast. They still have to choose the names, or the page won’t be theirs."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The Rail Systems charter is late, and the sponsor is asking whether Yuki is taking the new model seriously. Five of its six decision rows have owners. The sixth, approving customer price changes, is still blank, and Yuki says she won’t publish with a blank row.",
        "opening": "“The team charter is almost there. Most of it is agreed, and we just need one last piece in place.”",
        "firstLine": "“Come in. The charter is nearly done. We just need one last piece in place before we publish.”",
        "takeaway": "When someone shows you exactly what is blocking them, fix that. Pressing them harder only teaches them to stop telling you.",
        "noteTitle": "An empty seat on the team",
        "unlockLine": "“The sales director said yes. We publish on Friday.”",
        "mixedLine": "“Thanks. There’s still a gap where the pricing owner should be.”",
        "weakLine": "“I’ll publish on Friday. The pricing row will say ‘to be confirmed.’”",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "The charter folder", "text": "The decision table names an owner for five of six recurring decisions. The sixth, approving customer price changes, is given to the Rail commercial manager, as the reorganization design says. That role has been vacant since the reorganization took effect."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "Charter log, last five updates", "text": "The charter date moved after the commercial manager candidate withdrew in week five. The vacancy was reopened with a ten-week hiring estimate. Yuki asked twice for a stand-in owner for pricing decisions, naming the regional sales director. Nobody has disputed who the row belongs to."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki shows the empty row: ‘Everything else is agreed, and everyone agrees pricing is the commercial manager’s call. I can’t write a name against it until someone holds that seat or covers it. I’ve asked in my last two updates.’"}
        ],
        "diagnoses": [
          {"id": "vacancy", "label": "The last row needs a person the team doesn’t have right now.", "correct": true, "why": "Five rows have owners. The sources you read show the sixth belongs to the commercial manager, a seat that has been empty since the reorganization. The charter log and Yuki’s own account each show she has asked for a stand-in. The gap is a missing person."},
          {"id": "unowned", "label": "Nobody has agreed who should write the last row.", "correct": false, "why": "The sources you read agree who the row belongs to: the commercial manager. The trouble is that nobody holds that job yet. Yuki knows exactly what is missing and has asked for it."},
          {"id": "pressure", "label": "The team disagrees about who should approve price changes.", "correct": false, "why": "The table gives pricing to the commercial manager, and the charter log and Yuki each say nobody disputes that. There is no argument to settle, only an empty seat."}
        ],
        "actions": [
          {"id": "interim", "label": "Name a stand-in owner for pricing decisions.", "detail": "Ask the regional sales director, the senior commercial person nearest Rail, to approve its price changes until a new commercial manager starts.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The empty row gets a name", "outcome": "The sales director agrees, but only for twelve weeks, so the hire now has a firm deadline someone has to chase. Yuki publishes the charter at the end of the week. The team sees that naming a gap gets it fixed, so the next one gets raised sooner.", "lesson": "A stand-in with an end date fills the gap now and keeps the hire moving."},
          {"id": "recommit", "label": "Ask Yuki to commit firmly to Friday.", "detail": "Make publication non-negotiable and leave the pricing row as it is.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A published page with a hole in it", "outcome": "Yuki publishes on time with “to be confirmed” in the pricing row. The first price request the following week stalls exactly where it did before. She is less inclined to raise the next gap.", "lesson": "A forced deadline can hide a missing role. It won’t fill it."},
          {"id": "pause", "label": "Pause the charter until a manager is hired.", "detail": "Take the pressure off and come back to it after the hire.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and weeks of waiting", "outcome": "The team is relieved. A charter with five settled decisions then sits unused for the whole hiring search, when one stand-in name would have been enough. The pause is defensible but bigger than the problem.", "lesson": "Make your response the same size as the problem."},
          {"id": "central", "label": "Ask central HR to name a pricing owner by Wednesday.", "detail": "Let Yuki get on with running the team while HR picks who covers pricing.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff adds its own delay", "outcome": "HR misses Wednesday because it first needs a briefing on Rail pricing, then asks Yuki to confirm its choice. The row is filled the week after, more slowly than if you had asked the sales director yourself.", "lesson": "Handing work to another team can help. Count the briefing and checking it adds."}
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
      {"label": "Open the delivered report with someone from Care and from Quality.", "correct": true, "why": "Looking at it together shows whether the blocker is out of date or whether the report really cannot be used."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Spares & Service says it handed the warranty-returns queue to Water Networks eleven days ago. Water’s status report still says it is waiting on Spares & Service. Seventeen Water returns are sitting in the queue.",
        "opening": "“That belongs to Spares & Service now. We can’t pick it up until they finish handing it over.”",
        "firstLine": "“We’re set up on our side. You’ll want Spares & Service for the part we’re still waiting on.”",
        "takeaway": "Before you chase another team, check the blocker is still there. A status line can stay the same long after the work has moved.",
        "noteTitle": "The handoff nobody owns",
        "unlockLine": "“We cleared one together, and the rest of the batch has a name on it.”",
        "mixedLine": "“That’s useful. We still haven’t said who on my team takes the returns.”",
        "weakLine": "“Spares & Service sent everything again. We still haven’t picked someone to take the returns.”",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The returns queue", "text": "The returns queue opens with a Water Networks login. The process notes and a worked example of a credit note are attached. Spares & Service transferred the queue eleven days ago, but no Water user has opened a return."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "Handover history, last two weeks", "text": "Spares & Service sent the queue, the notes, and a request for Water to name a returns owner. Water’s next two status reports repeated ‘awaiting handover from Spares & Service.’ No new gap or missing item was raised."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at her desk", "text": "Dee says: ‘I copied that from last month’s report. I didn’t know the queue had moved across. Two of my people did returns in their old jobs. I assumed one of them would pick it up.’ She opens the queue and finds the seventeen cases while you talk."}
        ],
        "diagnoses": [
          {"id": "spares", "label": "The handover left out something Water needs, such as access.", "correct": false, "why": "The returns queue opens with a Water login and has the notes attached. The handover history shows Water never raised a missing item. If you spoke to Dee, she opens the queue herself while you talk. Nothing is missing except a person to work it."},
          {"id": "stale", "label": "The queue has arrived, but nobody in Water was asked to work it.", "correct": true, "why": "Spares & Service says the queue moved eleven days ago, and seventeen returns sit in it untouched. The history shows Water’s report repeating an old line, and if you spoke to Dee, she admits she copied it. Nobody in Water has been given the queue."},
          {"id": "training", "label": "Water’s team doesn’t yet know how to process returns.", "correct": false, "why": "The returns queue comes with process notes and a worked example, and the handover history shows Water never asked a question about them. In private, Dee says two of her people did returns before. Nobody has tried and failed. Nobody has been asked."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the late handover to Spares & Service.", "detail": "Ask their lead to prioritize finishing the transfer to Water.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong team gets chased", "outcome": "Spares & Service resends the transfer record and the same login details. Both teams spend a morning defending their reports. Water still has not named a returns owner.", "lesson": "Check that a dependency still exists before you escalate it."},
          {"id": "joint", "label": "Clear one return together and name Water’s returns owner.", "detail": "Have one person from each team process a single case, then put a Water supervisor’s name on the queue before they leave.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One credit note, and a name on the queue", "outcome": "The pair issues one credit note, and Dee names a supervisor to own the queue. The status line changes from ‘awaiting handover’ to that name and a date. Two customers had already complained about waiting, and the supervisor spends her first morning calling them back.", "lesson": "When two teams tell different stories about a handover, sit one person from each in front of the work, and don’t leave until someone owns it."},
          {"id": "matrix", "label": "Build a responsibility chart for the two teams.", "detail": "Ask both teams to fill in owners for every activity that moved, before next week.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "A clearer chart, a slower check", "outcome": "The chart shows returns are Water’s. Building it takes a week and another meeting, and in that time nobody opens the queue. Here a ten-minute look at the queue would have settled the question, so the chart mostly delayed it.", "lesson": "A chart of who does what is useful. It shouldn’t replace a quick look at the work itself."},
          {"id": "induction", "label": "Run a one-hour returns session for Water on Tuesday.", "detail": "Walk the team through the process and one worked credit note.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "The team learns, the batch still waits", "outcome": "The team understands the process and someone tries the worked example. Nobody has been named to take the real batch, so the seventeen returns can still sit after the session.", "lesson": "Training helps. Someone still has to own the real returns."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Spares & Service says the handover of the warranty-returns queue for Water’s products is done. Dee says her team still cannot clear a single return, because the system rejects their credit-note approvals. She has asked Business Systems for help and heard nothing back. Her supervisor, Sam, has time set aside this week to clear the waiting batch.",
        "opening": "“We’re working the new returns queue now. There’s one snag left, and I’ve sent it to the people who can fix it.”",
        "firstLine": "“We’re working in the new queue. There’s one snag left, and I’ve already sent it to the people who can fix it.”",
        "takeaway": "A handover is finished when the receiving team can do the real work. Test that with them before you call it done.",
        "noteTitle": "A real system gap",
        "unlockLine": "“The rejected note went through. Sam’s clearing the batch this week.”",
        "mixedLine": "“That moves some returns. The approval problem in the system is still there.”",
        "weakLine": "“Every note bounced again. The deadline didn’t change the system setting.”",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The returns queue", "text": "Water can view and assess returns. When its supervisor approves a credit note, the returns system rejects it: approval is still tied to the old Plant Operations cost center, which closed in the reorganization. The rejected note is saved."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "Handover history, last two weeks", "text": "Spares & Service closed the handover after the process walkthrough. Water raised a request for approval rights with Business Systems the same afternoon, with the rejected note attached. The rejection reason reads ‘approver not authorized for cost center.’ The request has no owner yet."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "Dee, at her desk", "text": "Dee says: ‘We tried on Tuesday. Here’s the note it rejected. The note itself is fine; the system says Sam isn’t allowed to approve it. Give Sam approval rights and he clears the batch on Thursday.’ Sam has the afternoon blocked out."}
        ],
        "diagnoses": [
          {"id": "excuse", "label": "Water is still waiting on Spares & Service for part of the handover.", "correct": false, "why": "Dee isn’t waiting on Spares & Service. Her team is working the queue and hitting a rejection. The history shows her request went to Business Systems, and the queue shows the block is a system setting."},
          {"id": "unworkable", "label": "Sam’s credit notes have errors, and the system is catching them.", "correct": false, "why": "The sources you read put the rejection on who is approving. The queue ties approval to the closed Plant Operations cost center, the history quotes ‘approver not authorized,’ and Dee says the note itself is fine."},
          {"id": "rights", "label": "The work moved across, but the right to approve it did not.", "correct": true, "why": "Water can work the queue, but the system rejects its approvals, and Dee’s request to Business Systems has no answer. The sources you read show the rejection is about who approves, and nobody owns the fix."}
        ],
        "actions": [
          {"id": "push", "label": "Ask Sam to resubmit the whole batch on Thursday.", "detail": "Treat the closed handover as proof the team is ready, and keep the date.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same note bounces again", "outcome": "Sam approves the batch and every credit note is rejected. Dee stops trusting that a closed handover means her team can work. The deadline does not change the system setting.", "lesson": "A closed handover does not prove the receiving team can do the work."},
          {"id": "manual", "label": "Ask Finance to post this batch’s credit notes by hand.", "detail": "Clear the waiting returns this week and let Business Systems look at the rights later.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Returns move, the gap stays open", "outcome": "The waiting customers get their credits. Nobody has been asked to own the rights change, so it sits, and every future batch needs Finance to post it by hand. The quick fix helps today and hides the real one.", "lesson": "A workaround is fine if someone still owns the proper fix and a date is set for it."},
          {"id": "rebuild", "label": "Ask Water to track approvals in its own spreadsheet.", "detail": "Keep approvals inside the team and rely less on the central system.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small setting becomes a second system", "outcome": "Water starts tracking approvals by hand and needs Finance to reconcile them every month. The team may gain some independence, but a single permission change has turned into a parallel process.", "lesson": "Moving work out of a system is rarely the smallest fix for a missing permission."},
          {"id": "fix", "label": "Get the rights changed and test it on a real return.", "detail": "Get someone from Business Systems to sit with Sam, make the change, and resubmit the rejected credit note as the test.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The rejected note goes through", "outcome": "The pair moves the approval to Water and resubmits the rejected note. It goes through. Sam clears the batch later that week, and both teams agree to use the same test for the next transfer.", "lesson": "Before you sign off a handover, watch the receiving team do one real piece of the work."}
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
    "takeaway": "When a review drags on, find out whether a real risk is still open and who is able to sign it off.",
    "transferQuestion": "A warehouse layout change has waited six weeks for a safety sign-off. Which question best separates a necessary review from one that never ends?",
    "transferOptions": [
      {"label": "What exactly is still unchecked, and whose signature ends it?", "correct": true, "why": "A review with a clear end point can protect people and still let the work go ahead."},
      {"label": "Does the safety team have enough people to finish reviews faster?", "correct": false, "why": "Staffing may matter later. It does not tell you whether a risk is still open or who can close it."},
      {"label": "Could the team move one aisle of racking first as a trial?", "correct": false, "why": "A trial may be sensible once you know what the review protects. Asked first, it skips the question of whether a real risk is open."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Rail Systems wants to approve its own standard quotes under $50,000 for an eight-week trial. The request has passed two reviews. Under finance policy, only the chief financial officer can hand pricing approval to a team. Martin now wants a new architecture review group to see it too.",
        "opening": "“Before we delegate this, I’d like the new review group to look at it once more.”",
        "firstLine": "“Before you take that forward, I’d like the review group to look at it once more.”",
        "takeaway": "When a review is handed to yet another group, ask whether that group can approve anything. If it can’t, it isn’t the next step.",
        "noteTitle": "The review that never ends",
        "unlockLine": "“She signed it. I’ll tell Rail they can start approving quotes next week.”",
        "mixedLine": "“That’s some progress. Nothing changes until the CFO signs, though.”",
        "weakLine": "“I heard about those quotes second-hand. We need to agree how this gets decided.”",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The delegation packet", "text": "The trial covers standard catalog parts under $50,000, with monthly sampling. The financial controller and internal audit both signed the agreed checklist. A note from finance policy says the delegation needs the CFO’s signature. The packet has never been sent to her."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record since the request", "text": "When the controls check closed, a review of the chart of who decides what was added. When that closed, the new architecture review group was asked to see it. Both earlier reviews closed with no open actions. The CFO holds a sign-off slot every Tuesday. The packet has not been booked into one."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m content with the controls as written. I can’t sign it myself; that’s the CFO’s call. I suppose I’d feel better going to her if the review group were comfortable too.’ Asked directly, he cannot name a risk that is still open."}
        ],
        "diagnoses": [
          {"id": "exposure", "label": "A risk is still open that Martin hasn’t put into words yet.", "correct": false, "why": "The packet shows the agreed checklist signed by the controller and internal audit. The approval record shows both reviews closed with no open actions. If you spoke to Martin, he can’t name a risk either."},
          {"id": "closure", "label": "The checks are done; it just hasn’t gone to the person who can approve.", "correct": true, "why": "Two reviews have passed, and only the CFO can approve the trial, yet the next stop is another review group. If you traced the approvals, the record shows this has happened after each review, and the packet has never been booked into her weekly sign-off slot."},
          {"id": "remove", "label": "The CFO has the packet and hasn’t made up her mind.", "correct": false, "why": "The packet notes it has never been sent to her, and the approval record shows it was never booked into her Tuesday slot. If you spoke to Martin, he talks about going to her later. She hasn’t been asked."}
        ],
        "actions": [
          {"id": "forum", "label": "Send it to the review group as well.", "detail": "Add the group’s members, Legal, and the sponsor to one more review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More comfort, still no decision", "outcome": "The group asks sensible questions and books a follow-up for next month. None of its members can hand pricing approval to a team, so its comfort just becomes the next gate.", "lesson": "Adding reviewers does not add anyone who can say yes."},
          {"id": "bypass", "label": "Start the trial without another approval.", "detail": "Treat the two completed reviews as enough and tell Martin afterwards.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "Quotes move, the working agreement breaks", "outcome": "Rail Systems approves four quotes in the first week, but Martin hears about it second-hand. The next meeting is about governance and trust instead of what the trial showed, and the CFO still hasn’t signed.", "lesson": "When nobody has asked the person who can approve something, ask them. Going around people makes it worse."},
          {"id": "close", "label": "Take the trial to the CFO for a decision.", "detail": "Book her next sign-off slot and ask for a yes or no on this eight-week trial, with Martin there.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "The CFO signs within the week", "outcome": "Martin comes along and confirms no risk is open. The CFO reads the two finished reviews and approves the trial as written, with a note that any change in limit or part type needs a fresh review. Rail approves its first quote the following week.", "lesson": "Bring the cautious reviewer with you. Hearing the approver say yes settles his doubts faster than another group would."},
          {"id": "deadline", "label": "Shrink it to five quotes over two weeks, owned by Martin.", "detail": "Make the trial small enough that Martin feels able to run it himself.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "A smaller trial, the same wait", "outcome": "Martin likes the smaller version and agrees to own it. Then he points out that even five quotes need the CFO’s signature, and he sends the five-quote version to the review group. The trial is smaller, and it is still waiting.", "lesson": "Making a trial smaller doesn’t help when nobody in the room can approve it. Find the person who can."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Rail Systems was approved for a trial on standard quotes under $50,000. It now wants the trial to cover every quote, including signaling parts on export-control lists. Martin won’t sign the wider version until Trade Compliance’s license check for those parts is written in. All eleven team delegations signed since the reorganization were built from the same template.",
        "opening": "“Before we delegate this, I need one thing written into it. Then I can sign.”",
        "firstLine": "“Before you take that forward, there’s one line I need added. Then it’s ready to sign.”",
        "takeaway": "If a fault comes from a shared template, find out how many copies carry it before you fix the one in front of you.",
        "noteTitle": "A genuine legal check",
        "unlockLine": "“All eleven are reissued, and I’ve signed Rail’s. The controlled parts get their check now.”",
        "mixedLine": "“That helps a little. The gap is still in the template, so it’s still in the other delegations.”",
        "weakLine": "“Now Legal is reviewing everything. I only wanted one line added.”",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The delegation packet", "text": "Three of last month’s Rail quotes include export-controlled signaling parts. The shared delegation template has no line for Trade Compliance’s license check. Martin has pulled the Water and Spares & Service delegations from the same template: Water’s already covers controlled pump controllers, with no check written in. Nobody has asked for a new review."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Approval record since the request", "text": "The approved trial covered standard parts under $50,000. On Monday Rail asked to include all quotes. Trade Compliance replied the same day: the check must be in every delegation that covers controlled parts. It asked for one clause added to the template and the signed delegations reissued."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Martin, in the review room", "text": "Martin says: ‘I’m not asking for another review. The gap is in the template, so it’s in every delegation we built from it. Fix it there once, reissue them, and I’ll sign Rail’s the same day. Patching Rail’s alone leaves Water exposed.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A check the law requires is missing from the shared template.", "correct": true, "why": "Rail’s wider request brings in export-controlled parts, which need Trade Compliance’s license check, and all eleven delegations came from one template. The packet shows that template has no line for the check. If you spoke to Martin, he says the same. The gap is wider than Rail."},
          {"id": "gates", "label": "Martin is adding another review before he will sign.", "correct": false, "why": "He asks for one check to be written in, and Trade Compliance owns that check. If you traced the approvals, it asked for the clause in writing. The packet notes nobody has asked for a new review, and Martin says what would let him sign the same day."},
          {"id": "central", "label": "Rail’s delegation needs the check added; the others are fine.", "correct": false, "why": "The packet shows Water’s delegation already covers controlled parts with no check. Trade Compliance wants the clause in every delegation that covers them, and Martin says patching Rail alone leaves Water exposed."}
        ],
        "actions": [
          {"id": "overrule", "label": "Ask the sponsor to approve the wider trial now.", "detail": "Add the compliance check later, and stress how much the new model depends on teams owning their quotes.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not change the law", "outcome": "The sponsor asks why controlled parts were in scope at all. The whole trial is put on hold while Legal reviews last month’s quotes, and the team spends two weeks explaining instead of quoting.", "lesson": "A real legal risk needs a check or a different route. A more senior voice doesn’t remove it."},
          {"id": "standard", "label": "Fix the template and reissue all eleven delegations.", "detail": "Add Trade Compliance’s license check to the shared template, then sign Rail’s wider trial on the new version.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "One fix covers every team", "outcome": "Martin and Trade Compliance add one clause to the template. All eleven delegations are reissued within the week, and Martin signs Rail’s wider trial. A few days later the new check stops a Water quote for a controlled part that the old wording would have let through.", "lesson": "Martin’s condition was one clause. Writing it into the template met his condition and closed the gap for every team at once."},
          {"id": "wait", "label": "Fix Rail’s delegation and test it on a few controlled quotes.", "detail": "Make Martin the owner of a two-week test on Rail’s controlled-part quotes before anything wider.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Rail is covered, ten teams are not", "outcome": "The test goes smoothly, and Rail’s controlled quotes get their check. The other ten delegations still come from the old template, so other teams keep approving quotes without it. Trade Compliance has to ask for the same fix a month later.", "lesson": "A careful test in one team doesn’t help when the same gap is in every team’s paperwork. Count the copies first."},
          {"id": "redesign", "label": "Commission a full redesign of who can approve what.", "detail": "Set out new rules for every product team and decision type at once.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A big project for a one-line fix", "outcome": "A wider redesign may be needed one day. It will take months, and in the meantime all eleven delegations keep the gap. The fix needed was one clause in one template.", "lesson": "When one clause is missing, add the clause. Save the full rewrite for a problem that needs one."}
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
    "takeaway": "A method belongs to a team once other people can repeat it and know when to stop and ask.",
    "transferQuestion": "One senior tax specialist is the only person who can prepare a complex annual filing. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "Have a colleague redo a past filing and say where the method stops working.", "correct": true, "why": "Doing the work and knowing its limits passes on the skill. Documents alone don’t."},
      {"label": "Store the specialist’s working papers and notes in a shared team drive.", "correct": false, "why": "Papers may show the answer without showing anyone how to reach it safely."},
      {"label": "Hire an outside firm to prepare the filing as a backup.", "correct": false, "why": "That covers one year if the specialist is away. Nobody inside the company learns how the filing is done."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz ran the Supply Planning department for nine years until the reorganization folded it into the product teams. He still decides how scarce castings are split between the teams, and allocation stops whenever he is away. The Water Networks planner, who has eight years of planning experience, has offered to take some of it on.",
        "opening": "“Allocation is specialist work. I ran Supply Planning for nine years. It’s simplest if it still comes through me.”",
        "firstLine": "“Allocation takes specialist judgment. I have it in hand, but tell me what you need to understand.”",
        "takeaway": "When work stops every time one person is away, get someone else practicing it with that person beside them.",
        "noteTitle": "Knowledge in one head",
        "unlockLine": "“She matched last month’s round. I’ll take the hard cases and the coaching from here.”",
        "mixedLine": "“They have more to work with. I’d still need to be here for the next round.”",
        "weakLine": "“That round went wrong, and I’m not sure where it leaves my job.”",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "The allocation folder", "text": "Every team can see the weekly allocation table. The priority rules, supplier lead-time notes, and exception list sit in Tomasz’s personal files. His lead-time notes were updated last week. The Water Networks planner has asked for the files twice and has not received them."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record, last two months", "text": "The last two allocation rounds slipped while Tomasz was on leave, and Rail Systems waited four days for castings. Every round he ran himself went out on time. A planned handover session turned into a briefing on results. No planner has run a round with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Water planner", "text": "Tomasz says: ‘They could pick up the routine steps. It’s quicker if I just do it. And honestly, since Supply Planning was split up, this is the part of the job I know is still mine.’ The Water planner says she has eight years of planning experience but has never seen how a round is actually worked out."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The method lives with Tomasz, and nobody else has practiced it.", "correct": true, "why": "Allocation stops whenever Tomasz is away, even with a planner of eight years offering to help. The folder shows the rules in his personal files, and the coverage record shows nobody has run a round with him watching."},
          {"id": "redundant", "label": "Most of it is handed over; only a few unusual cases still need him.", "correct": false, "why": "Allocation stops whenever he is away, so nothing has been handed over. The coverage record shows no planner has run a round, and the folder shows the planner hasn’t even received the rules."},
          {"id": "unqualified", "label": "Rounds slip because supplier lead-time data got worse after the split.", "correct": false, "why": "Rounds slip only when Tomasz is away. The coverage record shows his own rounds went out on time, and the folder shows his lead-time notes are up to date. The data is fine. Only he can use it."}
        ],
        "actions": [
          {"id": "briefing", "label": "Ask Tomasz for a detailed briefing.", "detail": "Have him explain the allocation logic to all three product teams.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding improves, dependence stays", "outcome": "The teams understand last month’s allocations better. The next round still needs Tomasz, because nobody else has worked one out or tested what they understood.", "lesson": "Explaining a decision does not give anyone else the ability to make it."},
          {"id": "remove", "label": "Hand the next round to the planner straight away.", "detail": "Make independence the rule and ask Tomasz to step back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "The planner works without the rules", "outcome": "The planner guesses at supplier lead times and short-ships Rail Systems. Tomasz sees the shortfall as proof that only he can do it, and the move as a sign his job is being taken away without anyone saying so.", "lesson": "Give people the method and a chance to practice before you test whether they can work alone."},
          {"id": "files", "label": "Move the rule files to a shared folder.", "detail": "Give the planner the same priority rules and exception list by Friday.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "The files are open, the judgment isn’t", "outcome": "The planner can read the rules, which is progress. She still cannot tell which exceptions need a judgment call. She needs a coached round before allocation can rely on her.", "lesson": "Files pass on information. Practice shows the judgment the files leave out."},
          {"id": "pair", "label": "Let the planner run a coached round, and tell Tomasz his new job.", "detail": "Have Tomasz coach while the planner works a past week, and say plainly that coaching and hard cases are his now.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "A second planner works a round", "outcome": "The planner works the round while Tomasz coaches. It takes her two days where he would take half of one, but they write down two unwritten rules, match last month’s result, and agree when to call him in. Hearing that coaching and the hard cases are now his job, Tomasz shares the files. The next routine round has real cover, if a slow one.", "lesson": "Saying plainly what Tomasz’s job is now is what got him to share the files, and the coached round needed them."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of allocation to the product teams, and the sponsor worries he is protecting his old territory. A Water Networks planner has been practicing rounds with him and can run an ordinary week. Cases where a supply contract overrides the priority rules are the part still being taught, and another paired session is booked for Thursday.",
        "opening": "“Allocation is specialist work. I ran Supply Planning for nine years, and I’d rather hand it over properly than quickly.”",
        "firstLine": "“Allocation takes specialist judgment. I’d rather hand it over properly than quickly. Ask me anything you need.”",
        "takeaway": "One kind of case a planner can’t handle yet is a reason to teach it. It is a poor reason to hold back everything else.",
        "noteTitle": "A known gap in the handover",
        "unlockLine": "“The routine rounds are hers now. The contract cases still come to me, and she knows which ones.”",
        "mixedLine": "“That’s a fair start. I’d still like to see her catch a contract case on her own.”",
        "weakLine": "“We rushed it, and Spares & Service lost a delivery. The contract cases needed Thursday.”",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "The allocation folder", "text": "The rules, lead-time notes, and a worked round are shared. The Water planner repeated a standard round correctly. In one practice case she missed a contract clause that reserves 30 percent of a foundry’s output for Spares & Service. Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Coverage record, last two months", "text": "Two coached rounds took place last week. Tomasz proposed one more paired round on contract-clause cases, then a handover of routine rounds on Friday. The open issue has an owner and a specific check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "Tomasz and the Water planner", "text": "The planner says: ‘I can run an ordinary week. I can’t yet spot when a supply contract overrides the priority rules. Tomasz is going through those with me on Thursday.’ Tomasz adds that he wants the routine rounds off his desk, as long as the contract cases still come to him."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "The method still sits with Tomasz, and nobody else can run a round.", "correct": false, "why": "The brief says the planner can run an ordinary week. The folder shows the rules are shared and she repeated a standard round correctly, and the coverage record shows two coached rounds last week."},
          {"id": "boundary", "label": "Routine rounds are ready to move; contract cases need one more session.", "correct": true, "why": "The planner can already run an ordinary week. The one gap is cases where a supply contract overrides the rules, and Thursday’s session is set up to teach them. Holding everything back for that one gap would cost more than it saves."},
          {"id": "centralize", "label": "The planner needs weeks more practice on routine rounds.", "correct": false, "why": "The folder shows she repeated a standard round correctly, and she says she can run an ordinary week. The coverage record shows Tomasz himself proposed handing over routine rounds on Friday."}
        ],
        "actions": [
          {"id": "release", "label": "Hand allocation to all three teams this week.", "detail": "Let wider use show up any remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known gap spreads with the method", "outcome": "Two teams claim foundry output that a supply contract reserves for Spares & Service, and Spares & Service misses a contracted delivery. The contract cases were never taught.", "lesson": "Sharing the method widely does not help if the cases it can’t handle are left untaught."},
          {"id": "keep", "label": "Keep every round with Tomasz until it is flawless.", "detail": "Avoid any chance of a contract clause being missed.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution becomes permanent dependence", "outcome": "The contract risk stays contained, but the planner stops practicing routine rounds she can already run. One kind of exception turns into a blanket restriction.", "lesson": "Don’t let one exception stop all independent practice."},
          {"id": "bounded", "label": "Settle the contract cases and hand over routine rounds.", "detail": "Use Thursday’s paired session to write a rule for when to call Tomasz in, and test it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Routine rounds move, contract cases come to Tomasz", "outcome": "The pair writes down which supply contracts need his review. The planner runs the next routine round and correctly flags a contract case for Tomasz. He keeps the contract reviews, which gives him a clear part in the new setup, and the teams no longer wait on him for ordinary weeks.", "lesson": "Hand over what someone can already do, and agree which cases still come back to the expert."},
          {"id": "record", "label": "Record a twenty-minute video of Tomasz on contract clauses.", "detail": "Give planners the video to watch before running a round.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference needs a practice test", "outcome": "The recording explains the clauses clearly. You still do not know whether a planner would spot one in a fresh week. A practice round with Tomasz would finish the handover.", "lesson": "Watching an explanation tells you less about learning than seeing someone apply it."}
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
    "takeaway": "Ask what the first real order needs, and when it needs it. Then do only that.",
    "transferQuestion": "A new graduate academy keeps adding modules before its first cohort. When is adding one more justified before launch?",
    "transferOptions": [
      {"label": "When most of the faculty agree the module would improve the program.", "correct": false, "why": "Faculty support is worth hearing. It does not show the first cohort needs the module to do the basic job."},
      {"label": "When the first cohort can’t do the core job without it, and it is small.", "correct": true, "why": "That is a small correction that makes the first run work. It isn’t growth for its own sake."},
      {"label": "When the module is already written and costs nothing extra to add.", "correct": false, "why": "A free module still takes the cohort’s time and pushes the launch further out."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed first step was one spares order run end to end by the new team. The plan now has nine workstreams, and their workshops fill three days of the team’s week. Two of them repeat programs that HR and IT already run for the whole company. The team’s dispatcher is ready to ship an order through the new route.",
        "opening": "“The energy is fantastic. We’ve mapped out a whole transformation program around the new team.”",
        "firstLine": "“Look at what this could become. There’s one more piece I want to talk through before the first order goes.”",
        "takeaway": "Before you add to a plan, ask whether the first real order needs it. If it doesn’t, take it off the plan and run the order.",
        "noteTitle": "The plan that keeps growing",
        "unlockLine": "“With the workshops gone, we shipped one. The dispatcher has a list of what to fix next.”",
        "mixedLine": "“We got something moving. The team’s week is still full of workshops, though.”",
        "weakLine": "“The launch is bigger now. We still haven’t shipped a single order the new way.”",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The program board", "text": "The board maps a spares order from enquiry to dispatch on one page, and a dispatcher has marked the route workable. Newer pages add a culture program, a work-management tool, and a team scorecard. HR already runs a culture program for every team, and IT is rolling out a work-management tool company-wide next quarter."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Plan changes since launch", "text": "The first live order was rescheduled twice to fit new workstreams. The team calendar shows workstream workshops every Monday to Wednesday. Each workstream has its own launch date and sponsor. None of them is a step in the order route. No order has gone through the new team yet."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and the dispatcher", "text": "Carla says: ‘The team could run an order tomorrow. But if we launch the full program first, the story for the board is far stronger.’ The dispatcher says: ‘I’d ship one tomorrow, but I’m in workshops three days a week, and half of them cover what HR already teaches.’"}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "A few of the new workstreams are needed before the route is safe.", "correct": false, "why": "The brief says the dispatcher is ready to ship now. The board shows the new pages are culture, tools and a scorecard, and the plan changes show none of the workstreams is a step in the order route."},
          {"id": "unclear", "label": "The order is waiting on a person missing from the route.", "correct": false, "why": "The board shows a dispatcher has marked the whole route workable, and the dispatcher says only the workshops stop her shipping. The plan changes show the order moved to fit workstreams, never for staff."},
          {"id": "expansion", "label": "Extra workstreams are taking the time the first order needs.", "correct": true, "why": "The dispatcher is ready, yet workshops fill three days of the team’s week and two of them repeat company programs. If you read the plan changes, they also show the first order moved twice to fit new workstreams."}
        ],
        "actions": [
          {"id": "first", "label": "Drop the extra workstreams and go back to one order.", "detail": "Close the workstreams the first order doesn’t need, and send the team to the HR and IT programs that already exist.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "Three days a week come back", "outcome": "Carla closes the workstreams that repeat company programs and puts the rest on a list for later. With the workshops gone, the dispatcher ships the first order that week. It goes a day faster than the old route and shows one missing handoff at the warehouse, which becomes the next thing to fix.", "lesson": "When some of the extra work repeats what HR and IT already run, close it and send people there. The team gets its days back for good."},
          {"id": "vision", "label": "Run one test order on Thursday, with the dispatcher as owner.", "detail": "Fit the order around the workshops and keep the workstreams going.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "One order, squeezed in", "outcome": "The order ships on Thursday, which is real progress. The workshops still fill three days a week, so the next order waits for another free day, and the two repeat programs keep running. The small test worked, but the plan around it is still too big to leave room for more.", "lesson": "A small test only helps if the team has time to keep testing. Clear out the work that isn’t needed first."},
          {"id": "freeze", "label": "Pause the workstreams until the first order ships.", "detail": "Bring them all back once the order is through.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "A week back, then the calendar fills again", "outcome": "The order runs and shows one missing handoff at the warehouse. Then all nine workstreams restart, including the two that repeat HR and IT programs, and the team’s week fills up again. Carla also holds back the dispatcher’s point about the warehouse until the pause ends.", "lesson": "A pause only gives you time back until it ends. If the work isn’t worth doing, end it."},
          {"id": "all", "label": "Move the start date to fit the full program.", "detail": "Keep every workstream so the launch makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows, the learning waits", "outcome": "New dependencies appear and the first order slips again. The team looks busy, but the dispatcher still cannot point to a single order that moved differently.", "lesson": "More planned change is not the same as more delivered change."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change before the first order runs: an order clerk working inside the new team. A dry run of four test orders stalled at order entry yesterday. The order clerks still sit in central Customer Service, and the consultation on whether their jobs move across closes next Friday.",
        "opening": "“The energy is fantastic. We’ve trimmed the plan back, and there’s one change I want before the first order goes.”",
        "firstLine": "“Come and look. We’ve cut the plan down, and there’s one change I want to talk through before the first order goes.”",
        "takeaway": "Before you move people for a test, find out what they are waiting to hear about their own jobs.",
        "noteTitle": "A missing role in the route",
        "unlockLine": "“Thanks for waiting with me. The clerks have their answer, and we rerun the four orders on Monday.”",
        "mixedLine": "“Something moved. I’m still worried about how the clerks are reading it.”",
        "weakLine": "“The order sat at entry, just like the dry run. I hope next time we fix what the test showed us.”",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The program board", "text": "All four test orders stopped at order entry, the step the clerks do. The order screens work; nobody in the team is trained to use them. Carla has struck two optional workstreams off the board. Pinned beside it is a note from HR: no clerk should move or be loaned between teams until the consultation closes, so that nobody reads a move as its outcome."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Plan changes since launch", "text": "Carla logged the stalled dry run the same afternoon and asked to borrow one clerk for a week. Customer Service agreed, for the week after the consultation closes. Real customer orders are still going through the old route on time, and no date depends on the first order before month end."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Carla and the dispatcher", "text": "The dispatcher says: ‘The system’s fine. Nobody in the team knows how to enter an order, so nothing ever reaches me to ship.’ Carla says: ‘I’d borrow a clerk tomorrow if I could. But two of them have asked me whether a loan means they’ve been picked. Customers are fine on the old route for now.’"}
        ],
        "diagnoses": [
          {"id": "correction", "label": "The test needs a clerk, and the timing around the clerks matters.", "correct": true, "why": "The dry run stalled at order entry, and the clerks who do that step sit outside the team. The change is real. With their consultation closing next Friday, the question is when to make it."},
          {"id": "expansion", "label": "The plan is growing again, and the clerk is the latest addition.", "correct": false, "why": "The brief says the dry run stalled at order entry, which is exactly the step a clerk does. The board shows Carla striking workstreams off, and the plan changes show she asked for one clerk for one week."},
          {"id": "failure", "label": "The team’s order system isn’t set up yet, so entry fails.", "correct": false, "why": "The board says the order screens work and nobody is trained to use them. The dispatcher says the system is fine, and the plan changes show Carla asked to borrow a clerk for the fix."}
        ],
        "actions": [
          {"id": "original", "label": "Insist the first order runs without a clerk.", "detail": "Protect the agreed scope and sort out staffing after launch.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A launch that stalls where expected", "outcome": "The order sits at entry for three days until someone in Customer Service notices it. The team learns that sticking to the plan matters more to you than whether the route works.", "lesson": "Don’t protect a plan at the expense of what it was meant to achieve."},
          {"id": "transfer", "label": "Launch a full program to move staff between teams.", "detail": "Use this finding to move every misplaced role across all product teams.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue grows faster than the evidence", "outcome": "A wider transfer may well be needed someday. Announcing it now cuts across the clerks’ consultation, puts off the rerun of the four orders, and leaves people in other teams wondering about their jobs too.", "lesson": "A real problem can justify a small change without justifying a much larger project."},
          {"id": "test", "label": "Wait for the consultation to close, then rerun with a clerk.", "detail": "Keep customers on the old route for now, and book the four-order rerun for the Monday after next Friday.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "A week’s wait, then a clean test", "outcome": "Customers notice nothing, because their orders still go the old way. The consultation closes on Friday, and the clerks hear about their jobs from Customer Service first. On Monday a clerk joins the rerun. One order needs a pricing code she has never used, which costs a day, but all four reach dispatch by Wednesday, and nobody reads the test as a hint about who moves.", "lesson": "If waiting costs little and acting now would worry people, wait. Then make the change properly."},
          {"id": "manual", "label": "Borrow one clerk this week and rerun the four orders.", "detail": "Make Carla the owner, keep it to one week, and tell the clerks it decides nothing about their jobs.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "The test works, the timing hurts", "outcome": "All four orders reach dispatch. The clerks still read the loan as a sign of who has been picked, whatever they were told, and HR has to write to them in the middle of the consultation. You learned in one week what you could have learned the week after, and some of the clerks’ trust went with it.", "lesson": "A small test is still a decision about people. When their jobs are being settled next week, it can wait a week."}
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
      {"label": "Compare one request before and after, including rework and quality.", "correct": true, "why": "That shows whether the whole piece of work improved, beyond the fact that the new channel was used."},
      {"label": "A satisfaction survey of everyone who has used the center.", "correct": false, "why": "A survey tells you how people feel about the service. It can’t show whether requests are done faster or better."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The steering deck shows Rail Systems as “embedded,” and Priya says the daily stand-ups are full. Her team has not yet shown a real quote produced by the new team.",
        "opening": "“The new team rhythm is well established. Stand-up attendance is excellent.”",
        "firstLine": "“The team rhythm is really encouraging. I’ve brought the embedding score, and the stand-ups are full every day.”",
        "takeaway": "When a team reports on its meetings, ask to see one piece of real work that went through the new way.",
        "noteTitle": "Activity instead of change",
        "unlockLine": "“We followed a real quote. I’ll put it next to the score, including the step that still goes back to the old desk.”",
        "mixedLine": "“That gives us a lead. I’d still like to see a real quote go through the team.”",
        "weakLine": "“Attendance is perfect now. The quotes still go to the old desk.”",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "A Rail customer quote", "text": "The quote shown at the launch event was a walkthrough with a made-up customer. The last three real Rail quotes went through the old central pricing desk, as they did before the reorganization. Nobody can name a live quote the new team handled."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Notes on the embedding score", "text": "The ‘embedded’ score counts stand-ups held and people mapped to the team in the HR system. A Thursday reminder asks everyone to log attendance. Quotes and turnaround are not recorded. The slide calls the score ‘new model live.’"},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "A Rail sales engineer", "text": "A sales engineer says: ‘I go to the stand-up every day. Then I send quotes to the old pricing desk, because I’m not sure who in the team can sign a price. I’d try one through the team if someone sat in with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The team is quoting the new way; the score just doesn’t count quotes.", "correct": false, "why": "The quote file shows the last three real Rail quotes went through the old central desk, and the sales engineer says he still sends them there. The work hasn’t moved, whatever the score counts."},
          {"id": "failure", "label": "The new team hasn’t had a real quote request to work on yet.", "correct": false, "why": "Requests have come in. The quote file shows three real Rail quotes since the change, and the sales engineer says he sends his to the old desk. They went around the team."},
          {"id": "ceremony", "label": "The new meetings are running, but the quoting work hasn’t moved.", "correct": true, "why": "The deck says “embedded” and the stand-ups are full, yet Priya’s team has not shown one real quote done the new way. The score notes, if you read them, count stand-ups and HR mapping, and nothing about quotes."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live quote from enquiry to customer.", "detail": "Include pricing checks, turnaround, and a reviewer’s view of quality.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One real quote, followed end to end", "outcome": "A sales engineer runs a real quote through the team with Priya sitting in. You see where it is faster and where the pricing sign-off still loops back to the old desk. Priya reports that one quote, and what it doesn’t yet show, beside the attendance score.", "lesson": "Ask the person who owns the score to sit in on the real work. Then she can report what changed and what still runs the old way."},
          {"id": "target", "label": "Raise the stand-up attendance target.", "detail": "Build the habit before judging what it does for quoting.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The score improves on request", "outcome": "Attendance reaches 100 percent by Thursday. Quotes still go to the old pricing desk, and the team learns that being seen at the stand-up is what counts.", "lesson": "A target can raise the number without changing the work."},
          {"id": "survey", "label": "Ask three sales engineers this week what stops them.", "detail": "Spend twenty minutes with each on what helps and what sends quotes back to the old desk.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet a result", "outcome": "The conversations turn up confusion about who signs prices and ideas for the stand-up. They help you pick a quote to follow, but they still do not show the time, quality, or checking a real quote needs.", "lesson": "What people tell you can point you somewhere. You still have to go and look at the work."},
          {"id": "revert", "label": "Return Rail quoting to the central desk.", "detail": "Accept that the work has not moved and stop counting stand-ups.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You end a false claim and an untested chance", "outcome": "The misleading ‘live’ label goes. So does the chance to try a real quote through the team. One supported quote would have given you a better basis for that decision.", "lesson": "Having no evidence yet is different from having evidence that something cannot work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s embedding score is the lowest on the steering deck. Her team has put two real quotes through the new team as a small trial. The sponsor wants every Rail seller in the new stand-ups each week.",
        "opening": "“I know the embedding score looks low. I can walk you through what the team has actually done.”",
        "firstLine": "“I know our embedding score is the lowest. I’ve brought the two quotes the team has worked on, if you want to look.”",
        "takeaway": "The team with the lowest score may have the most real work to show. Look at what they have done before you push them.",
        "noteTitle": "An early result, still small",
        "unlockLine": "“The third quote held up, and we found a step we’d been doing out of habit.”",
        "mixedLine": "“People are interested. I’d like the next quote to be one we can compare properly.”",
        "weakLine": "“Everyone’s quoting through the team now. Some tenders are slower than before.”",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "Two Rail customer quotes", "text": "Two sales engineers each produced one real standard-spares quote through the team. Each sits next to an earlier version from the central desk. A pricing reviewer judged both equal in quality. Turnaround fell from six days to three, including the margin check, which caught one error."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Notes on the embedding score", "text": "The trial was limited to two sales engineers and one quote type, which keeps the score low. Priya’s notes say two quotes do not prove the model works for tenders. A third quote with a new sales engineer is booked to see whether the result repeats."},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "A Rail sales engineer", "text": "The sales engineer says: ‘It’s faster for standard quotes, once pricing has checked the margin. Big tenders still need the bid team. We want someone else to try it before we change the whole team’s routine.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The team was slow to start and is only now catching up.", "correct": false, "why": "The brief says the team has two real quotes through the new way, which is more than a slow start. The score notes show the trial was kept small on purpose, and the engineer says they chose to wait for someone else to repeat it."},
          {"id": "early", "label": "Two real quotes look good, and people outside the trial should repeat them.", "correct": true, "why": "The team has two real quotes done the new way, which is more than the score suggests. Two quotes in a small trial are a start, and they still need repeating before anyone relies on them."},
          {"id": "scaled", "label": "The result is solid enough to move standard quotes team-wide now.", "correct": false, "why": "Two quotes from two people are a thin base. The score notes say Priya herself doesn’t think they prove the model works for tenders, and the engineer wants someone new to try it first."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every Rail seller to quote through the team.", "detail": "Scale up the promising result and make attendance easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "The rule runs ahead of the evidence", "outcome": "Sellers push tenders through a route built for standard quotes. Some wait longer than before for margin checks. The small early success is buried under a rule nobody had tested.", "lesson": "Don’t turn a small result into a rule for everyone until you know it repeats."},
          {"id": "story", "label": "Share the two quotes at Friday’s stand-up and ask for two volunteers.", "detail": "Show both quotes side by side with the old versions.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows, the next test has no owner", "outcome": "The examples spark curiosity and two sellers volunteer. Some people assume tenders will be faster too, which Priya never claimed. Nobody has chosen the next quote or who will check it, so the volunteers try different things and the results can’t be compared.", "lesson": "Share early wins with what they don’t yet show, and decide who runs the next test."},
          {"id": "replicate", "label": "Repeat the quote with a new sales engineer.", "detail": "Keep quality and total turnaround in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result holds up with someone new", "outcome": "A new sales engineer completes the third quote and hits a step the first two had done from habit. Priya adds it to the team’s guide, keeps the margin check explicit, and has firmer grounds for widening the trial.", "lesson": "A repeat by someone new is the cheapest way to find the steps the first people did from habit."},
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
  "goal": "Visit each leader and look at the work behind their update. Help the new teams make real progress without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the new structure is settling in? Everyone’s here.”",
  "orientationLine": "Visit the leaders in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to tell a real obstacle from an old habit, and to pick a response that fits the evidence."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Rail Systems Office",
    "subtitle": "A charter date that keeps moving, and a decision table on the desk.",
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
      "“Leave the packet. I’ll read it again tonight.”",
      "“Who actually signs this off now?”"
    ],
    "firstLine": "“Before you take that forward, I want to be sure the review is complete.”",
    "sensoryBefore": "A green desk lamp lights a delegation packet. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the team’s quoting desk; the approved scope and the latest quote list are on the desk.",
    "sensoryAfter": "A specific delegation scope and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the agreed trial on the quoting desk. A separate tray holds any future change in scope.",
    "objective": "Find a responsible route to one team-approved quote.",
    "unlockLine": "“Good. It’s signed, and the team can start approving quotes.”",
    "mixedLine": "“We’ve made some headway. It still isn’t ready for a signature.”",
    "weakLine": "“I’m uneasy about how this was decided. We need to rebuild a clear agreement.”",
    "lessonVerb": "Find who can sign it off"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "Nine years of method, and a second chair at the desk.",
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
    "lessonVerb": "Share the method"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "A drafting table full of plans, and a dispatcher waiting for an order.",
    "ambientLines": [
      "“Is that another page for the plan?”",
      "“Who actually enters the order now?”",
      "“Can I ship one through the new route tomorrow?”"
    ],
    "firstLine": "“Come and look. There’s something I want to talk through before the first order goes.”",
    "sensoryBefore": "Blueprint pages extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up order route sits at the edge. A loose staffing tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the trial scope in place. One completed order leaves the drafting table for the dispatch desk. Additional workstreams stay on a separate roll, while the dispatcher’s notes are written beside the finished trial.",
    "objective": "Put one real order through the new team.",
    "unlockLine": "“That clears the way for a real order. We’ll see what it tells us.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatcher.”",
    "weakLine": "“We’ve made a decision about the plan. I’m not sure we’ve shipped anything differently.”",
    "lessonVerb": "Do what the first order needs"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "A score on the wall, and a folder of real quotes below it.",
    "ambientLines": [
      "“Do you want the embedding score or an actual quote?”",
      "“That margin needed checking.”",
      "“This tender was different from the example.”"
    ],
    "firstLine": "“The new team rhythm is settling in. I’ve brought the embedding score.”",
    "sensoryBefore": "A wall display cycles through stand-up attendance totals. Below it, an ordinary folder of customer quotes stays closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real quote lies open beside its earlier central-desk version, the margin check, and total turnaround. The wall display makes room for the observed result and its limits. One wrong margin figure stays visibly crossed out.",
    "objective": "Find out what changed in one real customer quote.",
    "unlockLine": "“Good. There’s a real quote on the table now, and we can talk about that.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“Fine, I’ll report it that way. I don’t think it tells us much about the quotes.”",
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
      "line": "Work has moved through the new teams, and people are still willing to tell you what is hard. Take the results to the boardroom, and say plainly what they don’t show yet."
    },
    "mixed": {
      "title": "Some work moved. Some boxes are still empty.",
      "line": "Your decisions created openings, but a few handovers still need evidence or an owner. An honest account of those gaps is more useful than declaring the model embedded."
    },
    "weak": {
      "title": "The org chart changed more than the work.",
      "line": "Several obstacles remain, and some people are now less willing to raise them. Look again at the decisions where pressure or a bigger plan took the place of checking the actual work."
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
  "closingLine": "Redrawing an org chart is easy. Look for the work that actually changed."
};

window.SCENARIO_TEXT = {
  "id": "reorganization",
  "title": "Reorganization",
  "introLines": ["Twelve weeks into the new operating model.", "Six leaders. Reassuring updates.", "So why does the work still flow the old way?"],
  "boardLine": "Six leaders. One real piece of work each. Twelve weeks.",
  "hook": {
    "from": "From the sponsor · sent 07:42",
    "lines": [
      "Board at four.",
      "Every leader tells me the new model is embedded.",
      "Show me one piece of work that went through the new teams. Not the org chart."
    ],
    "overheard": [
      "“If anyone asks, we work the new way now.”",
      "“Do we?”",
      "“On paper. I still ring the same person I always rang.”"
    ]
  },
  "link": {
    "from": "yuki",
    "to": "dee",
    "tell": "As you leave, Yuki adds: “If you’re seeing Dee next: on the handover board, the warranty-returns queue shows as already moved across to Water Networks. If nothing is being cleared, the handover isn’t what she’s waiting for. Ask her what exactly stops a return.”",
    "ask": "Tell Dee what Yuki saw on the handover board",
    "title": "Dee, hearing it from you",
    "answers": [
      "Dee stops. “It has already moved across? Then I copied last month’s line.” She opens the queue. “Seventeen cases, and not one of them opened. Nobody on my side was ever asked to work it.”",
      "Dee nods. “The handover is done, yes. Look one line down: a request to Business Systems for approval rights, with the rejected credit note attached. Sam can assess a return and isn’t allowed to approve it. That request has had no owner since the day we raised it.”"
    ]
  },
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
      "fragile": {"title": "Some work moved. Some handovers are unfinished.", "summary": "Some work moved into the new teams, but your interventions left gaps or cost you some trust. Your case notes show where a different move would help."},
      "stalled": {"title": "New chart. Old work.", "summary": "The reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the old route in place."}
    },
    "restart": "Try a different reorganization",
    "restartTitle": "Start another reorganization?"
  }
};
