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
      <h3>AI Governance Tracker</h3>
      <p>
        AI Governance Tracker is a full-stack governance tool that replaces ad-hoc email-and-spreadsheet
        connector approval processes with a structured four-gate workflow, role-based access enforced at
        the database layer, and an append-only audit log that compliance teams can query at any time.
      </p>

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
          <li><a href="#up-role-based-views">Who This Is For</a></li>
          <li><a href="#up-what-you-get">What You Get</a></li>
          <li><a href="#up-key-features">Key Features</a></li>
          <li><a href="#up-submitting">Submitting a Connector Request</a></li>
          <li><a href="#up-tracking">Tracking Progress Through the Gates</a></li>
          <li><a href="#up-audit-trail">The Audit Trail</a></li>
        </ol>
      </nav>

      <h3 id="up-role-based-views">Who This Is For</h3>
      <p>
        Before the AI Governance Tracker existed, connector requests lived in email threads and
        shared spreadsheets. If you submitted a request, you had no way to know whether it was
        being reviewed, stalled at a gate, or quietly dropped. If you were a reviewer, you had no
        single place to see what was waiting for you. If you were an admin, you had no audit trail
        to show compliance teams.
      </p>
      <p>
        This tool serves one coherent user experience, expressed through three connected roles —
        submitter, gate reviewer, and admin — who all interact with the same four-gate approval
        workflow from different points in the process.
      </p>
      <p>
        The tool is built around three roles, each with a distinct job to get done:
      </p>
      <ul>
        <li>
          As a <strong>submitter</strong>, you need to know where your request stands without
          chasing anyone. You can submit a connector request, track its current gate status in real
          time, and see exactly who took action and when.
        </li>
        <li>
          As a <strong>gate reviewer</strong> (for example, a security engineer assigned to the
          Security+GIS gate), you need to act only on the submissions that are yours to review.
          You see only the connectors waiting at your gate, and every approve or reject action you
          take requires a comment that goes into the permanent record.
        </li>
        <li>
          As an <strong>admin</strong>, you need a complete, real-time view of the whole workflow.
          You can see all active submissions across every gate, filter by attention flags, monitor
          which gates are creating bottlenecks, and pull the full audit history for any connector
          at any time.
        </li>
      </ul>

      <h3 id="up-what-you-get">What You Get</h3>
      <ul>
        <li>Live gate status for every connector: no more emailing to find out where a request stands</li>
        <li>A permanent, queryable audit trail for every decision: who acted, when, and why</li>
        <li>Duplicate detection so you never accidentally re-submit a connector that is already under review</li>
        <li>Role-scoped views that surface exactly the actions your role can take, nothing more and nothing less</li>
        <li>CSV export for compliance reporting, available to admins at any time</li>
      </ul>

      <h3 id="up-key-features">Key Features</h3>
      <ul>
        <li>Connector request form with real-time duplicate detection against active and archived records</li>
        <li>Four-gate sequential approval with role-restricted gate actions enforced by the database</li>
        <li>Full audit history: every status change, approval, rejection, actor, and timestamp recorded</li>
        <li>Admin dashboard for monitoring all active submissions, attention flags, and gate health</li>
        <li>Export to CSV for audit reporting</li>
      </ul>

      <h3 id="up-submitting">Submitting a Connector Request</h3>
      <p>
        To request a new integration, open the AI Governance Tracker and click <strong>Request a
        Connector</strong>. Fill in the connector's name and a business justification, then submit.
      </p>
      <p>
        Before the request goes through, the system checks whether this connector has been submitted
        before. If it has, even under a previous submission, you see a warning so you can decide
        whether to proceed. If the same connector was once approved and later removed from production,
        the tool surfaces that history so you are not starting a duplicate request without knowing it.
      </p>

      <div className="capstone-screenshot">
        <img
          src={submitImg}
          alt="Request a Connector modal dialog with fields for connector name and business justification, plus a Submit button"
        />
        <p className="screenshot-caption">The connector request form: name and business justification are required before submission</p>
      </div>

      <h3 id="up-tracking">Tracking Progress Through the Gates</h3>
      <p>
        You can follow your request as it moves through each stage of the approval process. The status
        view shows the current gate (Product/Engineering, Security+GIS, or Legal) and whether it is
        waiting for review, approved, or rejected. You do not need to email anyone to find out what is
        happening; the status is live.
      </p>
      <p>
        If a reviewer at any gate rejects the request, you receive that feedback immediately. The
        rejection reason is recorded in the audit log, and you can see exactly who made the decision
        and when. To resubmit after addressing the concern, start a new request; the rejected one
        stays in the record as-is, keeping the audit trail intact.
      </p>

      <h3 id="up-audit-trail">The Audit Trail</h3>
      <p>
        Every action in the system is recorded automatically; you never have to remember to log
        anything. When your compliance team needs to demonstrate that a connector was properly
        reviewed before going live, pull the full history: who submitted it, which reviewers approved
        each gate, what comments they left, and the exact timestamps. That record exists whether the
        connector sailed through on the first attempt or went through several rejection cycles.
      </p>
      <p>
        The result is a governance process that feels less like bureaucracy and more like a system
        working alongside you: one that keeps everyone informed, keeps decisions accountable, and
        removes the guesswork about where any connector stands at any given moment.
      </p>
    </div>
  );
}

// ─── Tab 3: Developer's Perspective ─────────────────────────────────────────

const DEV_TOC = [
  { id: 'dp-architecture', label: 'Architecture: Why the Database Enforces Authorization' },
  { id: 'dp-tech-stack', label: 'Technology Stack' },
  { id: 'dp-data-model', label: 'Data Model: Designing for the Queries Users Will Actually Run' },
  { id: 'dp-admin-view', label: 'Admin View: Monitoring Gate Health' },
  { id: 'dp-gate-tracking-table', label: 'Gate Tracking Table: Role-Restricted Actions' },
  { id: 'dp-gate-refactor', label: 'Gate Transition Refactor: Cleaning Up Dead Paths' },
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
        Every technical decision in this project was also a product decision. The most consequential
        one was choosing where to enforce role-based access control. I had two options: handle it in
        the React application layer (check the user's role in component logic and conditionally render
        gate actions) or push it into the database via PostgreSQL row-level security. I chose the
        database, and the trade-off was deliberate.
      </p>
      <p>
        Application-layer authorization is easy to bypass. A determined reviewer could modify their
        browser state, circumvent the React conditional, and submit an approval for a gate that is
        not theirs. With RLS, the database refuses that write outright: the policy checks the
        authenticated JWT claim, not the client's self-reported role. For a governance tool whose
        entire value proposition is a trustworthy audit trail, the trust model had to be
        database-enforced. A front-end that can be circumvented is not a governance tool; it is a
        suggestion box.
      </p>
      <p>
        I did not start there. Early in the project I was handling authorization in middleware,
        which felt simpler. What changed my mind was asking what I would need to tell a compliance
        team if someone questioned whether a gate had been properly reviewed. If authorization lived
        in the app layer, the honest answer was "we tried to prevent it." With RLS, the answer is
        "the database prevented it and here is the audit event." That difference matters.
      </p>
      <p>
        Even after RLS was in place, a review pass revealed a gap: two internal API endpoints were
        reachable with any valid JWT regardless of role. Route-level enforcement was correct, but the
        service-layer middleware handling those routes had not been updated to validate role claims.
        A reviewer with a legitimate session token could reach those endpoints directly, bypassing
        the UI-level gate checks entirely. The fix added role-claim validation in the service layer
        so that authorization was verified at both the route and the handler, not just one of them.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 1 — RBAC enforcement gap: route-level check vs. service-layer fix</div>
        <pre className="capstone-code">{`// Before: route middleware checked auth, but not role
router.post('/gate-action', authenticate, async (req, res) => {
  // No role check here — any authenticated user could reach this handler
  const { connectorId, gate, action, comment } = req.body;
  await gateService.recordAction(connectorId, gate, action, comment, req.user.id);
  res.json({ ok: true });
});

// After: service layer validates that the acting user's role matches the gate
router.post('/gate-action', authenticate, async (req, res) => {
  const { connectorId, gate, action, comment } = req.body;
  const userRole = req.user.app_metadata?.role;
  const allowedGate = ROLE_GATE_MAP[userRole]; // e.g. 'security' -> gate 2
  if (allowedGate !== gate) {
    return res.status(403).json({ error: 'Role not authorized for this gate' });
  }
  await gateService.recordAction(connectorId, gate, action, comment, req.user.id);
  res.json({ ok: true });
});`}</pre>
      </div>

      <h3 id="dp-tech-stack">Technology Stack</h3>
      <ul>
        <li><strong>Backend / Database:</strong> Supabase (PostgreSQL) with row-level security enforcing RBAC at the database layer</li>
        <li><strong>Frontend:</strong> React with TypeScript, deployed to GitHub Pages</li>
        <li><strong>End-to-End Testing:</strong> Playwright (happy-path, gate rejection, and audit log verification flows)</li>
        <li><strong>Authentication:</strong> Supabase Auth with JWT-based role assignment</li>
      </ul>

      <div className="capstone-screenshot">
        <img
          src={dashboardImg}
          alt="AI Governance Tracker main dashboard showing connector status counts (69 total, 12 in progress, 15 approved, 17 awaiting review, 0 rejected) and a most-requested integrations list including Service Now, Power BI, GitLab, RunScope, and MicroStrategy"
        />
        <p className="screenshot-caption">Dashboard showing live connector status counts and the most-requested integrations</p>
      </div>

      <h3 id="dp-data-model">Data Model: Designing for the Queries Users Will Actually Run</h3>
      <p>
        The core schema centers on three tables. <code>connectors</code> holds the submission record
        (name, description, submitter, and overall status). <code>gate_reviews</code> has one row
        per gate per connector, tracking status (pending, approved, or rejected), the assigned
        reviewer, and their comment. <code>audit_events</code> is append-only: every state transition
        writes a new row with connector_id, actor_id (nullable for system events), action,
        previous_status, new_status, comment, and created_at.
      </p>
      <p>
        The early draft schema flattened all gate state into a single row per connector. That design
        felt simpler, until I modeled the query I would need to run to show gate-by-gate history.
        There was no clean way to express "gate 1 was approved by person A, gate 2 was rejected by
        person B, gate 2 was later approved by person C" in a single row. The final design separates
        gate state (gate_reviews) from event history (audit_events), which makes both queries
        straightforward and keeps the audit log honest even if gate_reviews rows are updated.
      </p>
      <p>
        A database constraint on <code>gate_reviews</code> enforces sequential gating: a connector
        cannot have gate N+1 acted on until gate N has an approved row. This invariant lives in the
        database, not in application code, which means no client-side workaround can skip a gate.
      </p>
      <p>
        The nullable <code>actor_id</code> on audit_events was a deliberate design choice. Some audit
        events are system-generated (for example, when a connector is automatically flagged as
        awaiting triage after submission). Those events have no human actor. Rather than force a
        placeholder user or leave the column ambiguously empty, the schema makes nullability
        explicit, and the UI renders those rows as <em>System</em> rather than crashing.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 2 — schema evolution: early draft vs. final design</div>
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
-- audit_events captures every transition separately (see Figure 3).`}</pre>
      </div>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 3 — audit_events schema: append-only event record with nullable actor</div>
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
        The Approvals and Audits dashboard gives admins a real-time view of workflow health. The
        trade-off in designing this view was between comprehensiveness and actionability: a table
        showing all connectors is comprehensive but requires the admin to scan for problems. The
        "Needs Attention" panel inverts that: it groups connectors by failure mode (awaiting triage,
        missing gate assignment, missing evidence, security pending, legal pending) so admins can
        act on the highest-priority items first.
      </p>

      <div className="capstone-screenshot">
        <img
          src={adminImg}
          alt="Approvals and Audits admin dashboard showing workflow metrics panel with totals for connectors, in-progress, approved, awaiting review, and rejected; a top voted connectors list; and a needs-attention breakdown by category"
        />
        <p className="screenshot-caption">Admin overview: workflow metrics and the Needs Attention panel surfacing connectors blocked at each gate</p>
      </div>

      <h3 id="dp-gate-tracking-table">Gate Tracking Table: Role-Restricted Actions</h3>
      <p>
        The Connector Approvals table shows every connector alongside its status at each gate.
        Reviewers see only their assigned gate's action column; the other gates render as read-only
        status text. Both layers enforce it: the UI prevents confusion; the database prevents
        circumvention. Gate action buttons are conditionally rendered based on the authenticated
        user's role, and the RLS write policy on gate_reviews checks that the actor's role matches
        the gate being updated. The double enforcement is intentional.
      </p>

      <div className="capstone-screenshot">
        <img
          src={gatesImg}
          alt="Connector approvals table listing connectors by name with columns showing Product/Engineering, Security+GIS, and Legal gate statuses as colored status badges"
        />
        <p className="screenshot-caption">The gate tracking table: each connector shows its current status at every approval gate</p>
      </div>

      <h3 id="dp-gate-refactor">Gate Transition Refactor: Cleaning Up Dead Paths</h3>
      <p>
        A Week 7 fix for a gate transition atomicity bug left behind dead conditional branches in
        the transition logic. The original bug caused gate status updates and audit event writes to
        sometimes land in inconsistent states under concurrent requests; the fix wrapped both
        operations in a database transaction. Once that fix was verified stable through the full E2E
        suite, a cleanup pass removed the now-unreachable conditional paths that the old non-atomic
        approach had required. The refactor did not change behavior; it made the surviving logic
        easier to read and removed false branches that could have confused future maintainers.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 4 — gate transition refactor: dead paths removed after Week 7 atomicity fix</div>
        <pre className="capstone-code">{`// Before: non-atomic update with conditional fallback paths left over
async function transitionGate(connectorId, gate, action, actorId, comment) {
  const review = await db.gateReviews.findOne({ connectorId, gate });
  if (!review) return { error: 'gate_not_found' };

  // Stale fallback: manual status reconciliation left from pre-transaction era
  if (review.status === 'pending' || review.status === undefined) {
    await db.gateReviews.update({ connectorId, gate }, { status: action, comment });
    if (action === 'approved') {
      await db.auditEvents.insert({ connectorId, actorId, action, newStatus: 'approved' });
    } else {
      // Dead branch: this path was never reached after the transaction fix
      await db.auditEvents.insert({ connectorId, actorId, action, newStatus: 'rejected' });
    }
  }
}

// After: single transaction; dead branches removed
async function transitionGate(connectorId, gate, action, actorId, comment) {
  await db.transaction(async (trx) => {
    await trx.gateReviews.update({ connectorId, gate }, { status: action, comment, acted_at: new Date() });
    await trx.auditEvents.insert({ connectorId, actorId, action,
      prev_status: 'pending', new_status: action, comment });
  });
}`}</pre>
      </div>

      <h3 id="dp-audit-display-bug">Fixing a Null-Actor Crash in the Audit Display</h3>
      <p>
        A bug surfaced during E2E testing: the audit history view crashed when an event's{' '}
        <code>actor_id</code> was null (system-generated events) or when the referenced connector
        had been archived and its row no longer appeared in the default query scope.
      </p>
      <p>
        The null-actor fix added null-safe rendering in the display component:{' '}
        <code>actor?.display_name ?? 'System'</code>. This moved the responsibility for handling
        missing actors to the presentation layer in a controlled way, rather than letting the
        component assume a non-null actor on every row.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 5 — null-safe audit query: before and after the null-actor fix</div>
        <pre className="capstone-code">{`-- Before: query assumed actor_id was always present
SELECT ae.*, u.display_name as actor_name
FROM audit_events ae
JOIN auth.users u ON ae.actor_id = u.id  -- crashed when actor_id was null
WHERE ae.connector_id = $1;

-- After: LEFT JOIN handles null actor_id; display falls back to 'System'
SELECT ae.*, u.display_name as actor_name
FROM audit_events ae
LEFT JOIN auth.users u ON ae.actor_id = u.id
WHERE ae.connector_id = $1;
-- UI: actor?.display_name ?? 'System'`}</pre>
      </div>

      <p>
        The archived connector issue required a separate fix. When a connector was decommissioned,
        its row remained in the database but fell outside the default join scope, causing the audit
        display to crash on connector name resolution. Rather than patching the display component,
        the fix extended the audit query to include archived connectors explicitly, then fell back
        in the UI: <code>connector?.name ?? '[archived]'</code>. This "query-and-merge" approach
        kept data resolution in the query layer and left the display component simple. The fix was
        validated through the full happy-path, rejection, and audit-log E2E flows before being
        confirmed stable.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 6 — archived connector query: including decommissioned records in audit history</div>
        <pre className="capstone-code">{`-- Before: audit query joined only active connectors; archived rows returned null name
SELECT ae.*, c.name as connector_name
FROM audit_events ae
LEFT JOIN connectors c ON ae.connector_id = c.id
  AND c.archived IS NOT TRUE   -- excluded archived rows; name resolved to null
WHERE ae.connector_id = $1;

-- After: include all connectors regardless of archive status
SELECT ae.*, c.name as connector_name
FROM audit_events ae
LEFT JOIN connectors c ON ae.connector_id = c.id  -- no archive filter; all rows included
WHERE ae.connector_id = $1;
-- UI: connector?.name ?? '[archived]'`}</pre>
      </div>

      <p>
        Both bugs point to the same lesson running through the whole project:
        I designed the audit log as a record of events, not as a query I would have to run six months
        later when some of that data had changed state. The null actor and the archived connector were
        both cases I had not modeled before writing the schema. Writing the queries first would have
        surfaced both.
      </p>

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
        the project (the null actor crash and the archived connector name failure), both of which
        were integration-layer failures invisible to component-level unit tests. The E2E layer is
        where system-boundary bugs actually live.
      </p>

      <h3 id="dp-conclusion">Conclusion and Next Steps</h3>
      <p>
        Building the AI Governance Tracker end-to-end solidified a few technical convictions I carry
        forward: authorization belongs in the database; audit trails are most trustworthy when they
        are append-only and schema-enforced; and E2E tests are the only layer that catches
        integration-boundary failures. These are not abstract principles; they are lessons from bugs
        I actually shipped and had to fix.
      </p>
      <p>
        As a product roadmap, the next layer would address three user problems the current build
        does not solve:
      </p>
      <ol>
        <li>
          <strong>Notifications.</strong> Submitters currently have no way to know when their
          request moves to a new gate without manually checking the dashboard. The user problem is
          that awareness depends on the submitter remembering to look. I would add email or Slack
          alerts triggered on gate transitions, and measure success by time-to-submitter-awareness
          per gate change.
        </li>
        <li>
          <strong>Time-to-decision metrics per gate.</strong> Admins can see which connectors are
          blocked but cannot see which gate is the systemic bottleneck. I would add p50 and p95
          cycle time per gate, surfaced in the admin overview, so workflow owners can direct
          reviewer capacity to where the queue actually stalls.
        </li>
        <li>
          <strong>Per-connector delegation.</strong> The current static-role model means a gate
          reviewer who is out of office has no way to delegate their queue without a JWT change.
          I would add a per-connector assignment table that lets admins reassign a specific gate
          review without changing the reviewer's global role, and measure success by the count of
          requests unblocked per period without admin token changes.
        </li>
      </ol>
      <p>
        The architecture as built is production-viable but deliberately scoped. The decisions that
        would change first at scale (static roles, manual review polling, no SLA tracking) are the
        natural next layer to build on a foundation that is already auditable and access-controlled
        by design.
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
          <li><a href="#mp-working-solo">Owning the Product End to End, Alone</a></li>
          <li><a href="#mp-data-queries">Turning User Questions into Requirements</a></li>
          <li><a href="#mp-testing">Treating Quality as a Product Decision</a></li>
          <li><a href="#mp-governance">Governance as a Product Problem</a></li>
          <li><a href="#mp-production-ready">Defining Done Beyond Working</a></li>
          <li><a href="#mp-looking-back">Why This Project Points Me Toward Product Management</a></li>
        </ol>
      </nav>

      <h3 id="mp-working-solo">Owning the Product End to End, Alone</h3>
      <p>
        I have spent the last two years working on product and engineering teams where someone else
        owned the roadmap, the architecture decisions, or both. At Disney's Citizen Development and
        AI team I collaborated across four stakeholder groups on an AI governance problem not unlike
        this one. At Kyron Medical I worked across four teams to improve a HIPAA-compliant voice AI
        product. In both cases, I was one contributor among many. The capstone was the first time I
        was responsible for every layer: scoping, building, testing, documenting, and shipping, while
        carrying a full course load and an active internship.
      </p>
      <p>
        I did not manage that well, and I want to be specific about where I failed. I missed status
        report deadlines because I let the capstone fall to the bottom of the queue during heavy
        internship weeks. That was a prioritization mistake, not a capacity mistake. I had time; I
        allocated it poorly. The more consequential scheduling failure was sequencing the E2E test
        suite as a late-stage task, something to bolt on after the core features were done. It should
        have been scaffolded early, as a forcing function for integration quality. I ended up writing
        it under pressure in the final stretch, which is exactly when it found the two critical bugs.
        Had the suite existed two weeks earlier, those bugs would have been fixed with time to spare.
      </p>
      <p>
        What I took from the gaps is a more honest picture of my own planning instincts. I am good
        at executing within a defined scope. I am not naturally aggressive about surfacing risk early
        and sequencing work so the riskiest parts are tested first. That is a gap I am aware of and
        actively working on.
      </p>

      <h3 id="mp-data-queries">Turning User Questions into Requirements</h3>
      <p>
        At Kyron Medical, I spent time analyzing over 100 call recordings to understand where the
        AI receptionist was failing. The finding that stuck with me was that more than 70 percent of
        failures came from conversation design problems, not from model capability. The model could
        handle the task; the product had not been designed around the questions users would actually
        ask. That insight changed how I thought about requirements: the user's question is the
        requirement, not the feature that answers it.
      </p>
      <p>
        I did not apply that thinking consistently when I designed the AI Governance Tracker's data
        model. I designed the audit log as a record of events, which is correct. What I did not do
        was write down the questions users would need to ask of that record before I finalized the
        schema. An archived connector is a previously approved integration that was later
        decommissioned; its row is still in the database but falls outside the default query scope
        when you are only joining active records. The bug appeared when I tried to display audit
        history for one of those connectors months after the schema was written, and my own UI
        crashed on my own schema.
      </p>
      <p>
        The habit I carry forward is writing the read queries before finalizing the write schema.
        Not the insert queries. The queries users will actually run in six months when the data has
        accumulated and some of it has changed state. That discipline would have caught both the
        null actor and the archived connector issue in design rather than in testing.
      </p>

      <h3 id="mp-testing">Treating Quality as a Product Decision</h3>
      <p>
        Before this project, I thought about testing mainly as a technical practice. Write unit
        tests for components, verify they pass, move on. The Playwright suite on this project
        reframed it as a product decision: how much quality do I want to buy, and at which layer
        in the system?
      </p>
      <p>
        Unit tests for components gave me confidence in the components in isolation. They gave me
        no information about whether the components worked together across real network boundaries,
        real database states, and real user flows. The E2E suite was slower to write and slower to
        run. It required a seeded test database, per-role user management, and careful sequencing.
        But it was the only layer that caught the two most consequential bugs in the project, both
        integration-layer failures invisible to any component-level test.
      </p>
      <p>
        The lesson I carry is that the testing pyramid is a resource allocation question, not just a
        technical taxonomy. A wide unit base is necessary. It is not sufficient. Meaningful coverage
        at the system boundary, the layer closest to the actual user experience, is where the
        expensive bugs actually live. For a governance tool where an undetected bug in the audit
        display undermines the product's core promise, that layer is not optional.
      </p>

      <h3 id="mp-governance">Governance as a Product Problem</h3>
      <p>
        The insight that changed how I thought about this project arrived about two-thirds of the
        way through: the audit log is not a feature. It is the product. Everything else in the
        system exists to generate that log faithfully. Once I saw it that way, every ambiguous design
        decision got clearer. When I was uncertain whether to handle something in application code
        or in the database, I asked which approach produces a more trustworthy audit record. The
        answer was almost always the database.
      </p>
      <p>
        I work on a related problem at my internship, where teams run into the same core issue at
        a larger scale: nobody has a reliable way to see which AI tools are actually in use, by
        whom, or under what approval. What I can say, without getting into specifics, is that the
        problem of making AI adoption auditable and accountable is not
        an academic one. Enterprise teams are under real pressure to show regulators, legal teams,
        and their own leadership that AI integrations were reviewed appropriately before reaching
        production. The AI Governance Tracker is a small, concrete implementation of that problem.
      </p>
      <p>
        I am drawn to this space because it sits at the intersection of technical depth and
        organizational trust. Getting the data model right matters. Getting the role model right
        matters. But what ultimately matters is whether the people who depend on the system trust
        it to record what actually happened. That is a product problem, not just an engineering one.
      </p>

      <h3 id="mp-production-ready">Defining Done Beyond Working</h3>
      <p>
        Before this project, my definition of done was roughly "the feature works for the cases I
        tested." The null actor crash was a direct consequence of that definition. The audit history
        view worked for every case I ran by hand. It failed on a system-generated event I had not
        thought to test for, in a display path I had not thought to test at all.
      </p>
      <p>
        What the capstone taught me is that "done" has to include acceptance criteria for unhappy
        paths: what does the feature do when the data it expects is missing, archived, null, or in
        a state that was never designed for? I did not write those criteria before building the audit
        display. If I had, the question "what happens when actor_id is null?" would have been
        answered before I wrote the query, not after the UI crashed.
      </p>
      <p>
        I now write unhappy-path acceptance criteria alongside happy-path ones for any feature that
        touches user-generated or time-varying data. That practice would not have prevented every
        bug in this project. It would have prevented the two most expensive ones.
      </p>

      <h3 id="mp-looking-back">Why This Project Points Me Toward Product Management</h3>
      <p>
        I entered this capstone as someone who could build software. I am leaving it with a clearer
        understanding of why I do not want to spend my career primarily building it. The parts of
        this project I found most engaging were not the implementation decisions. They were the
        product decisions: what does the system have to guarantee, and to whom? Which trade-offs are
        worth making, and which ones are not? What does "done" mean when the product's core promise
        is an accurate record of what actually happened?
      </p>
      <p>
        My internships have reinforced this. At AWS, I shipped a Cognito-authenticated dashboard
        beyond the original scope of my role because I could see the monitoring gap it would close;
        the technical execution was satisfying, but what I remember is the conversation with the
        team about which metrics would actually change behavior. At Kyron Medical, the most
        interesting work was not improving the model; it was figuring out that 70 percent of AI
        failures were conversation design problems, which reframed the entire roadmap. At Disney,
        the problem I am working on is fundamentally a question of what an enterprise AI governance
        process needs to guarantee in order for the organization to trust it.
      </p>
      <p>
        I want to be a product manager who is technical enough to make honest trade-offs with
        engineers, specific enough to write meaningful acceptance criteria, and focused on the
        category of problems where trust and accountability are the product. AI governance is that
        category. This capstone was a small, concrete version of the work I want to spend my career
        doing at scale.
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
        each citation individually, I have written a brief synthesis for each cluster describing how
        these references shaped the design decisions I actually made. Each cluster synthesis below
        speaks to every entry grouped under it, rather than repeating a near-identical annotation
        entry by entry.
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
        My decision to enforce RBAC at the database layer rather than in application middleware came
        directly from working through the Supabase RLS documentation alongside the PostgreSQL RLS
        specification. The Supabase guide introduced the JWT-claims pattern for gating row access;
        the PostgreSQL reference was necessary for the edge cases Supabase's examples did not cover,
        specifically the nullable foreign key on <code>audit_events</code> and the conditional policy
        allowing system-generated rows with a null actor. The Supabase database functions reference
        supported the atomic duplicate-detection check at intake, which runs as a stored function to
        prevent concurrent submissions from slipping through.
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
        Two Playwright references shaped my test suite's structure in complementary ways. The core
        documentation provided the page object model pattern, authentication state reuse (which kept
        the suite fast by authenticating each gate-role user once at setup), and network mocking for
        isolating tests from live Supabase calls during CI. The best practices guide pushed me toward
        testing from the user's perspective, using accessible role and label text rather than CSS
        selectors, which made the tests resilient to layout changes and readable as documentation of
        expected behavior.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>Playwright documentation.</em> https://playwright.dev/docs/intro</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Playwright. (2024). <em>Best practices.</em> Playwright Documentation. https://playwright.dev/docs/best-practices</p>
      </div>

      <h3 id="bib-methodology">Engineering Methodology: Continuous Delivery and Refactoring</h3>
      <p className="bib-cluster">
        Fowler's <em>Refactoring</em> influenced how I approached the audit-display bug fix: rather
        than adding conditional logic to the display component, I moved data-resolution to the query
        layer, an application of making implicit things explicit in the right place. Humble and
        Farley's testing pyramid from <em>Continuous Delivery</em> gave me the framework for
        understanding, after the fact, why the two critical bugs were invisible to my unit test suite:
        they were integration-layer failures that only the E2E layer could reach. Both books argued
        for positions I had arrived at empirically during the project, which made reading them
        retroactively a useful way to put language to what I had experienced.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Fowler, M. (2018). <em>Refactoring: Improving the design of existing code</em> (2nd ed.). Addison-Wesley Professional.</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Humble, J., &amp; Farley, D. (2010). <em>Continuous delivery: Reliable software releases through build, test, and deployment automation.</em> Addison-Wesley Professional.</p>
      </div>

      <h3 id="bib-frontend">Frontend: React and TypeScript</h3>
      <p className="bib-cluster">
        The React documentation was my primary reference for hooks and state management patterns
        throughout the frontend, particularly for lifting state to control gate action visibility
        based on the authenticated user's role. The TypeScript handbook was essential for the
        audit-display patch: understanding how TypeScript models nullable types from a PostgreSQL
        nullable column (via Supabase's generated types) clarified why{' '}
        <code>actor?.display_name ?? 'System'</code> was the right null-safe pattern rather than
        a conditional block. My AWS Solutions Architect and ML Engineer certifications gave me
        enough infrastructure fluency to reason about the deployment context without needing to
        look up fundamentals.
      </p>
      <div className="bib-entry">
        <p className="bib-ref">Meta Open Source. (2024). <em>React documentation.</em> https://react.dev</p>
      </div>
      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>TypeScript handbook.</em> https://www.typescriptlang.org/docs/handbook</p>
      </div>

      <h3 id="bib-governance">Governance Frameworks: RBAC, ABAC, and AI Principles</h3>
      <p className="bib-cluster">
        The NIST ABAC publication informed my RBAC vs. ABAC decision for gate assignment. I chose
        static roles (RBAC) rather than per-submission attributes because static roles are simpler
        to audit: the policy is in the database schema, not buried in per-row attribute logic. That
        trade-off made sense for the current scope; the next-steps roadmap includes per-connector
        delegation, which would require moving toward attribute-based assignment. The OECD AI
        Principles (particularly accountability and transparency) provided the conceptual grounding
        for why a governance tool needs an append-only audit log rather than a mutable status field.
        Accountability, in the OECD framing, requires knowing not just the current state of a
        decision but the full history of how it was reached, which is exactly the design constraint
        that shaped the audit_events schema.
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
