/* Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Business Systems Lead",
    "department": "Business Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The slow walk",
    "opening": "“The pilot is in progress. We expect to pick up pace shortly.”",
    "mission": "Deliver one usable weekly-report draft.",
    "takeaway": "A moving date is a signal to investigate. A useful commitment names an output, an owner, and the capacity to deliver it.",
    "transferQuestion": "A packaging team has moved its prototype date twice. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "Whether the team sounds enthusiastic in the next meeting.", "correct": false, "why": "Enthusiasm does not reveal the size of the task, the work already done, or the resources available."},
      {"label": "The smallest testable prototype, its owner, and that person’s actual available time.", "correct": true, "why": "This connects a verifiable deliverable to someone who can realistically produce it."},
      {"label": "How its delay compares with the other departments.", "correct": false, "why": "Comparison can flag a concern, but it does not identify what would unblock this team."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The sponsor has seen three reassuring weekly updates. Nobody outside Systems has used a draft.",
        "evidence": [
          {"id": "work", "label": "Open the draft folder", "icon": "file", "title": "A plan, but no draft", "text": "The shared folder contains a kickoff deck and a workflow diagram. A test dataset has been ready for two weeks. There is no report draft, and the task list has no named owner for producing one."},
          {"id": "timeline", "label": "Read the delivery log", "icon": "clock", "title": "The same promise, three dates", "text": "The date changed from Tuesday to Friday, then to next week. Two four-hour work blocks remained reserved for the pilot. Each update says ‘in progress’; none names the next deliverable or an obstacle."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Everyone is waiting to begin", "text": "Yuki says: ‘I assumed the analyst would make the first version. He thought I wanted the whole process designed first. We do have time this week, but we never agreed what a first draft should contain.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The team has no available capacity.", "correct": false, "why": "The reserved work blocks and Yuki’s account point to available time. The commitment itself is unclear."},
          {"id": "unowned", "label": "The commitment has no concrete output or owner.", "correct": true, "why": "Prepared inputs and available time have not turned into a named, testable next step. This is a slow-walk pattern, whatever its intent."},
          {"id": "intent", "label": "Yuki has decided to undermine the rollout.", "correct": false, "why": "The evidence shows an unowned task. It does not establish a private intention to sabotage anything."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the team another week.", "detail": "Keep the scope intact and ask for a stronger status update.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A better update, the same gap", "outcome": "Yuki welcomes the breathing room and writes a more detailed update. The analyst still does not know which draft he owns. You have preserved goodwill without fixing the missing commitment.", "lesson": "Extra time helps only when the work and its owner are clear."},
          {"id": "escalate", "label": "Make the deadline visible to the executive team.", "detail": "Ask Yuki to defend the delay at the next steering meeting.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "More pressure, more reporting", "outcome": "A new escalation deck appears quickly. Yuki becomes careful about every phrase she uses. The first report is still unassigned, and your next conversation is less candid.", "lesson": "Pressure on a status report does not create ownership of the underlying work."},
          {"id": "small", "label": "Agree one draft, one owner, and Friday.", "detail": "Use the reserved work block to produce a report a colleague can review.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "A first result leaves the office", "outcome": "Yuki and the analyst agree on a one-page draft using the existing dataset. The analyst owns it; Yuki removes two optional sections. On Friday, a colleague can inspect something real and give useful feedback.", "lesson": "Replace an open-ended promise with the smallest useful, owned deliverable."},
          {"id": "takeover", "label": "Have your own team build the first report.", "detail": "Demonstrate what good looks like and hand it back to Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A useful demonstration, fragile ownership", "outcome": "Your team produces a draft. It proves the task is possible, but Systems treats it as your project. Next week’s report has no owner unless you explicitly hand responsibility back.", "lesson": "Doing the work for a team can create a demonstration without creating a repeatable commitment."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The first draft is late, and the sponsor is asking whether Systems is taking the pilot seriously.",
        "evidence": [
          {"id": "work", "label": "Open the draft folder", "icon": "file", "title": "A real draft, one unfinished section", "text": "A named analyst has completed four of the five report sections. The remaining section has a clear checklist and a two-hour estimate. The draft notes that this analyst is covering an urgent production incident."},
          {"id": "timeline", "label": "Read the delivery log", "icon": "clock", "title": "The work blocks disappeared", "text": "The delivery date moved after two colleagues went on emergency leave. Every reserved pilot block was reassigned to incident coverage. The analyst requested a two-hour protected slot and a reviewer on Monday."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "A specific request for capacity", "text": "Yuki shows the unfinished section: ‘We can finish this in two hours. I need someone to cover the service desk on Thursday morning. I asked for that coverage in the last two updates.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "A defined task has lost its allocated capacity.", "correct": true, "why": "The partial draft, named owner, and repeated request for a specific work slot support a capacity explanation."},
          {"id": "unowned", "label": "Nobody has accepted responsibility for the work.", "correct": false, "why": "The analyst is named, the draft exists, and the remaining task is defined. Responsibility is not the missing piece."},
          {"id": "pressure", "label": "The team needs a more demanding deadline.", "correct": false, "why": "A deadline does not restore the time that incident coverage consumed. The evidence identifies a resource tradeoff."}
        ],
        "actions": [
          {"id": "protect", "label": "Protect the two-hour slot.", "detail": "Arrange service-desk cover and keep the existing draft and owner.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Capacity turns into a result", "outcome": "With the service desk covered, the analyst finishes the last section. Yuki gets a colleague to review it that afternoon. The team sees that raising a specific obstacle leads to help, so the next problem surfaces earlier.", "lesson": "When the constraint is real and bounded, remove it instead of escalating the person."},
          {"id": "recommit", "label": "Ask Yuki to sign a firmer commitment.", "detail": "Make Friday non-negotiable without changing coverage.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A promise without the hours", "outcome": "Yuki agrees publicly but the service desk still needs coverage. The analyst works around the incident and rushes the final section. You receive a draft, but confidence in asking for help drops.", "lesson": "A forced commitment can hide a resource conflict instead of resolving it."},
          {"id": "pause", "label": "Pause the pilot until staffing recovers.", "detail": "Remove the immediate pressure and revisit the work later.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, with a lost opportunity", "outcome": "The team appreciates the relief. A nearly finished draft sits unused, although two hours of cover would have been enough to test it. The pause is defensible, but larger than the obstacle required.", "lesson": "Match the size of your intervention to the size of the actual constraint."},
          {"id": "handoff", "label": "Move the last section to another team.", "detail": "Let the original analyst return to incident response.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff costs some of the time saved", "outcome": "A colleague helps, but needs a briefing and asks the original analyst to validate the result. The report moves forward. The handoff takes longer than arranging the requested short work slot.", "lesson": "Reassigning work can help, but count the coordination and review it creates."}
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
    "opening": "“Our side is ready. We can’t move until Systems sorts out its part.”",
    "mission": "Complete one useful shift-handover summary.",
    "takeaway": "A dependency is a claim you can test. Check the current handoff with both sides before assigning blame.",
    "transferQuestion": "Marketing says a concept test is waiting on Research. Research says it delivered the questionnaire. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the sponsor which team to hold accountable.", "correct": false, "why": "That escalates an unresolved account of events. The actual handoff may contain the answer."},
      {"label": "Set a deadline for both teams to stop disagreeing.", "correct": false, "why": "A shared deadline can be useful later, but it does not establish what is missing now."},
      {"label": "Walk through the delivered questionnaire with a person from each team.", "correct": true, "why": "A joint check distinguishes a stale blocker from an incomplete or unusable delivery."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both teams report being ready, yet the handover-summary pilot has never been run.",
        "evidence": [
          {"id": "work", "label": "Inspect the shared workspace", "icon": "file", "title": "The missing access is already present", "text": "The approved workspace opens with Operations’ test account. A current shift log and a sample summary are available. The access ticket was closed nine days ago, but no Operations user has tried the workflow."},
          {"id": "timeline", "label": "Follow the ticket history", "icon": "clock", "title": "The blocker outlived the ticket", "text": "Systems sent the working link and asked Operations to nominate a tester. The next two Operations updates repeated ‘waiting for access.’ No new access error or missing item was logged."},
          {"id": "conversation", "label": "Ask Dee about the handoff", "icon": "chat", "title": "An assumption nobody checked", "text": "Dee says: ‘I copied the blocker from last week’s note. I hadn’t realized the ticket was closed. We never named who on my team would try the link.’ She opens it successfully during your conversation."}
        ],
        "diagnoses": [
          {"id": "systems", "label": "Systems has not delivered the required access.", "correct": false, "why": "The working account and closed ticket contradict that claim. The status report is behind the actual state of the work."},
          {"id": "stale", "label": "A stale dependency claim is masking an unowned handoff.", "correct": true, "why": "The delivery exists, but nobody accepted the next step. This can stall progress without proving deliberate blame-shifting."},
          {"id": "training", "label": "Operations needs a broad AI training program first.", "correct": false, "why": "There is no evidence yet that broad training is the bottleneck. The immediate gap is a named tester for an available workflow."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the unresolved dependency to Systems.", "detail": "Ask its director to prioritize access for Operations.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong team gets the chase", "outcome": "Systems resends the same working link and the closed ticket. Both teams spend time defending their status. Operations still has not named a tester.", "lesson": "Check whether a dependency still exists before escalating it."},
          {"id": "joint", "label": "Run the handoff together.", "detail": "Have one person from each team open the link and complete one summary.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The loop becomes a completed handoff", "outcome": "The pair confirms that access works, completes a summary, and assigns the next shift’s trial to an Operations supervisor. The update changes from ‘waiting’ to a named next action.", "lesson": "A joint walkthrough can turn competing claims into a verified state and an owner."},
          {"id": "tracker", "label": "Create a cross-team dependency tracker.", "detail": "Ask both teams to update owners and dates before the next meeting.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "Better visibility, slower verification", "outcome": "The tracker makes the mismatch visible. It still takes another meeting to establish that the link works. A useful coordination tool has replaced a five-minute check.", "lesson": "Use coordination tools to support verification, not postpone it."},
          {"id": "training", "label": "Book a short Operations training session.", "detail": "Use the sample summary to help the team get started.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Learning helps, ownership remains fuzzy", "outcome": "People understand the workflow better and someone tries the example. Unless the next live attempt has an owner, the handoff can still drift after the session.", "lesson": "Training can support adoption; it does not substitute for ownership of a real task."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Systems says the pilot is delivered. Dee says the link still cannot support a live shift.",
        "evidence": [
          {"id": "work", "label": "Inspect the shared workspace", "icon": "file", "title": "The sample works; the real input fails", "text": "The demonstration uses last month’s log. The current shift log has a new field format, and the import fails before a summary is produced. An Operations tester has saved the error and the failing sample."},
          {"id": "timeline", "label": "Follow the ticket history", "icon": "clock", "title": "A completed ticket, a different requirement", "text": "Systems closed the access ticket after the sample succeeded. Operations opened a separate format issue the same day with a reproducible example. That issue has no assigned Systems owner."},
          {"id": "conversation", "label": "Ask Dee about the handoff", "icon": "chat", "title": "A live requirement, not a vague refusal", "text": "Dee says: ‘We tried it on Tuesday. Here is the file that fails. Give us a format fix or a checked conversion step and Sam will run it on Thursday’s shift.’ Sam has a trial slot reserved."}
        ],
        "diagnoses": [
          {"id": "avoidance", "label": "Operations is repeating an outdated excuse.", "correct": false, "why": "A reproducible failure on a current input is evidence of a live blocker, even though the original access ticket is closed."},
          {"id": "impossible", "label": "The AI workflow cannot work in Operations.", "correct": false, "why": "The evidence identifies a specific input-format issue. It does not show that the entire workflow is unviable."},
          {"id": "interface", "label": "The handoff meets the demo requirement but not the live one.", "correct": true, "why": "The sample succeeds, the current input fails, and an owner for the format fix is missing."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Operations to the original deadline.", "detail": "Treat the closed delivery ticket as evidence that it is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same file fails again", "outcome": "Sam repeats the import and gets the same error. Dee stops trusting ‘delivered’ as a useful word. The deadline pressure does not change the interface.", "lesson": "A closed ticket is not proof that a live workflow can run."},
          {"id": "manual", "label": "Use a manually prepared sample this week.", "detail": "Let Operations learn the summary step while Systems investigates.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Some learning, an unresolved dependency", "outcome": "The team tests the summary step with a checked sample. That creates useful feedback, but someone must still own the format fix before the task can recur reliably.", "lesson": "A workaround should make its limits visible and keep the underlying fix owned."},
          {"id": "rebuild", "label": "Ask Operations to rebuild the workflow locally.", "detail": "Reduce reliance on Systems by moving the work to the plant.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small interface problem becomes a second project", "outcome": "Operations starts another version and needs support to maintain it. You may gain autonomy later, but you have added a build project before testing the small known fix.", "lesson": "Changing ownership is not always the smallest way to remove an interface constraint."},
          {"id": "fix", "label": "Assign the format fix and a live-file test.", "detail": "Pair a Systems owner with Sam and use the failing input as the acceptance check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Ready means ready for the real input", "outcome": "The pair fixes the format mapping and reruns the saved file. Sam then completes a summary during Thursday’s shift. Both teams agree on the same acceptance check for the next handoff.", "lesson": "Define delivery with the receiving team’s real input and a verifiable acceptance test."}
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
    "opening": "“Before this goes live, I’d like one more review of the data and controls.”",
    "mission": "Test one spend summary responsibly.",
    "takeaway": "Useful review names a risk, evidence, and a person who can close it. Check the risk before deciding that process is the problem.",
    "transferQuestion": "A procurement pilot has been waiting for sign-off for a month. Which question best separates necessary review from an endless process?",
    "transferOptions": [
      {"label": "What specific risk is open, what evidence would close it, and who can accept that evidence?", "correct": true, "why": "A review with a defined closure condition can protect the organization and still allow progress."},
      {"label": "How many leaders have already said they support the pilot?", "correct": false, "why": "Support is useful context, but it does not settle an unresolved risk or create a closure condition."},
      {"label": "Can we launch first and complete the review afterward?", "correct": false, "why": "That assumes the review is unnecessary before you have examined what it is protecting."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "An internal test using synthetic spending records has passed two reviews. A third is now being proposed.",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The agreed checks are complete", "text": "The pilot uses synthetic records in the approved workspace. The data owner and control reviewer signed the agreed checklist. The new request says ‘broader assurance’ but names no new risk, evidence, or completion condition."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Each sign-off creates a new gate", "text": "After the data check closed, a controls check was added. After that closed, a steering review was requested. No document names who can finally authorize this limited synthetic-data test."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "No one can call it finished", "text": "Martin says: ‘I’m comfortable with the documented controls. I’m less comfortable being the last person to say yes. Perhaps the wider group should be comfortable too.’ He cannot identify an additional open risk."}
        ],
        "diagnoses": [
          {"id": "privacy", "label": "The test is exposing real confidential records.", "correct": false, "why": "The agreed test uses synthetic data and the documented data checks are complete. No such exposure appears in this evidence."},
          {"id": "closure", "label": "The review has no defined closure authority.", "correct": true, "why": "Completed checks keep turning into new gates, and nobody is authorized to accept completion. That is the observable process problem."},
          {"id": "remove", "label": "All reviews are unnecessary for an AI pilot.", "correct": false, "why": "The previous checks served a purpose. The problem is an undefined finish line, not the existence of review."}
        ],
        "actions": [
          {"id": "committee", "label": "Invite a wider group to settle the issue.", "detail": "Add Legal, IT, and the sponsor to a new review meeting.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More reassurance, no final authority", "outcome": "The group asks thoughtful questions and schedules a follow-up. Without a closure condition or an accountable approver, its reassurance creates another gate rather than a decision.", "lesson": "More reviewers do not automatically create a decision-maker."},
          {"id": "bypass", "label": "Run the pilot without another approval.", "detail": "Treat the two completed reviews as sufficient and inform Martin afterward.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "A result with a damaged working agreement", "outcome": "The synthetic-data test runs, but Martin learns about it after the fact. The next conversation concerns governance and trust rather than what the team learned. A bounded decision could have avoided the conflict.", "lesson": "An unclear approval process needs a clear decision, not a surprise bypass."},
          {"id": "close", "label": "Name the remaining risk and the final approver.", "detail": "Use the completed checklist to agree an explicit go-or-stop decision for this limited test.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with a finish line", "outcome": "Martin confirms there is no new open risk. The sponsor accepts the completed checklist and authorizes only the synthetic-data test. Future scope changes will trigger a fresh review; this one can now close.", "lesson": "Bound the decision, define the evidence, and name who can accept it."},
          {"id": "deadline", "label": "Put a deadline on the new review.", "detail": "Ask the wider group to return comments by Friday.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "A faster review, still no closure rule", "outcome": "Comments arrive sooner. A new question creates another round because nobody agreed which evidence would be sufficient. The deadline reduced waiting without addressing why the review keeps reopening.", "lesson": "A date can accelerate a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The team wants to test live supplier spending records instead of the synthetic dataset used in the demonstration.",
        "evidence": [
          {"id": "work", "label": "Read the review packet", "icon": "file", "title": "The proposed input crosses a real boundary", "text": "The live extract contains supplier bank details and employee reimbursement descriptions. The proposed external service is not approved for those fields. Martin has highlighted the columns and proposed a synthetic-data test instead."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "The request changed after sign-off", "text": "The original review approved synthetic records. Yesterday the team switched to a full live export. The reviewer responded the same day: remove the restricted fields, validate the revised dataset, and the bounded test can proceed."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "A clear risk and a clear route", "text": "Martin says: ‘I’m not asking for another committee. Use the synthetic set today, or have the data owner verify the redacted extract. I can close this review when that check is recorded.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A scope change introduced a specific data risk.", "correct": true, "why": "The sign-off covered synthetic data. The live extract contains restricted fields, and the reviewer has given a concrete closure condition."},
          {"id": "endless", "label": "Martin keeps inventing new approval gates.", "correct": false, "why": "This gate follows a material input change and has a named approver and a finite test. That is different from an endless review."},
          {"id": "stop", "label": "Finance cannot use AI on any spending workflow.", "correct": false, "why": "The evidence supports a safer test path. It does not justify abandoning every possible use of the workflow."}
        ],
        "actions": [
          {"id": "senior", "label": "Ask the sponsor to overrule the review.", "detail": "Emphasize the strategic importance of a live demonstration.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Strategic urgency does not remove the exposure", "outcome": "The sponsor asks why restricted fields were included in the first place. The planned demonstration stops while the team rebuilds confidence in its handling of data.", "lesson": "A genuine, specific risk needs a control or a different path, not a louder sponsor."},
          {"id": "safe", "label": "Run the approved synthetic-data test.", "detail": "Learn from the workflow now; ask the data owner to verify any later live extract.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Learning continues within a clear boundary", "outcome": "The team tests the workflow that afternoon using approved inputs. Martin records the remaining condition for live data, and the data owner begins a separate redaction check. Progress and controls reinforce each other.", "lesson": "A narrower test can preserve learning while a real risk is resolved."},
          {"id": "delay", "label": "Postpone all testing until live-data approval.", "detail": "Keep the demonstration realistic, even if it takes longer.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, but more waiting than necessary", "outcome": "The team avoids the exposure. It also delays testing the workflow logic, which could have been learned from synthetic records while the live-data check proceeded.", "lesson": "Separate what can be learned safely now from what truly needs the blocked input."},
          {"id": "policy", "label": "Commission a wider AI data policy review.", "detail": "Clarify the rules for every future Finance use case.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A useful policy project, an untouched pilot", "outcome": "A broader policy discussion may help later. This test already has a specific allowed path, so the new project consumes attention without resolving anything that was still undefined here.", "lesson": "Do not expand a bounded risk decision into a larger project unless the evidence requires it."}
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
    "opening": "“It’s specialist work. We have it in hand. There’s no need to involve more people.”",
    "mission": "Make one planning recommendation reproducible.",
    "takeaway": "Expertise becomes a team capability when others can reproduce the method and recognize its limits.",
    "transferQuestion": "A senior sensory scientist is the only person who can run a valuable analysis. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "Have a colleague reproduce a result and explain when the method should not be used.", "correct": true, "why": "Reproduction plus boundary judgment transfers capability instead of merely transferring files."},
      {"label": "Put the scientist’s presentation in a shared folder.", "correct": false, "why": "A presentation may explain the result without enabling anyone to reproduce or safely interpret it."},
      {"label": "Remove the scientist from the next analysis.", "correct": false, "why": "That tests independence by withholding potentially essential knowledge rather than deliberately transferring it."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz produces useful weekly recommendations, but the pilot stops whenever he is away.",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "Results are shared; the method is not", "text": "The team can see finished recommendations. The prompts, input-cleaning rules, and exception notes sit in Tomasz’s private folder. A qualified planner has requested access twice without receiving it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Two absences, two missed runs", "text": "The last two runs were missed when Tomasz was out. A scheduled knowledge-transfer session was replaced by a presentation of results. No colleague has attempted the method with him watching."},
          {"id": "conversation", "label": "Ask about a second operator", "icon": "chat", "title": "A bottleneck dressed as efficiency", "text": "Tomasz says: ‘They could learn the routine steps. It’s quicker if I just do it.’ His colleague says she has the relevant planning experience but has never been allowed to see the working process."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The capability depends on one person’s unshared method.", "correct": true, "why": "Useful output exists, but access and coached reproduction have not happened. The team cannot run or challenge the process independently."},
          {"id": "obsolete", "label": "The AI makes Tomasz’s expertise unnecessary.", "correct": false, "why": "The results may rely heavily on his expertise. The task is to make that judgment teachable, not pretend it has no value."},
          {"id": "unqualified", "label": "No colleague has the background to learn it.", "correct": false, "why": "A qualified planner is available. Access and a real learning opportunity, rather than demonstrated inability, are missing."}
        ],
        "actions": [
          {"id": "presentation", "label": "Ask Tomasz for a detailed presentation.", "detail": "Have him explain the logic to the wider team.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding improves; dependence remains", "outcome": "The team understands the recommendations better. The next run still requires Tomasz because nobody has operated the workflow or tested their own understanding.", "lesson": "Explaining a result is not the same as transferring the ability to produce it."},
          {"id": "remove", "label": "Assign the next run to a colleague immediately.", "detail": "Make independence a requirement and ask Tomasz to step back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The colleague improvises missing cleaning steps and gets a different answer. Tomasz sees the failure as proof that only he can do it. The experiment strengthened the bottleneck you wanted to remove.", "lesson": "Test independence after providing access and practice, not instead of them."},
          {"id": "copy", "label": "Move the working files into a shared folder.", "detail": "Give the qualified planner access to the same inputs and prompts.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "Access opens, tacit knowledge stays hidden", "outcome": "The planner can inspect the files, which is progress. She still cannot tell which exceptions require judgment. A coached run is needed before the process is dependable.", "lesson": "Files transfer information; practice reveals the judgment that the files omit."},
          {"id": "pair", "label": "Let the colleague drive a coached run.", "detail": "Have Tomasz explain exceptions, then let the colleague repeat a known case.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "Expertise starts multiplying", "outcome": "The colleague runs the workflow while Tomasz coaches. They record two hidden rules, reproduce a known result, and agree when to call for expert review. The next routine run has real backup coverage.", "lesson": "Make the expert a coach, then check reproduction and the limits of independent use."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has delayed a broad handover of the planning assistant. The sponsor worries that he is protecting his territory.",
        "evidence": [
          {"id": "work", "label": "Inspect the method folder", "icon": "file", "title": "The method is open—and one exception fails", "text": "The team has shared prompts, cleaning rules, and a worked example. A planner reproduced the standard case. A recent promotion-week case failed because the model treated an unusual demand spike as a lasting change; Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "A staged handover is already underway", "text": "Two coached runs took place last week. Tomasz proposed another paired run on the promotion exception, followed by a limited routine-case handover on Friday. The open issue has an owner and a specific check."},
          {"id": "conversation", "label": "Ask about a second operator", "icon": "chat", "title": "The learner can name the gap", "text": "The second planner says: ‘I can reproduce ordinary weeks. I can’t yet tell when a demand spike needs a different treatment. Tomasz is helping me test that on Thursday.’ Both want the standard cases handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is withholding the method from qualified colleagues.", "correct": false, "why": "The method is shared and a colleague has reproduced a result. A specific unresolved exception, not denied access, explains the remaining limit."},
          {"id": "boundary", "label": "Routine capability is transferring; exception judgment needs validation.", "correct": true, "why": "The standard case works and the failed exception is documented. The next learning task is bounded and already owned."},
          {"id": "abandon", "label": "One failed exception makes the whole workflow unusable.", "correct": false, "why": "The standard workflow has been reproduced. The failure calls for a boundary and an escalation rule, not an automatic total rejection."}
        ],
        "actions": [
          {"id": "publish", "label": "Release the method to everyone this week.", "detail": "Use broad participation to discover the remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known exception spreads with the method", "outcome": "Several planners apply the workflow to promotion weeks and receive misleading recommendations. The documented warning was lost in the push for broad adoption.", "lesson": "Sharing more widely is not useful if known limits are not taught and enforced."},
          {"id": "expert", "label": "Keep every run with Tomasz until it is perfect.", "detail": "Avoid any risk of a colleague misinterpreting an exception.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Safety becomes permanent dependence", "outcome": "The known risk stays contained, but the colleague stops practicing routine cases that she can already handle. A bounded limitation becomes a blanket restriction.", "lesson": "Avoid turning one exception into a reason to withhold all independent practice."},
          {"id": "bounded", "label": "Validate the exception and hand over routine cases.", "detail": "Use Thursday’s paired test to write an escalation rule and check understanding.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest boundary", "outcome": "The pair documents when promotion weeks need expert review. The colleague handles standard cases and correctly flags the exception in a practice run. Tomasz’s expertise becomes a teachable guardrail rather than a bottleneck.", "lesson": "Transfer the routine work and teach when to stop and ask for judgment."},
          {"id": "video", "label": "Record Tomasz explaining the failed case.", "detail": "Give planners a reference they can watch before using the tool.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference needs a practice check", "outcome": "The recording clarifies the issue. You still do not know whether a colleague can recognize it in a fresh case. A short applied check would complete the handover.", "lesson": "Exposure to an explanation is weaker evidence of learning than applying it."}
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
    "opening": "“Great momentum. We’ve found several more uses that would make this much more valuable.”",
    "mission": "Give a dispatcher one useful exception summary.",
    "takeaway": "Distinguish optional expansion from a necessary change. Finish a useful test, or make the smallest evidence-backed revision that makes it useful.",
    "transferQuestion": "An insights pilot keeps gaining new data sources. When is adding another source justified before the first test?",
    "transferOptions": [
      {"label": "When a senior stakeholder says it could make the pilot more strategic.", "correct": false, "why": "Strategic interest alone does not establish that the extra source is necessary to answer the first question."},
      {"label": "When evidence shows the original test cannot answer its question without it, and the change is bounded.", "correct": true, "why": "That is a defined correction to make the test valid, rather than expansion because more might be better."},
      {"label": "Never; the first scope must remain fixed under all circumstances.", "correct": false, "why": "Rigid scope can preserve a test that new evidence has shown will be uninformative or unusable."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed task was one daily exception summary. The latest plan now contains seven connected use cases.",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The first useful thing is ready to test", "text": "A dispatcher has reviewed a sample exception summary and marked it useful. The newest scope board adds route optimization, supplier messages, and a forecasting dashboard. None is required to try the original summary."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "Every good idea moves the first trial", "text": "The initial dispatcher trial was moved twice to include extra features. Each added feature has its own dependencies. There has been no live trial and no explicit decision to stop learning from the original task."},
          {"id": "conversation", "label": "Ask Carla what must ship", "icon": "chat", "title": "Value keeps moving just beyond the next addition", "text": "Carla says: ‘The dispatcher could try the summary now. But if we link in forecasting first, the launch will be much more impressive.’ The dispatcher still wants to try the simple version tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The original workflow is unusable without the added features.", "correct": false, "why": "The dispatcher has identified immediate value, and the additions are not prerequisites for the original trial."},
          {"id": "lack", "label": "The team cannot find a valuable use case.", "correct": false, "why": "A user and a useful first task already exist. The problem is postponing that learning for optional additions."},
          {"id": "expansion", "label": "Optional scope is repeatedly displacing the first useful test.", "correct": true, "why": "The original task can be tried now, but every new possibility pushes its trial into the future."}
        ],
        "actions": [
          {"id": "first", "label": "Run tomorrow’s dispatcher trial.", "detail": "Park the new ideas and let the first summary earn the next expansion.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One useful thing becomes real", "outcome": "The dispatcher uses the summary and finds one important missing cue. Carla now has evidence for the next improvement rather than seven untested promises. The other ideas stay visible in a backlog.", "lesson": "Let real use determine which expansion deserves attention next."},
          {"id": "vision", "label": "Help Carla make the larger vision compelling.", "detail": "Turn the seven use cases into a phased executive proposal.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A stronger proposal, still no user evidence", "outcome": "The vision attracts interest and may help secure future support. The dispatcher continues without the summary, and the proposal still rests on assumptions that a small trial could test.", "lesson": "A roadmap can organize ambition; it cannot replace evidence from use."},
          {"id": "ban", "label": "Reject every change until the project is complete.", "detail": "Make the original scope a non-negotiable rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Movement returns, useful feedback feels unwelcome", "outcome": "The team runs the trial, but Carla hesitates to raise the dispatcher’s legitimate feedback. A firm first scope helped; a blanket ban made learning harder than it needed to be.", "lesson": "Protect the first test without treating every evidence-backed adjustment as scope creep."},
          {"id": "all", "label": "Move the deadline to fit the complete package.", "detail": "Keep the larger scope so the first release makes a stronger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows; the learning waits", "outcome": "New dependencies emerge and the first user trial moves again. The team is visibly busy, but the dispatcher still cannot point to a changed day of work.", "lesson": "More planned value is not the same as more delivered value."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants to add one source of carrier status data before the exception-summary trial.",
        "evidence": [
          {"id": "work", "label": "Open the scope board", "icon": "file", "title": "The summary misses the events it is meant to flag", "text": "A dispatcher tested yesterday’s summary against actual exceptions. It missed four delayed loads because the internal file does not include the carrier’s latest status. The proposed change is one status feed, not a new use case."},
          {"id": "timeline", "label": "Read the scope changes", "icon": "clock", "title": "One change, one bounded test", "text": "Carla logged the failed sample, removed two optional features, and requested a one-day test with an approved carrier-status export. The owner and acceptance check are named; the wider vision is explicitly deferred."},
          {"id": "conversation", "label": "Ask Carla what must ship", "icon": "chat", "title": "The user can explain why this change matters", "text": "The dispatcher says: ‘Without carrier status, this summary misses the very delays I need to act on.’ Carla proposes testing only those four known delays with the extra input before deciding whether to proceed."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A bounded input change is needed to make the first test useful.", "correct": true, "why": "A real user found a specific failure. The proposed change addresses it directly and has an owner and a finite acceptance check."},
          {"id": "expansion", "label": "Carla is adding optional features to avoid shipping.", "correct": false, "why": "The evidence shows a needed input and a deliberately small test. Optional additions have been removed, not multiplied."},
          {"id": "failure", "label": "The failed sample proves there is no useful application.", "correct": false, "why": "The failure identifies missing information. A bounded test can determine whether supplying it fixes the problem."}
        ],
        "actions": [
          {"id": "original", "label": "Require the original version to ship first.", "detail": "Protect the scope and collect broader feedback after launch.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A release that misses the point", "outcome": "The dispatcher receives a summary that still misses known delayed loads. The team learns that meeting the original scope matters more to you than whether the work is useful.", "lesson": "Do not protect the plan at the expense of the purpose the plan was meant to serve."},
          {"id": "platform", "label": "Build a full carrier-integration program.", "detail": "Use this discovery to solve status visibility across all routes.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A valid problem grows faster than the evidence", "outcome": "The broader program might be worthwhile. It postpones the small test that would reveal whether the added input solves this specific problem.", "lesson": "A real constraint can justify a narrow change without justifying a much larger project."},
          {"id": "test", "label": "Test the one extra input against the known misses.", "detail": "Keep the one-day limit and use the dispatcher’s four delays as the acceptance check.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The change earns its place", "outcome": "The revised summary identifies the four known delays. The dispatcher tries it on a fresh day and records what still needs human judgment. You have changed the plan in response to evidence while keeping the trial bounded.", "lesson": "An evidence-backed scope correction should have a specific question and a stopping point."},
          {"id": "manual", "label": "Have the dispatcher add missing delays manually.", "detail": "Keep the current workflow and note where extra checking is needed.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A usable workaround with a visible cost", "outcome": "The dispatcher can use the summary but must repeat the status check it was meant to reduce. It is a reasonable temporary bridge, provided you measure that extra work and keep the input fix owned.", "lesson": "Judge a workaround by the work it saves after counting the work it adds."}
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
    "opening": "“The assistant is becoming part of our weekly rhythm. The team’s engagement is strong.”",
    "mission": "Improve one real account-preparation task.",
    "takeaway": "Activity metrics describe activity. Follow one real task to see changed work, hidden effort, quality, and limits.",
    "transferQuestion": "A research assistant has high logins and enthusiastic feedback. What is the strongest next evidence of useful adoption?",
    "transferOptions": [
      {"label": "A larger share of employees opening the assistant every day.", "correct": false, "why": "More activity may reflect more value, more friction, or a usage target. It cannot distinguish them."},
      {"label": "A before-and-after task comparison that includes checking effort and output quality.", "correct": true, "why": "That reveals whether the whole task improved, rather than merely showing that the tool was opened."},
      {"label": "A testimonial from the most enthusiastic user.", "correct": false, "why": "A testimonial is a useful lead to investigate, but the underlying work provides stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The adoption chart rises every week. Priya’s team has not yet shown a completed account brief produced with the assistant.",
        "evidence": [
          {"id": "work", "label": "Inspect an account brief", "icon": "file", "title": "The demonstration never reached the live task", "text": "The showcased account brief was created for training with a fictional customer. The last three real briefs were produced in the usual template. No user can yet identify a live brief that changed because of the assistant."},
          {"id": "timeline", "label": "Read the adoption chart notes", "icon": "clock", "title": "A usage target shapes the chart", "text": "The reported metric counts people who open the assistant. A weekly reminder asks everyone to log in before Friday. Neither completed tasks nor checking effort is recorded; the chart is labeled ‘value delivered’ in the steering deck."},
          {"id": "conversation", "label": "Talk with a sales representative", "icon": "chat", "title": "Participation is visible; usefulness is untested", "text": "A representative says: ‘I open it for the team challenge. I still prepare account briefs the old way because I’m not sure what information I can trust. I’d try one with a reviewer if we set aside time.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "The login trend proves the workflow is delivering value.", "correct": false, "why": "The chart measures opening the tool, not a completed or improved task. The live work has not changed."},
          {"id": "failure", "label": "The assistant has been proven useless for Sales.", "correct": false, "why": "A real task has not been tested with a reviewer. The evidence shows a measurement and learning gap, not definitive failure."},
          {"id": "ceremony", "label": "Visible participation is being mistaken for changed work.", "correct": true, "why": "Logins and training examples are being used as evidence of value, while real briefs still follow the old workflow."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live account brief from start to finish.", "detail": "Include the representative’s checking time and a reviewer’s quality judgment.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The chart gets an honest companion", "outcome": "A representative uses the assistant on an allowed task with a reviewer. You see where it helps and where checking erases the time saved. Priya reports one observed workflow result and its limits alongside usage, rather than calling logins value.", "lesson": "Trace the full task and its quality before claiming an adoption outcome."},
          {"id": "target", "label": "Raise the participation target.", "detail": "Build a stronger habit before judging the impact on account preparation.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The metric improves on command", "outcome": "More people open the assistant on Friday. The account briefs still use the old process, and representatives learn that visible activity is what gets rewarded.", "lesson": "A target can increase the measured behavior without improving the work."},
          {"id": "survey", "label": "Survey the team about usefulness.", "detail": "Ask where they see value and what stops them using the assistant.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet an outcome", "outcome": "The survey reveals concerns about trust and suggestions for better prompts. It helps choose a task to investigate, but it still does not show the actual time, quality, and checking burden of that task.", "lesson": "Self-report can guide an investigation; it should not be the whole investigation."},
          {"id": "cancel", "label": "Stop the pilot because the work has not changed.", "detail": "Reallocate the remaining time to teams with more visible results.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You stop an untested claim and an untested opportunity", "outcome": "The misleading value claim ends. So does the chance to test a real task with the willing representative. A small bounded trial could have supplied better evidence for a stop-or-continue decision.", "lesson": "Distinguish lack of evidence from evidence that an approach cannot help."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s usage numbers look modest next to the other departments. The sponsor wants everyone logging in each week.",
        "evidence": [
          {"id": "work", "label": "Inspect an account brief", "icon": "file", "title": "A small trial with inspectable work", "text": "Two representatives show real, approved account briefs and their previous versions. A reviewer marked comparable quality. Their time logs include checking and show shorter total preparation on these two tasks; one generated claim was caught and corrected."},
          {"id": "timeline", "label": "Read the adoption chart notes", "icon": "clock", "title": "Low reach was an explicit test boundary", "text": "The trial was limited to two representatives and one approved task type. Priya’s notes state that two successful tasks are not proof of broad impact. A third task and a new representative are scheduled to test whether the result repeats."},
          {"id": "conversation", "label": "Talk with a sales representative", "icon": "chat", "title": "Useful, conditional, and candid", "text": "The representative says: ‘It helps with these briefs, after I check the source facts. It doesn’t help on every account. We want to test another person before asking the whole team to change its routine.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "Low participation shows the team is resisting adoption.", "correct": false, "why": "Participation was deliberately limited, and the team can show changed work. Low reach alone does not demonstrate resistance."},
          {"id": "early", "label": "There is promising task evidence, with limited generalizability.", "correct": true, "why": "The before-and-after work and checking-inclusive times support a bounded positive result. The small sample still needs replication."},
          {"id": "scaled", "label": "Two good examples prove the assistant should be used across Sales.", "correct": false, "why": "Two tasks do not establish that the benefit transfers to different users, accounts, or workflows."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every representative to use it weekly.", "detail": "Scale the promising result and make participation easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach expands beyond what you have learned", "outcome": "Representatives try the assistant on tasks it was not tested for. Some spend more time checking than they save. The original bounded success is obscured by a mandate that outran the evidence.", "lesson": "Do not turn a narrow result into a broad requirement without testing transfer."},
          {"id": "story", "label": "Celebrate the two successful account briefs.", "detail": "Share the examples and invite voluntary interest from others.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows; replication still needs an owner", "outcome": "The examples create useful curiosity. Some colleagues assume the benefit is more general than Priya intended. The next step still needs a named person, task, and check.", "lesson": "Share early wins together with their limits and a concrete next experiment."},
          {"id": "replicate", "label": "Repeat the task with a new representative.", "detail": "Keep quality and total effort in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The learning becomes more transferable", "outcome": "A new representative completes the next trial and reveals an instruction that the original users had taken for granted. Priya improves the guide, keeps checking explicit, and earns a stronger basis for expanding the pilot.", "lesson": "Scale the evidence before scaling the requirement."},
          {"id": "wait", "label": "Wait for a much larger sample before doing anything.", "detail": "Avoid drawing conclusions from two successful tasks.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Good caution without a learning plan", "outcome": "You correctly resist overclaiming. Without an owned next test, however, the sample does not become larger or more informative on its own.", "lesson": "Uncertainty is a reason to design the next experiment, not simply wait."}
        ]
      }
    ]
  }
];
