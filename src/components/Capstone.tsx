import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import dashboardImg from '../assets/images/capstone/capstone-dashboard.jpg';
import submitImg from '../assets/images/capstone/capstone-submit.jpg';
import adminImg from '../assets/images/capstone/capstone-admin.jpg';
import gatesImg from '../assets/images/capstone/capstone-gates.jpg';
import '../assets/styles/Capstone.scss';

type TabPanelProps = { children?: React.ReactNode; index: number; value: number };

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const TAB_HASHES = [
  '#capstone',
  '#users-perspective',
  '#developers-perspective',
  '#my-perspective',
  '#annotated-bibliography',
];
const HASH_TO_TAB: Record<string, number> = {
  '#capstone': 0,
  '#users-perspective': 1,
  '#developers-perspective': 2,
  '#my-perspective': 3,
  '#annotated-bibliography': 4,
};

// ─── Tab 1: Capstone Overview ────────────────────────────────────────────────

function CapstoneOverview({ navigateTo }: { navigateTo: (n: number) => void }) {
  return (
    <div className="capstone-prose">
      <h3>Claude Connector Tracker</h3>
      <p>
        Claude Connector Tracker is a full-stack governance tool built for enterprise teams that need
        a structured, auditable process for evaluating AI connector integrations before they reach
        production. The core problem it solves: without a defined process, connector requests get
        managed in email chains and spreadsheets, with no accountability trail and no consistent gate
        for security or compliance review.
      </p>
      <p>
        The tool replaces that ad-hoc process with a four-gate approval workflow — Product/Engineering,
        Security+GIS, and Legal — backed by role-based access control and an append-only audit log.
        Every decision is recorded automatically and is queryable by compliance teams at any time.
      </p>

      <div className="capstone-screenshot">
        <img
          src={dashboardImg}
          alt="Claude Connector Tracker main dashboard showing connector status counts (69 total, 12 in progress, 15 approved, 17 awaiting review, 0 rejected) and a most-requested integrations list including Service Now, Power BI, GitLab, RunScope, and MicroStrategy"
        />
        <p className="screenshot-caption">Dashboard showing live connector status counts and the most-requested integrations</p>
      </div>

      <h3>Technology Stack</h3>
      <ul>
        <li><strong>Backend / Database:</strong> Supabase (PostgreSQL) with row-level security enforcing RBAC at the database layer</li>
        <li><strong>Frontend:</strong> React with TypeScript, deployed to StudioShare (us-west-2)</li>
        <li><strong>End-to-End Testing:</strong> Playwright — happy-path, gate rejection, and audit log verification flows</li>
        <li><strong>Authentication:</strong> Supabase Auth with JWT-based role assignment</li>
      </ul>

      <h3>Key Features</h3>
      <ul>
        <li>Connector request form with real-time duplicate detection against active and archived records</li>
        <li>Four-gate sequential approval with role-restricted gate actions enforced by the database</li>
        <li>Full audit history: every status change, approval, rejection, actor, and timestamp recorded</li>
        <li>Admin dashboard for monitoring all active submissions, attention flags, and gate health</li>
        <li>Export to CSV for audit reporting</li>
      </ul>

      <div className="capstone-nav-cards">
        <button className="capstone-nav-card" onClick={() => navigateTo(1)}>
          <strong>Using the tool</strong>
          <p>How submitters, reviewers, and admins experience the workflow from intake to approval.</p>
          <span className="capstone-nav-label">User's Perspective →</span>
        </button>
        <button className="capstone-nav-card" onClick={() => navigateTo(2)}>
          <strong>How it was built</strong>
          <p>Architecture decisions, data model, RLS enforcement, and what the E2E test suite caught.</p>
          <span className="capstone-nav-label">Developer's Perspective →</span>
        </button>
        <button className="capstone-nav-card" onClick={() => navigateTo(3)}>
          <strong>What I learned</strong>
          <p>Working solo under a capstone timeline, what broke in production, and what I'd do differently.</p>
          <span className="capstone-nav-label">My Perspective →</span>
        </button>
        <button className="capstone-nav-card" onClick={() => navigateTo(4)}>
          <strong>Annotated Bibliography</strong>
          <p>The references that shaped the architecture, testing strategy, and governance design decisions.</p>
          <span className="capstone-nav-label">Annotated Bibliography →</span>
        </button>
      </div>
    </div>
  );
}

// ─── Tab 2: User's Perspective ───────────────────────────────────────────────

function UsersPerspective() {
  return (
    <div className="capstone-prose">

      <nav className="capstone-toc" aria-label="Page contents">
        <strong className="toc-title">Contents</strong>
        <ol className="toc-list">
          <li><a href="#up-role-based-views">Role-Based Views</a></li>
          <li><a href="#up-what-you-get">What You Get</a></li>
          <li><a href="#up-submitting">Submitting a Connector Request</a></li>
          <li><a href="#up-tracking">Tracking Progress Through the Gates</a></li>
          <li><a href="#up-audit-trail">The Audit Trail</a></li>
        </ol>
      </nav>

      <h3 id="up-role-based-views">Role-Based Views</h3>
      <p>
        Claude Connector Tracker serves three distinct roles — <strong>submitters</strong> who request
        new integrations, <strong>gate reviewers</strong> who evaluate each request at their assigned
        approval stage, and <strong>admins</strong> who oversee the full workflow. What you see and
        can do in the tool depends on which role you hold.
      </p>
      <ul>
        <li>As a <strong>submitter</strong>, you can view your own connector requests and track their current gate status.</li>
        <li>As a <strong>gate reviewer</strong> (for example, a security engineer assigned to the Security+GIS gate), you can see only the submissions waiting for your review and approve or reject each one with a required comment.</li>
        <li>As an <strong>admin</strong>, you can see all active submissions across every gate, view workflow metrics, filter by attention flags, and pull the full audit history for any connector.</li>
      </ul>

      <h3 id="up-what-you-get">What You Get</h3>
      <ul>
        <li>Live gate status for every connector — no more emailing to find out where a request stands</li>
        <li>A permanent, queryable audit trail for every decision: who acted, when, and why</li>
        <li>Duplicate detection so you never accidentally re-submit a connector that's already under review</li>
        <li>Role-scoped views that surface exactly the actions your role can take — nothing more, nothing less</li>
        <li>CSV export for compliance reporting, available to admins at any time</li>
      </ul>

      <h3 id="up-submitting">Submitting a Connector Request</h3>
      <p>
        As a product manager who needs to integrate a new AI-powered analytics service into your
        company's data platform, open the Claude Connector Tracker and click <strong>Request a
        Connector</strong>. Fill in the connector's name and a business justification, then submit.
      </p>
      <p>
        Before the request goes through, the system checks whether this connector has been submitted
        before. If it has — even under a previous submission — you see a warning so you can decide
        whether to proceed. If the same connector was once approved and later removed from production,
        the tool surfaces that history so you're not starting a duplicate request without knowing it.
      </p>

      <div className="capstone-screenshot">
        <img
          src={submitImg}
          alt="Request a Connector modal dialog with fields for connector name and business justification, plus a Submit button"
        />
        <p className="screenshot-caption">The connector request form — name and business justification are required before submission</p>
      </div>

      <h3 id="up-tracking">Tracking Progress Through the Gates</h3>
      <p>
        You can follow your request as it moves through each stage of the approval process. The status
        view shows the current gate — Product/Engineering, Security+GIS, or Legal — and whether it is
        waiting for review, approved, or rejected. You do not need to email anyone to find out what is
        happening; the status is live.
      </p>
      <p>
        If a reviewer at any gate rejects the request, you receive that feedback immediately. The
        rejection reason is recorded in the audit log, and you can see exactly who made the decision
        and when. To resubmit after addressing the concern, start a new request — the rejected one
        stays in the record as-is, keeping the audit trail intact.
      </p>

      <h3 id="up-audit-trail">The Audit Trail</h3>
      <p>
        Every action in the system is recorded automatically — you never have to remember to log
        anything. When your compliance team needs to demonstrate that a connector was properly
        reviewed before going live, pull the full history: who submitted it, which reviewers approved
        each gate, what comments they left, and the exact timestamps. That record exists whether the
        connector sailed through on the first attempt or went through several rejection cycles.
      </p>
      <p>
        The result is a governance process that feels less like bureaucracy and more like a system
        working alongside you — one that keeps everyone informed, keeps decisions accountable, and
        removes the guesswork about where any connector stands at any given moment.
      </p>
    </div>
  );
}

// ─── Tab 3: Developer's Perspective ─────────────────────────────────────────

const DEV_TOC = [
  { id: 'dp-architecture', label: 'Architecture: Why the Database Enforces Authorization' },
  { id: 'dp-data-model', label: 'Data Model' },
  { id: 'dp-admin-view', label: 'Admin View: Monitoring Gate Health' },
  { id: 'dp-gate-tracking-table', label: 'Gate Tracking Table' },
  { id: 'dp-audit-display-bug', label: 'Fixing a Null-Actor Crash in the Audit Display' },
  { id: 'dp-e2e-testing', label: 'End-to-End Testing with Playwright' },
  { id: 'dp-conclusion', label: 'Conclusion and Next Steps' },
];

function DevelopersPerspective() {
  const handleTocClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 130; // sticky nav (64px) + sub-tab bar (~66px)
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="capstone-prose">
      <nav className="capstone-toc" aria-label="Page contents">
        <strong className="toc-title">Contents</strong>
        <ol className="toc-list">
          {DEV_TOC.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => handleTocClick(e, id)}>{label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <h3 id="dp-architecture">Architecture: Why the Database Enforces Authorization</h3>
      <p>
        The application is built on Supabase with PostgreSQL as the backing store. The key
        architectural decision was to push role-based access control (RBAC) enforcement into the
        database via row-level security (RLS) policies rather than handling it in application
        middleware. Every query runs against the database with the authenticated user's JWT, and RLS
        policies determine what rows that user can read or write. Authorization cannot be bypassed
        by a client-side change — the database refuses the query outright.
      </p>
      <p>
        This matters for a governance tool because the trust model is different from a typical
        application. The audit log has to be accurate even if the frontend is compromised. If
        authorization lived only in the React layer, a motivated reviewer could modify their browser
        state and approve a gate that isn't theirs. With RLS, that attempt never reaches the data.
      </p>

      <h3 id="dp-data-model">Data Model</h3>
      <p>
        The core schema centers on three tables. <code>connectors</code> holds the submission record
        — name, description, submitter, and overall status. <code>gate_reviews</code> has one row per
        gate per connector, tracking status (pending / approved / rejected), the assigned reviewer,
        and their comment. <code>audit_events</code> is append-only: every state transition writes a
        new row with connector_id, actor_id (nullable for system events), action, previous_status,
        new_status, comment, and created_at.
      </p>
      <p>
        A database constraint on <code>gate_reviews</code> enforces sequential gating: a connector
        cannot have gate N+1 acted on until gate N has an approved row. This invariant lives in the
        database, not in application code — which means no client-side workaround can skip a gate.
      </p>
      <p>
        The nullable <code>actor_id</code> on audit_events was a deliberate design choice. Some audit
        events are system-generated (for example, when a connector is automatically flagged as
        awaiting triage after submission). Those events have no human actor. Rather than force a
        placeholder user or leave the column ambiguously empty, the schema makes nullability
        explicit — and the UI renders those rows as <em>System</em> rather than crashing.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 0 — schema evolution: early draft vs. final design</div>
        <pre className="capstone-code">{`-- Early draft: single "approvals" table, all gates flattened
CREATE TABLE approvals (
  id          uuid PRIMARY KEY,
  connector   text,
  status      text,   -- single field: 'pending' | 'approved' | 'rejected'
  reviewer    uuid,
  updated_at  timestamptz
);
-- Problem: one row per connector lost per-gate history;
-- rejecting gate 2 overwrote gate 1's approval.

-- Final design: separate gate_reviews + append-only audit_events
CREATE TABLE gate_reviews (
  id           uuid PRIMARY KEY,
  connector_id uuid REFERENCES connectors(id),
  gate         int  NOT NULL CHECK (gate BETWEEN 1 AND 3),
  status       text NOT NULL DEFAULT 'pending',
  reviewer_id  uuid REFERENCES auth.users(id),
  comment      text,
  acted_at     timestamptz
);
-- Each gate has its own row; sequential constraint enforced in DB.
-- audit_events captures every transition separately (see Figure 1).`}</pre>
      </div>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 1 — audit_events schema</div>
        <pre className="capstone-code">{`CREATE TABLE audit_events (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  connector_id uuid REFERENCES connectors(id) ON DELETE CASCADE,
  actor_id    uuid REFERENCES auth.users(id),  -- nullable: system events have no actor
  action      text NOT NULL,
  prev_status text,
  new_status  text,
  comment     text,
  created_at  timestamptz DEFAULT now()
);`}</pre>
      </div>

      <h3 id="dp-admin-view">Admin View: Monitoring Gate Health</h3>
      <p>
        The Approvals &amp; Audits dashboard gives admins a real-time view of workflow health. The
        Overview tab surfaces workflow metrics (total connectors, pending triage, approved) and a
        "Needs Attention" panel that groups connectors by failure mode: awaiting triage, missing
        gate assignment, missing evidence, security pending, and legal pending. Admins can filter
        the full connector table by any gate status combination.
      </p>

      <div className="capstone-screenshot">
        <img
          src={adminImg}
          alt="Approvals and Audits admin dashboard showing workflow metrics panel with totals for connectors, in-progress, approved, awaiting review, and rejected; a top voted connectors list; and a needs-attention breakdown by category"
        />
        <p className="screenshot-caption">Admin overview: workflow metrics and the Needs Attention panel surfacing connectors blocked at each gate</p>
      </div>

      <h3 id="dp-gate-tracking-table">Gate Tracking Table</h3>
      <p>
        The Connector Approvals table shows every connector alongside its status at each gate.
        Reviewers see only their assigned gate's action column; the other gates render as read-only
        status text. This is enforced both in the UI (gate action buttons are conditionally rendered
        based on the authenticated user's role) and by RLS (the write policy on gate_reviews
        checks that the actor's role matches the gate being updated).
      </p>

      <div className="capstone-screenshot">
        <img
          src={gatesImg}
          alt="Connector approvals table listing connectors by name with columns showing Product/Engineering, Security+GIS, and Legal gate statuses as colored status badges"
        />
        <p className="screenshot-caption">The gate tracking table — each connector shows its current status at every approval gate</p>
      </div>

      <h3 id="dp-audit-display-bug">Fixing a Null-Actor Crash in the Audit Display</h3>
      <p>
        A bug surfaced during E2E testing: the audit history view crashed when an event's{' '}
        <code>actor_id</code> was null (system-generated events) or when the referenced connector
        had been archived and its row no longer appeared in the default query scope.
      </p>
      <p>
        The fix had two parts. First, the audit query was rewritten to join the connectors table
        including archived rows, so the connector name resolves even after archiving. Second,
        null-safe rendering was added in the display component:{' '}
        <code>actor?.display_name ?? 'System'</code> and <code>connector?.name ?? '[archived]'</code>.
        The fix moved data-resolution responsibility to the query layer rather than patching the
        display component with conditional logic — a cleaner separation of concerns.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 2 — null-safe audit query: before and after</div>
        <pre className="capstone-code">{`-- Before: audit query joined only active connectors
SELECT ae.*, u.display_name as actor_name
FROM audit_events ae
LEFT JOIN auth.users u ON ae.actor_id = u.id
LEFT JOIN connectors c ON ae.connector_id = c.id  -- missed archived rows
WHERE ae.connector_id = $1;

-- After: include archived connectors in the join
SELECT ae.*, u.display_name as actor_name, c.name as connector_name
FROM audit_events ae
LEFT JOIN auth.users u ON ae.actor_id = u.id
LEFT JOIN connectors c ON ae.connector_id = c.id  -- archived rows now resolved
  AND c.archived = true OR c.archived = false       -- explicit: all statuses
WHERE ae.connector_id = $1;`}</pre>
      </div>

      <h3 id="dp-e2e-testing">End-to-End Testing with Playwright</h3>
      <p>
        The Playwright suite covers three flows: the happy path (a request moving through all four
        gate approvals), the rejection flow (a gate rejection with comment verification and audit
        event confirmation), and audit log verification (confirming that the correct events appear
        after each state transition). Tests run against a seeded database with a known user for each
        gate role, so they are deterministic and do not depend on production data.
      </p>
      <p>
        Authentication state reuse keeps the suite fast: each gate-role user authenticates once at
        setup and the session is shared across test cases for that role, rather than re-authenticating
        on every test. Gate action buttons are located by their accessible role and label text rather
        than CSS selectors, which makes the tests resilient to layout changes.
      </p>
      <p>
        Writing the E2E suite before final integration surfaced the two most consequential bugs in
        the project — the null actor crash and the archived connector name failure — both of which
        were integration-layer failures invisible to component-level unit tests. The E2E layer is
        where system-boundary bugs actually live.
      </p>

      <h3 id="dp-conclusion">Conclusion and Next Steps</h3>
      <p>
        Building Claude Connector Tracker end-to-end solidified a few technical convictions I carry
        forward: authorization belongs in the database, not the application layer; audit trails are
        most trustworthy when they are append-only and schema-enforced; and E2E tests are the only
        layer that catches integration-boundary failures. These are not abstract principles — they
        are lessons from bugs I actually shipped and had to fix.
      </p>
      <p>
        If I were to extend this project, the first addition would be a notifications layer: email
        or Slack alerts when a connector enters a gate that requires the reviewer's attention. Right
        now, reviewers have to check the dashboard manually. Second, I would add a time-to-decision
        metric per gate so admins can identify where the workflow stalls. Third, the current RLS
        policies use static role strings stored in JWT claims; a more sophisticated implementation
        would use a roles table with per-connector assignments, enabling finer-grained delegation
        without issuing new tokens.
      </p>
      <p>
        The architecture as built is production-viable but deliberately scoped. The decisions that
        would change first at scale — static roles, manual review polling, no SLA tracking — are
        the natural next layer to build on top of a foundation that is already auditable and
        access-controlled by design.
      </p>
    </div>
  );
}

// ─── Tab 4: My Perspective ────────────────────────────────────────────────────

function MyPerspective() {
  return (
    <div className="capstone-prose">

      <nav className="capstone-toc" aria-label="Page contents">
        <strong className="toc-title">Contents</strong>
        <ol className="toc-list">
          <li><a href="#mp-working-solo">Working Solo Under a Real Deadline</a></li>
          <li><a href="#mp-data-queries">Learning to Design Data for the Queries You'll Actually Run</a></li>
          <li><a href="#mp-testing">What Automated Testing Actually Costs</a></li>
          <li><a href="#mp-governance">Governance as a Design Problem</a></li>
          <li><a href="#mp-production-ready">The Gap Between Working and Production-Ready</a></li>
          <li><a href="#mp-looking-back">What This Project Tells Me About the Kind of Engineer I Want to Be</a></li>
        </ol>
      </nav>

      <h3 id="mp-working-solo">Working Solo Under a Real Deadline</h3>
      <p>
        The hardest part of this capstone was not any individual technical problem. It was managing
        a full project lifecycle — scoping, building, testing, and documenting — entirely on my own,
        while carrying a full course load and an internship. There were weeks where the capstone
        fell to the bottom of the queue, and I missed status report deadlines that I had to go back
        and explain. That was uncomfortable. It was also real: shipping something end-to-end, solo,
        under time pressure, is exactly the situation I will be in again, and I learned more about
        my own planning instincts from the gaps than from the parts that went smoothly.
      </p>
      <p>
        The biggest scheduling failure was underestimating the E2E test suite. I scoped it as a
        late-stage task — something to bolt on after the core features were done — when it should
        have been scaffolded early as a forcing function for integration quality. I ended up writing
        it under pressure in the final stretch, which is also when I found the two critical bugs it
        surfaced. If the suite had been in place two weeks earlier, those bugs would have been
        caught and fixed with time to spare instead of in a crunch.
      </p>

      <h3 id="mp-data-queries">Learning to Design Data for the Queries You'll Actually Run</h3>
      <p>
        The archived connector bug is a small example of something I now see everywhere. When I
        designed the audit log, I thought about it as a record of events. I did not think about it
        as a query that would need to join data that might no longer exist in its original form.
        An "archived connector" is a previously approved integration that was later decommissioned —
        its row is still in the database, but it falls outside the default query scope when you are
        only joining active records. The bug appeared when I tried to display audit history for one
        of those connectors months after the initial schema was written, and my own UI crashed on
        my own schema.
      </p>
      <p>
        I came away with a habit I carry into every data model now: before I finalize a schema, I
        write the queries I expect to run against it. Not the insert queries. The read queries, the
        join queries, the edge-case queries — the ones that will run in six months when the data
        has accumulated and some of it has changed state. That discipline would have caught the null
        actor issue in design rather than in testing.
      </p>

      <h3 id="mp-testing">What Automated Testing Actually Costs</h3>
      <p>
        I have written unit tests throughout my work. What I had undervalued — until the Playwright
        suite on this project — was the cost of writing tests that only test what is easy to test.
        Unit tests for components in isolation gave me confidence in the components. They gave me
        no information about whether the components worked together.
      </p>
      <p>
        The E2E suite was slower to write and slower to run. It required a seeded test database,
        per-role user management, and careful sequencing of steps. But it was the only layer that
        caught the two most consequential bugs in the project, both integration-layer failures
        invisible to any component-level test. I learned that the value of a test is proportional
        to how close it gets to the actual user experience — and that the pyramid shape matters:
        a wide unit base is not a substitute for meaningful coverage at the system boundary.
      </p>

      <h3 id="mp-governance">Governance as a Design Problem</h3>
      <p>
        The insight that changed how I thought about this project was realizing that the audit log
        is not a feature — it is the product. Everything else in the system exists to generate that
        log faithfully. Once I saw it that way, the design decisions got clearer. When I was
        uncertain whether to handle something in application code or in the database, I asked:
        which approach produces a more trustworthy audit record? The answer was almost always the
        database.
      </p>
      <p>
        I am accustomed to thinking about software in terms of users and features. This project
        asked me to think about software in terms of processes and accountability — about what it
        means to design a system that organizations can trust to record what actually happened.
        That shift is one I am taking into every product and engineering role I step into next.
      </p>

      <h3 id="mp-production-ready">The Gap Between Working and Production-Ready</h3>
      <p>
        The null actor crash is representative of a pattern I did not fully understand before this
        project. The feature worked for every test case I ran by hand. It failed on a
        system-generated event I had not thought to test for, in a display path I had not thought
        to test at all. Production-readiness is not about code quality in the abstract. It is about
        coverage: having tested the paths that real users will take, including the ones that were
        never designed for.
      </p>
      <p>
        What I carry forward is the habit of asking, before I consider something done: what happens
        to this feature when the data it expects is missing, archived, null, or in a state that was
        never designed for? The answer to that question is usually where the real work is.
      </p>

      <h3 id="mp-looking-back">What This Project Tells Me About the Kind of Engineer I Want to Be</h3>
      <p>
        I entered this capstone thinking of myself primarily as a builder. I am leaving it with a
        broader sense of what engineering means. The features matter. The architecture matters more.
        The audit trail — the evidence that the system did what it was supposed to do — matters most
        of all in the kind of enterprise context this project represents.
      </p>
      <p>
        I want to build systems that are honest about their own state: systems that know when data
        is missing and say so rather than crashing, systems that keep a record of what happened so
        that when something goes wrong — and something always goes wrong — the evidence exists to
        understand it. This project gave me a small but concrete experience of what that actually
        looks like to build.
      </p>
    </div>
  );
}

// ─── Tab 5: Annotated Bibliography ───────────────────────────────────────────

function AnnotatedBibliography() {
  return (
    <div className="capstone-prose">
      <p>
        The sources below are grouped by the role they played in the project. Rather than annotate
        each citation individually, I've written a brief synthesis for each cluster describing how
        these references shaped the design decisions I actually made.
      </p>

      <nav className="capstone-toc" aria-label="Page contents">
        <strong className="toc-title">Contents</strong>
        <ol className="toc-list">
          <li><a href="#bib-database">Database Authorization: Supabase and PostgreSQL RLS</a></li>
          <li><a href="#bib-e2e">End-to-End Testing: Playwright</a></li>
          <li><a href="#bib-methodology">Engineering Methodology: Continuous Delivery and Refactoring</a></li>
          <li><a href="#bib-frontend">Frontend: React and TypeScript</a></li>
          <li><a href="#bib-governance">Governance Frameworks: RBAC, ABAC, and AI Principles</a></li>
        </ol>
      </nav>

      <h3 id="bib-database">Database Authorization: Supabase and PostgreSQL RLS</h3>
      <p className="bib-cluster">
        The decision to enforce RBAC at the database layer rather than in application middleware
        came directly from working through the Supabase RLS documentation alongside the PostgreSQL
        RLS specification. The Supabase guide introduced the JWT-claims pattern for gating row
        access; the PostgreSQL reference was necessary for the edge cases Supabase's examples
        didn't cover — specifically, the nullable foreign key on <code>audit_events</code> and
        the conditional policy allowing system-generated rows with a null actor. The Supabase
        database functions reference supported the atomic duplicate-detection check at intake,
        which runs as a stored function to prevent concurrent submissions from slipping through.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Supabase. (2024). <em>Row level security.</em> Supabase Documentation. https://supabase.com/docs/guides/auth/row-level-security</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">PostgreSQL Global Development Group. (2024). <em>Row security policies.</em> PostgreSQL 16 Documentation. https://www.postgresql.org/docs/current/ddl-rowsecurity.html</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Supabase. (2024). <em>Database functions.</em> Supabase Documentation. https://supabase.com/docs/guides/database/functions</p>
      </div>

      <h3 id="bib-e2e">End-to-End Testing: Playwright</h3>
      <p className="bib-cluster">
        Two Playwright references shaped the test suite's structure in complementary ways. The
        core documentation provided the page object model pattern, authentication state reuse
        (which kept the suite fast by authenticating each gate-role user once at setup), and
        network mocking for isolating tests from live Supabase calls during CI. The best practices
        guide pushed the suite toward testing from the user's perspective — using accessible role
        and label text rather than CSS selectors — which is what made the tests resilient to
        layout changes and readable as documentation of expected behavior.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>Playwright documentation.</em> https://playwright.dev/docs/intro</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Playwright. (2024). <em>Best practices.</em> Playwright Documentation. https://playwright.dev/docs/best-practices</p>
      </div>

      <h3 id="bib-methodology">Engineering Methodology: Continuous Delivery and Refactoring</h3>
      <p className="bib-cluster">
        Fowler's <em>Refactoring</em> influenced the approach to the audit-display bug fix:
        rather than adding conditional logic to the display component, the fix moved data-resolution
        to the query layer — an application of making implicit things explicit. Humble and Farley's
        testing pyramid from <em>Continuous Delivery</em> provided the framework for understanding,
        after the fact, why the two critical bugs were invisible to the unit test suite: they were
        integration-layer failures that only the E2E layer could reach. Both books argued for
        positions I arrived at empirically during this project, which made reading them retroactively
        a useful way to put language to what I had experienced.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Fowler, M. (2018). <em>Refactoring: Improving the design of existing code</em> (2nd ed.). Addison-Wesley Professional.</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Humble, J., &amp; Farley, D. (2010). <em>Continuous delivery: Reliable software releases through build, test, and deployment automation.</em> Addison-Wesley Professional.</p>
      </div>

      <h3 id="bib-frontend">Frontend: React and TypeScript</h3>
      <p className="bib-cluster">
        The React documentation was the primary reference for hooks and state management patterns
        throughout the frontend — particularly for lifting state to control gate action visibility
        based on the authenticated user's role. The TypeScript handbook was essential for the
        audit-display patch: understanding how TypeScript models nullable types from a
        PostgreSQL nullable column (via Supabase's generated types) clarified why{' '}
        <code>actor?.display_name ?? 'System'</code> was the right null-safe pattern rather than
        a conditional block.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Meta Open Source. (2024). <em>React documentation.</em> https://react.dev</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>TypeScript handbook.</em> https://www.typescriptlang.org/docs/handbook</p>
      </div>

      <h3 id="bib-governance">Governance Frameworks: RBAC, ABAC, and AI Principles</h3>
      <p className="bib-cluster">
        The NIST ABAC publication informed the RBAC vs. ABAC decision for gate assignment. The
        project ultimately uses static roles (RBAC) rather than per-submission attributes because
        static roles are simpler to audit: the policy is in the database schema, not buried in
        per-row attribute logic. The OECD AI Principles — particularly the accountability and
        transparency principles — provided the conceptual grounding for why a governance tool needs
        an append-only audit log rather than a mutable status field. Accountability, in the OECD
        framing, requires knowing not just the current state of a decision but the full history of
        how it was reached.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">NIST. (2020). <em>Guide to attribute based access control (ABAC) definition and considerations</em> (NIST SP 800-162). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-162</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">OECD. (2024). <em>OECD AI principles.</em> OECD.AI. https://oecd.ai/en/ai-principles</p>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function Capstone() {
  const [tab, setTab] = useState(0);

  // Sync tab state with URL hash on mount
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && HASH_TO_TAB[hash] !== undefined) {
      setTab(HASH_TO_TAB[hash]);
    }
  }, []);

  // Handle browser back/forward
  useEffect(() => {
    const onPop = () => {
      const hash = window.location.hash;
      if (hash && HASH_TO_TAB[hash] !== undefined) {
        setTab(HASH_TO_TAB[hash]);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleTabChange = (_: React.SyntheticEvent, v: number) => {
    setTab(v);
    window.history.pushState(null, '', TAB_HASHES[v]);
  };

  return (
    <div id="capstone">
      <div className="items-container">
        <h1>Capstone Project</h1>
        <div className="capstone-tabs-sticky">
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={tab}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              TabIndicatorProps={{ style: { backgroundColor: '#5000ca' } }}
              sx={{
                '& .MuiTab-root': {
                  color: 'rgba(255,255,255,0.6)',
                  fontFamily: '"Lato", sans-serif',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                },
                '& .Mui-selected': {
                  color: 'white !important',
                },
              }}
            >
              <Tab label="Capstone" />
              <Tab label="User's Perspective" />
              <Tab label="Developer's Perspective" />
              <Tab label="My Perspective" />
              <Tab label="Annotated Bibliography" />
            </Tabs>
          </Box>
        </div>

        <TabPanel value={tab} index={0}><CapstoneOverview navigateTo={(n) => { setTab(n); window.history.pushState(null, '', TAB_HASHES[n]); }} /></TabPanel>
        <TabPanel value={tab} index={1}><UsersPerspective /></TabPanel>
        <TabPanel value={tab} index={2}><DevelopersPerspective /></TabPanel>
        <TabPanel value={tab} index={3}><MyPerspective /></TabPanel>
        <TabPanel value={tab} index={4}><AnnotatedBibliography /></TabPanel>
      </div>
    </div>
  );
}
