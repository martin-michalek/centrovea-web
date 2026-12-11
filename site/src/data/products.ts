export interface Product {
  slug: string;
  title: string;
  tagline: string;
  card: string;
  cardNote: string;
  price: string;
  metric: [string, string];
  intro: string;
  when: string[];
  receives: string[];
  typical?: string[];
  process: string[];
  facts: [string, string][];
}

export const products: Product[] = [
  {
    slug: 'delivery-pod',
    title: 'Delivery Pod',
    tagline: 'Releases delivered on schedule, without permanent hiring.',
    card: 'Two to three senior engineers and a CENTROVEA™ lead own a module, a release or a feature stream.',
    cardNote: 'Fixed monthly scope, a price agreed in writing, and full integration into your agile rituals.',
    price: 'Priced individually, per scope and team',
    metric: ['2–3', 'senior engineers + a named lead'],
    intro: 'A CENTROVEA™ delivery pod takes ownership of a defined part of the client’s delivery, such as a module, a feature stream or a release. It works within the client’s team and tools until the work is complete and handed over.',
    when: [
      'The roadmap is ahead of the team’s capacity, and hiring senior engineers takes four to six months.',
      'A client deadline is at risk, and engineers must be productive in the second week, not the third month.',
      'Capacity is needed without adding permanent headcount.',
    ],
    receives: [
      'Two to three senior engineers, each with more than ten years of experience, and a named CENTROVEA™ lead',
      'A written scope, weekly progress reports and a monthly review',
      'Code review, automated tests and documentation to the client’s standards',
      'A clean handover, with architecture notes, runbooks and knowledge transfer',
    ],
    process: ['Capacity call', 'Profiles within 48 hours', 'Start within 10 working days', 'Delivery and handover'],
    facts: [
      ['Price', 'Agreed individually in the proposal, based on the scope of work, the seniority of the engineers required and any involvement of third parties. Most engagements run for 3 to 12 months.'],
      ['Client inputs', 'A contact person, access to repositories and tools, and a prioritised backlog.'],
      ['Risk and exit', 'The engagement starts with a four-week Pilot Pod with a scope and price agreed in advance. It can be ended with five working days’ notice, and the client keeps all work results.'],
    ],
  },
  {
    slug: 'modernisation-sprint',
    title: 'Modernisation Sprint',
    tagline: 'Legacy components rebuilt on a modern stack in 6 to 12 weeks, without stopping operations.',
    card: 'Legacy components are rebuilt on a modern stack in 6 to 12 weeks.',
    cardNote: 'Delivered without stopping daily operations. A fixed price is set after a one-week technical analysis.',
    price: 'Fixed price after the technical analysis',
    metric: ['6–12', 'weeks, fixed scope and price'],
    intro: 'A project with a fixed scope and a fixed price. CENTROVEA™ analyses the legacy component, rebuilds or migrates it, keeps it in operation during the switchover, and hands it over tested and documented.',
    when: [
      'A core module is outdated and poorly documented, and only one person understands it.',
      'A framework, database or operating system is approaching the end of its support.',
      'New features take months because the legacy code slows the whole team down.',
    ],
    receives: [
      'A written scope and a fixed price after a one-week technical analysis',
      'The migrated component, running in the client’s environment',
      'Automated tests and documentation',
      'A switchover plan without unplanned downtime, and a handover session',
    ],
    typical: [
      'Migration from .NET Framework to current .NET, or from older to current Java versions',
      'Splitting a monolith into services or moving it to the cloud',
      'Documentation and automated tests for an undocumented system',
    ],
    process: ['One-week technical analysis', 'Rebuild in increments, with a demonstration every two weeks', 'Parallel operation, switchover and knowledge transfer'],
    facts: [
      ['Price', 'Fixed after the one-week technical analysis, based on the scope of the migration, the seniority of the engineers required and any involvement of third parties. Typical project sizes range from a single component or service, through several related components, to a platform module with integrations.'],
      ['Client inputs', 'Access to the code and a test environment, and a technical contact who knows the business rules.'],
      ['Risk and exit', 'The analysis week is invoiced separately. If the client does not continue, it keeps the analysis and the scope.'],
    ],
  },
  {
    slug: 'senior-engineer-on-demand',
    title: 'Senior Engineer on Demand',
    tagline: 'Targeted senior expertise for a specific gap in the team.',
    card: 'Targeted senior capacity for a specific gap.',
    cardNote: 'Covers architecture, backend, DevOps or test automation. Flexible engagement from 80 hours per month.',
    price: 'Priced individually, per scope and seniority',
    metric: ['80 h', 'per month, minimum'],
    intro: 'An experienced CENTROVEA™ engineer joins the client’s team to close a defined gap in architecture, backend, DevOps or test automation. The engineer works to a CENTROVEA™ scope and reports through CENTROVEA™, so the client receives both expertise and accountability.',
    when: [
      'A key person is leaving, and their knowledge must stay in the organisation.',
      'A skill is needed for two to six months, not permanently.',
      'The team needs a senior engineer to set up CI/CD, test automation or cloud cost control.',
    ],
    receives: [
      'A senior engineer matched to the client’s stack, with a profile approved by the client in advance',
      'A written scope with defined objectives',
      'Monthly reporting from CENTROVEA™, and a replacement if the fit is not right',
      'Documented knowledge transfer before the engagement ends',
    ],
    process: ['Capacity call', 'Profile within 48 hours, with a technical interview on request', 'Start within 10 working days', 'Monthly review'],
    facts: [
      ['Price', 'Agreed individually, based on the scope, the seniority required and the expected volume of work, from 80 hours per month. The minimum term is one month. After that, the notice period is two weeks.'],
      ['Client inputs', 'A team lead as counterpart, access to tools, and the objective of the engagement.'],
      ['Risk and exit', 'If the fit is not right within the first two weeks, CENTROVEA™ replaces the engineer, or the client ends the engagement.'],
    ],
  },
];
