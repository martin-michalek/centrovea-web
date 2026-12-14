---
line: engineering
order: 3
group: competence
result: "More than 200 undocumented screens rebuilt on a live database; above 500 hidden defects removed; key overviews up to 150 times faster"
title: "Railway company, Central Europe: rebuild of an undocumented core system on a live database"
tags: ["Modernisation"]
meta: "Since 2026, ongoing · Lead architecture and project leadership, team of five"
sectors: [transport]
draftResult: true
---

**Situation:** the company ran its repair and maintenance business on a legacy system built on .NET Framework 4.8, WebForms and Silverlight. The system had over 200 screens, no documentation and no automated tests. Much of its business logic sat in database procedures, and it depended heavily on outdated third-party libraries. The business processes were changing together with the technology, and daily production could not be disturbed.

**Engineering competence:** analysis of all 200+ screens and a written specification of the system, with 20 chapters and over 50 recorded architecture decisions; architecture of the new system on .NET 10 with Blazor, and leadership of its delivery. The modules follow the real workshop processes, with reading and writing of data separated. Business rules were moved out of database procedures into tested application code. The system uses Microsoft libraries only, with its own design system of nearly 100 components, and errors never fail silently. The old and the new system run in parallel on the same live database, so no data migration is needed, and the old system remains available as a fallback at any time. Business rules are verified by comparing both systems in parallel. The new system has a responsive interface in five languages, live workshop monitors, two-factor sign-in and a reliable queue with retries for partner integrations.

**Result:** more than 200 screens migrated, with over a hundred similar screens consolidated into less than 50. Above 500 documented hidden defects of the old system removed; they had distorted prices, work records and access rights for years. Nearly 4,000 automated tests, where the old system had none. Key overviews up to 150 times faster: one of the heaviest queries went from approximately 5 seconds to 0.03 seconds, and the departure-monitor calculation for one order from almost 6 seconds to 1 millisecond, measured on real data with more than 30,000 orders.
