/*
 * Spatial story layer for the walkable Halden Works office.
 * Join by id to window.GAME_CASES. Canonical variants, evidence, diagnoses,
 * actions, and scoring remain in cases.js.
 * Before/after descriptions represent the state of work, not a person's intent.
 */
window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Eight weeks into the rollout",
  "brief": "The lift opens onto a busy office. Phones ring. Printers run. Six teams promised to use the new AI assistant on real work. The board meets this afternoon, and the reassuring updates do not tell you what has actually changed.",
  "goal": "Walk the floor. Listen to people. Examine the work. Help the teams make useful progress without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the rollout is going? Everyone’s here.”",
  "orientationLine": "Visit the offices in any order. Each conversation has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to recognize stalled work, distinguish a real constraint from an empty explanation, and choose a response that helps."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "A date on the calendar. A draft still inside the room.",
    "ambientLines": [
      "“Is that the version for Friday?”",
      "“I’ve moved the calendar invitation.”",
      "“Someone’s asking for another update.”"
    ],
    "firstLine": "“Come in. I was just updating the delivery date. We should be able to pick up pace shortly.”",
    "sensoryBefore": "A brass calendar flips forward beside a ticking desk clock. A paper tray slides between the desk and the printer, but no report reaches the OUT shelf. The draft and the work calendar are within reach.",
    "sensoryAfter": "One report rests on the OUT shelf with a named owner and a review date. The calendar stops advancing. A colleague collects the page, leaving a small handwritten question for the next draft.",
    "objective": "Get one useful report beyond this desk.",
    "unlockLine": "“That gives us a workable next step. Here’s the draft we can actually review.”",
    "mixedLine": "“I can move part of this forward. Let’s be clear about what still needs doing.”",
    "weakLine": "“I’ll send the update. The obstacle we discussed is still here.”",
    "lessonVerb": "Make it concrete"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Two teams ready. One task still between them.",
    "ambientLines": [
      "“They said the link was sent.”",
      "“Which file did you try?”",
      "“The next shift starts in twenty minutes.”"
    ],
    "firstLine": "“We’re ready on our side. You’ll need to speak to Systems about the bit we’re waiting on.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations and returns unopened. A handover folder sits between the desks. Beside it are the delivered link, the ticket history, and the current shift log.",
    "sensoryAfter": "The capsule is received and opened. A checked shift summary reaches a supervisor, and the handover folder carries the next tester’s name. Both stations display the same completed test.",
    "objective": "Follow the handoff until a real shift can use it.",
    "unlockLine": "“We’ve run it together. Now we agree what works and who takes the next shift.”",
    "mixedLine": "“That may help. I still want both teams looking at the same handoff.”",
    "weakLine": "“We’ve sent another message. We still haven’t settled what happens with the real file.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "A signature line waiting for a decision.",
    "ambientLines": [
      "“Which dataset does that approval cover?”",
      "“Leave the packet here. I’ll read the note.”",
      "“Do we know who signs this line?”"
    ],
    "firstLine": "“Before you take that through, I want us to look once more at the data and controls.”",
    "sensoryBefore": "A green desk lamp illuminates a review packet. The stamp descends, but the final signature line remains empty. A small gate separates the packet from the test workstation; the approved scope and current input are on the desk.",
    "sensoryAfter": "A specific test scope and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the bounded test workstation. A separate tray holds any future scope changes.",
    "objective": "Find a responsible route to one completed test.",
    "unlockLine": "“That boundary is clear. We can run this test, and we know what would need a new decision.”",
    "mixedLine": "“We’ve made some headway. I still need a clear way to call this review complete.”",
    "weakLine": "“I’m less comfortable with how this decision was handled. We need to rebuild a clear agreement.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "A valuable method. An empty second chair.",
    "ambientLines": [
      "“Is this an ordinary week or a promotion week?”",
      "“I got a different answer on that example.”",
      "“Can you show me the step before this one?”"
    ],
    "firstLine": "“This takes some specialist judgment. I have it in hand, but tell me what you need to understand.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds method folders, while a second chair faces an unfinished practice sheet. Results, working notes, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp switches on. A colleague reproduces a routine recommendation at the spare desk, then places an exception card in an expert-review tray. The method remains available after its author leaves the chair.",
    "objective": "Help a colleague reproduce the work and recognize its limits.",
    "unlockLine": "“Now someone else can run the routine cases—and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh case.”",
    "weakLine": "“That didn’t give us a dependable handover. We need to look at what the colleague can actually do.”",
    "lessonVerb": "Make expertise transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The blueprint keeps growing. The dispatcher needs a result.",
    "ambientLines": [
      "“There’s another idea in the margin.”",
      "“Which delays are we supposed to catch?”",
      "“Can I try the next version on tomorrow’s run?”"
    ],
    "firstLine": "“Look at what this could become. There’s one more thing I want to talk through before the dispatcher tries it.”",
    "sensoryBefore": "Blueprint pages extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up sample sits at the edge. A loose input tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the trial scope in place. One checked summary leaves the drafting table for the dispatch desk. Additional ideas stay on a separate roll, while the dispatcher’s observations are written beside the finished trial.",
    "objective": "Put one useful summary into the dispatcher’s hands.",
    "unlockLine": "“We’ve tried it on real work. Now the next change has to earn its place.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatcher.”",
    "weakLine": "“We’ve made a decision about the plan. I’m not sure we’ve answered the dispatcher’s problem.”",
    "lessonVerb": "Let the test earn expansion"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The wall shows activity. The folder holds the work.",
    "ambientLines": [
      "“Do you want the chart or the actual brief?”",
      "“That claim needed checking.”",
      "“This account was different from the example.”"
    ],
    "firstLine": "“The team’s engagement is encouraging. I’ve brought the usage chart—and there are account briefs here if you want to look.”",
    "sensoryBefore": "A wall display cycles through activity totals. Below it, an ordinary folder of account briefs remains closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real brief is open beside its earlier version, checking notes, and total effort. The wall display makes room for the observed task result and its limits. One unsupported claim stays visibly crossed out.",
    "objective": "Discover what changed in one real account-preparation task.",
    "unlockLine": "“Now we have work to examine. I’ll report what it improves, what needs checking, and what we still don’t know.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People will notice what we reward here. I’m not sure this tells us whether their work became better.”",
    "lessonVerb": "Follow the actual task"
  }
];

window.OFFICE_FINALE = {
  "title": "The boardroom is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard the updates and seen the work behind them. Return to the table with evidence, including the constraints you chose to respect and the assumptions you had to revise.",
  "goal": "Explain what changed, what remains uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know this progress lasted?",
  "outcomes": {
    "strong": {
      "title": "The office has something to show.",
      "line": "Useful work has moved between people, and the teams are still willing to tell you what is difficult. Take the concrete results to the boardroom; keep the limits attached."
    },
    "mixed": {
      "title": "Some work moved. Some questions remain.",
      "line": "Your decisions created openings, but a few commitments still need evidence or ownership. A candid account of those gaps is more useful than declaring the rollout solved."
    },
    "weak": {
      "title": "The updates changed more than the work.",
      "line": "Several obstacles remain, and some people are now less willing to surface them. Revisit the decisions where pressure, activity, or a larger plan replaced a check of the actual task."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to remove a real constraint?",
    "What can another person now do that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One real work product that another person has used.",
    "A named owner and a realistic next commitment.",
    "The checking effort, remaining risk, and limits of the result."
  ],
  "replayLine": "Walk the floor again. The same reassuring words may have different evidence behind them.",
  "closingLine": "Agreement is easy to display. Progress leaves evidence."
};
