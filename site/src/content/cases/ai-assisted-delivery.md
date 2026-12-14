---
line: engineering
order: 7
group: competence
result: "200 tickets delivered in two days, each backed by a build, tests, documentation and screenshots"
title: "Engineering practice: AI-assisted delivery with verification gates"
tags: ["Applied AI"]
meta: ""
sectors: []
draftResult: true
---

**Situation:** software organisations want to use AI coding agents to deliver faster, but cannot accept changes of unknown quality, and cannot let source code leave the company network.

**Engineering competence:** an orchestration engine that hands AI coding agents one stage of work at a time and does not move on without evidence: a passing build, tests, documentation and screenshots of the running application. In multi-agent code review, a second agent must try to refute every finding before it is reported. Each ticket runs in its own isolated working copy, so that about ten tickets can be processed in parallel, and architecture decisions are kept in a knowledge graph that the agents consult. Deterministic guard rails check every action of an agent: database access is read-only, and migrations, data changes, the completion of pull requests and the closing of tickets remain reserved for people. A private semantic code search runs on local models, so that no sensitive data or company code leaves the network; in one company environment, 1,433 pages of code and documentation were embedded locally without a single failure. Token consumption and cost are measured per ticket, per stage and per model, and reduced from week to week. Every change still passes tests and human review.

**Result:** 200 tickets delivered unattended in two days on one machine, each one analysed individually and backed by a build, tests, documentation and screenshots. The engine is used in daily client delivery.
