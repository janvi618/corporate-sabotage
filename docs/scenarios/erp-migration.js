/* Scenario pack: ERP migration. Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Data Migration Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The moving date",
    "opening": "“The supplier data is coming along. The trial load is next on my list.”",
    "mission": "Load one cleansed batch of supplier records into the test system.",
    "takeaway": "When a task keeps slipping, find out what is actually done and what is in the way before you decide what to do about the date.",
    "transferQuestion": "The payroll team has twice moved the date of its first parallel pay run on the new system. What would most help you decide the next step?",
    "transferOptions": [
      {"label": "The payroll team’s own account of what caused each of the two slips.", "correct": false, "why": "Their account is worth hearing, but it is only an account. You still need something small you can check and someone with the hours to do it."},
      {"label": "The smallest pay group someone could run and check, who owns it, and the hours they actually have.", "correct": true, "why": "This ties something you can check to a person who can realistically deliver it."},
      {"label": "How many employees and pay rules are still left to set up before a full run.", "correct": false, "why": "That helps you size the work. It does not tell you what could run first or who would run it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The program director has read three “ninety percent cleansed” updates. Yuki and an analyst share the work, an extract of 4,800 supplier records was pulled two weeks ago, and two cleansing sessions are booked each week. Nobody has loaded a single supplier record into the test system yet.",
        "opening": "“Cleansing is ninety percent there. The trial load will follow shortly.”",
        "firstLine": "“Come in. I was just moving the trial-load date. Cleansing is ninety percent there.”",
        "takeaway": "A percentage that never turns into a file is worth a closer look. Find out who is meant to build the first file, and when someone will check it.",
        "noteTitle": "The moving date",
        "unlockLine": "“Two hundred records on Thursday, and the analyst owns the file. That’s something I can actually report.”",
        "mixedLine": "“It moves things a little. I still couldn’t tell you who builds the next file.”",
        "weakLine": "“I’ll write the board a careful note. It won’t get a single record loaded.”",
        "evidence": [
          {"id": "work", "label": "Open the cleansing folder", "icon": "file", "title": "The cleansing folder", "text": "The folder holds a field-mapping workbook and a cleansing rulebook. The extract of 4,800 supplier records is there, untouched since it was pulled. The test system’s supplier area has been open for loading since the start of the month. No load file exists, and the cutover plan lists ‘supplier data’ with nobody named to produce one."},
          {"id": "timeline", "label": "Read the cutover log", "icon": "clock", "title": "Cutover log, last month", "text": "IT marked the test system ready for supplier loads on the 1st. The trial load then moved from the 3rd to the 10th, then to ‘before mock cutover’. Both weekly cleansing sessions still happen. Every update says ‘ninety percent’. None says which records are done or what is left."},
          {"id": "conversation", "label": "Have a quiet word with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki says: ‘The test system’s been ready for weeks. I assumed the analyst would build the first load file. He was waiting for me to finish rules for every supplier type. We have the sessions. We just never agreed what a first batch should be.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "Other work is eating the hours booked for cleansing.", "correct": false, "why": "The brief says two sessions are booked each week, and the cutover log and Yuki both say they still happen. The time is there. What nobody has agreed is a first batch and who builds it."},
          {"id": "unowned", "label": "Nobody has agreed a first batch or who builds the load file.", "correct": true, "why": "The cleansing folder has no load file and no name against one. The cutover log shows updates that never say what is done, and Yuki says she and the analyst were each waiting on the other. With no first step anyone can check, the date keeps moving."},
          {"id": "intent", "label": "The test system isn’t ready to take supplier records yet.", "correct": false, "why": "Every source says the test system has been open for supplier loads since the start of the month. The hold-up is on the Business Systems side."}
        ],
        "actions": [
          {"id": "extend", "label": "Move the trial load to next Friday.", "detail": "Keep all 4,800 records in scope and ask Yuki for a list of what is done.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A longer update, the same empty folder", "outcome": "Yuki is grateful for the room and sends a longer note. The analyst still does not know which file is his to build, so next Friday starts to look like this Friday.", "lesson": "More time only helps once everyone knows what the output is and who owns it."},
          {"id": "escalate", "label": "Flag the slipping date red on the steering dashboard.", "detail": "Ask Yuki to explain the delay to the program board.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A red cell, a careful explanation", "outcome": "Yuki prepares a polished explanation for the board and weighs every word. The first load file still has no owner, and your next conversation with her is more guarded.", "lesson": "Turning a status red puts pressure on the report. It does not give anyone the work."},
          {"id": "small", "label": "Agree one batch, one owner, and Thursday.", "detail": "Use a booked session to load 200 records a buyer can check.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "Two hundred records in the test system", "outcome": "Yuki and the analyst pick 200 active suppliers from the existing extract. The analyst owns the file, and Yuki drops three rare supplier types for now. On Thursday a buyer checks real records in the test system and lists four fixes.", "lesson": "Picking 200 active suppliers and leaving out the rare types made the first file small enough to finish in one session."},
          {"id": "takeover", "label": "Have the central data team load 200 records on Thursday.", "detail": "Let them show what a good load file looks like, then hand it back.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A file that works, built by someone else", "outcome": "The central team loads a clean batch. It proves the file can be built, but Business Systems now sees supplier data as someone else’s job. The next batch has no owner unless you hand it back clearly.", "lesson": "Doing a team’s work for them can prove a point. It does not leave them with a habit they can repeat."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The supplier trial load has moved again, and the program director is asking whether Business Systems is serious about go-live. Yuki says most of the 4,800 records are cleansed and the load can run on Monday. The analyst who owns the load file also keeps the legacy system’s overnight jobs running.",
        "opening": "“We’re close on the supplier records. The trial load had to move, but it’s nearly there.”",
        "firstLine": "“Come in. Yes, the trial load moved again. We’re close on the supplier records.”",
        "takeaway": "When someone names exactly what they need and it is small, give it to them. A few hours of cover can finish work that pressure never will.",
        "noteTitle": "A real capacity gap",
        "unlockLine": "“One clear morning and the file’s done. Thanks for getting someone on the overnight jobs. We’ll need that again before mock cutover.”",
        "mixedLine": "“That helps some. The analyst is still stuck between two systems.”",
        "weakLine": "“I’ll sign it. The overnight jobs will still need watching on Monday.”",
        "evidence": [
          {"id": "work", "label": "Open the cleansing folder", "icon": "file", "title": "The cleansing folder", "text": "The analyst has cleansed 4,350 of the 4,800 records. The last 450 have a written rule set and a three-hour estimate. A note on the file says he has been keeping the legacy system’s overnight jobs running since a month-end failure, and asks for a three-hour slot on Monday."},
          {"id": "timeline", "label": "Read the cutover log", "icon": "clock", "title": "Cutover log, last month", "text": "The trial load moved after the legacy system’s overnight invoicing jobs failed at month-end. Both cleansing sessions that week went to keeping invoices flowing. A buyer signed off the rules for the last records the week before. The analyst asked for a protected three-hour slot on Monday and a buyer to check the load that afternoon."},
          {"id": "conversation", "label": "Have a quiet word with Yuki", "icon": "chat", "title": "Yuki, in private", "text": "Yuki points to the last 450 records: ‘The rules for these are written. The analyst needs three hours to finish them. I need someone to watch the legacy overnight jobs on Monday morning so he can do it. I’ve asked for that cover in my last two updates.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The analyst’s cleansing time keeps going to the legacy system.", "correct": true, "why": "The analyst owns the file and most records are done. The cleansing folder, the cutover log and Yuki all show his hours going to the legacy overnight jobs, and a few protected hours would finish it."},
          {"id": "unowned", "label": "Nobody has agreed who builds the load file or what is in it.", "correct": false, "why": "The brief names the analyst as the file’s owner, and every source shows him most of the way through the 4,800 records. Ownership is settled."},
          {"id": "pressure", "label": "The rules for the last records aren’t written, so the end keeps slipping.", "correct": false, "why": "Every source says the rules for the last 450 records are written, and the cutover log adds that a buyer signed them off. What is missing is time to apply them."}
        ],
        "actions": [
          {"id": "protect", "label": "Get the analyst a clear morning to finish the file.", "detail": "Arrange cover for the legacy overnight jobs on Monday morning, and keep the same analyst and file.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Three hours, one loaded batch", "outcome": "With the overnight jobs covered, the analyst finishes the remaining records in about three hours, and a buyer checks the load that afternoon. The cover was only for Monday, though. On Tuesday the overnight jobs are his again, and Yuki will need a longer answer before mock cutover.", "lesson": "One morning of cover cost far less than another week of moved dates. The longer answer still needs planning before mock cutover."},
          {"id": "recommit", "label": "Ask Yuki to sign off on a fixed date.", "detail": "Make Monday non-negotiable without arranging any cover.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A signature without the hours", "outcome": "Yuki signs, but the overnight jobs still need watching. The analyst squeezes the cleansing in around failures and rushes the last records. A file arrives, and the team is less willing to ask for help next time.", "lesson": "Forcing a promise hides a clash over time. It does not fix it."},
          {"id": "pause", "label": "Pause supplier cleansing until the legacy system settles.", "detail": "Take the pressure off and come back to the load in two weeks.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and a nearly finished file left waiting", "outcome": "The team is relieved. A file that was nearly finished sits idle, though one morning of cover would have finished it. The pause is reasonable, just much bigger than the problem.", "lesson": "Match the size of your response to the size of the actual obstacle."},
          {"id": "handoff", "label": "Give the remaining records to another analyst on Monday.", "detail": "Let the original analyst stay on the legacy system full time.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "Help arrives, with a briefing attached", "outcome": "A second analyst takes the records but needs the rules explained, then asks the original analyst to check the result. The load moves forward, more slowly than one clear morning for the original analyst would have managed.", "lesson": "Moving work to someone new can help. Count the time it takes to brief them and check what they did."}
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
    "opening": "“The floor is ready for the new system. The last piece is the interface from IT.”",
    "mission": "Post one real shift of production confirmations.",
    "takeaway": "A blocker in a status report is a claim you can check. Look at the ticket and at real orders before you decide who is holding things up, or who needs to decide.",
    "transferQuestion": "Customer Service says the new returns process is waiting on the warehouse. The warehouse says it sent the new labels last week. What should you do first?",
    "transferOptions": [
      {"label": "Ask the warehouse to show exactly what it sent and when.", "correct": false, "why": "That shows labels were sent. It does not show whether Customer Service can use them, which only a real return will."},
      {"label": "Ask Customer Service to list exactly what the labels are missing.", "correct": false, "why": "A list helps, but it is one side’s view of a delivery nobody has tried together."},
      {"label": "Process one return with the delivered labels, with someone from each team present.", "correct": true, "why": "Doing it together shows whether the blocker is out of date or whether the delivery really falls short."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Every week Operations reports “floor ready, awaiting IT interface”. The integration team closed its interface ticket eleven days ago and reports the interface delivered. No production confirmation has ever been posted through it. Each team’s weekly readiness report starts as a copy of the week before.",
        "opening": "“The floor is ready for the new system. We’re just waiting for IT to finish the interface.”",
        "firstLine": "“The floor’s ready. You’ll want to talk to the integration team about what we’re waiting on.”",
        "takeaway": "A blocker that reads the same every week deserves a look at the ticket behind it. A copied report can keep a problem alive long after it has gone.",
        "noteTitle": "The handoff nobody owns",
        "unlockLine": "“So it was never only us. Good. Every closed ticket now comes with a name on the receiving side.”",
        "mixedLine": "“Our row is sorted. I’d bet the other rows in that report are just as old.”",
        "weakLine": "“IT sent us the same instructions again. Next week’s report will say the same thing as this one.”",
        "evidence": [
          {"id": "work", "label": "Inspect the test environment", "icon": "file", "title": "The test screen and this week’s report", "text": "The production-confirmation screen opens with Operations’ test login, and yesterday’s shift orders are loaded for practice. In this week’s readiness report, Operations’ blocker reads ‘awaiting IT interface’, word for word as last week. Nine other blockers, across five teams, point to tickets that are already closed."},
          {"id": "timeline", "label": "Trace the integration ticket", "icon": "clock", "title": "Integration ticket history", "text": "Before closing the ticket, the integration team posted a full shift of real orders in test. It then sent test instructions and asked Operations to name a shift tester. Nobody replied. The program’s steps for closing a ticket do not ask for anyone on the receiving team to be named. Nine other tickets closed the same way this month, and none has a receiving owner."},
          {"id": "conversation", "label": "Ask Dee what the floor is waiting for", "icon": "chat", "title": "Dee, on the floor", "text": "Dee says: ‘The report starts as a copy of last week’s, so the blocker just rolls over. I didn’t know the ticket had closed, and nobody told us we had to pick a tester. I’d guess the warehouse and Finance are in the same spot.’ She logs in and posts a test confirmation while you watch."}
        ],
        "diagnoses": [
          {"id": "it", "label": "The interface was handed over but can’t take real shift orders.", "correct": false, "why": "The test screen has yesterday’s real shift orders loaded, the ticket history shows a full real shift posting in test, and Dee posts a confirmation while you watch. The interface works."},
          {"id": "stale", "label": "Handoffs have no named receiver, so old blockers roll over.", "correct": true, "why": "Nobody on the floor was named to take the interface, and the copied report kept the old line alive. This week’s report and the ticket history both show the same gap on nine other handoffs, so it is the way tickets close."},
          {"id": "training", "label": "Operations missed one handover, and a named tester would fix it.", "correct": false, "why": "That would fix Operations’ row. But this week’s report shows nine other blockers pointing to closed tickets, and the ticket history shows nine other tickets closed with nobody named to receive them."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the interface delay to the IT director.", "detail": "Ask for Operations’ interface to be made a priority.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The chase lands on the wrong desk", "outcome": "The integration team resends the same instructions and the closed ticket. Both sides spend the week defending their status. Operations still has nobody named to test it.", "lesson": "Check that a blocker is still real before you escalate it."},
          {"id": "joint", "label": "Fix the handoff steps and the report for every team.", "detail": "Make each closed ticket name a person on the receiving team, and clear any copied blocker that points to a closed ticket.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "A week of clearing old blockers", "outcome": "The program office adds a receiving owner to the steps for closing a ticket and clears the blocker column before each report. Every blocker in this week’s report that pointed to a closed ticket goes within the week: Operations’ and nine others. Dee names a supervisor for tomorrow’s shift. Two other teams find interfaces they could have tested two weeks ago, and now have two weeks less to test them.", "lesson": "One new line in the closing steps cleared ten blockers at once. Chasing Operations’ row alone would have left the other nine."},
          {"id": "tracker", "label": "Start a cross-team dependency register.", "detail": "Ask every team to fill in owners and dates before next week’s meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "The disagreement is written down, still untested", "outcome": "The register lists the same old blockers in a new place, because each team copies in what its report already says. It takes another meeting to discover the Operations screen works.", "lesson": "A new list fed from the old report repeats the old report. Fix where the stale entries come from."},
          {"id": "training", "label": "Post one shift together, with a named tester.", "detail": "Sit a floor supervisor and an integration developer at the test screen and post a shift of practice orders.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "One row fixed, nine left", "outcome": "The pair posts a full shift and Dee names a supervisor for tomorrow. Operations’ row is now right. As this week’s report shows, nine other blockers still point to closed tickets, and the next ticket to close will again name nobody to receive it.", "lesson": "A small joint test fixes one handoff. When the report and the closing steps cause the same gap for every team, change those too."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The integration team has closed its interface ticket and says the interface is delivered. Dee says it still cannot handle a real shift from the coating line, and her tester, Ines, has orders that prove it. Ines has a coating shift booked for Thursday. A developer thinks the fix is about two days’ work, but the integration lead says it changes the agreed design, so it has to go through the change board.",
        "opening": "“The floor is ready to go. The interface still can’t take a real shift, whatever the ticket says.”",
        "firstLine": "“We’re ready on the floor. IT says they’re done, so you’ll want to hear both sides.”",
        "takeaway": "Before anyone starts building a fix, find out who is allowed to approve it. Work started without that approval tends to get pulled back halfway.",
        "noteTitle": "A real interface defect",
        "unlockLine": "“The sponsor said yes and the change board found a slot. Ines posts a full coating shift on Thursday.”",
        "mixedLine": "“That gets us through a few days. The defect still has nobody’s name on it.”",
        "weakLine": "“The same coating orders bounced again. I don’t know what else I can show people.”",
        "evidence": [
          {"id": "work", "label": "Inspect the test environment", "icon": "file", "title": "The test environment", "text": "The demonstration orders post cleanly. Real orders from the coating line record output in meters, the new system expects pieces, and every posting is rejected. Ines has saved the rejection message and three failing orders. A developer’s note on the defect reads: ‘About two days’ work. It changes the agreed design, so the change board needs the sponsor to accept it first.’"},
          {"id": "timeline", "label": "Trace the integration ticket", "icon": "clock", "title": "Integration ticket history", "text": "The integration team closed its ticket once the demo orders posted. Operations raised a defect that afternoon, meters against pieces, with three failing orders attached. The integration lead replied that the fix changes the agreed design. Under the program’s rules, the change board only schedules a design change once the program sponsor has accepted it. Nine days later, nobody has taken it to the sponsor."},
          {"id": "conversation", "label": "Ask Dee what the floor is waiting for", "icon": "chat", "title": "Dee, on the floor", "text": "Dee says: ‘We ran real orders on Tuesday. These three bounce, and they bounced for IT’s own developer too. The change board won’t look at a design change until the sponsor accepts it, and I can’t give IT’s people hours. Somebody above both of us has to say yes.’"}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "The blocker is out of date, and the closed ticket is right.", "correct": false, "why": "Ines has real coating orders that fail, saved in the test environment and attached to a defect in the ticket history. The blocker is live, even though the ticket is closed."},
          {"id": "impossible", "label": "Ines is keying the coating orders wrongly, and the interface is fine.", "correct": false, "why": "The test environment shows the line records meters while the system expects pieces, the ticket history says the fix changes the design, and Dee says the orders failed for IT’s developer too."},
          {"id": "interface", "label": "The interface works for demo orders but not for real coating orders.", "correct": true, "why": "The ticket closed once demo orders posted, and real coating orders still fail. The fix changes the agreed design, and every source says the change board needs the sponsor to accept it, so it sits until someone asks."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Operations to the original test date.", "detail": "Treat the closed ticket as proof the interface is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same orders bounce again", "outcome": "Ines posts the coating shift and gets the same rejections. Dee stops believing ‘delivered’ means anything. The date did nothing about the fault.", "lesson": "A closed ticket does not prove a real process can run."},
          {"id": "manual", "label": "Key the coating-line confirmations by hand this week.", "detail": "Let Operations practice the rest of the screen while the defect waits.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Practice continues, the defect waits", "outcome": "Hand-keying is a fair stopgap, and the supervisors give useful feedback on the other lines. But someone now converts every coating order by hand, which is slow and easy to get wrong. Nobody has asked the sponsor, so the fix still has no owner at go-live.", "lesson": "A manual workaround is fine for a week. Someone still has to get the real fix approved."},
          {"id": "rebuild", "label": "Pair a developer with Ines to build the fix this week.", "detail": "Ask the integration team for one developer for the two days the fix needs, and repost the orders with Ines.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A half-written fix by lunchtime", "outcome": "Ines gets a developer for the morning. By noon his lead calls him back: the fix changes the agreed design, and nothing gets built until the change board has scheduled it. The orders still bounce, and the pair has a half-written fix.", "lesson": "Pairing up only works if someone is allowed to spend the hours. When a design change needs approval from above the room, get that first."},
          {"id": "fix", "label": "Take the defect to the program sponsor this week.", "detail": "Bring Ines’s failing orders and ask the sponsor to accept the design change, so the change board can schedule it and name an owner.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The sponsor accepts the change", "outcome": "The sponsor sees the rejected orders and accepts the change, though she asks why it sat for so long. The change board fits it in on Monday, and a developer adds a meters-to-pieces conversion in two days. It is ready on Wednesday night, with one day to spare before Ines posts a full coating shift on Thursday. Pairing a developer with Ines straight away would not have got this far: his lead could not release the hours until the change board had the change on its list.", "lesson": "Three rejected orders on the sponsor’s desk got a yes in one meeting. The failing orders made the case better than any status note could."}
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
    "pattern": "The review that never ends",
    "opening": "“Before we sign the cutover, I want to be sure about the balances.”",
    "mission": "Sign off one opening-balance load responsibly.",
    "takeaway": "A useful review names the risk, what would settle it, and who can sign it off. Check the risk before deciding the process is the problem.",
    "transferQuestion": "A new travel-expense policy has waited five weeks for HR sign-off. Which question best separates necessary review from endless process?",
    "transferOptions": [
      {"label": "Which specific risk is open, what would settle it, and who can sign it off?", "correct": true, "why": "A review that knows when it is finished protects the organization and still lets the work move."},
      {"label": "How long did HR’s other policy reviews take this year?", "correct": false, "why": "That tells you whether five weeks is unusual. It does not tell you what this review is still waiting for."},
      {"label": "Could HR approve a shorter first version of the policy this month?", "correct": false, "why": "That might speed things up. You can’t tell what is safe to cut until you know which risk the review is checking."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The mock cutover of opening balances, run in the test system, has passed two reviews: a reconciliation checklist and a controls review. A third review, by the steering group, has now been requested.",
        "opening": "“The balances look sound to me. Before we sign, I’d like some wider assurance.”",
        "firstLine": "“Before that goes to the cutover board, I’d like the steering group comfortable with the balances too.”",
        "takeaway": "When each finished review is followed by a new one, ask what risk is still open and who can sign it off. If nobody can name a risk, let that person close it.",
        "noteTitle": "The review that never ends",
        "unlockLine": "“So this mock is approved, and the live load gets its own review. I can work with that.”",
        "mixedLine": "“It’s moving. I still couldn’t tell you who says this review is finished.”",
        "weakLine": "“I heard about the next mock from someone else. That isn’t how sign-off should work.”",
        "evidence": [
          {"id": "work", "label": "Open the cutover packet", "icon": "file", "title": "The cutover packet", "text": "The mock cutover loaded opening balances into the test system only, the same scope the first review approved. The ledger owner and the controls reviewer signed the agreed reconciliation checklist. The new request asks for ‘wider assurance’ but names no new risk, no evidence wanted, and no end point."},
          {"id": "timeline", "label": "Follow the sign-off trail", "icon": "clock", "title": "Sign-off trail", "text": "When the reconciliation check closed with no open findings, a controls review was added. When that closed, also with no findings, a steering-group review was requested. The plan has not changed in that time. No document says who can finally approve this test-system mock cutover."},
          {"id": "conversation", "label": "Sit down with Martin", "icon": "chat", "title": "Martin, in his office", "text": "Martin says: ‘The reconciliation is sound, as far as I can see. I’d just rather not be the only signature on it. It would help if the steering group were comfortable as well.’ He cannot name another open risk."}
        ],
        "diagnoses": [
          {"id": "exposure", "label": "The reconciliation has a gap the first two reviews missed.", "correct": false, "why": "The new request names no risk, and Martin says the reconciliation is sound and can’t name another. The sign-off trail shows both reviews closed with no findings."},
          {"id": "closure", "label": "Nobody has been named who can call the review finished.", "correct": true, "why": "Each finished review is followed by a new one, and the new request has no end point. The sign-off trail names nobody who can approve. The balances are fine. What is missing is a person who can say the review is done."},
          {"id": "remove", "label": "The plan has changed, so a fresh review is fair.", "correct": false, "why": "The cutover packet shows the same test-system mock the first review approved, and the sign-off trail says the plan hasn’t changed. Nothing new has come in to review."}
        ],
        "actions": [
          {"id": "committee", "label": "Convene the steering group to settle it.", "detail": "Add Internal Audit, IT, and the program sponsor to a new review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More comfort, still no final signature", "outcome": "The group asks sensible questions and books a follow-up. With no agreed end point and nobody named to approve, its comfort becomes one more gate.", "lesson": "Adding reviewers does not give you someone who can decide."},
          {"id": "bypass", "label": "Treat the two passed reviews as enough and move on.", "detail": "Schedule the next mock cutover and tell Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "The schedule moves, the agreement breaks", "outcome": "The next mock cutover runs, but Martin hears about it secondhand. The following meeting is about governance and trust instead of what the mock showed. A clear decision about this one mock would have avoided the clash.", "lesson": "If nobody knows who approves, settle that openly. Going around the reviewer costs more than it saves."},
          {"id": "close", "label": "Agree the open risk, if any, and who gives final approval.", "detail": "Use the passed reconciliation checklist to make a go-or-stop decision for this mock cutover only.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A sign-off that can actually close", "outcome": "Martin confirms no new risk is open. The sponsor accepts the reconciliation checklist and approves this test-system mock only. The live cutover will get its own review, and this one closes today.", "lesson": "Keeping the approval to this one mock let Martin sign without carrying the live cutover on his own."},
          {"id": "deadline", "label": "Give the steering review a Friday deadline.", "detail": "Ask the wider group to send comments by end of week.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Quicker comments, still no finish line", "outcome": "Comments arrive on time. One new question opens another round, because nobody agreed what would be enough. The deadline cut the waiting without fixing why the review keeps reopening.", "lesson": "A deadline only speeds things up if someone is allowed to make the call."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Martin approved a mock cutover of opening balances in the test system. The program now wants to load live opening balances early, from provisional figures, before the legacy year-end close is final. The plan had been to load them on a cutover weekend after close. Martin says the external auditors need a reconciliation on their own template before he signs.",
        "opening": "“If we’re loading live balances before year-end is closed, I need one more check done first.”",
        "firstLine": "“Before that goes to the cutover board, there’s one check we have to do on the balances.”",
        "takeaway": "A new check can be fair when the plan itself has changed. If the reviewer names the risk and the one step that settles it, do that step.",
        "noteTitle": "A genuine audit requirement",
        "unlockLine": "“The template’s run and it’s with the auditors. When they accept it, I’ll sign the live load the same day.”",
        "mixedLine": "“That’s safe enough. We’ve still lost time we didn’t need to lose.”",
        "weakLine": "“The auditors’ rules don’t change because someone senior is in a hurry.”",
        "evidence": [
          {"id": "work", "label": "Open the cutover packet", "icon": "file", "title": "The cutover packet", "text": "The external auditors’ letter says any opening balances loaded before year-end close is final need a signed account-by-account reconciliation between the legacy and new ledgers, on their template. No such reconciliation exists yet. The mock balances in the test system are complete, and the template is attached."},
          {"id": "timeline", "label": "Follow the sign-off trail", "icon": "clock", "title": "Sign-off trail", "text": "The original approval covered a mock cutover in the test system. On Monday the plan changed to an early live load from provisional figures. Martin replied that afternoon and forwarded the auditors’ letter. Its last paragraph says the reconciliation may be prepared on mock data, as long as it uses their template."},
          {"id": "conversation", "label": "Sit down with Martin", "icon": "chat", "title": "Martin, in his office", "text": "Martin says: ‘I don’t want a new committee. The auditors want their reconciliation before anything provisional goes in live, and I can’t sign without it. Once they’ve accepted one, I’ll sign the live load the same day.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "Moving the load before close has set off a real audit rule.", "correct": true, "why": "Martin’s approval covered a mock in the test system. A live load from provisional figures is a bigger step, and the auditors want their reconciliation before it. That is one check with a clear end."},
          {"id": "endless", "label": "The sign-off has no end point, so checks keep getting added.", "correct": false, "why": "This check comes from the auditors after Monday’s change to the plan. It ends when they accept one reconciliation, and every source points to that single step."},
          {"id": "stop", "label": "The early load can’t be made safe in time and should be dropped.", "correct": false, "why": "The cutover packet says the mock balances are ready for the template, and Martin says he will sign the day the auditors accept it. The sign-off trail adds that the auditors allow mock data. There is a safe route."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to overrule Finance.", "detail": "Stress how much an early live load would help the go-live date.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not satisfy the auditors", "outcome": "The sponsor asks why the auditors’ requirement was not in the plan. The early load stops while the program rebuilds confidence in how it handles year-end.", "lesson": "When the requirement comes from outside, a louder sponsor will not make it go away. Meet it or find another route."},
          {"id": "safe", "label": "Run the auditors’ template on the mock balances now.", "detail": "Keep practicing in the test system, and schedule the live load once the auditors accept the reconciliation.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Practice goes on while the auditors check", "outcome": "The team runs the template that afternoon and finds two accounts that need mapping fixes. Martin sends the result to the auditors and books the live load for when they accept it. The controls hold and the work keeps moving.", "lesson": "Find the part you can safely do now, and do it while the required check goes through."},
          {"id": "delay", "label": "Keep the live load on the planned weekend after close.", "detail": "Drop the early load and keep provisional figures out of the plan.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, with more waiting than needed", "outcome": "The audit risk disappears. So does the early start the program wanted, and the reconciliation practice that could have run on the mock balances while the auditors reviewed the template.", "lesson": "Work out what is truly blocked. Keep going on everything else."},
          {"id": "policy", "label": "Commission a full redesign of Finance controls for the new system.", "detail": "Settle the rules for every future posting scenario.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthwhile project, an untouched blocker", "outcome": "A controls redesign may help next year. This load already has a clear route, so the new project takes attention without settling anything that was still open.", "lesson": "Don’t turn one specific check into a big project unless the evidence calls for it."}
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
    "opening": "“The planning parameters are specialist work. I’ve got them in hand.”",
    "mission": "Get one set of planning parameters reproduced by someone else.",
    "takeaway": "Expertise belongs to the team once someone else can reproduce the method and knows when it stops working.",
    "transferQuestion": "One maintenance engineer is the only person who can set the inspection intervals for the plant’s presses. Which learning goal would help most?",
    "transferOptions": [
      {"label": "Have a colleague reproduce one interval and explain when the method should not be trusted.", "correct": true, "why": "Doing it plus knowing its limits hands over the skill itself. Documents alone do not."},
      {"label": "Have the engineer write up the rules for each press, checked by a second engineer.", "correct": false, "why": "Written rules help. Nobody has yet shown they can apply them, or knows where they stop working."},
      {"label": "Hire a second specialist so the plant isn’t relying on one person.", "correct": false, "why": "That adds cover in time. It does not pass on what this engineer knows about these presses."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz sends the reorder points and safety stocks that the new system’s planning run needs. Whenever he is away, nothing gets loaded. A qualified colleague has asked to learn his planning workbook, but nobody else has run it yet.",
        "opening": "“The planning parameters are specialist territory. I’ve got them covered. No need to widen the circle.”",
        "firstLine": "“Those parameters take specialist judgment. I have them in hand, but tell me what you need to see.”",
        "takeaway": "If only one person can produce something the program needs, treat it as a risk now, while that person is still around to teach it.",
        "noteTitle": "Knowledge in one head",
        "unlockLine": "“She ran it herself and matched last week. I’ll still take the odd strange item.”",
        "mixedLine": "“They know more than they did. The next load would still land on my desk.”",
        "weakLine": "“You see? The numbers came out wrong. This is why I run them myself.”",
        "evidence": [
          {"id": "work", "label": "Look inside the planning workbook", "icon": "file", "title": "The planning workbook", "text": "The team sees the final parameters for 1,200 items. The workbook that produces them, with its override rules and seasonal adjustments, sits on Tomasz’s personal drive. A qualified planner has asked for access twice and not received it."},
          {"id": "timeline", "label": "Check who covered the loads", "icon": "clock", "title": "Who ran the recent loads", "text": "The last two weekly parameter loads were missed while Tomasz was out. A booked handover session became a walkthrough of last month’s results. The colleague who asked to learn the workbook already plans two other product families each week. No colleague has run the workbook with him beside them."},
          {"id": "conversation", "label": "Ask who else could run it", "icon": "chat", "title": "A word with the planners", "text": "Tomasz says: ‘Someone could pick up the routine parts. Honestly, it’s faster if I run it.’ His colleague says she has planned these product families before but has never been shown the workbook itself."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The parameters depend on a method only Tomasz has run.", "correct": true, "why": "The brief says nobody else has run the workbook. The planning workbook shows it on Tomasz’s personal drive, the load records show a booked handover turned into a review of old results, and the colleague says she has never been shown it. Nobody else can produce or question the numbers."},
          {"id": "obsolete", "label": "A handover is under way and just needs more time.", "correct": false, "why": "Nothing has been handed over. The brief says nobody else has run the workbook, and the colleague says she has never been shown it."},
          {"id": "unqualified", "label": "The colleague needs more planning training first.", "correct": false, "why": "The workbook record calls her a qualified planner, the load records show she plans two other product families, and she says she has planned these before. She needs access and practice."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz to present how he sets the parameters.", "detail": "Have him walk the planning team through his logic on Friday.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Better understanding, the same dependence", "outcome": "The team understands the numbers better. The next load still needs Tomasz, because nobody has run the workbook or tried what they learned.", "lesson": "Hearing how a result was made is different from being able to make it."},
          {"id": "remove", "label": "Give next week’s load to a colleague outright.", "detail": "Make independence the rule and ask Tomasz to stay out of it.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Handed over, but without the method", "outcome": "The colleague guesses at the adjustments and loads different reorder points. Tomasz treats the mismatch as proof that only he can do it. The test made the bottleneck stronger.", "lesson": "Give people access and practice first. Then test whether they can do it alone."},
          {"id": "copy", "label": "Copy the workbook to the shared planning drive today.", "detail": "Give the colleague the same file and inputs.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "The file opens, the judgment stays hidden", "outcome": "The colleague can read the formulas, which is progress. She still cannot tell which overrides need judgment. A coached run is needed before the numbers can be trusted.", "lesson": "A file passes on the formulas. Practice shows the judgment the file leaves out."},
          {"id": "pair", "label": "Let the colleague run the workbook with Tomasz coaching.", "detail": "Have him explain the overrides, then let her reproduce last week’s parameters.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "A second planner runs the workbook", "outcome": "The colleague runs the workbook while Tomasz coaches. They write down two unwritten override rules, match last week’s parameters, and agree when to call him in. The next routine load has real cover.", "lesson": "Make the expert the coach, and watch the colleague repeat the result without help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of the planning workbook until after one more paired run with a second planner on Thursday. The one case still open is a large project order. The program director suspects he is guarding his patch.",
        "opening": "“The planning parameters are specialist work. The handover is coming, one step at a time.”",
        "firstLine": "“Those parameters take judgment. We’re handing them over, but I won’t rush the tricky part.”",
        "takeaway": "A handover that looks slow from outside may just be careful. Look at what has already moved, and what is still open, before you push.",
        "noteTitle": "A handover still in progress",
        "unlockLine": "“Routine items are hers now. Project orders come to me, and she knows how to spot them.”",
        "mixedLine": "“Fair enough, but she could already do the routine items. Let’s not lose that.”",
        "weakLine": "“I flagged that project-order problem for a reason. Now it’s in everyone’s numbers.”",
        "evidence": [
          {"id": "work", "label": "Look inside the planning workbook", "icon": "file", "title": "The planning workbook", "text": "The workbook, override rules, and a worked example are on the shared drive. The second planner reproduced last week’s routine parameters. One case failed: a one-off project order made the new system’s planning run treat a single spike as lasting demand. Tomasz logged it."},
          {"id": "timeline", "label": "Check who covered the loads", "icon": "clock", "title": "Who ran the recent loads", "text": "Two coached runs happened last week. Tomasz’s log on the failed case says the formulas worked as designed; the open question is which orders to leave out of the demand history. He proposed a paired run on that case next, then a handover of routine items on Friday."},
          {"id": "conversation", "label": "Ask who else could run it", "icon": "chat", "title": "A word with the planners", "text": "The second planner says: ‘I can do the routine items now. I can’t yet tell when a big project order should be kept out of the history. We’re testing that together on Thursday.’ Both want routine items handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "The handover has stalled, and nobody else has run the workbook.", "correct": false, "why": "The brief says a paired run is booked for Thursday. The workbook shows the file on the shared drive and routine parameters reproduced, the load records show two coached runs last week, and the planner says she can do routine items now. The handover is moving."},
          {"id": "boundary", "label": "Routine items are handed over; the project-order judgment needs testing.", "correct": true, "why": "The handover is happening, and the one open case, the project order, has a paired run booked for Thursday. The next step is small, planned, and has an owner."},
          {"id": "abandon", "label": "The project-order failure is a workbook fault that must be fixed first.", "correct": false, "why": "The second planner says the hard part is judging when to leave a big order out of the history, and Tomasz’s log in the load records says the formulas worked. It is a judgment call to teach."}
        ],
        "actions": [
          {"id": "publish", "label": "Open the workbook to every planner this week.", "detail": "Let wide use show up any remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "The known flaw spreads with the file", "outcome": "Several planners run items with project orders and load inflated reorder points. Nobody has been taught what Tomasz already knows about project orders, so the same mistake repeats.", "lesson": "Sharing a method widely does not help if nobody teaches its known weak spot."},
          {"id": "expert", "label": "Keep every load with Tomasz until the method is flawless.", "detail": "Remove any chance of a colleague misreading a project order.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution turns into permanent dependence", "outcome": "The known risk is contained, but the colleague stops practicing routine items she can already handle. One exception becomes a ban on everything.", "lesson": "Don’t let one exception stop all the practice that is already working."},
          {"id": "bounded", "label": "Test the exception and hand over routine items.", "detail": "Use Thursday’s paired run to write a rule for when to ask Tomasz, and check she can apply it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "A rule for when to ask Tomasz", "outcome": "The pair writes down when a project order needs Tomasz to look. The colleague handles routine items and correctly flags a project order in a practice run. Anyone running the workbook now knows which orders to send his way.", "lesson": "Hand over what a colleague can already do, and write down when they should still ask."},
          {"id": "video", "label": "Record Tomasz walking through the project-order case.", "detail": "Give planners a ten-minute video to watch before they run the workbook.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference, still unchecked", "outcome": "The recording explains the problem clearly. You still do not know whether a colleague would spot it in a fresh case. A short hands-on check would finish the job.", "lesson": "Watching someone explain a problem is weaker proof of learning than solving one yourself."}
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
    "opening": "“Things are moving fast in Logistics. There’s one more thing I want to talk through before the rehearsal.”",
    "mission": "Run one day of real orders through the new system’s standard flow in a dress rehearsal.",
    "takeaway": "Before you change the plan, ask whether the change is needed for the first real test and whether it can be ready in time. Keep what is needed, and find another way for the rest.",
    "transferQuestion": "A new customer-survey project keeps adding questions before its first send-out. When is adding another question justified?",
    "transferOptions": [
      {"label": "When the teams who will use the results ask for it before the first send-out.", "correct": false, "why": "Their interest is a good sign. It does not show the first survey fails without the question."},
      {"label": "When evidence shows the first survey cannot answer its question without it, and the change is small.", "correct": true, "why": "That is a small correction that makes the first test work, which is different from adding more because more feels better."},
      {"label": "When the question is short and the survey tool can add it at almost no cost.", "correct": false, "why": "Cheap questions still add up and push back the send-out. The test is whether the first survey needs it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The plan was a full dress rehearsal at the main plant: the dispatcher runs a day of real orders through the new system’s test copy, while the old system ships them as usual. The rehearsal has moved twice. The latest plan adds two more warehouses and five customizations, and go-live is six weeks away.",
        "opening": "“We’re moving fast. And while we have the budget, there are a few more things the new system really ought to do.”",
        "firstLine": "“Come and see the scope board. There’s a bit more on it this week, and one piece to talk through before the dispatcher’s rehearsal.”",
        "takeaway": "When extras keep pushing back the first real test and can’t be built before go-live, take them out of the plan. Give them a place on the list for after go-live.",
        "noteTitle": "The plan that keeps growing",
        "unlockLine": "“The warehouse managers won’t love it, but they’re on the list. The dispatcher runs tomorrow’s orders.”",
        "mixedLine": "“That helps us choose. The build team still has more work than weeks.”",
        "weakLine": "“The plan’s bigger again. The dispatcher still hasn’t run a single real order.”",
        "evidence": [
          {"id": "work", "label": "Look at the go-live scope board", "icon": "file", "title": "The go-live scope board", "text": "The dispatcher ran three test orders through the standard flow and marked it usable. The newest board adds two warehouses, custom carrier labels, a dock-booking screen, and three reworked reports. None is needed to ship from the main plant. In the corner, the build team has written: ‘Extras need about eight weeks to build and test. We have six.’"},
          {"id": "timeline", "label": "Read the change requests", "icon": "clock", "title": "Change requests", "text": "The rehearsal was moved twice to fit in more customizations. None of the requests is marked as needed to ship from the main plant. Each one needs its own build and test, and the build team has taken two developers off defect fixes to start them. Their estimate for all the extras is eight weeks. Go-live is in six."},
          {"id": "conversation", "label": "Ask Carla what go-live really needs", "icon": "chat", "title": "At the dispatch desk", "text": "Carla says: ‘The warehouse managers keep asking when it’s their turn. If they miss this wave they could wait a year, and this is the budget we’ve got.’ The dispatcher says: ‘I could run tomorrow’s real orders now. The build team’s too busy with the extras to set it up.’"}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The main plant needs some of the extras before it can ship.", "correct": false, "why": "The scope board and the change requests both say none of the extras is needed for the main plant, and the dispatcher says he could run real orders now."},
          {"id": "lack", "label": "The build team is short of developers for this go-live.", "correct": false, "why": "The build team’s time is going to the extras. The scope board puts them at eight weeks against six, the change requests show two developers moved onto them, and the dispatcher says the team is too busy with them to set up his run."},
          {"id": "expansion", "label": "Optional extras keep taking the time the rehearsal needs.", "correct": true, "why": "The rehearsal has moved twice for extras the main plant does not need. Each one takes build time that go-live, six weeks away, also needs."}
        ],
        "actions": [
          {"id": "first", "label": "Take the extras out of the go-live plan.", "detail": "Move the two warehouses and five customizations to an after-go-live list, and put the build team back on the main-plant rehearsal.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "The plan fits the six weeks again", "outcome": "Carla moves the warehouses and customizations to an after-go-live list and tells the warehouse managers herself. The build team goes back to defect fixes and sets up the rehearsal. The dispatcher runs tomorrow’s orders and finds one field the drivers need on the delivery note.", "lesson": "Carla telling the warehouse managers herself made the cut stick. Putting the developers back on the main plant mattered as much as the list."},
          {"id": "vision", "label": "Help Carla turn the extras into a phase-two roadmap.", "detail": "Package the warehouses and customizations as a proposal for next month’s board.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A polished roadmap, no rehearsal", "outcome": "The roadmap draws interest. Until the board meets, the extras stay in the build queue, the developers stay on them, and the rehearsal still hasn’t run.", "lesson": "A roadmap only helps once the ideas on it have actually left the current plan."},
          {"id": "ban", "label": "Test the custom carrier labels with the dispatcher for one day.", "detail": "One owner and five warehouse orders, to see whether the labels are worth building.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "A good test of the wrong thing", "outcome": "The labels work and the dispatcher likes them, so the warehouses want every extra even more. The build team’s estimate, on the scope board and in the change requests, is still eight weeks of work against six. The main-plant rehearsal still hasn’t run.", "lesson": "A one-day test helps you choose between things that fit. When the extras don’t fit at all, testing one of them only makes the list harder to cut."},
          {"id": "all", "label": "Push go-live back to include both warehouses.", "detail": "Keep the full scope so the warehouses don’t wait for the next wave.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The scope grows, the rehearsal waits", "outcome": "New dependencies appear and the rehearsal moves again. The team looks busy, but the dispatcher still cannot point to a single real order run through the new system.", "lesson": "A bigger launch plan is not a bigger result."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change before Thursday’s dress rehearsal, in which the dispatcher runs a day of real orders through the new system’s test copy: a hazardous-goods declaration form, which carriers legally require on about a third of Halden’s shipments. She has dropped two optional customizations to make room. The build team’s change freeze for go-live starts on Monday.",
        "opening": "“We’re nearly there. I’ve trimmed the plan, and there’s just one thing the carriers need before the rehearsal.”",
        "firstLine": "“Come and look at the scope board. There’s one piece to talk through before the dispatcher’s rehearsal.”",
        "takeaway": "When the law needs something and the date can’t move, a plain workaround can be the right call. Use it now and book the proper fix for after go-live.",
        "noteTitle": "A necessary change",
        "unlockLine": "“Paper declarations it is, each one checked twice. The form goes first on the list after go-live.”",
        "mixedLine": "“That covers part of it. I still don’t know how hazardous orders get a declaration at go-live.”",
        "weakLine": "“So we rehearse without declarations? The carrier would turn every one of those pallets away.”",
        "evidence": [
          {"id": "work", "label": "Look at the go-live scope board", "icon": "file", "title": "The go-live scope board", "text": "The dispatcher ran last week’s orders through the standard flow in the test system. It produced no hazardous-goods declaration, which carriers legally require for 31 percent of Halden’s shipments. A pad of the carriers’ standard paper declaration sits in the dispatch desk drawer, the same sheet the team used before the old system printed them. A build-team note pinned to the board reads: ‘Declaration form: three weeks to build and test. Freeze starts Monday.’"},
          {"id": "timeline", "label": "Read the change requests", "icon": "clock", "title": "Change requests", "text": "Carla logged the failed run, dropped two optional customizations, and asked for a declaration form in the new system. The build team replied: three weeks to build and test, and the change freeze starts Monday, so the earliest slot is after go-live. Carla has not answered yet."},
          {"id": "conversation", "label": "Ask Carla what go-live really needs", "icon": "chat", "title": "At the dispatch desk", "text": "The dispatcher says: ‘Without the declaration, the carrier won’t take the pallet. We filled in the carriers’ paper sheet by hand for years. It’s slow, and you have to watch for mistakes, but they accept it.’ Carla says: ‘The build team wants three weeks to build and test the form. I still hope we can squeeze it in before Monday.’"}
        ],
        "diagnoses": [
          {"id": "correction", "label": "Hazardous orders can’t ship from the new system without a declaration.", "correct": true, "why": "Carriers legally need the declaration, and the standard flow does not produce one. Something has to supply it for Thursday’s rehearsal and for go-live."},
          {"id": "expansion", "label": "This is one more addition, and it should wait like the others.", "correct": false, "why": "Carriers legally require the declaration, and Carla dropped two optional customizations to make room. A carrier would refuse the pallets without it, so it can’t simply wait."},
          {"id": "failure", "label": "The form is a small change that can still be built before the freeze.", "correct": false, "why": "Every source gives the build team’s estimate: three weeks to build and test. The freeze starts Monday, so the form cannot be ready for go-live."}
        ],
        "actions": [
          {"id": "original", "label": "Insist on rehearsing with the standard flow first.", "detail": "Protect the scope and deal with the declarations afterward.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A rehearsal the carriers would refuse", "outcome": "Every hazardous order comes out of the rehearsal with no declaration, so those results are no use. The team learns that keeping to the original scope matters more to you than whether orders could actually ship.", "lesson": "The scope exists to get orders shipped. If it can’t do that, change it."},
          {"id": "platform", "label": "Launch a full compliance-documents program.", "detail": "Use this gap to rebuild every shipping document across all sites.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real gap grows into a big project", "outcome": "A broader program might be worth doing someday. It cannot start before Monday’s change freeze, and the hazardous orders still have no declaration for Thursday or for go-live.", "lesson": "A real gap can justify a quick fix without justifying a whole new program."},
          {"id": "test", "label": "Use the carriers’ paper declaration for now.", "detail": "Have the dispatcher fill in the paper sheet for hazardous orders, with a second person checking, and book the system form for after go-live.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Hazardous orders go out on paper", "outcome": "On Thursday the dispatcher fills in paper declarations for the rehearsal’s hazardous orders and a colleague checks each one. It takes most of the afternoon, and the checker catches two wrong hazard codes. The carrier’s account manager looks over the sheets and confirms they would be accepted at go-live. The cost is real: from go-live until the system form arrives, about a third of shipments need a paper sheet and a second check every day, and Carla has to find the people for it.", "lesson": "The paper sheet worked because the team already knew it. The second checker is what made it safe, so plan for that person every shipping day."},
          {"id": "manual", "label": "Test a draft form on four known hazardous orders.", "detail": "Give one developer a day before the freeze, and count it working if all four print correct declarations.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A draft that can’t ship in time", "outcome": "The draft prints correct declarations for all four orders. But the build team’s estimate for the full form is three weeks to build and test, and the freeze starts Monday. The draft can’t go live, and the hazardous orders still have no declaration for Thursday or for go-live.", "lesson": "A small test is only worth running if you can use the result before the date. When you can’t, sort out the workaround first."}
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
    "opening": "“Sales is working through the new system. I can show you where we are.”",
    "mission": "Run one real customer order through the new system alongside the old one, from quote to confirmation.",
    "takeaway": "Login numbers tell you about logins. Follow a real order to see what changed and how much checking it took.",
    "transferQuestion": "The new HR portal shows high logins and glowing comments. What is the strongest next evidence that it is really in use?",
    "transferOptions": [
      {"label": "How many requests have gone through the portal so far.", "correct": false, "why": "Requests are closer to real use than logins. The count still says nothing about whether they were done right or took less effort."},
      {"label": "A before-and-after look at one real request, including rework and accuracy.", "correct": true, "why": "That shows whether the whole task got better, beyond people opening the portal."},
      {"label": "A short survey asking staff whether the portal saves them time.", "correct": false, "why": "It is a useful lead. People’s sense of time saved often differs from what one checked request shows."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The readiness dashboard shows 96 percent of Sales “active in the new system”. The plan called for a parallel run before go-live, with some real orders entered in both systems. Sales has not entered a single real order in the new system yet.",
        "opening": "“Sales is fully on board with the new system. Our readiness numbers are the best in the building.”",
        "firstLine": "“Our readiness score is excellent. I’ve brought the dashboard, and the order files are here if you want them.”",
        "takeaway": "A high login figure can sit on top of work that hasn’t changed. Before you call a team ready, watch one real order go through the new system.",
        "noteTitle": "Activity instead of change",
        "unlockLine": "“One real order, start to finish. I can see where the price check slowed her down. I’m taking that to the board next to the login figure.”",
        "mixedLine": "“It’s a useful lead. I still have no real order to show the board.”",
        "weakLine": "“Everyone logged in, so the number’s perfect. We still haven’t entered a real order.”",
        "evidence": [
          {"id": "work", "label": "Inspect an order file", "icon": "file", "title": "An order file", "text": "The order shown at the last steering meeting was entered in the training sandbox for an invented customer. The last forty real orders went through the legacy system and a pricing spreadsheet only. A pricing reviewer checked the new price lists last week and found them correct. No representative can name a real order entered in the new system as part of a parallel run."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Dashboard notes", "text": "The ‘active’ figure counts anyone who signs in during the week. A Thursday reminder asks every representative to log in before the dashboard refreshes. Orders entered and rework are not tracked. A note from the pricing team says the new price lists passed its check last week. The slide calls the figure ‘go-live readiness’."},
          {"id": "conversation", "label": "Ask a representative how she works", "icon": "chat", "title": "A sales representative", "text": "A representative says: ‘I log in so our number stays green. I haven’t put a real order into the new system yet, because I don’t trust the new price lists. I’d try one alongside the old screens if someone checked it with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "A small parallel run is under way that the score doesn’t count.", "correct": false, "why": "The brief says Sales has not entered a real order in the new system. The order file shows none, and the representative says she hasn’t entered one. There is no parallel run yet."},
          {"id": "failure", "label": "The new price lists are wrong, so representatives can’t use them.", "correct": false, "why": "The order file and the dashboard notes both say the pricing team checked the price lists last week and found them correct. The representative’s doubt is real, and one checked order would answer it."},
          {"id": "ceremony", "label": "Logins are being counted as readiness while no real order goes in.", "correct": true, "why": "A sign-in figure is being shown as go-live readiness, and the brief says not one real order has gone into the new system. The dashboard notes say the figure counts anyone who signs in, and the representative says she logs in to keep the number green."}
        ],
        "actions": [
          {"id": "trace", "label": "Run one real order through both systems, quote to confirmation.", "detail": "Include the representative’s checking time and a reviewer’s view of price accuracy.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "One real order, side by side", "outcome": "A representative enters a real order in the new system alongside the old one, with a pricing reviewer beside her. You see where the new screens save time and where checking the price list eats it back. Priya shows the board that order next to the login figure, checking time included.", "lesson": "Having the pricing reviewer beside her turned the representative’s doubt about prices into something you could check."},
          {"id": "target", "label": "Raise the login target to 100 percent.", "detail": "Build the habit now and judge order quality later.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The number goes up", "outcome": "Every representative signs in before the weekly refresh. Still no real order goes into the new system, and the team learns that visible activity is what gets rewarded.", "lesson": "A target can push the number up without changing the work."},
          {"id": "survey", "label": "Ask five representatives what stops them entering a real order.", "detail": "Fifteen minutes each, on where the new system helps and what sends them back to the old screens.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, no observed order", "outcome": "The conversations turn up doubts about price lists and a confusing discount field. That helps you pick an order to try, but it still does not show the time, accuracy, or checking a real order needs.", "lesson": "Asking people is a good place to start looking. It is not the whole answer."},
          {"id": "cancel", "label": "Drop Sales from the first go-live wave.", "detail": "Keep Sales on the legacy system and focus on teams with visible results.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "An empty claim ends, and so does a chance", "outcome": "The misleading readiness claim stops. So does the chance to try a real order in a parallel run. One checked order could have informed a better stay-or-go decision.", "lesson": "No evidence yet is different from evidence that something cannot work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Sales has the lowest readiness score in the building, and the program director wants every representative logging in each week. Priya says two representatives have run eleven real standard-price orders through both systems, checked by a pricing reviewer. Contract-price orders, which are priced differently, have not been tried yet.",
        "opening": "“Sales is moving carefully. I know our score looks low, but I’m comfortable with where we are.”",
        "firstLine": "“I know the readiness score isn’t pretty. I’ve brought the dashboard, and the order files are here if you want them.”",
        "takeaway": "A low score can sit on top of careful, real progress. Look at the work before you trust the number either way.",
        "noteTitle": "An early result, still small",
        "unlockLine": "“A new person found a step we’d stopped noticing. I trust the order guide more now.”",
        "mixedLine": "“People are interested. I don’t want them thinking it covers contract pricing.”",
        "weakLine": "“Contract orders went in untested. We’ll spend weeks fixing discounts.”",
        "evidence": [
          {"id": "work", "label": "Inspect an order file", "icon": "file", "title": "An order file", "text": "Two representatives entered eleven real orders in both systems. A pricing reviewer found the new-system orders matched on ten. One discount was wrong, traced to a mistyped customer price record, and was corrected before confirmation. Their time logs, checking included, show quicker entry on these orders."},
          {"id": "timeline", "label": "Read the dashboard notes", "icon": "clock", "title": "Dashboard notes", "text": "The parallel run was limited to two representatives and standard-price orders. Priya’s notes say eleven orders do not prove the whole team is ready. They also say entry was faster once the discount was checked, and that the one wrong discount came from a mistyped customer record, since fixed. A third representative and contract-price orders are scheduled next."},
          {"id": "conversation", "label": "Ask a representative how she works", "icon": "chat", "title": "A sales representative", "text": "The representative says: ‘It’s quicker for standard orders, once I check the discount. Contract customers are another story. We’d like someone new to try it before the whole team switches over.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "Representatives avoid the system because it slows orders down.", "correct": false, "why": "The order file’s time logs and Priya’s dashboard notes both show entry got quicker on these orders, and the representative says so too. Slowness is not what keeps the score low."},
          {"id": "early", "label": "The early orders look good, but cover two people and one price type.", "correct": true, "why": "Eleven real orders, checked by a pricing reviewer, are a real start. Two people and standard prices are a small sample that needs repeating."},
          {"id": "scaled", "label": "The one wrong discount shows the new pricing can’t be trusted yet.", "correct": false, "why": "The order file shows ten of eleven orders matched and the wrong discount was caught before confirmation. The file and Priya’s notes both trace it to one mistyped customer record, and the representative says a quick discount check handles it."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every representative to enter orders in the new system weekly.", "detail": "Scale up the early result and make it easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "The rule runs ahead of the evidence", "outcome": "Representatives enter contract-price orders the run never tested. Several spend longer fixing discounts than they save. The careful early result is buried under a rule that went too far, too fast.", "lesson": "Before you make everyone do it, check that the result holds for people and orders beyond the first few."},
          {"id": "story", "label": "Show the eleven parallel-run orders at the next steering meeting.", "detail": "Walk through two of them and invite volunteers for the next run.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows, and the next run needs an owner", "outcome": "The examples spark curiosity. Some colleagues assume the result covers contract pricing too, which Priya never claimed. The next run still needs a named person, an order type, and a check.", "lesson": "When you share an early win, say what it doesn’t cover and what you will test next."},
          {"id": "replicate", "label": "Repeat the parallel run with a new representative.", "detail": "Keep checking price accuracy and total time, and say plainly what the eleven orders don’t cover.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "A third representative tries it", "outcome": "A new representative runs the next batch and hits a step the first two had stopped noticing. Priya fixes the order guide and keeps the price check. Contract-price orders stay out of this run on purpose: they go next, with the same reviewer, before anyone talks about switching the whole team.", "lesson": "Get one more person to repeat the result before you ask everyone to switch."},
          {"id": "wait", "label": "Wait for several hundred orders before deciding anything.", "detail": "Avoid reading too much into a small sample.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution, no plan to learn", "outcome": "You rightly avoid overclaiming. But with nobody owning the next run, the sample will not grow by itself.", "lesson": "When you’re unsure, plan the next test. Waiting alone teaches you nothing."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Six weeks to go-live",
  "brief": "The elevator doors open on a crowded floor. Phones ring and a printer chatters. In six weeks Halden switches off a twenty-year-old system and runs on a new company-wide ERP. Every team reports “on track”. The steering board meets this afternoon, and the green status lines do not tell you what is actually ready.",
  "goal": "Go from team to team. Hear people out. Look at the actual work. Help the teams get genuinely ready without losing their trust.",
  "endQuestion": "When you walk back into the boardroom, what evidence will you carry?",
  "arrivalLine": "“You wanted to see how the migration is going? Everyone’s here.”",
  "orientationLine": "Take the offices in any order you like. Each status update has more than one possible explanation. The files, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to spot readiness that has stalled, tell a real obstacle from an empty explanation, and pick a response that moves the cutover forward."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "The trial-load date has moved again. Find out what the file is waiting for.",
    "ambientLines": [
      "“Is that the batch for the trial load?”",
      "“The load date has moved again.”",
      "“The program office wants another update.”"
    ],
    "firstLine": "“Come in. I was just looking at the trial-load date. The supplier records are nearly there.”",
    "sensoryBefore": "Beside a ticking desk clock, a brass calendar keeps flipping to a later date. A paper tray slides between the desk and the printer, but no load file reaches the OUT shelf. The supplier extract and the booked sessions are within reach.",
    "sensoryAfter": "One load file rests on the OUT shelf with a named owner and a check date. The brass calendar finally holds its date. A buyer collects the batch, leaving a short handwritten list of fixes for the next one.",
    "objective": "Get one cleansed batch out of this office and into the test system.",
    "unlockLine": "“That’s a real next step. The records can move now.”",
    "mixedLine": "“I can move part of this along. Let’s be clear what’s still sitting here.”",
    "weakLine": "“Fine, I’ll write the update. The supplier records are where they were.”",
    "lessonVerb": "Name the batch"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Both sides say they are ready, and one interface sits between them.",
    "ambientLines": [
      "“They said the interface went live in test.”",
      "“Which orders did you try?”",
      "“Night shift clocks on in twenty minutes.”"
    ],
    "firstLine": "“The floor’s ready. You’ll want to talk to the integration team about the interface.”",
    "sensoryBefore": "A pneumatic capsule shoots between two brass stations and comes back still sealed. Between the desks lies a handover folder. Beside it are the test login, the ticket history, and the current shift’s production orders.",
    "sensoryAfter": "This time the capsule is caught and unsealed. A shift of confirmations posts and reaches a supervisor, and the handover folder carries the next tester’s name. Both stations show the same completed test.",
    "objective": "Follow the handoff until a real shift can post through it.",
    "unlockLine": "“Good. We know what’s working now, and who takes the next step.”",
    "mixedLine": "“That might help. I still want to see real orders go through.”",
    "weakLine": "“Another email’s gone out. The real orders are where they were.”",
    "lessonVerb": "Test the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Cutover Review Room",
    "subtitle": "The opening balances are waiting on Finance’s signature before cutover.",
    "ambientLines": [
      "“Is that approval for the mock or the live load?”",
      "“Leave the reconciliation here. I’ll read it tonight.”",
      "“When does the cutover board need this back?”"
    ],
    "firstLine": "“Before that goes to the cutover board, I want to be sure about the balances.”",
    "sensoryBefore": "A green desk lamp lights a review packet. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the cutover workstation; the approved scope and the latest balances lie on the desk.",
    "sensoryAfter": "A defined cutover step and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward that one workstation. A separate tray waits for any future change to the plan.",
    "objective": "Find a responsible route to one signed-off load.",
    "unlockLine": "“Good. We know what this sign-off covers, and what would need a new decision.”",
    "mixedLine": "“We’ve moved forward. I still need a clear way to call this review finished.”",
    "weakLine": "“I’m uneasy about how that was decided. We’ll need to agree again how sign-offs work.”",
    "lessonVerb": "Agree when it’s done"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "Every planning load comes out of one workbook. Ask who else can run it.",
    "ambientLines": [
      "“Is that a normal month or a project order?”",
      "“My reorder point came out different.”",
      "“Can you show me the step before the override?”"
    ],
    "firstLine": "“Those parameters take specialist judgment. I have them in hand, so tell me what you need to see.”",
    "sensoryBefore": "A single reading lamp glows over the archive. Method folders sit behind the closed glass of a cabinet, and an empty second chair faces a half-done practice sheet. Final parameters, working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "The second lamp clicks on. A colleague reproduces a routine set of parameters at the spare desk, then places an exception card in an expert-review tray. The method stays usable after its author leaves the chair.",
    "objective": "Help a colleague reproduce the parameters and recognize their limits.",
    "unlockLine": "“Now someone else can run the routine items, and knows when to call me.”",
    "mixedLine": "“They’ve got more to work with. Let’s watch them handle an item they haven’t seen.”",
    "weakLine": "“That didn’t give us a handover we can rely on. Let’s look at what the colleague can actually do.”",
    "lessonVerb": "Share the method"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The dispatcher’s rehearsal is close, and the scope board has something new on it.",
    "ambientLines": [
      "“Is that on the board for go-live or for later?”",
      "“Which orders are we running first?”",
      "“Can I run tomorrow’s pallets through it?”"
    ],
    "firstLine": "“There’s one more piece I want to talk through before the dispatcher’s rehearsal.”",
    "sensoryBefore": "Blueprint pages spread across a drafting table, slowly covering a small card marked NEXT TRIAL. A dispatcher’s marked-up test shipment sits at the edge. A loose input tab could be a needed correction or one more addition.",
    "sensoryAfter": "A brass clip pins the trial scope down. One checked test shipment leaves the drafting table for the dispatch desk. Extra ideas stay on a separate roll, and the dispatcher’s notes are written beside the finished trial.",
    "objective": "Get real orders through the new system’s rehearsal for the dispatcher.",
    "unlockLine": "“Real orders went through. Anything we add now has to show it’s needed.”",
    "mixedLine": "“That’s partly helpful. We still need to see what it does at the dock.”",
    "weakLine": "“We’ve decided something about the plan. I’m not sure the dispatcher’s problem is solved.”",
    "lessonVerb": "Rehearse first, then expand"
  },
  {
    "id": "priya",
    "spaceName": "The Order Room",
    "subtitle": "A readiness score is on the wall, and the order files are on the desk.",
    "ambientLines": [
      "“Do you want the dashboard or an actual order?”",
      "“Which price list is that from?”",
      "“Is that the new screen or the old one?”"
    ],
    "firstLine": "“I’ve brought the readiness dashboard, and the order files are here if you want them.”",
    "sensoryBefore": "A wall display cycles through login totals. Below it, an ordinary folder of customer orders stays closed beside a stopwatch and a reviewer’s pencil. The bright display and the quieter paperwork tell different parts of the story.",
    "sensoryAfter": "A real order lies open beside its legacy-system twin, the pricing checks, and total entry time. The wall display makes room for the observed result and its limits. One wrong discount stays visibly crossed out.",
    "objective": "Find out what changed in one real customer order.",
    "unlockLine": "“Now there’s a real order to look at. I’ll show the board what it saved and what still needed checking.”",
    "mixedLine": "“That’s a useful lead. I don’t want the story to run ahead of the orders.”",
    "weakLine": "“People notice what we reward. I’m not sure this tells us whether orders got any better.”",
    "lessonVerb": "Follow one real order"
  }
];

window.OFFICE_FINALE = {
  "title": "The go-live board is waiting.",
  "kicker": "Before the go-live decision",
  "brief": "You have heard the status updates and seen the work behind them. Bring evidence back to the table: the real obstacles you respected and the assumptions you had to drop.",
  "goal": "Explain what is genuinely ready, what is still uncertain, and the next useful commitment before cutover.",
  "endQuestion": "What would you ask to see next week to know the readiness is real?",
  "outcomes": {
    "strong": {
      "title": "The cutover has something real behind it.",
      "line": "Real records and orders have gone through the new system, and the teams still tell you what is hard. Take the results to the board, along with what they don’t show yet."
    },
    "mixed": {
      "title": "Partly ready. Partly hopeful.",
      "line": "Your decisions moved things on, but several commitments still need evidence or an owner. An honest account of those gaps is worth more than a green go-live slide."
    },
    "weak": {
      "title": "The status lines changed more than the work.",
      "line": "Several blockers remain, and some people are now less willing to raise them. Go back to the decisions where pressure, logins, or a bigger scope took the place of checking the real task."
    }
  },
  "reflectionPrompts": [
    "Which file, date, or conversation changed your first impression?",
    "Where was the right move to remove a genuine obstacle?",
    "What can another person now do in the new system that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One real record, order, or rehearsal that another person has run in the new system.",
    "A named owner and a realistic next commitment before cutover.",
    "The checking effort, open risks, and limits of what has been shown."
  ],
  "replayLine": "Take another walk through the office. The same “on track” may have different evidence behind it.",
  "closingLine": "A status line is easy to turn green. Real readiness leaves evidence."
};

window.SCENARIO_TEXT = {
  "id": "erp-migration",
  "title": "ERP migration",
  "introLines": ["Six weeks to go-live on the new ERP.", "Six teams. Every one “on track”.", "Which of them is actually ready?"],
  "boardLine": "Six teams. One new system. Six weeks.",
  "hook": {
    "from": "From the sponsor · sent 07:42",
    "lines": [
      "Steering board at four.",
      "Every team reports green for go-live.",
      "Show me one thing that already runs in the new system. Not another status line."
    ],
    "overheard": [
      "“If anyone asks, we’re green.”",
      "“Are we?”",
      "“We will be by cutover. Probably.”"
    ]
  },
  "link": {
    "from": "yuki",
    "to": "dee",
    "tell": "As you leave, Yuki adds: “If you’re seeing Dee next: the cutover log shows the integration team closed the floor’s interface ticket. If something is still stuck down there, it isn’t that ticket. Ask her what exactly fails.”",
    "ask": "Tell Dee what Yuki saw in the cutover log",
    "title": "Dee, hearing it from you",
    "answers": [
      "Dee stops. “Closed? Then our blocker is last week’s line, rolled over again.” She pulls up the readiness report. “If the interface is there, what we’re waiting for is a tester. Nobody ever asked us to name one.”",
      "Dee nods. “It closed when the demo orders posted. Demo orders aren’t coating orders. Look one line down: a defect, meters against pieces, with three failing orders attached. Nobody has taken it to the sponsor in nine days.” She turns the screen so you can read it."
    ]
  },
  "classic": {
    "lede": "Six leaders. One company-wide system. Six weeks to turn “on track” into work that actually runs on it.",
    "resume": "Continue your migration",
    "briefingVoice": "“Every team has signed the readiness plan and reports green each week. The status looks excellent. Real work in the new system is harder to find.”",
    "briefingRole": "You’re the migration lead. Before the week-six go-live review, look into six departments and choose a response for each.",
    "hudLabel": "THE MIGRATION",
    "weeks": 6,
    "reviewButton": "Enter the week-six go-live review",
    "reviewEyebrow": "WEEK SIX · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-SIX DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The cutover becomes real.", "summary": "You made genuine readiness visible and kept enough trust for the hard weeks ahead. Go-live has solid ground under it."},
      "fragile": {"title": "Movement. With loose ends.", "summary": "Some work moved into the new system, but your choices left blockers or cost you trust. Your case notes show where a different move would help."},
      "stalled": {"title": "Green status. Little readiness.", "summary": "The status lines stayed ahead of the work. Use the case notes to see which assumptions and choices kept the migration stuck."}
    },
    "restart": "Try a different migration",
    "restartTitle": "Start another migration?"
  }
};
