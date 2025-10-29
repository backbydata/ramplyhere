export type ScoreOption = {
  label: string;
  points: number;
};

export type IndustryQuestion = {
  id: string;
  prompt: string;
  options: ScoreOption[];
  recommendation: string;
};

export type Industry = {
  id: string;
  name: string;
  icon: string;
  popular?: boolean;
  questions: IndustryQuestion[];
};

const options = (items: [string, number][]): ScoreOption[] => items.map(([label, points]) => ({ label, points }));

export const industries: Industry[] = [
  {
    id: 'saas',
    name: 'SaaS / Software',
    icon: 'Server',
    popular: true,
    questions: [
      {
        id: 'mrr',
        prompt: 'What is your current monthly recurring revenue (MRR) growth trend?',
        options: options([
          ['Declining or stagnant', 5],
          ['0-5% monthly growth', 10],
          ['6-10% monthly growth', 15],
          ['11%+ monthly growth', 20]
        ]),
        recommendation: 'Implement pipeline reviews and expansion playbooks to unlock faster recurring revenue.'
      },
      {
        id: 'churn',
        prompt: 'What is your customer churn rate?',
        options: options([
          ['10%+ monthly churn', 0],
          ['7-9% monthly churn', 5],
          ['4-6% monthly churn', 15],
          ['0-3% monthly churn', 20]
        ]),
        recommendation: 'Deploy success automations and proactive outreach to stabilize retention.'
      },
      {
        id: 'cacltr',
        prompt: 'How does your customer acquisition cost (CAC) compare to lifetime value (LTV)?',
        options: options([
          ['CAC equals or exceeds LTV', 0],
          ['CAC is 60-80% of LTV', 10],
          ['CAC is 40-59% of LTV', 15],
          ['CAC is under 40% of LTV', 20]
        ]),
        recommendation: 'Clarify acquisition channel performance and double down on the best payback sources.'
      },
      {
        id: 'automation',
        prompt: 'How automated are your onboarding, invoicing, and renewal workflows?',
        options: options([
          ['Manual processes dominate', 0],
          ['Some automation with gaps', 10],
          ['Mostly automated with human checks', 15],
          ['Fully automated with alerts', 20]
        ]),
        recommendation: 'Ramply can map and automate the full revenue lifecycle to remove manual bottlenecks.'
      },
      {
        id: 'support',
        prompt: 'What does your customer support system look like?',
        options: options([
          ['Email inbox only', 0],
          ['Email + basic ticketing', 10],
          ['Multi-channel with SLAs', 15],
          ['Unified support with success automation', 20]
        ]),
        recommendation: 'Invest in omnichannel support playbooks tied to customer health triggers.'
      },
      {
        id: 'analytics',
        prompt: 'How comprehensive are your product and revenue analytics?',
        options: options([
          ['Minimal dashboards', 0],
          ['Basic KPI tracking', 10],
          ['Segmented cohort reporting', 15],
          ['Predictive analytics and alerts', 20]
        ]),
        recommendation: 'Deploy Ramply Insight dashboards to surface revenue and usage signals in real-time.'
      },
      {
        id: 'growth',
        prompt: 'What is your new customer growth rate over the last quarter?',
        options: options([
          ['Negative growth', 0],
          ['0-5% growth', 10],
          ['6-12% growth', 15],
          ['13%+ growth', 20]
        ]),
        recommendation: 'Introduce focused experimentation and campaign automation to accelerate net-new wins.'
      },
      {
        id: 'retention',
        prompt: 'How formalized is your customer retention strategy?',
        options: options([
          ['No documented plan', 0],
          ['Basic check-ins', 10],
          ['Segmented lifecycle programs', 15],
          ['Predictive and personalized retention', 20]
        ]),
        recommendation: 'Build lifecycle playbooks triggered by product health and customer milestones.'
      }
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: 'ShoppingBag',
    popular: true,
    questions: [
      {
        id: 'orders',
        prompt: 'Average number of monthly orders?',
        options: options([
          ['Fewer than 200', 5],
          ['200-499', 10],
          ['500-999', 15],
          ['1,000+', 20]
        ]),
        recommendation: 'Unlock growth by automating promotions and replenishment sequences.'
      },
      {
        id: 'conversion',
        prompt: 'What is your online conversion rate?',
        options: options([
          ['Under 1%', 0],
          ['1-1.9%', 10],
          ['2-2.9%', 15],
          ['3%+', 20]
        ]),
        recommendation: 'Ramply Insight highlights friction points and tests for higher conversions.'
      },
      {
        id: 'cart',
        prompt: 'How do you recover abandoned carts?',
        options: options([
          ['No recovery campaigns', 0],
          ['Manual follow-ups', 5],
          ['Automated email sequences', 15],
          ['Automated, multi-channel recovery', 20]
        ]),
        recommendation: 'Automate SMS and email nudges that respond to intent signals instantly.'
      },
      {
        id: 'inventory',
        prompt: 'Describe your inventory management approach.',
        options: options([
          ['Manual spreadsheets', 0],
          ['Platform with manual updates', 10],
          ['Automated sync with alerts', 15],
          ['Predictive replenishment & automation', 20]
        ]),
        recommendation: 'Connect inventory data to promotional calendars to prevent stockouts.'
      },
      {
        id: 'data',
        prompt: 'How do you leverage customer data?',
        options: options([
          ['Minimal segmentation', 0],
          ['Basic segmentation', 10],
          ['Behavioral segmentation', 15],
          ['Advanced personalization & modeling', 20]
        ]),
        recommendation: 'Create dynamic segments to deliver timely, relevant offers with Ramply Engage.'
      },
      {
        id: 'repeat',
        prompt: 'Repeat purchase rate over the last 6 months?',
        options: options([
          ['Under 15%', 0],
          ['15-24%', 10],
          ['25-39%', 15],
          ['40%+', 20]
        ]),
        recommendation: 'Boost loyalty with targeted win-back flows and membership perks.'
      },
      {
        id: 'fulfillment',
        prompt: 'How automated is your fulfillment process?',
        options: options([
          ['Manual pick-pack', 0],
          ['Partially automated', 10],
          ['Mostly automated with checks', 15],
          ['Fully automated with SLA alerts', 20]
        ]),
        recommendation: 'Integrate warehouse, shipping, and CRM data for proactive updates.'
      },
      {
        id: 'reviews',
        prompt: 'How robust is your review and reputation system?',
        options: options([
          ['Ad-hoc collection', 0],
          ['Email follow-up only', 10],
          ['Automated multi-channel requests', 15],
          ['Automated with sentiment analysis', 20]
        ]),
        recommendation: 'Activate ongoing review capture and respond flows to build trust.'
      }
    ]
  },
  {
    id: 'restaurant',
    name: 'Restaurant / Cafe',
    icon: 'UtensilsCrossed',
    popular: true,
    questions: [
      {
        id: 'daily-customers',
        prompt: 'Average number of daily customers?',
        options: options([
          ['Under 50', 0],
          ['50-99', 10],
          ['100-149', 15],
          ['150+', 20]
        ]),
        recommendation: 'Pair check-in data with local campaigns to increase foot traffic.'
      },
      {
        id: 'turnover',
        prompt: 'Table turnover time during peak hours?',
        options: options([
          ['Over 90 minutes', 0],
          ['60-90 minutes', 10],
          ['45-59 minutes', 15],
          ['Under 45 minutes', 20]
        ]),
        recommendation: 'Use reservations and waitlist data to optimize seating flows.'
      },
      {
        id: 'food-cost',
        prompt: 'Food cost percentage of revenue?',
        options: options([
          ['35%+', 0],
          ['31-34%', 10],
          ['27-30%', 15],
          ['Below 27%', 20]
        ]),
        recommendation: 'Automate supplier tracking and waste analysis to protect margins.'
      },
      {
        id: 'reservations',
        prompt: 'How do you manage reservations?',
        options: options([
          ['Walk-in only', 0],
          ['Phone reservations', 5],
          ['Online booking system', 15],
          ['Integrated reservations with reminders', 20]
        ]),
        recommendation: 'Centralize reservations with automated confirmations and pacing rules.'
      },
      {
        id: 'loyalty',
        prompt: 'Do you have a loyalty or rewards program?',
        options: options([
          ['No loyalty program', 0],
          ['Stamp card or manual tracking', 5],
          ['Digital loyalty program', 15],
          ['Personalized loyalty with offers', 20]
        ]),
        recommendation: 'Launch Ramply Engage rewards with tiered offers and automated follow-ups.'
      },
      {
        id: 'online-orders',
        prompt: 'Percentage of orders placed online?',
        options: options([
          ['Under 10%', 5],
          ['10-29%', 10],
          ['30-49%', 15],
          ['50%+', 20]
        ]),
        recommendation: 'Scale online ordering with upsell flows and aggregated delivery insights.'
      },
      {
        id: 'waste',
        prompt: 'How do you track food waste?',
        options: options([
          ['No tracking', 0],
          ['Manual logging', 10],
          ['Digital tracking weekly', 15],
          ['Automated tracking with alerts', 20]
        ]),
        recommendation: 'Combine sales and waste data to adjust purchasing intelligently.'
      },
      {
        id: 'feedback',
        prompt: 'How frequently do you collect guest feedback?',
        options: options([
          ['Rarely', 0],
          ['Occasional surveys', 10],
          ['Post-visit automations', 15],
          ['Always-on feedback loops', 20]
        ]),
        recommendation: 'Trigger satisfaction surveys tied to visit cadence to uncover opportunities.'
      }
    ]
  },
  {
    id: 'retail',
    name: 'Retail Store',
    icon: 'Store',
    popular: true,
    questions: [
      {
        id: 'foot-traffic',
        prompt: 'Average weekly foot traffic?',
        options: options([
          ['Under 500 visitors', 0],
          ['500-999 visitors', 10],
          ['1,000-1,999 visitors', 15],
          ['2,000+ visitors', 20]
        ]),
        recommendation: 'Combine loyalty and traffic sensors to increase visit frequency.'
      },
      {
        id: 'conversion',
        prompt: 'In-store conversion rate?',
        options: options([
          ['Under 15%', 0],
          ['15-24%', 10],
          ['25-34%', 15],
          ['35%+', 20]
        ]),
        recommendation: 'Empower associates with clienteling workflows triggered by customer profiles.'
      },
      {
        id: 'pos',
        prompt: 'How integrated is your POS with CRM and inventory?',
        options: options([
          ['Standalone POS', 0],
          ['POS + manual exports', 10],
          ['Integrated POS with CRM sync', 15],
          ['Fully automated unified commerce', 20]
        ]),
        recommendation: 'Ramply Sense unifies POS and customer data for smarter campaigns.'
      },
      {
        id: 'staff',
        prompt: 'Staff scheduling and productivity visibility?',
        options: options([
          ['Manual scheduling', 0],
          ['Scheduling software only', 10],
          ['Scheduling + sales data', 15],
          ['Dynamic staffing with automation', 20]
        ]),
        recommendation: 'Use performance dashboards to adjust staffing in real time.'
      },
      {
        id: 'loyalty',
        prompt: 'How strong is your loyalty program?',
        options: options([
          ['No loyalty program', 0],
          ['Basic email club', 10],
          ['Points-based loyalty', 15],
          ['Personalized omnichannel loyalty', 20]
        ]),
        recommendation: 'Launch dynamic offers tied to customer lifecycle moments.'
      },
      {
        id: 'insights',
        prompt: 'How often do you review product performance insights?',
        options: options([
          ['Quarterly', 5],
          ['Monthly', 10],
          ['Bi-weekly', 15],
          ['Weekly or daily', 20]
        ]),
        recommendation: 'Ramply Insight surfaces actionable merchandising trends.'
      },
      {
        id: 'omni',
        prompt: 'Omnichannel readiness?',
        options: options([
          ['Stores only', 0],
          ['Online store with manual sync', 10],
          ['Integrated online + in-store data', 15],
          ['Unified experience with automation', 20]
        ]),
        recommendation: 'Enable BOPIS, curbside, and unified engagement sequences.'
      },
      {
        id: 'training',
        prompt: 'Associate training cadence?',
        options: options([
          ['No standard training', 0],
          ['Onboarding only', 10],
          ['Quarterly refreshers', 15],
          ['Continuous micro-training', 20]
        ]),
        recommendation: 'Automate training nudges based on sales and product releases.'
      }
    ]
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: 'Factory',
    popular: true,
    questions: [
      {
        id: 'client-count',
        prompt: 'Active monthly clients or accounts?',
        options: options([
          ['0-2 clients', 5],
          ['3-5 clients', 15],
          ['6-7 clients', 20],
          ['8-15+ clients', 20]
        ]),
        recommendation: 'Ramply streamlines key account planning for complex B2B cycles.'
      },
      {
        id: 'deal-value',
        prompt: 'Average deal or contract value?',
        options: options([
          ['Under $10k', 0],
          ['$10k-$24k', 10],
          ['$25k-$49k', 15],
          ['$50k+', 20]
        ]),
        recommendation: 'Map value ladders and renewals to expand each account intelligently.'
      },
      {
        id: 'production-tracking',
        prompt: 'Production tracking sophistication?',
        options: options([
          ['Manual whiteboards/spreadsheets', 0],
          ['Software without integrations', 10],
          ['Integrated production dashboards', 15],
          ['Automated production + quality alerts', 20]
        ]),
        recommendation: 'Implement connected floor analytics with downtime alerts.'
      },
      {
        id: 'quality',
        prompt: 'Quality control process maturity?',
        options: options([
          ['Reactive inspections only', 0],
          ['Scheduled QC checks', 10],
          ['Digital QC with reporting', 15],
          ['Predictive QC with automation', 20]
        ]),
        recommendation: 'Centralize quality tracking with exception workflows and dashboards.'
      },
      {
        id: 'supply-chain',
        prompt: 'Supply chain visibility?',
        options: options([
          ['Limited supplier data', 0],
          ['Supplier portals, manual follow-up', 10],
          ['Integrated supplier dashboards', 15],
          ['Full visibility with risk alerts', 20]
        ]),
        recommendation: 'Use automation to anticipate disruptions and balance capacity.'
      },
      {
        id: 'downtime',
        prompt: 'Average production downtime percentage?',
        options: options([
          ['Over 12%', 0],
          ['8-12%', 10],
          ['4-7%', 15],
          ['0-3%', 20]
        ]),
        recommendation: 'Deploy sensor monitoring and maintenance workflows to minimize downtime.'
      },
      {
        id: 'communication',
        prompt: 'Client communication cadence?',
        options: options([
          ['Ad-hoc communication', 0],
          ['Monthly check-ins', 10],
          ['Bi-weekly structured updates', 15],
          ['Weekly strategic reviews', 20]
        ]),
        recommendation: 'Automate executive dashboards and account touchpoints to stay proactive.'
      },
      {
        id: 'capacity',
        prompt: 'Capacity planning confidence?',
        options: options([
          ['Reactive scheduling', 0],
          ['Quarterly capacity reviews', 10],
          ['Monthly scenario planning', 15],
          ['Predictive planning with alerts', 20]
        ]),
        recommendation: 'Align sales, production, and finance around a unified planning model.'
      }
    ]
  },
  {
    id: 'consulting',
    name: 'Consulting / Agency',
    icon: 'Briefcase',
    questions: [
      {
        id: 'pipeline',
        prompt: 'How healthy is your 90-day pipeline coverage?',
        options: options([
          ['Less than 0.5x bookings', 0],
          ['0.5-0.9x bookings', 10],
          ['1-1.4x bookings', 15],
          ['1.5x+ bookings', 20]
        ]),
        recommendation: 'Automate proposal follow-ups and referral programs for steady pipeline.'
      },
      {
        id: 'billable',
        prompt: 'Current billable utilization?',
        options: options([
          ['Under 60%', 0],
          ['60-69%', 10],
          ['70-79%', 15],
          ['80%+', 20]
        ]),
        recommendation: 'Improve resource forecasting and project visibility with Ramply Insight.'
      },
      {
        id: 'retainers',
        prompt: 'Share of revenue from recurring retainers?',
        options: options([
          ['Under 20%', 5],
          ['20-39%', 10],
          ['40-59%', 15],
          ['60%+', 20]
        ]),
        recommendation: 'Develop packaged offers and onboarding automation to scale retainers.'
      },
      {
        id: 'project-tracking',
        prompt: 'Project tracking sophistication?',
        options: options([
          ['Manual updates', 0],
          ['Project tool without dashboards', 10],
          ['Dashboards with financial insights', 15],
          ['Integrated delivery + client dashboards', 20]
        ]),
        recommendation: 'Connect delivery tools to automated client reporting and invoicing.'
      },
      {
        id: 'nps',
        prompt: 'Client satisfaction measurement?',
        options: options([
          ['No measurement', 0],
          ['Annual survey', 10],
          ['Quarterly NPS tracking', 15],
          ['Always-on sentiment tracking', 20]
        ]),
        recommendation: 'Automate pulse surveys at key milestones to drive expansion.'
      },
      {
        id: 'referrals',
        prompt: 'How structured is your referral program?',
        options: options([
          ['No program', 0],
          ['Informal asks', 10],
          ['Documented referral workflow', 15],
          ['Automated referral engine', 20]
        ]),
        recommendation: 'Implement multi-channel referral campaigns tied to client wins.'
      },
      {
        id: 'bench',
        prompt: 'Bench management and forecasting?',
        options: options([
          ['No bench insights', 0],
          ['Manual spreadsheets', 10],
          ['Resource dashboard', 15],
          ['Predictive staffing analytics', 20]
        ]),
        recommendation: 'Ramply Insight highlights capacity risks before they surface.'
      },
      {
        id: 'automation',
        prompt: 'Automation across proposals, onboarding, and reporting?',
        options: options([
          ['Mostly manual', 0],
          ['Single area automated', 10],
          ['Multiple stages automated', 15],
          ['End-to-end automation', 20]
        ]),
        recommendation: 'Codify your service lifecycle with Ramply Connect workflows.'
      }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare / Clinic',
    icon: 'Stethoscope',
    questions: [
      {
        id: 'appointments',
        prompt: 'Average appointment fill rate?',
        options: options([
          ['Under 70%', 0],
          ['70-79%', 10],
          ['80-89%', 15],
          ['90%+', 20]
        ]),
        recommendation: 'Automate reminders and waitlists to boost utilization.'
      },
      {
        id: 'no-shows',
        prompt: 'No-show rate?',
        options: options([
          ['Over 12%', 0],
          ['8-12%', 10],
          ['4-7%', 15],
          ['0-3%', 20]
        ]),
        recommendation: 'Deploy two-way SMS and digital check-ins to cut no-shows.'
      },
      {
        id: 'ehr',
        prompt: 'EHR and patient data usage?',
        options: options([
          ['Paper-based records', 0],
          ['EHR with minimal reporting', 10],
          ['Integrated EHR dashboards', 15],
          ['Predictive health analytics', 20]
        ]),
        recommendation: 'Connect EHR data to automated care plans and follow-ups.'
      },
      {
        id: 'billing',
        prompt: 'Billing and claims processing maturity?',
        options: options([
          ['Manual billing', 0],
          ['Software without automation', 10],
          ['Automated claims with audits', 15],
          ['Real-time revenue cycle automation', 20]
        ]),
        recommendation: 'Accelerate reimbursements with automated billing workflows.'
      },
      {
        id: 'patient-experience',
        prompt: 'Patient experience programs?',
        options: options([
          ['Ad-hoc surveys', 0],
          ['Annual patient survey', 10],
          ['Quarterly feedback loops', 15],
          ['Personalized patient journeys', 20]
        ]),
        recommendation: 'Design automated care journeys that respond to patient needs.'
      },
      {
        id: 'staffing',
        prompt: 'Staffing and capacity planning?',
        options: options([
          ['Reactive scheduling', 0],
          ['Monthly scheduling reviews', 10],
          ['Weekly staffing dashboards', 15],
          ['Predictive staffing models', 20]
        ]),
        recommendation: 'Use predictive analytics to balance provider workloads.'
      },
      {
        id: 'compliance',
        prompt: 'Compliance and documentation readiness?',
        options: options([
          ['Paper files and ad-hoc processes', 0],
          ['Digital files with manual audits', 10],
          ['Automated compliance checklists', 15],
          ['Real-time compliance monitoring', 20]
        ]),
        recommendation: 'Automate audit trails and compliance workflows for peace of mind.'
      },
      {
        id: 'community',
        prompt: 'Community outreach and patient engagement?',
        options: options([
          ['Minimal outreach', 0],
          ['Occasional newsletters', 10],
          ['Monthly content and events', 15],
          ['Always-on personalized outreach', 20]
        ]),
        recommendation: 'Ramply Engage powers consistent communication tailored to patient segments.'
      }
    ]
  },
  {
    id: 'construction',
    name: 'Construction / Trades',
    icon: 'Hammer',
    questions: [
      {
        id: 'backlog',
        prompt: 'Project backlog coverage?',
        options: options([
          ['Less than 2 months', 0],
          ['2-3 months', 10],
          ['4-5 months', 15],
          ['6+ months', 20]
        ]),
        recommendation: 'Automate bid follow-up and forecasting to smooth backlog swings.'
      },
      {
        id: 'change-orders',
        prompt: 'Change order management?',
        options: options([
          ['Manual change tracking', 0],
          ['Digital change logs', 10],
          ['Standardized workflows', 15],
          ['Automated approvals and alerts', 20]
        ]),
        recommendation: 'Digitize change approvals to protect margins and timelines.'
      },
      {
        id: 'field-data',
        prompt: 'Field data capture?',
        options: options([
          ['Paper timesheets', 0],
          ['Mobile forms without integrations', 10],
          ['Connected field reporting', 15],
          ['Real-time field dashboards', 20]
        ]),
        recommendation: 'Ramply Sense unifies on-site data with HQ decisions.'
      },
      {
        id: 'safety',
        prompt: 'Safety program maturity?',
        options: options([
          ['Reactive incident logging', 0],
          ['Basic safety meetings', 10],
          ['Digital safety program', 15],
          ['Predictive safety analytics', 20]
        ]),
        recommendation: 'Automate safety checklists and training nudges per crew.'
      },
      {
        id: 'equipment',
        prompt: 'Equipment utilization tracking?',
        options: options([
          ['No tracking', 0],
          ['Manual logs', 10],
          ['GPS or telematics insights', 15],
          ['Automated utilization with maintenance alerts', 20]
        ]),
        recommendation: 'Connect telematics to maintenance workflows to reduce downtime.'
      },
      {
        id: 'cashflow',
        prompt: 'Cash flow predictability?',
        options: options([
          ['Frequent surprises', 0],
          ['Basic forecasts', 10],
          ['Monthly forecast vs actuals', 15],
          ['Weekly cash dashboards', 20]
        ]),
        recommendation: 'Automate billing triggers and supplier payments based on real progress.'
      },
      {
        id: 'subcontractor',
        prompt: 'Subcontractor coordination?',
        options: options([
          ['Manual calls/emails', 0],
          ['Shared folders', 10],
          ['Project management platform', 15],
          ['Automated workflows + compliance checks', 20]
        ]),
        recommendation: 'Standardize vendor onboarding and compliance automation.'
      },
      {
        id: 'forecast',
        prompt: 'Forecast accuracy for labor and materials?',
        options: options([
          ['High variance', 0],
          ['Occasional variance', 10],
          ['Within 10% of plan', 15],
          ['Within 5% of plan', 20]
        ]),
        recommendation: 'Ramply Insight ties budgets to actuals for real-time decisions.'
      }
    ]
  },
  {
    id: 'education',
    name: 'Education / Training',
    icon: 'GraduationCap',
    questions: [
      {
        id: 'enrollment',
        prompt: 'Enrollment growth year-over-year?',
        options: options([
          ['Declining', 0],
          ['Flat', 10],
          ['Growing 5-9%', 15],
          ['Growing 10%+', 20]
        ]),
        recommendation: 'Automate lead nurturing and community events to drive enrollments.'
      },
      {
        id: 'completion',
        prompt: 'Learner completion rate?',
        options: options([
          ['Under 55%', 0],
          ['55-69%', 10],
          ['70-84%', 15],
          ['85%+', 20]
        ]),
        recommendation: 'Use progress triggers to deploy support resources for students.'
      },
      {
        id: 'platform',
        prompt: 'Learning platform capabilities?',
        options: options([
          ['Offline/manual', 0],
          ['Basic LMS', 10],
          ['LMS + analytics', 15],
          ['Adaptive learning journeys', 20]
        ]),
        recommendation: 'Connect LMS data to engagement and retention automations.'
      },
      {
        id: 'feedback',
        prompt: 'Learner feedback cadence?',
        options: options([
          ['Occasional surveys', 0],
          ['Term-end surveys', 10],
          ['Module-level surveys', 15],
          ['Continuous feedback loops', 20]
        ]),
        recommendation: 'Trigger feedback requests at key milestones to improve curriculum.'
      },
      {
        id: 'career',
        prompt: 'Career or outcome tracking?',
        options: options([
          ['No tracking', 0],
          ['Manual alumni updates', 10],
          ['Quarterly outcome reporting', 15],
          ['Automated alumni success tracking', 20]
        ]),
        recommendation: 'Highlight success stories with automated follow-up campaigns.'
      },
      {
        id: 'community',
        prompt: 'Learner community engagement?',
        options: options([
          ['No community', 0],
          ['Social group only', 10],
          ['Moderated community', 15],
          ['Curated community with events', 20]
        ]),
        recommendation: 'Introduce event automation and peer matching to sustain engagement.'
      },
      {
        id: 'admissions',
        prompt: 'Admissions workflow automation?',
        options: options([
          ['Manual admissions', 0],
          ['CRM with manual steps', 10],
          ['Automated admissions workflows', 15],
          ['AI-assisted admissions journey', 20]
        ]),
        recommendation: 'Ramply Connect automates admissions from inquiry through enrollment.'
      },
      {
        id: 'reporting',
        prompt: 'Reporting and governance?',
        options: options([
          ['Ad-hoc reporting', 0],
          ['Quarterly dashboards', 10],
          ['Monthly dashboards', 15],
          ['Real-time dashboards with alerts', 20]
        ]),
        recommendation: 'Enable real-time dashboards for leadership and program teams.'
      }
    ]
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    icon: 'Building2',
    questions: [
      {
        id: 'inventory',
        prompt: 'Active listings or units managed?',
        options: options([
          ['Under 20', 0],
          ['20-49', 10],
          ['50-99', 15],
          ['100+', 20]
        ]),
        recommendation: 'Automate listing syndication and lead follow-ups for faster closings.'
      },
      {
        id: 'lead-response',
        prompt: 'Lead response time?',
        options: options([
          ['Over 2 hours', 0],
          ['60-120 minutes', 10],
          ['15-59 minutes', 15],
          ['Under 15 minutes', 20]
        ]),
        recommendation: 'Deploy instant routing and nurture sequences when leads engage.'
      },
      {
        id: 'crm',
        prompt: 'CRM and pipeline visibility?',
        options: options([
          ['No CRM', 0],
          ['CRM with manual updates', 10],
          ['Automated CRM dashboards', 15],
          ['Predictive CRM with alerts', 20]
        ]),
        recommendation: 'Ramply Insight consolidates deals, leasing, and service data.'
      },
      {
        id: 'marketing',
        prompt: 'Marketing automation sophistication?',
        options: options([
          ['Manual email blasts', 0],
          ['Segmented newsletters', 10],
          ['Automated nurture journeys', 15],
          ['Personalized omni-channel automation', 20]
        ]),
        recommendation: 'Launch geo-targeted nurture journeys tied to buyer intent.'
      },
      {
        id: 'occupancy',
        prompt: 'Occupancy or close rate vs target?',
        options: options([
          ['Below 70%', 0],
          ['70-79%', 10],
          ['80-89%', 15],
          ['90%+', 20]
        ]),
        recommendation: 'Use predictive dashboards to balance marketing and pricing levers.'
      },
      {
        id: 'resident',
        prompt: 'Resident/tenant engagement program?',
        options: options([
          ['No program', 0],
          ['Occasional updates', 10],
          ['Monthly events & updates', 15],
          ['Personalized engagement with automations', 20]
        ]),
        recommendation: 'Automate resident communication and maintenance follow-ups.'
      },
      {
        id: 'reporting',
        prompt: 'Investor and leadership reporting?',
        options: options([
          ['Ad-hoc spreadsheets', 0],
          ['Monthly reporting packs', 10],
          ['Automated dashboards', 15],
          ['Real-time dashboards & alerts', 20]
        ]),
        recommendation: 'Deliver live dashboards with asset-level and portfolio insights.'
      },
      {
        id: 'service',
        prompt: 'Maintenance/service automation?',
        options: options([
          ['Manual ticketing', 0],
          ['Ticketing software only', 10],
          ['Automated dispatch & notifications', 15],
          ['Predictive maintenance workflows', 20]
        ]),
        recommendation: 'Connect residents, field teams, and vendors via automated workflows.'
      }
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics / Delivery',
    icon: 'Truck',
    questions: [
      {
        id: 'on-time',
        prompt: 'On-time delivery rate?',
        options: options([
          ['Under 80%', 0],
          ['80-89%', 10],
          ['90-95%', 15],
          ['96%+', 20]
        ]),
        recommendation: 'Automate route adjustments and ETA alerts for customers.'
      },
      {
        id: 'visibility',
        prompt: 'Shipment visibility for customers?',
        options: options([
          ['Manual updates', 0],
          ['Tracking links only', 10],
          ['Real-time tracking dashboards', 15],
          ['Predictive tracking with alerts', 20]
        ]),
        recommendation: 'Ramply Sense provides live status updates and exception workflows.'
      },
      {
        id: 'cost-per',
        prompt: 'Cost per delivery trend?',
        options: options([
          ['Increasing with little insight', 0],
          ['Stable but manual tracking', 10],
          ['Automated cost tracking', 15],
          ['Predictive cost optimization', 20]
        ]),
        recommendation: 'Automate cost modeling to improve route and load planning.'
      },
      {
        id: 'fleet',
        prompt: 'Fleet maintenance program?',
        options: options([
          ['Reactive repairs', 0],
          ['Scheduled maintenance', 10],
          ['Telematics-driven maintenance', 15],
          ['Predictive maintenance automation', 20]
        ]),
        recommendation: 'Connect telematics to maintenance and driver workflows.'
      },
      {
        id: 'customer',
        prompt: 'Customer communication cadence?',
        options: options([
          ['Pickup/drop-off notices only', 0],
          ['Manual updates for exceptions', 10],
          ['Automated notifications', 15],
          ['Two-way automated communication', 20]
        ]),
        recommendation: 'Use automation to provide proactive updates and collect feedback.'
      },
      {
        id: 'data',
        prompt: 'Data consolidation across systems?',
        options: options([
          ['Disconnected systems', 0],
          ['Spreadsheets for consolidation', 10],
          ['Data warehouse with dashboards', 15],
          ['Real-time data hub with automation', 20]
        ]),
        recommendation: 'Ramply Insight centralizes fleet, order, and finance data.'
      },
      {
        id: 'safety',
        prompt: 'Driver safety and compliance?',
        options: options([
          ['Reactive training', 0],
          ['Scheduled training only', 10],
          ['Safety dashboards', 15],
          ['Automated safety coaching', 20]
        ]),
        recommendation: 'Automate coaching nudges triggered by telemetry insights.'
      },
      {
        id: 'scalability',
        prompt: 'Scalability of operations?',
        options: options([
          ['Scaling is mostly manual', 0],
          ['Some automation by route/region', 10],
          ['Automated planning with oversight', 15],
          ['Highly automated network planning', 20]
        ]),
        recommendation: 'Build scenario planning dashboards to scale with confidence.'
      }
    ]
  },
  {
    id: 'creative',
    name: 'Creative Agency',
    icon: 'PenTool',
    questions: [
      {
        id: 'campaigns',
        prompt: 'Campaign throughput per quarter?',
        options: options([
          ['Under 5', 0],
          ['5-9', 10],
          ['10-14', 15],
          ['15+', 20]
        ]),
        recommendation: 'Automate briefing, approvals, and production boards to increase throughput.'
      },
      {
        id: 'briefs',
        prompt: 'How standardized are creative briefs?',
        options: options([
          ['Ad-hoc briefs', 0],
          ['Templates without automation', 10],
          ['Automated intake forms', 15],
          ['Dynamic briefs with analytics', 20]
        ]),
        recommendation: 'Ramply Sense captures client inputs and routes work instantly.'
      },
      {
        id: 'feedback',
        prompt: 'Feedback and review process?',
        options: options([
          ['Unstructured feedback', 0],
          ['Email feedback loops', 10],
          ['Collaborative review platform', 15],
          ['Automated review workflows', 20]
        ]),
        recommendation: 'Automate review reminders and asset approvals to speed delivery.'
      },
      {
        id: 'profitability',
        prompt: 'Project profitability tracking?',
        options: options([
          ['No tracking', 0],
          ['Tracked at project end', 10],
          ['Mid-project profitability checks', 15],
          ['Real-time profitability dashboards', 20]
        ]),
        recommendation: 'Use Ramply Insight to monitor margins and resource mix live.'
      },
      {
        id: 'retention',
        prompt: 'Client retention program?',
        options: options([
          ['None', 0],
          ['Occasional check-ins', 10],
          ['Structured retention plan', 15],
          ['Personalized retention automation', 20]
        ]),
        recommendation: 'Build lifecycle programs triggered by campaign milestones.'
      },
      {
        id: 'team',
        prompt: 'Team collaboration tools?',
        options: options([
          ['Email and chat only', 0],
          ['Project tool without automations', 10],
          ['Integrated project hub', 15],
          ['Automated creative operations', 20]
        ]),
        recommendation: 'Centralize collaboration with automated asset routing and approvals.'
      },
      {
        id: 'insights',
        prompt: 'Creative performance insights?',
        options: options([
          ['Shared on request', 0],
          ['Monthly reports', 10],
          ['Bi-weekly dashboards', 15],
          ['Real-time campaign analytics', 20]
        ]),
        recommendation: 'Provide real-time dashboards that quantify creative impact.'
      },
      {
        id: 'innovation',
        prompt: 'Innovation and experimentation?',
        options: options([
          ['Ad-hoc tests', 0],
          ['Quarterly innovation projects', 10],
          ['Monthly experiments', 15],
          ['Always-on experimentation program', 20]
        ]),
        recommendation: 'Build an experimentation backlog with automated reporting.'
      }
    ]
  },
  {
    id: 'fitness',
    name: 'Fitness / Wellness',
    icon: 'HeartPulse',
    questions: [
      {
        id: 'membership',
        prompt: 'Membership growth over last 6 months?',
        options: options([
          ['Declining', 0],
          ['Flat', 10],
          ['Growing 5-9%', 15],
          ['Growing 10%+', 20]
        ]),
        recommendation: 'Automate referral and challenge campaigns to boost sign-ups.'
      },
      {
        id: 'attendance',
        prompt: 'Average attendance vs. capacity?',
        options: options([
          ['Under 50%', 0],
          ['50-69%', 10],
          ['70-84%', 15],
          ['85%+', 20]
        ]),
        recommendation: 'Use class utilization data to optimize schedules and pricing.'
      },
      {
        id: 'retention',
        prompt: 'Member retention rate?',
        options: options([
          ['Under 60%', 0],
          ['60-69%', 10],
          ['70-79%', 15],
          ['80%+', 20]
        ]),
        recommendation: 'Ramply Engage builds personalized retention sequences for members.'
      },
      {
        id: 'sales',
        prompt: 'Sales process automation?',
        options: options([
          ['Manual tours and follow-ups', 0],
          ['CRM without automation', 10],
          ['Automated follow-ups', 15],
          ['Fully automated with personalization', 20]
        ]),
        recommendation: 'Automate trials, nurture flows, and membership upgrades.'
      },
      {
        id: 'experience',
        prompt: 'Member experience personalization?',
        options: options([
          ['One-size-fits-all programs', 0],
          ['Basic personalization', 10],
          ['Segmented programs', 15],
          ['Dynamic personalization based on behavior', 20]
        ]),
        recommendation: 'Leverage data to deliver targeted class and program recommendations.'
      },
      {
        id: 'app',
        prompt: 'Digital app or portal engagement?',
        options: options([
          ['No digital app', 0],
          ['App without tracking', 10],
          ['App with engagement analytics', 15],
          ['App with personalized automation', 20]
        ]),
        recommendation: 'Connect app usage with offers, coaching, and community challenges.'
      },
      {
        id: 'events',
        prompt: 'Community events or challenges cadence?',
        options: options([
          ['None', 0],
          ['Quarterly events', 10],
          ['Monthly events', 15],
          ['Bi-weekly or ongoing challenges', 20]
        ]),
        recommendation: 'Automate challenge enrollment and progress tracking.'
      },
      {
        id: 'upsell',
        prompt: 'Upsell and cross-sell strategy?',
        options: options([
          ['No strategy', 0],
          ['Occasional offers', 10],
          ['Segmented offers', 15],
          ['Automated lifecycle offers', 20]
        ]),
        recommendation: 'Design lifecycle offers for supplements, coaching, and events.'
      }
    ]
  },
  {
    id: 'hospitality',
    name: 'Hotel / Hospitality',
    icon: 'BedDouble',
    questions: [
      {
        id: 'occupancy',
        prompt: 'Average occupancy vs target?',
        options: options([
          ['Below 60%', 0],
          ['60-69%', 10],
          ['70-79%', 15],
          ['80%+', 20]
        ]),
        recommendation: 'Automate revenue management and direct booking offers.'
      },
      {
        id: 'revpar',
        prompt: 'RevPAR trend over last quarter?',
        options: options([
          ['Declining', 0],
          ['Flat', 10],
          ['Growing 3-6%', 15],
          ['Growing 7%+', 20]
        ]),
        recommendation: 'Leverage pricing automation and upsell flows to lift RevPAR.'
      },
      {
        id: 'guest-data',
        prompt: 'Guest data capture and usage?',
        options: options([
          ['Minimal data capture', 0],
          ['Email capture only', 10],
          ['Profiled guests with segments', 15],
          ['360° guest profiles with automation', 20]
        ]),
        recommendation: 'Ramply Sense unifies PMS, POS, and guest engagement signals.'
      },
      {
        id: 'loyalty',
        prompt: 'Guest loyalty initiatives?',
        options: options([
          ['No loyalty program', 0],
          ['Basic email loyalty', 10],
          ['Tiered loyalty program', 15],
          ['Personalized loyalty experiences', 20]
        ]),
        recommendation: 'Launch targeted stay extensions and ancillary revenue campaigns.'
      },
      {
        id: 'operations',
        prompt: 'Operational automation across housekeeping and maintenance?',
        options: options([
          ['Manual communication', 0],
          ['Digital tickets', 10],
          ['Automated assignments', 15],
          ['Predictive automation with alerts', 20]
        ]),
        recommendation: 'Automate task routing and completion tracking for teams.'
      },
      {
        id: 'reviews',
        prompt: 'Review management process?',
        options: options([
          ['Respond ad-hoc', 0],
          ['Respond within 72 hours', 10],
          ['Respond within 24 hours', 15],
          ['Proactive review generation & response', 20]
        ]),
        recommendation: 'Automate post-stay surveys and response workflows to protect reputation.'
      },
      {
        id: 'ancillary',
        prompt: 'Ancillary revenue strategy?',
        options: options([
          ['No ancillary focus', 0],
          ['Occasional offers', 10],
          ['Segmented offers', 15],
          ['Automated dynamic offers', 20]
        ]),
        recommendation: 'Use guest data to trigger relevant upsells before and during stays.'
      },
      {
        id: 'insights',
        prompt: 'Leadership insights cadence?',
        options: options([
          ['Monthly reports only', 10],
          ['Bi-weekly dashboards', 15],
          ['Weekly dashboards with alerts', 20],
          ['Real-time command center', 20]
        ]),
        recommendation: 'Enable real-time dashboards that align revenue, operations, and guest teams.'
      }
    ]
  },
  {
    id: 'salon',
    name: 'Salon / Spa',
    icon: 'Sparkles',
    questions: [
      {
        id: 'bookings',
        prompt: 'Booking fill rate?',
        options: options([
          ['Under 60%', 0],
          ['60-74%', 10],
          ['75-84%', 15],
          ['85%+', 20]
        ]),
        recommendation: 'Automate waitlists and reminders to fill the schedule.'
      },
      {
        id: 'retention',
        prompt: 'Client retention rate?',
        options: options([
          ['Under 45%', 0],
          ['45-59%', 10],
          ['60-74%', 15],
          ['75%+', 20]
        ]),
        recommendation: 'Launch personalized offers and visit cadence programs.'
      },
      {
        id: 'retail-sales',
        prompt: 'Retail product sales as share of revenue?',
        options: options([
          ['Under 10%', 0],
          ['10-19%', 10],
          ['20-29%', 15],
          ['30%+', 20]
        ]),
        recommendation: 'Use automation to recommend products post-appointment.'
      },
      {
        id: 'upsell',
        prompt: 'Service upsell program?',
        options: options([
          ['No upsell program', 0],
          ['Manual suggestions', 10],
          ['Tracked upsell targets', 15],
          ['Automated upsell prompts', 20]
        ]),
        recommendation: 'Integrate data into stylist dashboards to prompt the right offers.'
      },
      {
        id: 'reviews',
        prompt: 'Review capture process?',
        options: options([
          ['Ad-hoc', 0],
          ['Email follow-up', 10],
          ['Automated SMS/email', 15],
          ['Automated with loyalty rewards', 20]
        ]),
        recommendation: 'Automate review requests tied to loyalty incentives.'
      },
      {
        id: 'metrics',
        prompt: 'Visibility into stylist metrics?',
        options: options([
          ['No visibility', 0],
          ['Monthly reporting', 10],
          ['Weekly dashboards', 15],
          ['Real-time dashboards', 20]
        ]),
        recommendation: 'Provide live dashboards to coach stylists on retention and upsell wins.'
      },
      {
        id: 'marketing',
        prompt: 'Marketing automation sophistication?',
        options: options([
          ['Manual social posts', 0],
          ['Email newsletters', 10],
          ['Segmented automation', 15],
          ['Personalized lifecycle automation', 20]
        ]),
        recommendation: 'Ramply Engage nurtures guests with personalized offers and reminders.'
      },
      {
        id: 'gift',
        prompt: 'Gift card or membership program?',
        options: options([
          ['None', 0],
          ['Manual gift cards', 10],
          ['Digital gift cards', 15],
          ['Automated memberships & gift cards', 20]
        ]),
        recommendation: 'Introduce memberships with automated billing and perks.'
      }
    ]
  },
  {
    id: 'it-services',
    name: 'IT Services / Tech',
    icon: 'Cpu',
    questions: [
      {
        id: 'msp',
        prompt: 'Managed services maturity?',
        options: options([
          ['Break-fix focus', 0],
          ['Mix of projects and managed services', 10],
          ['Standardized managed services', 15],
          ['Automation-first managed services', 20]
        ]),
        recommendation: 'Codify service catalog with automated monitoring and incident workflows.'
      },
      {
        id: 'sla',
        prompt: 'SLA adherence rate?',
        options: options([
          ['Under 80%', 0],
          ['80-89%', 10],
          ['90-96%', 15],
          ['97%+', 20]
        ]),
        recommendation: 'Use predictive ticket routing and alerts to stay ahead of SLAs.'
      },
      {
        id: 'ticketing',
        prompt: 'Ticketing and incident management?',
        options: options([
          ['Email or shared inbox', 0],
          ['Ticketing tool without automation', 10],
          ['Automated triage', 15],
          ['Self-healing automations', 20]
        ]),
        recommendation: 'Automate triage, documentation, and escalation pathways.'
      },
      {
        id: 'monitoring',
        prompt: 'Monitoring coverage?',
        options: options([
          ['Limited monitoring', 0],
          ['Monitoring core systems', 10],
          ['Comprehensive monitoring with dashboards', 15],
          ['Monitoring with predictive analytics', 20]
        ]),
        recommendation: 'Ramply Sense consolidates alerts with automated workflows.'
      },
      {
        id: 'documentation',
        prompt: 'Process documentation readiness?',
        options: options([
          ['Minimal documentation', 0],
          ['Documentation in progress', 10],
          ['Updated documentation', 15],
          ['Automated knowledge base', 20]
        ]),
        recommendation: 'Automate documentation updates and technician playbooks.'
      },
      {
        id: 'sales',
        prompt: 'Sales pipeline automation?',
        options: options([
          ['Manual CRM updates', 0],
          ['CRM with reminders', 10],
          ['Automated pipeline', 15],
          ['Revenue operations automation', 20]
        ]),
        recommendation: 'Integrate quoting, onboarding, and project automation for faster wins.'
      },
      {
        id: 'security',
        prompt: 'Security offering maturity?',
        options: options([
          ['Basic antivirus/firewall', 0],
          ['Security stack without automation', 10],
          ['Managed security services', 15],
          ['Security operations automation', 20]
        ]),
        recommendation: 'Expand into managed security with automated response workflows.'
      },
      {
        id: 'reporting',
        prompt: 'Client reporting cadence?',
        options: options([
          ['On request only', 0],
          ['Quarterly reports', 10],
          ['Monthly dashboards', 15],
          ['Real-time dashboards', 20]
        ]),
        recommendation: 'Deliver live dashboards with asset health, tickets, and project status.'
      }
    ]
  }
];
