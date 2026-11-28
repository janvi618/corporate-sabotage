/* Scenario pack: Reorganization. Fictional, evidence-based learning scenarios. No scenario establishes intent. */
window.GAME_CASES = [
  {
    "id": "yuki",
    "name": "Yuki Tanabe",
    "role": "Team Lead, Rail Systems",
    "department": "Rail Systems",
    "location": "The Systems Office",
    "portrait": "yuki",
    "pattern": "The slow walk",
    "opening": "“The team charter is nearly finalized. We expect to close it out shortly.”",
    "mission": "Publish one decision-rights page the team can use.",
    "takeaway": "A charter that is always nearly final is a signal to look closer. A useful commitment names a page, an owner, and the time to produce it.",
    "transferQuestion": "A laboratory’s new working agreement has been “almost agreed” for five weeks. What would tell you most about the next step?",
    "transferOptions": [
      {"label": "Whether the lab manager sounds confident at the next review.", "correct": false, "why": "Confidence does not show what is written, what is missing, or who has time to finish it."},
      {"label": "The smallest usable version of the agreement, who owns it, and when they can write it.", "correct": true, "why": "This ties a checkable piece of work to a person who can realistically deliver it."},
      {"label": "How the lab’s delay compares with other new teams.", "correct": false, "why": "A comparison can raise a flag, but it does not reveal what would move this team forward."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The sponsor has read five updates calling the Rail Systems charter “nearly finalized.” Nobody in the team has used it to make a decision.",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "A template, but no decisions", "text": "The folder holds the reorganization launch deck and a fourteen-page charter template with every heading in place. A list of the team’s six recurring decisions has been ready for three weeks. No decision has an owner written beside it."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "“Final draft,” three different dates", "text": "The final-draft date moved from the 4th to the 11th, then to “after the offsite.” Two half-day charter workshops are still booked. Each update says ‘nearly finalized’; none names what is left or who is writing it."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "Everyone is waiting for someone else", "text": "Yuki says: ‘I thought our HR partner would fill in the decision table from the template. She thought I wanted the whole charter agreed by the team first. We have Thursday’s workshop, but we never agreed what version one had to cover.’"}
        ],
        "diagnoses": [
          {"id": "capacity", "label": "The team has no time to write the charter.", "correct": false, "why": "Two workshops are still booked and Yuki confirms the time exists. What is missing is an agreed first version and an owner."},
          {"id": "unowned", "label": "The charter has no defined first version or owner.", "correct": true, "why": "The decision list and workshop time have not become a named, checkable next step. That is a slow-walk pattern, whatever anyone intends."},
          {"id": "intent", "label": "Yuki is quietly stalling the reorganization.", "correct": false, "why": "The evidence shows a task nobody owns. It does not show a private decision to resist the new model."}
        ],
        "actions": [
          {"id": "extend", "label": "Give the team another fortnight.", "detail": "Keep the full charter scope and ask for a clearer status note.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "A clearer note, the same empty table", "outcome": "Yuki appreciates the room and writes a more precise update. The HR partner still does not know she owns the decision table. Goodwill is intact; the missing commitment is too.", "lesson": "More time helps only once the work and its owner are clear."},
          {"id": "escalate", "label": "Put the charter delay on the executive agenda.", "detail": "Ask Yuki to explain the slippage at the next operating committee.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A new deck, no new decisions", "outcome": "An explanation deck appears within a day. Yuki chooses every word with care. The six decisions still have no owners, and your next conversation with her is more guarded.", "lesson": "Pressure on the status report does not create ownership of the work behind it."},
          {"id": "page", "label": "Agree one page, one owner, and Thursday.", "detail": "Use the booked workshop to assign an owner to each of the six recurring decisions.", "effects": {"progress": 15, "trust": 5}, "quality": "strong", "title": "The first decision gets made the new way", "outcome": "Yuki and the HR partner agree a one-page table: six decisions, one name each. The HR partner owns the draft; Yuki drops the culture and values sections for now. On Friday a planner uses the page to approve a schedule change without escalating.", "lesson": "Replace an open-ended promise with the smallest useful, owned piece of work."},
          {"id": "draft", "label": "Have your office write the charter for them.", "detail": "Show what a finished charter looks like and hand it to Rail Systems.", "effects": {"progress": 7, "trust": -2}, "quality": "mixed", "title": "A tidy document, borrowed ownership", "outcome": "Your team produces a clean charter in two days. It proves the job is manageable, but Rail Systems calls it “the centre’s charter.” When a decision row needs changing, nobody in the team feels it is theirs to change.", "lesson": "Writing a team’s document for them can show what good looks like without creating a commitment they keep."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "The Rail Systems charter is late, and the sponsor is asking whether Yuki is taking the new model seriously.",
        "evidence": [
          {"id": "work", "label": "Open the charter folder", "icon": "file", "title": "Five decisions settled, one empty seat", "text": "The decision table names an owner for five of six recurring decisions. The sixth, approving customer price changes, belongs to the Rail commercial manager role. That role has been vacant since the reorganization took effect."},
          {"id": "timeline", "label": "Read the charter log", "icon": "clock", "title": "The hire slipped; the request did not", "text": "The charter date moved after the commercial manager candidate withdrew in week five. The vacancy was reopened with a ten-week hiring estimate. Yuki asked twice for an interim owner of pricing decisions, naming the regional sales director."},
          {"id": "conversation", "label": "Talk privately with Yuki", "icon": "chat", "title": "A specific request for an interim owner", "text": "Yuki shows the empty row: ‘Everything else is agreed. I can’t write a name against pricing until someone holds that seat. If the sales director covers it until the hire starts, we publish on Friday. I’ve asked in my last two updates.’"}
        ],
        "diagnoses": [
          {"id": "vacancy", "label": "A defined task is blocked by an unfilled role.", "correct": true, "why": "Five rows are owned, the sixth depends on a vacant seat, and Yuki has named a specific interim fix twice. The evidence points to a staffing gap."},
          {"id": "unowned", "label": "Nobody has taken responsibility for the charter.", "correct": false, "why": "Yuki owns the charter, most decisions have names, and the remaining gap is precise. Ownership is not what is missing."},
          {"id": "pressure", "label": "The team needs a firmer publication deadline.", "correct": false, "why": "A deadline does not fill a vacant role. The evidence shows a missing decision-maker, not a missing sense of urgency."}
        ],
        "actions": [
          {"id": "interim", "label": "Name an interim owner for pricing decisions.", "detail": "Ask the sales director to hold Rail pricing approvals until the new manager starts.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The empty row gets a name", "outcome": "The sales director agrees to cover pricing for Rail Systems with a review when the hire lands. Yuki publishes the charter that Friday. The team learns that naming a specific gap gets it filled, so the next one surfaces sooner.", "lesson": "When a constraint is real and bounded, remove it rather than pressing the person who reported it."},
          {"id": "recommit", "label": "Ask Yuki to commit firmly to Friday.", "detail": "Make publication non-negotiable without resolving the vacancy.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "A published page with a hole in it", "outcome": "Yuki publishes on time with “to be confirmed” in the pricing row. The first price request the following week stalls exactly where it did before. She is less inclined to raise the next gap.", "lesson": "A forced deadline can hide a missing role instead of resolving it."},
          {"id": "pause", "label": "Pause the charter until the role is filled.", "detail": "Take the pressure off and return to it after the hire.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Relief, and ten idle weeks", "outcome": "The team is relieved. A charter with five settled decisions sits unpublished for ten weeks, although one interim name would have been enough to use it. The pause is defensible but larger than the problem.", "lesson": "Match the size of your response to the size of the constraint."},
          {"id": "central", "label": "Pass the pricing row to central HR to resolve.", "detail": "Let Yuki get on with running the team while HR decides who owns pricing.", "effects": {"progress": 7, "trust": 0}, "quality": "mixed", "title": "A handoff adds its own delay", "outcome": "HR proposes an owner, but needs a briefing on Rail’s pricing and asks Yuki to confirm the choice. The row is filled, more slowly than the interim cover Yuki had already proposed.", "lesson": "Handing work to another team can help, but count the briefing and checking it creates."}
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
    "pattern": "Not our problem",
    "opening": "“That belongs to Spares & Service now. We can’t pick it up until they finish handing it over.”",
    "mission": "Clear one batch of warranty returns in the new team.",
    "takeaway": "Work that falls between new boxes needs a test, not a verdict. Check the current handover with both teams before deciding whose problem it is.",
    "transferQuestion": "Customer Care says a complaint fix is waiting on Quality. Quality says it sent the root-cause report a week ago. What is your best first move?",
    "transferOptions": [
      {"label": "Ask the operations director which team should be held responsible.", "correct": false, "why": "That escalates two competing accounts before anyone has checked what was actually sent."},
      {"label": "Give both teams a date by which the disagreement must end.", "correct": false, "why": "A date may help later, but it does not reveal what is missing right now."},
      {"label": "Read the delivered report together with one person from each team.", "correct": true, "why": "A joint check shows whether the blocker is out of date or whether the report really cannot be used."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Both teams say the warranty-returns handover is complete on their side. Seventeen Water returns are still waiting in the queue.",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The access is already there", "text": "The returns queue opens with a Water Networks login. The process notes and a worked example of a credit note are attached. Spares & Service transferred the queue eleven days ago, but no Water user has opened a return."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "The blocker outlived the handover", "text": "Spares & Service sent the queue, the notes, and a request for Water to name a returns owner. Water’s next two status reports repeated ‘awaiting handover from Spares & Service.’ No new gap or missing item was raised."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A line carried forward unchecked", "text": "Dee says: ‘I copied that from last month’s report. I didn’t know the queue had moved across. We never decided who on my team takes the returns.’ She opens the queue and finds the seventeen cases while you talk."}
        ],
        "diagnoses": [
          {"id": "spares", "label": "Spares & Service has not handed over the returns work.", "correct": false, "why": "The working login and the transfer record contradict that. The status report is behind the real state of the handover."},
          {"id": "stale", "label": "An out-of-date “waiting on them” line is hiding a task nobody owns.", "correct": true, "why": "The handover arrived, but nobody accepted the next step. Work can stall between new teams this way without anyone deliberately passing blame."},
          {"id": "training", "label": "Water Networks needs a full new-model induction first.", "correct": false, "why": "Nothing here shows that induction is the bottleneck. The immediate gap is a named person for a queue that already works."}
        ],
        "actions": [
          {"id": "escalate", "label": "Escalate the late handover to Spares & Service.", "detail": "Ask their lead to prioritize finishing the transfer to Water.", "effects": {"progress": 0, "trust": -6}, "quality": "weak", "title": "The wrong team gets chased", "outcome": "Spares & Service resends the transfer record and the same login details. Both teams spend a morning defending their reports. Water still has not named a returns owner.", "lesson": "Check that a dependency still exists before you escalate it."},
          {"id": "joint", "label": "Clear one return together.", "detail": "Have one person from each team open the queue and process a single case.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The handover becomes a finished return", "outcome": "The pair confirms the login works, issues one credit note, and assigns the rest of the batch to a Water supervisor. The status line changes from ‘awaiting handover’ to a named owner and a date.", "lesson": "A joint walkthrough turns competing claims into a checked state and an owner."},
          {"id": "matrix", "label": "Build a cross-team responsibility matrix.", "detail": "Ask both teams to fill in owners for every transferred activity before next week.", "effects": {"progress": 5, "trust": 1}, "quality": "mixed", "title": "A clearer map, a slower check", "outcome": "The matrix shows that returns are marked as Water’s. It still takes another meeting before anyone opens the queue. A sensible coordination tool stands in for a ten-minute check.", "lesson": "Use coordination tools to support a check, not to postpone one."},
          {"id": "induction", "label": "Run a short returns session for Water.", "detail": "Walk the team through the process notes and the worked example.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Understanding grows, the owner stays vague", "outcome": "The team understands the process and someone tries the example. Unless the real batch has a named owner, the seventeen returns can still sit after the session.", "lesson": "Training supports a handover; it does not replace owning the real work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Spares & Service says the returns handover is done. Dee says her team still cannot clear a single return.",
        "evidence": [
          {"id": "work", "label": "Inspect the returns queue", "icon": "file", "title": "The queue opens; the approval bounces", "text": "Water can view and assess returns. When its supervisor approves a credit note, the returns system rejects it: approval is still tied to the old Plant Operations cost centre, closed in the reorganization. The rejected note is saved."},
          {"id": "timeline", "label": "Follow the handover history", "icon": "clock", "title": "A closed handover, a separate gap", "text": "Spares & Service closed the handover after the process walkthrough. Water raised an approval-rights request the same afternoon with the rejected note attached. That request has no owner in Business Systems."},
          {"id": "conversation", "label": "Ask Dee about the handover", "icon": "chat", "title": "A live gap, not a vague refusal", "text": "Dee says: ‘We tried on Tuesday. Here’s the note it rejected. Give Sam approval rights in the returns system, or a checked interim route, and Sam clears the batch on Thursday.’ Sam has the afternoon blocked out."}
        ],
        "diagnoses": [
          {"id": "excuse", "label": "Water is repeating an old excuse to avoid the work.", "correct": false, "why": "A saved rejection from the live system is evidence of a current blocker, even though the handover itself is closed."},
          {"id": "unworkable", "label": "Returns cannot work inside a product team.", "correct": false, "why": "The evidence shows one approval setting tied to a closed cost centre. It does not show the whole arrangement is unworkable."},
          {"id": "rights", "label": "The handover moved the process but not the system rights.", "correct": true, "why": "Water can assess returns, the approval step still points at the old department, and nobody owns the fix."}
        ],
        "actions": [
          {"id": "push", "label": "Hold Water to the original handover date.", "detail": "Treat the closed handover as proof the team is ready.", "effects": {"progress": 1, "trust": -8}, "quality": "weak", "title": "The same note bounces again", "outcome": "Sam approves the batch and every credit note is rejected. Dee stops treating ‘handed over’ as a word that means anything. The deadline does not change the system setting.", "lesson": "A closed handover is not proof that the receiving team can do the work."},
          {"id": "manual", "label": "Have a former Plant Operations approver sign this batch.", "detail": "Clear the waiting returns while Business Systems looks at the rights.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "Returns move, the gap stays open", "outcome": "The waiting customers get their credits. Water learns the assessment step, but each future batch needs someone from outside the team until the approval setting is owned and changed.", "lesson": "A workaround should show its limits and keep the underlying fix owned."},
          {"id": "rebuild", "label": "Ask Water to run returns in its own spreadsheet.", "detail": "Reduce reliance on the central system by keeping approvals in the team.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "A small setting becomes a second system", "outcome": "Water starts tracking approvals by hand and needs Finance to reconcile them monthly. The team may gain independence later, but a single permission change has turned into a parallel process.", "lesson": "Moving work out of a system is rarely the smallest fix for a permission gap."},
          {"id": "fix", "label": "Assign the rights change and a live-batch test.", "detail": "Pair a Business Systems owner with Sam and use the rejected note as the check.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Handed over means usable", "outcome": "The pair moves the approval to Water’s cost centre and resubmits the saved note. It goes through. Sam clears the batch on Thursday, and both teams adopt the same test for the next transfer.", "lesson": "Define a handover by the receiving team’s real work and a check both sides accept."}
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
    "pattern": "Process as a weapon",
    "opening": "“Before we delegate this, I’d like the new governance forum to look at it once more.”",
    "mission": "Let one product team approve its own standard quotes.",
    "takeaway": "Good governance names a risk, the evidence that closes it, and a person who can accept that evidence. Check the risk before deciding the forum is the problem.",
    "transferQuestion": "A warehouse layout change has waited six weeks for a safety sign-off. Which question best separates necessary review from a review without end?",
    "transferOptions": [
      {"label": "What risk is still open, what would show it is controlled, and who can accept that?", "correct": true, "why": "A review with a defined closing condition can protect people and still let the work proceed."},
      {"label": "How many managers have said they support the new layout?", "correct": false, "why": "Support is useful context, but it does not close an open risk or define when the review ends."},
      {"label": "Could the team move the racking now and finish the review later?", "correct": false, "why": "That assumes the review is unnecessary before anyone has looked at what it protects."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Rail Systems wants to approve its own standard quotes under $50,000 for an eight-week trial. The request has passed two reviews; a third forum is now proposed.",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The agreed checks are complete", "text": "The trial covers standard catalogue parts under $50,000, with monthly sampling. The financial controller and internal audit both signed the agreed checklist. The new request asks for ‘wider alignment’ but names no risk, evidence, or finish point."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "Each sign-off opens a new forum", "text": "When the controls check closed, a RACI review was added. When that closed, the Operating Model Design Authority was asked to see it. No document says who can finally approve this limited eight-week trial."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "Nobody can call it finished", "text": "Martin says: ‘I’m content with the controls as written. I’m less content being the one whose name is on it. Perhaps the design authority should be comfortable too.’ Asked directly, he cannot name a risk that is still open."}
        ],
        "diagnoses": [
          {"id": "exposure", "label": "The trial hands the team unlimited spending authority.", "correct": false, "why": "The trial is capped at $50,000 on standard parts, with sampling. Nothing in the evidence shows uncontrolled authority."},
          {"id": "closure", "label": "The review has no named person who can close it.", "correct": true, "why": "Completed checks keep turning into new forums, and nobody is authorized to accept the result. That is the process problem you can see."},
          {"id": "remove", "label": "Governance reviews are pointless in the new model.", "correct": false, "why": "The earlier checks did real work. The problem is a missing finish line, not the existence of review."}
        ],
        "actions": [
          {"id": "forum", "label": "Take it to the design authority as well.", "detail": "Add the forum’s members, Legal, and the sponsor to one more review.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "More comfort, still no decision", "outcome": "The forum asks sensible questions and books a follow-up for next month. Without a closing condition or a named approver, its reassurance becomes the next gate rather than a decision.", "lesson": "Adding reviewers does not automatically add a decision-maker."},
          {"id": "bypass", "label": "Start the trial without another approval.", "detail": "Treat the two completed reviews as enough and tell Martin afterwards.", "effects": {"progress": 3, "trust": -8}, "quality": "weak", "title": "Quotes move, the working agreement breaks", "outcome": "Rail Systems approves four quotes in the first week, but Martin hears about it second-hand. The next meeting is about governance and trust, not what the trial showed. A bounded decision would have avoided the clash.", "lesson": "An unclear approval route needs a clear decision, not a surprise bypass."},
          {"id": "close", "label": "Name any remaining risk and the final approver.", "detail": "Use the signed checklist to agree a go-or-stop decision for this eight-week trial only.", "effects": {"progress": 15, "trust": 4}, "quality": "strong", "title": "A review with a finish line", "outcome": "Martin confirms no risk is open. The chief financial officer accepts the signed checklist and approves the trial as scoped. Any change in limit or part type will need a fresh review; this one closes today.", "lesson": "Bound the decision, name the evidence, and name who can accept it."},
          {"id": "deadline", "label": "Give the design authority a two-week deadline.", "detail": "Ask the forum to return its comments by the end of the month.", "effects": {"progress": 6, "trust": 0}, "quality": "mixed", "title": "Faster comments, no closing rule", "outcome": "Comments arrive on time. One new question starts another round, because nobody agreed what evidence would be enough. The deadline cut the waiting without fixing why the review keeps reopening.", "lesson": "A date speeds a decision only if someone is able to make it."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Rail Systems now wants the delegation to cover every quote it sends, including signalling components on export-licence lists.",
        "evidence": [
          {"id": "work", "label": "Read the delegation packet", "icon": "file", "title": "The new scope crosses a legal line", "text": "Three of last month’s Rail quotes include export-controlled signalling components. The wider delegation would drop the Trade Compliance licence check on those lines. Martin has marked the parts and proposed keeping the trial to standard catalogue quotes."},
          {"id": "timeline", "label": "Trace the approvals", "icon": "clock", "title": "The request changed after sign-off", "text": "The approved trial covered standard parts under $50,000. On Monday the team asked to include all quotes. Trade Compliance replied the same day: keep its check on controlled lines, record that in the delegation, and the trial can run."},
          {"id": "conversation", "label": "Speak with Martin", "icon": "chat", "title": "A clear risk and a clear route", "text": "Martin says: ‘I’m not asking for another forum. Run the trial on standard quotes today, or keep Compliance’s check on the controlled lines. I’ll close this as soon as that’s written in.’"}
        ],
        "diagnoses": [
          {"id": "scope", "label": "A scope change ran into a sign-off the law requires.", "correct": true, "why": "The approval covered standard parts. Controlled components need a licence check, and Compliance has set out a specific way to close the gap."},
          {"id": "gates", "label": "Martin keeps inventing new governance gates.", "correct": false, "why": "This check follows a real change in scope and has a named owner and a short path to closure. That is different from a review without end."},
          {"id": "central", "label": "Product teams cannot hold commercial decisions at all.", "correct": false, "why": "The evidence supports a narrower delegation. It does not justify taking all quoting authority back to the centre."}
        ],
        "actions": [
          {"id": "overrule", "label": "Ask the sponsor to overrule the compliance check.", "detail": "Stress how much the new model depends on teams owning their quotes.", "effects": {"progress": 0, "trust": -8}, "quality": "weak", "title": "Urgency does not change the law", "outcome": "The sponsor asks why controlled parts were in scope at all. The whole trial is put on hold while Legal reviews last month’s quotes, and the team spends a fortnight explaining instead of quoting.", "lesson": "A specific, genuine risk needs a control or a different route, not a more senior voice."},
          {"id": "standard", "label": "Start the trial on standard-part quotes.", "detail": "Keep the Compliance check on controlled lines and record it in the delegation.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "Ownership grows inside a clear boundary", "outcome": "Rail Systems approves its first standard quote that afternoon. Martin records the rule for controlled lines, and Compliance agrees a two-day turnaround on them. Team ownership and the legal check now support each other.", "lesson": "A narrower scope can keep the change moving while a real constraint stays in place."},
          {"id": "wait", "label": "Hold the whole trial until every quote can be delegated.", "detail": "Keep the trial realistic, even if that takes longer.", "effects": {"progress": 3, "trust": 2}, "quality": "mixed", "title": "Safe, but more waiting than needed", "outcome": "Nothing controlled slips through. Nor does anything else: the team cannot learn from standard quotes that it could already have approved safely while the controlled-parts question was settled.", "lesson": "Separate what can safely change now from what truly depends on the blocked decision."},
          {"id": "redesign", "label": "Commission a full delegation-of-authority redesign.", "detail": "Set out the rules for every product team and decision type at once.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A worthy project, an untouched trial", "outcome": "A wider redesign may be needed eventually. This trial already has a clear permitted route, so the new project absorbs attention without settling anything that was still open here.", "lesson": "Do not grow a bounded decision into a larger project unless the evidence calls for it."}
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
    "pattern": "The expertise game",
    "opening": "“Allocation is specialist work. I ran Supply Planning for nine years. It’s simplest if it still comes through me.”",
    "mission": "Let a product-team planner run one allocation round.",
    "takeaway": "Expertise becomes a team capability when others can repeat the method and know where it stops working.",
    "transferQuestion": "One senior tax specialist is the only person who can prepare a complex annual filing. What is the most useful learning goal?",
    "transferOptions": [
      {"label": "Have a colleague prepare a past filing and explain when the method would not apply.", "correct": true, "why": "Repeating the work and knowing its limits transfers capability, not just documents."},
      {"label": "Store the specialist’s working papers in a shared drive.", "correct": false, "why": "Papers may show the answer without showing anyone how to reach it safely."},
      {"label": "Leave the specialist out of the next filing.", "correct": false, "why": "That tests independence by withholding knowledge that may be essential, instead of deliberately passing it on."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "Tomasz still decides how scarce castings are split between the product teams. Allocation stops whenever he is away.",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "Decisions are shared; the rules are not", "text": "Every team can see the weekly allocation table. The priority rules, supplier lead-time notes, and exception list sit in Tomasz’s personal files. The Water Networks planner has asked for them twice and has not received them."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "Two absences, two missed rounds", "text": "The last two allocation rounds slipped while Tomasz was on leave, and Rail Systems waited four days for castings. A planned handover session became a briefing on results. No planner has run a round with him watching."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "A bottleneck that feels like efficiency", "text": "Tomasz says: ‘They could pick up the routine steps. It’s quicker if I just do it.’ The Water planner says she has eight years of planning experience but has never seen how a round is actually worked out."}
        ],
        "diagnoses": [
          {"id": "share", "label": "The decision rests on one person’s unshared method.", "correct": true, "why": "Useful output exists, but access and a coached practice round have not happened. The teams cannot run or question allocation on their own."},
          {"id": "redundant", "label": "The new structure makes Tomasz’s expertise unnecessary.", "correct": false, "why": "The allocations may depend heavily on his judgment. The task is to make it teachable, not to pretend it has no value."},
          {"id": "unqualified", "label": "No product-team planner could learn the method.", "correct": false, "why": "An experienced planner is available. What is missing is access and a real chance to practice, not proven inability."}
        ],
        "actions": [
          {"id": "briefing", "label": "Ask Tomasz for a detailed briefing.", "detail": "Have him explain the allocation logic to all three product teams.", "effects": {"progress": 5, "trust": 2}, "quality": "mixed", "title": "Understanding improves; dependence stays", "outcome": "The teams understand last month’s allocations better. The next round still needs Tomasz, because nobody has worked one out or tested their own understanding.", "lesson": "Explaining a decision is not the same as passing on the ability to make it."},
          {"id": "remove", "label": "Give the next round to the planner straight away.", "detail": "Make independence the rule and ask Tomasz to step back.", "effects": {"progress": 2, "trust": -7}, "quality": "weak", "title": "Independence without the method", "outcome": "The planner guesses at supplier lead times and short-ships Rail Systems. Tomasz sees the shortfall as proof that only he can do it. The test reinforced the bottleneck you meant to remove.", "lesson": "Test independence after giving access and practice, not instead of them."},
          {"id": "files", "label": "Move the rule files to a shared folder.", "detail": "Give the planner the same priority rules and exception list.", "effects": {"progress": 7, "trust": -1}, "quality": "mixed", "title": "Access opens; judgment stays hidden", "outcome": "The planner can read the rules, which is progress. She still cannot tell which exceptions need a judgment call. A coached round is needed before allocation can rely on her.", "lesson": "Files pass on information; practice reveals the judgment the files leave out."},
          {"id": "pair", "label": "Let the planner run a coached round.", "detail": "Have Tomasz talk through the exceptions while the planner works a known week.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The expertise starts to spread", "outcome": "The planner works the round while Tomasz coaches. They write down two unwritten rules, match last month’s result, and agree when to call him in. The next routine round has real cover.", "lesson": "Make the expert a coach, then check the result can be repeated and where it stops."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Tomasz has held back a full handover of allocation to the product teams. The sponsor worries he is protecting his old territory.",
        "evidence": [
          {"id": "work", "label": "Inspect the allocation folder", "icon": "file", "title": "The method is open—and one case fails", "text": "The rules, lead-time notes, and a worked round are shared. The Water planner repeated a standard round correctly. In one practice case she missed a contract clause that reserves 30 percent of a foundry’s output for Spares & Service; Tomasz logged it."},
          {"id": "timeline", "label": "Check the coverage record", "icon": "clock", "title": "A staged handover is underway", "text": "Two coached rounds took place last week. Tomasz proposed one more paired round on contract-clause cases, then a handover of routine rounds on Friday. The open issue has an owner and a specific check."},
          {"id": "conversation", "label": "Ask about a second planner", "icon": "chat", "title": "The learner can name the gap", "text": "The planner says: ‘I can run an ordinary week. I can’t yet spot when a supply contract overrides the priority rules. Tomasz is going through those with me on Thursday.’ Both want routine rounds handed over."}
        ],
        "diagnoses": [
          {"id": "gatekeep", "label": "Tomasz is keeping the method from qualified planners.", "correct": false, "why": "The rules are shared and a planner has repeated a round. A specific, logged exception explains the remaining limit, not denied access."},
          {"id": "boundary", "label": "Routine allocation is transferring; contract cases need checking.", "correct": true, "why": "Standard rounds work and the failed case is documented. The next learning step is bounded and already has an owner."},
          {"id": "centralize", "label": "One missed clause means allocation must stay central.", "correct": false, "why": "Routine rounds have been reproduced. The miss calls for a boundary and an escalation rule, not reversing the whole handover."}
        ],
        "actions": [
          {"id": "release", "label": "Hand allocation to all three teams this week.", "detail": "Let wider use surface any remaining problems quickly.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A known gap spreads with the method", "outcome": "Two teams claim the reserved foundry output for their own orders, and Spares & Service misses a contracted delivery. The logged warning was lost in the rush to hand over.", "lesson": "Wider sharing does not help if the known limits are not taught and checked."},
          {"id": "keep", "label": "Keep every round with Tomasz until it is flawless.", "detail": "Avoid any chance of a contract clause being missed.", "effects": {"progress": 3, "trust": 0}, "quality": "mixed", "title": "Caution becomes permanent dependence", "outcome": "The contract risk stays contained, but the planner stops practicing routine rounds she can already run. One exception turns into a blanket restriction.", "lesson": "Do not let one exception become a reason to withhold all independent practice."},
          {"id": "bounded", "label": "Check the contract cases and hand over routine rounds.", "detail": "Use Thursday’s paired session to write an escalation rule and test it.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "Independence with an honest boundary", "outcome": "The pair writes down which supply contracts need expert review. The planner runs Friday’s routine round and correctly flags a reserved-output case. Tomasz’s knowledge becomes a guardrail the teams can use, not a queue they wait in.", "lesson": "Hand over the routine work and teach exactly when to stop and ask."},
          {"id": "record", "label": "Record Tomasz explaining the contract clauses.", "detail": "Give planners a reference to watch before running a round.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "A good reference needs a practice test", "outcome": "The recording explains the clause clearly. You still do not know whether a planner would spot it in a fresh week. A short applied check would finish the handover.", "lesson": "Watching an explanation is weaker evidence of learning than applying it."}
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
    "pattern": "Enthusiastic expansion",
    "opening": "“The energy is fantastic. We’ve mapped out a whole transformation program around the new team.”",
    "mission": "Get one spares order through the new team, end to end.",
    "takeaway": "Separate optional ambition from a necessary fix. Run the first useful test, or make the smallest evidence-backed change that lets it work.",
    "transferQuestion": "A new graduate academy keeps adding modules before its first cohort. When is adding one more justified before launch?",
    "transferOptions": [
      {"label": "When a senior leader says it would make the academy more strategic.", "correct": false, "why": "Strategic appeal alone does not show the module is needed for the first cohort to learn the basics."},
      {"label": "When evidence shows the first cohort cannot do the core job without it, and the addition is small.", "correct": true, "why": "That is a bounded correction to make the first run work, not growth because more seems better."},
      {"label": "Never; the first design must stay fixed whatever happens.", "correct": false, "why": "A rigid plan can protect a first run that evidence has already shown will not work."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The agreed first step was one spares order run end to end by the new team. The latest plan has nine workstreams.",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The first order is ready to run", "text": "The team has mapped a spares order from enquiry to dispatch on one page. A dispatcher reviewed the route and marked it workable. The newest board adds a culture program, a work-management tool, and a maturity index; none is needed for the order."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "Every new idea moves the first order", "text": "The first live order was rescheduled twice to fit new workstreams. Each workstream has its own launch date and sponsors. No order has gone through the new team, and nobody has decided to stop learning from the original test."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "Success keeps sitting one launch away", "text": "Carla says: ‘The team could run an order tomorrow. But if we launch the full program first, the story for the board is far stronger.’ The dispatcher still wants to ship a real order through the new route tomorrow."}
        ],
        "diagnoses": [
          {"id": "necessary", "label": "The new team cannot run an order without the extra workstreams.", "correct": false, "why": "The dispatcher has checked the route, and none of the additions is a prerequisite for the first order."},
          {"id": "unclear", "label": "The new model has no workable route for spares orders.", "correct": false, "why": "A one-page route and a willing dispatcher already exist. The problem is postponing the test for optional additions."},
          {"id": "expansion", "label": "Optional workstreams keep displacing the first real test.", "correct": true, "why": "The first order could run now, but each new possibility pushes it further out."}
        ],
        "actions": [
          {"id": "first", "label": "Run tomorrow’s order through the new team.", "detail": "Park the workstreams and let the first order earn the next step.", "effects": {"progress": 17, "trust": 5}, "quality": "strong", "title": "One order goes out the new way", "outcome": "The order ships a day faster than the old route and reveals one missing handoff at the warehouse. Carla now has evidence for the next improvement instead of nine untested launches. The other ideas stay on a visible list.", "lesson": "Let real work decide which expansion deserves attention next."},
          {"id": "vision", "label": "Help Carla make the program compelling.", "detail": "Turn the nine workstreams into a phased board proposal.", "effects": {"progress": 4, "trust": 2}, "quality": "mixed", "title": "A sharper proposal, still no order", "outcome": "The proposal draws interest and may secure future funding. Orders still go the old way, and the plan still rests on assumptions a single order could test.", "lesson": "A roadmap can organize ambition; it cannot replace evidence from real work."},
          {"id": "freeze", "label": "Freeze all changes until the first order ships.", "detail": "Make the original one-order scope a strict rule.", "effects": {"progress": 8, "trust": -3}, "quality": "mixed", "title": "Movement returns, feedback feels unwelcome", "outcome": "The order runs, but Carla holds back the dispatcher’s fair point about the warehouse handoff. A firm first scope helped; a blanket freeze made learning harder than it needed to be.", "lesson": "Protect the first test without treating every evidence-backed adjustment as scope creep."},
          {"id": "all", "label": "Move the start date to fit the full program.", "detail": "Keep every workstream so the launch makes a bigger impression.", "effects": {"progress": 1, "trust": -4}, "quality": "weak", "title": "The launch grows; the learning waits", "outcome": "New dependencies appear and the first order slips again. The team looks busy, but the dispatcher still cannot point to a single order that moved differently.", "lesson": "More planned change is not the same as more delivered change."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Carla wants one change before the first order runs: an order clerk working inside the new team.",
        "evidence": [
          {"id": "work", "label": "Open the program board", "icon": "file", "title": "The dry run stalls at the first step", "text": "Yesterday’s dry run stalled on all four test orders at order entry. The clerks who enter orders still report to central Customer Service; their transfer to Spares & Service is unresolved. The proposed change is one seconded clerk, not a new workstream."},
          {"id": "timeline", "label": "Read the plan changes", "icon": "clock", "title": "One change, one bounded test", "text": "Carla logged the failed dry run, dropped two optional workstreams, and requested a one-week secondment of one clerk. Customer Service has agreed in principle; the owner and acceptance check are named, and the wider program is deferred."},
          {"id": "conversation", "label": "Ask Carla what must happen first", "icon": "chat", "title": "The dispatcher can explain why it matters", "text": "The dispatcher says: ‘If nobody in the team can enter an order, nothing ever reaches me to ship.’ Carla proposes rerunning only the four stalled orders with the seconded clerk before deciding anything else."}
        ],
        "diagnoses": [
          {"id": "correction", "label": "A bounded staffing change is needed for the first test to work.", "correct": true, "why": "A real dry run found a specific gap. The proposed change addresses it directly, with an owner and a finite check."},
          {"id": "expansion", "label": "Carla is adding workstreams to avoid going live.", "correct": false, "why": "The evidence shows one needed role and a deliberately small test. Optional workstreams were removed, not multiplied."},
          {"id": "failure", "label": "The stalled dry run proves product teams cannot work.", "correct": false, "why": "The stall points to one missing role. A bounded test can show whether supplying it fixes the route."}
        ],
        "actions": [
          {"id": "original", "label": "Insist the first order runs without the clerk.", "detail": "Protect the agreed scope and sort out staffing after launch.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "A launch that stalls where expected", "outcome": "The order sits at entry for three days until someone in Customer Service notices it. The team learns that keeping to the plan matters more to you than whether the route works.", "lesson": "Do not protect the plan at the expense of the purpose it was meant to serve."},
          {"id": "transfer", "label": "Launch a full headcount-transfer program.", "detail": "Use this finding to move every misplaced role across all product teams.", "effects": {"progress": 4, "trust": 0}, "quality": "mixed", "title": "A real issue grows faster than the evidence", "outcome": "A wider transfer may well be needed. It also postpones the small test that would show whether one clerk is enough to make this route work.", "lesson": "A real constraint can justify a narrow change without justifying a much larger project."},
          {"id": "test", "label": "Rerun the four stalled orders with one seconded clerk.", "detail": "Keep the one-week limit and use those four orders as the acceptance check.", "effects": {"progress": 16, "trust": 6}, "quality": "strong", "title": "The change earns its place", "outcome": "All four orders reach dispatch within two days. The dispatcher then ships a fresh order and notes what still needs a decision about permanent headcount. You changed the plan in response to evidence and kept the test bounded.", "lesson": "An evidence-backed change of scope needs a specific question and a stopping point."},
          {"id": "manual", "label": "Have the dispatcher enter the orders too.", "detail": "Keep the current team and note where the extra work falls.", "effects": {"progress": 7, "trust": 1}, "quality": "mixed", "title": "A usable workaround with a visible cost", "outcome": "Orders move, but the dispatcher spends a morning a day on order entry instead of shipping. It is a reasonable bridge, provided you measure that load and keep the clerk question owned.", "lesson": "Judge a workaround by the work it saves after counting the work it adds."}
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
    "pattern": "Ceremonial adoption",
    "opening": "“The new team rhythm is well established. Stand-up attendance is excellent.”",
    "mission": "Run one real customer quote through the new team.",
    "takeaway": "Ceremony metrics describe ceremonies. Follow one real piece of work to see what changed, what effort it hid, and where the old route still runs.",
    "transferQuestion": "A new shared-services centre reports high ticket numbers and glowing feedback. What is the strongest next evidence that the change is working?",
    "transferOptions": [
      {"label": "A higher share of staff logging tickets with the centre each week.", "correct": false, "why": "More tickets may mean more value, more rework, or a target. The number cannot tell them apart."},
      {"label": "A before-and-after comparison of one request, including rework and quality.", "correct": true, "why": "That shows whether the whole piece of work improved, not just that the new channel was used."},
      {"label": "A quote from the centre’s most enthusiastic customer.", "correct": false, "why": "A testimonial is a lead worth following, but the work itself is stronger evidence."}
    ],
    "variants": [
      {
        "kind": "pattern",
        "brief": "The steering deck shows Rail Systems as “embedded.” Priya’s team has not yet shown a real quote produced by the new team.",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "The showcase never reached a real customer", "text": "The quote shown at the launch event was a walkthrough with a made-up customer. The last three real Rail quotes went through the old central pricing desk, as before the reorganization. Nobody can name a live quote the new team handled."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Attendance is what gets counted", "text": "The ‘embedded’ score counts stand-ups held and people mapped to the team in the HR system. A Thursday reminder asks everyone to log attendance. Quotes and turnaround are not recorded; the slide calls the score ‘new model live.’"},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "Present at stand-up; old route for the work", "text": "A sales engineer says: ‘I go to the stand-up every day. Then I send quotes to the old pricing desk, because I’m not sure who in the team can sign a price. I’d try one through the team if someone sat in with me.’"}
        ],
        "diagnoses": [
          {"id": "proof", "label": "Stand-up attendance proves the new model is working.", "correct": false, "why": "The score counts meetings and mapping, not work done differently. Real quotes still follow the old route."},
          {"id": "failure", "label": "Product teams have been shown not to work for sales.", "correct": false, "why": "No real quote has been tried through the team with support. The evidence shows a measurement and learning gap, not a failed model."},
          {"id": "ceremony", "label": "New rituals are being mistaken for a new way of working.", "correct": true, "why": "Stand-ups and a showcase walkthrough are reported as embedding, while live quotes still take the old path."}
        ],
        "actions": [
          {"id": "trace", "label": "Follow one live quote from enquiry to customer.", "detail": "Include pricing checks, turnaround, and a reviewer’s view of quality.", "effects": {"progress": 16, "trust": 5}, "quality": "strong", "title": "The score gets an honest companion", "outcome": "The sales engineer runs a real quote through the team with Priya sitting in. You see where it is faster and where the pricing sign-off still loops back to the old desk. Priya reports one observed quote and its limits beside the attendance score.", "lesson": "Follow a real piece of work and its quality before claiming the change has landed."},
          {"id": "target", "label": "Raise the stand-up attendance target.", "detail": "Build the habit before judging what it does for quoting.", "effects": {"progress": 1, "trust": -5}, "quality": "weak", "title": "The score improves on request", "outcome": "Attendance reaches 100 percent by Thursday. Quotes still go to the old pricing desk, and the team learns that being seen at the stand-up is what counts.", "lesson": "A target can raise the measured behavior without changing the work."},
          {"id": "survey", "label": "Survey the team about the new model.", "detail": "Ask what helps and what stops them using the new route.", "effects": {"progress": 6, "trust": 2}, "quality": "mixed", "title": "Good leads, not yet an outcome", "outcome": "The survey surfaces confusion about who signs prices and ideas for the stand-up. It helps pick a quote to follow, but it still does not show the time, quality, or checking a real quote needs.", "lesson": "Self-report can guide an investigation; it should not be the whole investigation."},
          {"id": "revert", "label": "Return Rail quoting to the central desk.", "detail": "Accept that the work has not moved and stop counting stand-ups.", "effects": {"progress": 3, "trust": -3}, "quality": "mixed", "title": "You end a false claim and an untested chance", "outcome": "The misleading ‘live’ label goes. So does the chance to test a real quote with a willing sales engineer. A small, supported trial would have given a better basis for that decision.", "lesson": "Distinguish a lack of evidence from evidence that the approach cannot work."}
        ]
      },
      {
        "kind": "constraint",
        "brief": "Priya’s embedding score is the lowest of the six teams. The sponsor wants every Rail seller in the new stand-ups each week.",
        "evidence": [
          {"id": "work", "label": "Inspect a customer quote", "icon": "file", "title": "A small trial with real quotes", "text": "Two sales engineers show real standard-spares quotes the team produced, next to earlier versions from the central desk. A pricing reviewer judged them equal in quality. Turnaround fell from six days to three, including the margin check, which caught one error."},
          {"id": "timeline", "label": "Read the embedding metric notes", "icon": "clock", "title": "Low reach was a deliberate boundary", "text": "The trial was limited to two sales engineers and one quote type. Priya’s notes say two good quotes do not prove the model works for tenders. A third quote with a new sales engineer is booked to see whether the result repeats."},
          {"id": "conversation", "label": "Talk with a sales engineer", "icon": "chat", "title": "Useful, conditional, and candid", "text": "The sales engineer says: ‘It’s faster for standard quotes, once pricing has checked the margin. Big tenders still need the bid team. We want someone else to try it before we move the whole team’s routine.’"}
        ],
        "diagnoses": [
          {"id": "low", "label": "The low score shows the team is resisting the new model.", "correct": false, "why": "Reach was deliberately limited, and the team can show real work done differently. A low score alone does not show resistance."},
          {"id": "early", "label": "There is promising evidence from real work, still narrow in scope.", "correct": true, "why": "Before-and-after quotes with checking-inclusive times support a bounded positive result. The small sample still needs repeating."},
          {"id": "scaled", "label": "Two good quotes prove every Rail quote should move now.", "correct": false, "why": "Two standard quotes do not show the benefit holds for other people, customers, or tenders."}
        ],
        "actions": [
          {"id": "mandate", "label": "Require every Rail seller to quote through the team.", "detail": "Scale the promising result and make attendance easy to track.", "effects": {"progress": 2, "trust": -6}, "quality": "weak", "title": "Reach outruns what you have learned", "outcome": "Sellers push tenders through a route built for standard quotes. Some wait longer than before for margin checks. The original bounded success is buried under a rule that ran ahead of the evidence.", "lesson": "Do not turn a narrow result into a broad requirement without testing whether it transfers."},
          {"id": "story", "label": "Celebrate the two successful quotes.", "detail": "Share the examples and invite other sellers to volunteer.", "effects": {"progress": 7, "trust": 2}, "quality": "mixed", "title": "Interest grows; the next test needs an owner", "outcome": "The examples spark curiosity. Some colleagues assume tenders will be faster too, which Priya never claimed. The next step still needs a named person, quote, and check.", "lesson": "Share early wins together with their limits and a concrete next test."},
          {"id": "replicate", "label": "Repeat the quote with a new sales engineer.", "detail": "Keep quality and total turnaround in the check, and report the limits openly.", "effects": {"progress": 17, "trust": 6}, "quality": "strong", "title": "The result becomes more transferable", "outcome": "A new sales engineer completes the third quote and hits a step the first two had done from habit. Priya adds it to the team’s guide, keeps the margin check explicit, and gains a firmer basis for widening the trial.", "lesson": "Scale the evidence before you scale the requirement."},
          {"id": "wait", "label": "Wait for a full quarter of data before acting.", "detail": "Avoid drawing conclusions from two quotes.", "effects": {"progress": 3, "trust": 1}, "quality": "mixed", "title": "Sound caution without a learning plan", "outcome": "You rightly avoid overclaiming. Without an owned next test, though, the sample does not grow or become more informative on its own.", "lesson": "Uncertainty is a reason to design the next test, not simply to wait."}
        ]
      }
    ]
  }
];

window.OFFICE_PROLOGUE = {
  "title": "Corporate Sabotage",
  "kicker": "Halden Works · Twelve weeks into the new operating model",
  "brief": "The lift opens onto a familiar floor with new signs on the doors. Phones ring. Printers run. Six leaders promised to run real work through the new product teams. The board meets this afternoon, and reports calling the model “embedded” do not tell you how the work actually flows.",
  "goal": "Walk the floor. Listen to people. Examine the work. Help the new teams make real progress without losing their trust.",
  "endQuestion": "When you return to the boardroom, what will you be able to show?",
  "arrivalLine": "“You wanted to see how the new structure is bedding in? Everyone’s here.”",
  "orientationLine": "Visit the teams in any order. Each update has more than one possible explanation. The papers, dates, and people can help you tell them apart.",
  "learningPromise": "Learn to spot work stuck in the old shape, tell a real constraint from an empty explanation, and choose a response that helps."
};

window.OFFICE_MISSIONS = [
  {
    "id": "yuki",
    "spaceName": "The Rail Systems Office",
    "subtitle": "A charter date on the calendar. A decision table still empty.",
    "ambientLines": [
      "“Is that the final draft or the nearly-final one?”",
      "“I’ve moved the charter workshop again.”",
      "“Who signs off pricing now?”"
    ],
    "firstLine": "“Come in. I was just moving the charter date. It’s nearly finalized—we should close it out shortly.”",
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
    "subtitle": "Two teams, one queue, and work between the boxes.",
    "ambientLines": [
      "“They said the queue was moved across.”",
      "“Whose cost centre is that now?”",
      "“Customers are chasing those credits.”"
    ],
    "firstLine": "“We’re set up on our side. You’ll want Spares & Service for the part we’re still waiting on.”",
    "sensoryBefore": "A pneumatic dispatch capsule travels between two brass stations and returns unopened. A handover folder sits between the desks. Beside it are the transfer record, the returns queue, and a stack of customer credit requests.",
    "sensoryAfter": "The capsule is received and opened. A cleared credit note reaches a supervisor, and the handover folder carries the returns owner’s name. Both stations show the same finished return.",
    "objective": "Follow the handover until a real return is cleared.",
    "unlockLine": "“We’ve done one together. Now we agree what works and who owns the rest.”",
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
      "“Which forum owns this decision now?”"
    ],
    "firstLine": "“Before you take that forward, I’d like the governance forum to look at it once more.”",
    "sensoryBefore": "A green desk lamp lights a delegation packet. The stamp descends, but the final signature line stays empty. A small gate separates the packet from the team’s quoting desk; the approved scope and the latest quote list are on the desk.",
    "sensoryAfter": "A specific delegation scope and its accepted checks are clipped to the packet. The approver signs, and the gate opens only toward the bounded trial on the quoting desk. A separate tray holds any future change in scope.",
    "objective": "Find a responsible route to one team-approved quote.",
    "unlockLine": "“That boundary is clear. The team can approve these, and we know what would need a new decision.”",
    "mixedLine": "“We’ve made some headway. I still need a clear way to call this review complete.”",
    "weakLine": "“I’m uneasy about how this was decided. We need to rebuild a clear agreement.”",
    "lessonVerb": "Define the finish line"
  },
  {
    "id": "tomasz",
    "spaceName": "The Planning Archive",
    "subtitle": "Nine years of method. An empty second chair.",
    "ambientLines": [
      "“Is this an ordinary week or a contract week?”",
      "“I got a different split on that example.”",
      "“Can you show me the step before this one?”"
    ],
    "firstLine": "“Allocation takes specialist judgment. I have it in hand, but tell me what you need to understand.”",
    "sensoryBefore": "One reading lamp lights the planning archive. A closed glass cabinet holds the old Supply Planning method folders, while a second chair faces an unfinished practice sheet. Allocation tables, working rules, and a marked exception can be inspected separately.",
    "sensoryAfter": "A second lamp switches on. The Water planner works a routine allocation at the spare desk, then places a contract-clause card in an expert-review tray. The method stays available after its author leaves the chair.",
    "objective": "Help a planner repeat the work and recognize its limits.",
    "unlockLine": "“Now someone in the teams can run the routine rounds—and knows when to bring me in.”",
    "mixedLine": "“They have more to work with. I’d still like to see them try a fresh week.”",
    "weakLine": "“That didn’t give us a dependable handover. We need to look at what the planner can actually do.”",
    "lessonVerb": "Make expertise transferable"
  },
  {
    "id": "carla",
    "spaceName": "The Dispatch Studio",
    "subtitle": "The program keeps growing. The dispatcher needs an order.",
    "ambientLines": [
      "“There’s another workstream in the margin.”",
      "“Who actually enters the order now?”",
      "“Can I ship one through the new route tomorrow?”"
    ],
    "firstLine": "“Look at what this could become. There’s one more piece I want to talk through before the first order goes.”",
    "sensoryBefore": "Blueprint pages extend across a drafting table, gradually covering a small card marked NEXT TRIAL. A dispatcher’s marked-up order route sits at the edge. A loose staffing tab could be a needed correction or another addition.",
    "sensoryAfter": "A clip holds the trial scope in place. One completed order leaves the drafting table for the dispatch desk. Additional workstreams stay on a separate roll, while the dispatcher’s notes are written beside the finished trial.",
    "objective": "Put one real order through the new team.",
    "unlockLine": "“We’ve run real work through it. Now the next change has to earn its place.”",
    "mixedLine": "“There’s something useful in that. We still need to see what it does for the dispatcher.”",
    "weakLine": "“We’ve made a decision about the program. I’m not sure we’ve shipped anything differently.”",
    "lessonVerb": "Let the test earn expansion"
  },
  {
    "id": "priya",
    "spaceName": "The Account Room",
    "subtitle": "The wall shows ceremonies. The folder holds the quotes.",
    "ambientLines": [
      "“Do you want the embedding score or an actual quote?”",
      "“That margin needed checking.”",
      "“This tender was different from the example.”"
    ],
    "firstLine": "“The team rhythm is really encouraging. I’ve brought the embedding score—and there are quotes here if you want to look.”",
    "sensoryBefore": "A wall display cycles through stand-up attendance totals. Below it, an ordinary folder of customer quotes stays closed beside a stopwatch and a reviewer’s pencil. The eye-catching display and the quieter work tell different parts of the story.",
    "sensoryAfter": "A real quote lies open beside its earlier central-desk version, the margin check, and total turnaround. The wall display makes room for the observed result and its limits. One wrong margin figure stays visibly crossed out.",
    "objective": "Discover what changed in one real customer quote.",
    "unlockLine": "“Now we have work to examine. I’ll report what moved, what still needs checking, and what we don’t know yet.”",
    "mixedLine": "“That gives us a useful lead. I don’t want the story to get ahead of the work.”",
    "weakLine": "“People will notice what we reward here. I’m not sure this tells us whether the work has changed.”",
    "lessonVerb": "Follow the actual work"
  }
];

window.OFFICE_FINALE = {
  "title": "The boardroom is waiting.",
  "kicker": "Your final briefing",
  "brief": "You have heard the updates and seen the work behind the new org chart. Return to the table with evidence, including the constraints you chose to respect and the assumptions you had to revise.",
  "goal": "Explain what now flows through the new teams, what remains uncertain, and the next useful commitment.",
  "endQuestion": "What would you ask to see next week to know the new model is really carrying the work?",
  "outcomes": {
    "strong": {
      "title": "The new structure is carrying real work.",
      "line": "Work has moved through the new teams, and people are still willing to tell you what is hard. Take the concrete results to the boardroom; keep the limits attached."
    },
    "mixed": {
      "title": "Some work moved. Some boxes are still empty.",
      "line": "Your decisions created openings, but a few handovers still need evidence or an owner. A candid account of those gaps is more useful than declaring the model embedded."
    },
    "weak": {
      "title": "The org chart changed more than the work.",
      "line": "Several obstacles remain, and some people are now less willing to raise them. Revisit the decisions where pressure, ceremony, or a bigger program replaced a check of the actual work."
    }
  },
  "reflectionPrompts": [
    "Which piece of evidence changed your first impression?",
    "Where was the right move to remove a real constraint of the new structure?",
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
  "introLines": ["Twelve weeks into the new operating model.", "Six teams. Reassuring updates.", "So why does the work still flow the old way?"],
  "boardLine": "Six teams. One real piece of work. Twelve weeks.",
  "classic": {
    "lede": "Six leaders. One reorganization. Twelve weeks to turn a new org chart into work that actually flows differently.",
    "resume": "Continue your reorganization",
    "briefingVoice": "“Every team has committed to running one piece of real work through the new model each week. The reports say it is embedded. The evidence is harder to find.”",
    "briefingRole": "You’re the operating-model lead. Before the week-twelve review, investigate six teams and choose an intervention for each.",
    "hudLabel": "THE REORGANIZATION",
    "weeks": 12,
    "reviewButton": "Enter the week-twelve review",
    "reviewEyebrow": "WEEK TWELVE · THE BOARDROOM",
    "debriefEyebrow": "THE WEEK-TWELVE DEBRIEF",
    "outcomes": {
      "thriving": {"title": "The new model carries the work.", "summary": "You made changed work visible and kept enough trust for the next step. The new teams have a credible path forward."},
      "fragile": {"title": "Movement. With unfinished handovers.", "summary": "Some work moved into the new teams, but your interventions left gaps or relationship costs. Your case notes show where a different move would help."},
      "stalled": {"title": "New chart. Old work.", "summary": "The reports stayed ahead of the work. Use the case notes to see which assumptions and interventions kept the old route in place."}
    },
    "restart": "Try a different reorganization",
    "restartTitle": "Start another reorganization?"
  }
};
