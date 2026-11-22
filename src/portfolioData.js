export const profile = {
  name: 'Josh Raja',
  firstName: 'josh',
  email: 'Joshua.Raja.654@gmail.com',
  github: 'https://github.com/joshuaraja1',
  linkedin: 'https://www.linkedin.com/in/joshraja/',
  intro: 'Software engineer in Dallas building and maintaining data pipelines, backend services, and applied AI products.',
  about: 'My consulting work spans financial services, energy, and airline systems inside established engineering teams. I trace production defects, strengthen data quality, test changes, and support releases where retries, incomplete data, schema changes, and reproducible recovery matter.',
  personal: 'I earned a B.S. in Computer Information Systems and Technology from UT Dallas in May 2026. Outside work, I build practical systems across autonomous flight, agentic finance, semantic search, and risk analytics.',
  technologies: ['Python', 'Java', 'Apache Airflow', 'Kafka', 'PostgreSQL', 'Docker'],
  codingProfiles: [
    { name: 'LeetCode', handle: 'Rmalle', url: 'https://leetcode.com/u/Rmalle/' },
    { name: 'HackerRank', handle: 'Joshua_Raja_654', url: 'https://www.hackerrank.com/profile/Joshua_Raja_654' },
  ],
}

export const experience = [
  {
    label: 'Weboni · Finance',
    role: 'Software Engineer · Contract',
    company: 'Weboni · Financial services engagement',
    period: 'JUN 2026 - PRESENT',
    points: [
      'Fix pipeline defects and ship scoped enhancements to a reference-data pipeline serving downstream risk and reporting systems.',
      'Traced a restated partition with valid row counts but NULL key fields to an upstream rename, then added key-field checksum validation to detect content mismatches.',
      'Extended schema-drift failures to identify the affected column and expected type, and added pytest unit and integration coverage across loader and replay components.',
      'Verify releases in DEV and UAT against masked extracts, monitor post-release jobs and consumer errors, and document runbooks for diagnosed failures.',
    ],
  },
  {
    label: 'Weboni · Energy',
    role: 'Software Engineer · Contract',
    company: 'Weboni · Energy engagement',
    period: 'OCT 2025 - MAY 2026',
    points: [
      'Built and maintained ingestion and reporting for an internal platform consolidating site sensor and operational data from multiple upstream systems.',
      'Corrected a dashboard that reported missing readings as zero by tracing an upstream tag-name change and adding per-tag presence checks.',
      'Reconciled duplicate readings, out-of-order timestamps, and inconsistent units before loading, and maintained SQL and Power BI delivery views.',
      'Added pytest regression coverage, repaired scheduled validation in GitHub Actions, and prepared change records with test evidence and rollback notes.',
    ],
  },
  {
    label: 'Weboni · Airline',
    role: 'Software Engineer · Contract',
    company: 'Weboni · Airline engagement',
    period: 'JAN 2025 - SEP 2025',
    points: [
      'Delivered scoped changes to services being separated from a legacy reservations monolith, pairing with senior engineers on booking-state logic.',
      'Prevented duplicate reservations after payment timeouts by adding idempotency-key handling and a regression test for the timeout-and-retry sequence.',
      'Committed booking state and its outbox record in one PostgreSQL transaction before asynchronous Kafka publication and retry.',
      'Built staged end-to-end verification for booking, change, and cancellation flows and comparison tests against legacy responses.',
    ],
  },
  {
    label: 'Renuity',
    role: 'Data Science Intern',
    company: 'Renuity',
    period: 'SEP 2024 - DEC 2024',
    points: [
      'Cleaned and deduplicated lead and appointment data across acquired regional brands whose CRM and call-centre systems used conflicting definitions.',
      'Mapped regional fields into a shared schema and built reusable feature tables for lead-conversion experiments.',
      'Trained scikit-learn baseline classifiers with MLflow tracking, comparing class weighting with SMOTE and tuning for a precise outreach list.',
      'Resolved a reporting discrepancy by pinning consumers to one versioned dataset and built Power BI views for sales and call-centre operations.',
    ],
  },
  {
    label: 'Avis',
    role: 'Software Engineering Intern',
    company: 'Avis Budget Group',
    period: 'MAY 2024 - AUG 2024',
    points: [
      'Shipped scoped booking and self-service pickup changes within a 10-week engineering internship and a structured review process.',
      'Built Playwright end-to-end tests for booking, pickup, and return flows and integrated them into the deployment pipeline.',
      'Traced intermittent mid-booking sign-outs to concurrent session-state writes and added the regression test reproducing the issue.',
      'Prototyped a retrieval-backed policy answer feature and evaluated generated responses against source clauses for unsupported claims.',
    ],
  },
  {
    label: 'UTD Trends',
    role: 'Software Engineer · Part-Time',
    company: 'Nebula Labs · UTD Trends',
    period: 'AUG 2023 - MAY 2024',
    points: [
      'Contributed to an open-source academic planning platform for roughly 10,000 enrolled students through small, reviewed pull requests.',
      'Built professor and course comparison views that joined registrar grade distributions with instructor reviews despite inconsistent identifiers.',
      'Worked on a retrieval assistant over course material, syllabi, and grade data using Chroma and evaluated answers against retrieved passages.',
      'Added schedule-planner conflict handling, containerized database integration tests, regression fixes, and planning documentation.',
    ],
  },
]

export const projects = [
  {
    title: 'Polaris',
    description: 'A fixed-wing autonomy platform for a student-built aircraft, with waypoint, loiter, RTL, and geofence mission logic; MAVLink and ROS 2 telemetry; link-staleness handling; and simulation-driven fault testing.',
    stack: 'PYTHON, C++, ROS 2, MAVLINK, MAVSDK, GAZEBO, FASTAPI',
    github: 'https://github.com/joshuaraja1/Polaris',
    visual: 'polaris',
  },
  {
    title: 'FinanceIQ',
    description: 'A beginner-oriented agentic trading platform that coordinates specialized LangGraph agents, source-attributed market research, deterministic calculation and order tools, contextual retrieval, and a Deepgram voice interface.',
    stack: 'PYTHON, FASTAPI, LANGGRAPH, MCP, NEXT.JS, DEEPGRAM',
    github: 'https://github.com/joshuaraja1/financeiq',
    demo: 'https://financeiq-gilt.vercel.app/demo',
    demoLabel: 'Explore demo',
    visual: 'finance',
  },
  {
    title: 'RideIQ',
    description: 'Semantic vehicle search across roughly 50,000 listings, combining a fine-tuned automotive encoder, pgvector retrieval, hard specification filters, explainable constraint relaxation, grounded listing Q&A, and voice search.',
    stack: 'PYTHON, TYPESCRIPT, NEXT.JS, SUPABASE, PGVECTOR, DEEPGRAM',
    github: 'https://github.com/joshuaraja1/HackTamu2026',
    devpost: 'https://devpost.com/software/rideiq',
    visual: 'ride',
  },
  {
    title: 'LandIQ',
    description: 'A land-acquisition risk platform that reconciles parcel data from more than eight sources, derives spatial risk features, tests for leakage, explains parcel-level scores, and traces every dashboard component to its source value.',
    stack: 'PYTHON, DUCKDB, PANDAS, SCIKIT-LEARN, STREAMLIT, PLOTLY',
    github: 'https://github.com/joshuaraja1/LandIQ',
    devpost: 'https://devpost.com/software/landiq',
    visual: 'land',
  },
]
