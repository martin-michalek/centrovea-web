---
line: engineering
order: 1
group: engagement
result: "Selected pages from approximately 10 to 20 seconds to around half a second, while two live production tenants keep trading"
title: "Digital publisher and distributor, Germany: operation and step-by-step modernisation of the distribution platform"
tags: ["Operation and Support", "Modernisation"]
meta: "Ongoing since 2025, senior backend architect and senior full-stack engineer"
sectors: [publishing]
draftResult: true
---

**Situation:** a digital-first publisher and distributor sells ebooks and physical products through the major global online marketplaces, including Amazon and Google. Its platform comprises five applications for inventory, metadata processing (ONIX), multi-channel content delivery and distribution analytics; sales ranks and reports flow back from the marketplaces. The core of the platform is a Java 8 code base that is more than fifteen years old (Spring Boot 1.4, Apache Wicket 6). It serves two live production tenants and many external partner integrations, and it must remain in daily operation while it is modernised. A faulty feed to a marketplace costs sales immediately.

**Scope:** In 2025, CENTROVEA™ took over the publisher's error-prone legacy system. It operates and maintains the system, including bug fixing and daily support, and is redesigning it step by step. <span data-draft="true">CENTROVEA™ evaluated the code base and set the migration strategy: target technologies, migration sequence and the key technical decisions.</span> The user interface is moving from server-rendered Wicket pages to React, and the backend from the legacy Java application to Kotlin services on current Spring Boot. A proxy interface in the legacy application routes calls to the new services, so the platform is migrated page by page without any change in functionality for its users. Scheduled jobs are migrated one at a time: each job receives a written specification, tests derived from that specification and its own screen in the batch-process interface before the old job is switched off.

**Result:** load times of selected pages reduced from approximately 10 to 20 seconds to around half a second. Moving large images and documents out of the database removed approximately 3 to 5 seconds from requests to the main preview page. New features and migrated jobs are delivered continuously to both live production tenants without disruption to the business. The publisher runs its online business without an in-house IT team.
