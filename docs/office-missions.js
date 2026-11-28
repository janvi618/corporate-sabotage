/*
 * Spatial story layer for the walkable Halden Works office.
 * Join by id to window.GAME_CASES. Canonical variants, evidence, diagnoses,
 * actions, and scoring remain in cases.js.
 * Before/after descriptions represent the state of work, not a person's intent.
 */
window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Eight weeks into the rollout",
  "brief": "The elevator opens onto a busy office. Phones ring and printers run. Six teams promised to use the new AI assistant on real work. The board meets this afternoon, and the reassuring updates do not tell you what has actually changed.",
  "goal": "Walk the floor, listen to people and look at the work. Help the teams make real progress without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the rollout is going? Everyone’s here.”",
  "orientationLine": "Visit the offices in any order. Each conversation has more than one possible explanation. The papers, dates and people can help you tell them apart.",
  "learningPromise": "Learn to tell stalled work from a real obstacle, and to choose a response that helps."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Systems Office",
    "subtitle": "The report draft is late again, and the calendar keeps changing.",
    "ambientLines": [
      "“Is that the version for Friday?”",
      "“I’ve moved the calendar invite again.”",
      "“Someone’s asking for another update.”"
    ],
    "firstLine": "“Come in. I was just updating the delivery date. The draft is on its way.”",
    "sensoryBefore": "A brass calendar flips forward beside a ticking desk clock. A paper tray slides between the desk and the printer, but no report reaches the OUT shelf. The draft folder and the work calendar are within reach.",
    "sensoryAfter": "One report rests on the OUT shelf with a name and a review date on it. The calendar stops moving. A colleague collects the page and leaves a handwritten question for the next draft.",
    "objective": "Get one useful report out of this office.",
    "unlockLine": "“That gives us a real next step. Here’s a draft someone can read.”",
    "mixedLine": "“I can move part of this forward. Let’s be clear about what’s still open.”",
    "weakLine": "“I’ll send the update. The problem we talked about is still here.”",
    "lessonVerb": "Make it concrete"
  },
  {
    "id": "dee",
    "spaceName": "The Handover Station",
    "subtitle": "Both teams say they are ready, and the handover still has not happened.",
    "ambientLines": [
      "“They said the link was sent.”",
      "“Which file did you try?”",
      "“The next shift starts in twenty minutes.”"
    ],
    "firstLine": "“Come in. We’re ready on our side. The bit we’re waiting on sits with Systems.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations and comes back unopened. A handover folder sits between the desks, next to the delivered link, the ticket history and the current shift log.",
    "sensoryAfter": "The capsule is received and opened. A checked shift summary reaches a supervisor, and the handover folder carries the next tester’s name. Both stations show the same finished test.",
    "objective": "Follow the handoff until a real shift can use it.",
    "unlockLine": "“It runs on a real shift now, and we know who takes the next one.”",
    "mixedLine": "“That may help. I still want both teams looking at the same handoff.”",
    "weakLine": "“We’ve sent another message. We still haven’t settled who runs it on a real shift.”",
    "lessonVerb": "Check the handoff"
  },
  {
    "id": "martin",
    "spaceName": "The Review Room",
    "subtitle": "The review packet is stamped, and the final signature line is empty.",
    "ambientLines": [
      "“Which data does that approval cover?”",
      "“Leave the packet here. I’ll read the note.”",
      "“Do we know who signs this line?”"
    ],
    "firstLine": "“Come in. Before you take that further, I’d like one more look at the data and controls.”",
    "sensoryBefore": "A green desk lamp lights a review packet. The stamp comes down, but the final signature line stays empty. A small gate separates the packet from the test workstation. The approved scope and the current data are on the desk.",
    "sensoryAfter": "A test scope and its signed checks are clipped to the packet. The approver signs, and the gate opens toward the test workstation only. A separate tray waits for any future change of scope.",
    "objective": "Find a responsible way to one finished test.",
    "unlockLine": "“That’s clear. We can run this test, and we know what would need a new review.”",
    "mixedLine": "“We’ve moved some of the way. I still need to know when this review is finished.”",
    "weakLine": "“I’m uneasy about how that decision was made. We’ll need to agree how we work from here.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "Tomasz runs the plans, and a second planner is learning the method.",
    "ambientLines": [
      "“Is this an ordinary week or a promotion week?”",
      "“I got a different answer on that example.”",
      "“Can you show me the step before this one?”"
    ],
    "firstLine": "“Come in. This takes some specialist judgment. I have it in hand, but ask me whatever you need.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds method folders, and a second chair faces an unfinished practice sheet. Results, working notes and a marked exception can each be looked at separately.",
    "sensoryAfter": "A second lamp switches on. A colleague repeats a routine recommendation at the spare desk, then drops an exception card in a tray marked for expert review. The method stays usable after its author leaves the chair.",
    "objective": "Help a colleague repeat the work and know its limits.",
    "unlockLine": "“Now someone else can run the routine weeks, and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh case.”",
    "weakLine": "“That didn’t give us a handover we can rely on. Let’s look at what the colleague can really do.”",
    "lessonVerb": "Pass the method on"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "Blueprints cover the table, and the dispatcher is waiting for a summary.",
    "ambientLines": [
      "“Is that note a fix or a new idea?”",
      "“Which delays are we supposed to catch?”",
      "“Can I try the next version on tomorrow’s run?”"
    ],
    "firstLine": "“Come in. The dispatcher has seen the sample, and I have a change to talk through.”",
    "sensoryBefore": "Blueprint pages spread across a drafting table and slowly cover a small card marked NEXT TRIAL. A dispatcher’s marked-up sample sits at the edge. A loose input tab could be a needed correction or one more addition.",
    "sensoryAfter": "A clip holds the trial scope in place. One checked summary leaves the drafting table for the dispatch desk. Other ideas wait on a separate roll, and the dispatcher’s notes are written beside the finished trial.",
    "objective": "Put one useful summary into the dispatcher’s hands.",
    "unlockLine": "“The dispatcher has used it on real work. Any next change starts from that.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatcher.”",
    "weakLine": "“We’ve decided something about the plan. I’m not sure we’ve solved the dispatcher’s problem.”",
    "lessonVerb": "Test before you grow"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "A usage chart fills the wall, and the account briefs sit in a folder below it.",
    "ambientLines": [
      "“Do you want the chart or the actual brief?”",
      "“That claim needed checking.”",
      "“This account was different from the example.”"
    ],
    "firstLine": "“Come in. The usage chart is on the wall, and the account briefs are here if you want to look.”",
    "sensoryBefore": "A wall display cycles through activity totals. Below it, a plain folder of account briefs sits closed beside a stopwatch and a reviewer’s pencil. The bright display and the quiet folder tell different parts of the story.",
    "sensoryAfter": "A real brief lies open beside its earlier version, with checking notes and the total time. The wall display makes room for the task result and its limits. One unsupported claim stays crossed out.",
    "objective": "Find out what the usage numbers mean for the account briefs.",
    "unlockLine": "“Now we have real work to report, and I know what to say about it.”",
    "mixedLine": "“That’s a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People will notice what we reward here. I’m not sure this tells us whether the briefs got better.”",
    "lessonVerb": "Look at the work behind the number"
  }
];

window.OFFICE_FINALE = {
  "title": "The boardroom is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard the updates and seen the work behind them. Go back to the table with evidence, including the real obstacles you respected and the assumptions you had to change.",
  "goal": "Explain what changed, what is still uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know this progress lasted?",
  "outcomes": {
    "strong": {
      "title": "The office has something to show.",
      "line": "Useful work has moved between people, and the teams still tell you what is hard. Take the results to the boardroom, and say plainly what they do not show yet."
    },
    "mixed": {
      "title": "Some work moved. Some questions remain.",
      "line": "Your decisions opened some doors, but a few commitments still need evidence or an owner. An honest account of those gaps is worth more than declaring the rollout solved."
    },
    "weak": {
      "title": "The updates changed more than the work.",
      "line": "Several obstacles remain, and some people are now less willing to raise them. Look again at the decisions where pressure, activity or a bigger plan took the place of checking the work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where did the right move mean removing a real obstacle?",
    "What can another person now do that they could not do before?"
  ],
  "nextWeekChecklist": [
    "One real work product that another person has used.",
    "A named owner and a realistic next step.",
    "How long the checking took, and what risk is still open."
  ],
  "replayLine": "Walk the floor again. The same reassuring words may have different evidence behind them.",
  "closingLine": "Agreement is easy to show in a meeting. Real progress leaves something you can look at."
};
