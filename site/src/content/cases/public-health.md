---
line: engineering
order: 5
group: competence
result: "Four of approximately ten national modules in production; response times cut to approximately 200 milliseconds; capacity raised to approximately 1,000 concurrent users"
title: "National public-health digitalisation programme, Central Europe: production platforms built from empty repositories"
tags: ["Greenfield", "Integration"]
meta: "2020 to 2025 · Frontend leadership of a module, and backend engineering of the central integration hub"
sectors: [health]
draftResult: true
---

**Situation:** everyday public-health processes had to move from paper and scattered tools into national production platforms that professionals rely on every working day. The programme was supervised under EU rules and processed health-related personal data under the GDPR. It started from empty repositories and comprised approximately ten modules that had to work together. A central hub had to collect form data from many separate applications and distribute it to other systems, including third-party national data sources whose interfaces were poorly documented and unreliable.

**Engineering competence:** frontend leadership of one module, later responsibility for the module's whole life cycle, and a substantial contribution to the shared component library on which all modules are built. The work covered frontend, backend, database design, CI/CD and analysis with the business side, and included mentoring junior developers. Polling was replaced with server-pushed real-time notifications (Server-Sent Events with capped exponential backoff, behind token authentication), and unit and end-to-end tests became part of every delivery. On the central hub, the source applications were integrated through ActiveMQ and Apache Camel, the services were operated on OpenShift, and application performance monitoring and Gatling load tests were used to find and remove bottlenecks.

**Result:** four of the programme's approximately ten modules, and the shared component library, delivered to production. The platforms became the daily working tool of hundreds of public-health professionals across the country, and parts of the system are used directly by the public. Empty polling requests were eliminated. Five applications were integrated into the hub. Response times fell from several seconds to approximately 200 milliseconds, and the hub was scaled from bottlenecks above 100 concurrent users to approximately 1,000 concurrent users. Test coverage was held at approximately 80 percent, with no open critical or blocker issues in static code analysis.
