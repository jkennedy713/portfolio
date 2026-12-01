import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import '../assets/styles/Capstone.scss';

type TabPanelProps = { children?: React.ReactNode; index: number; value: number };

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

// ─── Tab 1: Capstone Overview ───────────────────────────────────────────────

function CapstoneOverview() {
  return (
    <div className="capstone-prose">
      <h3>AI Governance Tracker</h3>
      <p>
        AI Governance Tracker is a full-stack web application designed to manage the lifecycle of AI
        connector integrations within an organization. The tool addresses a real and growing challenge:
        as AI-powered services proliferate across enterprises, teams need a structured, auditable
        process for evaluating, approving, and governing each connector before it reaches production.
      </p>
      <p>
        The application implements a four-gate approval workflow — product, engineering, security, and
        compliance — with role-based access control (RBAC) so that each reviewer only sees and acts on
        the gates relevant to their function. Every action is recorded in a full audit log, giving
        compliance teams a verifiable chain of custody for every approval decision.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 1 — Four-Gate Approval Workflow</div>
        <p>
          A connector submission enters the intake queue, where duplicate detection prevents the same
          connector from being submitted twice under an active review. It then advances sequentially
          through the Product Gate, Engineering Gate, Security Gate, and Compliance Gate. Any gate
          reviewer may reject the submission, which halts progression and records the rejection reason
          in the audit log. Only a submission that clears all four gates reaches "Approved" status.
        </p>
      </div>

      <h3>Technology Stack</h3>
      <ul>
        <li><strong>Backend / Database:</strong> Supabase (PostgreSQL) with row-level security policies enforcing RBAC</li>
        <li><strong>Frontend:</strong> React with TypeScript, deployed via StudioShare (us-west-2)</li>
        <li><strong>End-to-End Testing:</strong> Playwright — happy-path flow, gate rejection flow, and audit log verification</li>
        <li><strong>Authentication:</strong> Supabase Auth with JWT-based role assignment</li>
      </ul>

      <h3>Key Features</h3>
      <ul>
        <li>Connector intake form with real-time duplicate detection</li>
        <li>Four-gate sequential approval with role-restricted gate actions</li>
        <li>Full audit history: every status change, approval, rejection, and actor recorded</li>
        <li>Archived connector name handling — previously approved connectors that were later archived
            are surfaced during duplicate checks so reviewers can decide whether to merge or proceed</li>
        <li>Admin dashboard for monitoring all active submissions and their current gate</li>
      </ul>

      <h3>Project Outcomes</h3>
      <p>
        The project delivered a production-ready governance tool that reduces manual coordination
        overhead, eliminates the risk of duplicate AI connector onboarding, and provides auditors
        with a tamper-evident record of every governance decision. The Playwright test suite validates
        all critical user flows on every push, keeping quality gates automated.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 2 — Commit: fix(audit-display)</div>
        <p>
          A late-cycle fix addressed two edge cases discovered during testing: null actor values on
          system-generated audit events (which caused display errors in the history view) and connector
          name rendering for archived connectors (whose names were not being resolved at query time).
          Both were resolved by joining the connectors table in the audit query and adding null-safe
          rendering in the UI component.
        </p>
      </div>
    </div>
  );
}

// ─── Tab 2: User's Perspective ──────────────────────────────────────────────

function UsersPerspective() {
  return (
    <div className="capstone-prose">
      <h3>Submitting a Connector for Review</h3>
      <p>
        You are a product manager whose team wants to integrate a new AI-powered analytics service
        into your company's data platform. Before that connector can go anywhere near production, it
        has to pass through your organization's governance process — and that process now lives in
        the AI Governance Tracker.
      </p>
      <p>
        You open the tool and land on the submission form. You fill in the connector's name, describe
        what it does, and hit submit. The system immediately checks whether this connector has been
        submitted before. If it has — even under a slightly different submission — you see a warning
        before you proceed. If the same connector was once approved and later archived, the tool tells
        you that too, so you can decide whether this is a new connector or a continuation of the
        previous one.
      </p>

      <h3>Watching It Move Through the Gates</h3>
      <p>
        Once your submission is in, you can see exactly where it stands. The status view shows you
        the current gate — Product, Engineering, Security, or Compliance — and whether it is waiting
        for review, approved at that gate, or rejected. You do not need to email anyone to find out
        what is happening. The status is live, and each gate's reviewer gets notified when it is
        their turn.
      </p>
      <p>
        If a reviewer at any gate rejects the connector, you receive that feedback immediately. The
        rejection reason is recorded in the audit log, and you can see exactly who made the decision
        and when. If you address the concern and want to resubmit, you start a new submission — the
        previous one stays in the record as rejected, keeping the audit trail clean.
      </p>

      <h3>Role-Based Views</h3>
      <p>
        Your experience in the tool depends on your role. As a submitter, you see your own connectors
        and their status. As a gate reviewer — say, a security engineer assigned to the Security Gate
        — you see only the submissions waiting for your review, and you can approve or reject with a
        required comment. You cannot touch gates outside your responsibility. An admin sees everything:
        all active submissions, all gate statuses, and the full audit history for any connector.
      </p>

      <h3>The Audit Trail</h3>
      <p>
        Every action taken in the system is recorded automatically. You never have to remember to log
        something. When your compliance team needs to demonstrate that a connector was properly
        reviewed before going live, they can pull the full history: who submitted it, which reviewers
        approved each gate, what comments were left, and the exact timestamps. That paper trail exists
        whether the connector was approved smoothly or went through several rejection cycles.
      </p>
      <p>
        The result is a governance process that feels less like bureaucracy and more like a system
        working for you — one that keeps everyone informed, keeps decisions accountable, and removes
        the guesswork about where any connector stands at any given moment.
      </p>
    </div>
  );
}

// ─── Tab 3: Developer's Perspective ─────────────────────────────────────────

function DevelopersPerspective() {
  return (
    <div className="capstone-prose">
      <h3>Architecture & Data Model</h3>
      <p>
        The application is built on Supabase, using PostgreSQL as the backing store with row-level
        security (RLS) policies as the primary enforcement layer for RBAC. Rather than handling
        authorization in application middleware, every query runs against the database with the
        authenticated user's JWT, and RLS policies determine what rows that user can read or write.
        This means authorization cannot be bypassed by a client-side change — the database enforces it.
      </p>
      <p>
        The core data model centers on three tables: <code>connectors</code> (the submission record),{' '}
        <code>gate_reviews</code> (one row per gate per connector, tracking status and reviewer),
        and <code>audit_events</code> (append-only log of every state transition). The gate_reviews
        table enforces that a connector must have an approved row for gate N before gate N+1 can be
        acted on, implemented as a database constraint rather than application logic.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 1 — Data Model: audit_events</div>
        <p>
          The audit_events table stores connector_id, actor_id (nullable for system events), action,
          previous_status, new_status, comment, and created_at. The nullable actor field was a
          deliberate design choice — system-generated events (such as automatic gate advancement)
          have no human actor, and the schema reflects that rather than forcing a placeholder.
        </p>
      </div>

      <h3>Connector Name Handling</h3>
      <p>
        Duplicate detection on intake runs a query against both active and archived connectors.
        This distinction matters: an archived connector represents a previously approved integration
        that was later decommissioned. If a new submission shares a name with an archived connector,
        the system surfaces that history so the reviewer can decide whether to merge the new
        submission into the archived record (treating it as a reactivation) or proceed as a fresh intake.
      </p>

      <div className="capstone-artifact">
        <div className="artifact-label">Figure 2 — fix(audit-display) Commit</div>
        <p>
          A bug discovered during E2E testing caused the audit history view to crash when an event's
          actor_id was null (system events) or when a referenced connector had been archived (and its
          name was no longer in the active connectors view). The fix joined the connectors table —
          including archived rows — directly in the audit query, and added null-safe rendering in the
          React component: <code>actor?.display_name ?? 'System'</code> and{' '}
          <code>connector?.name ?? '[archived]'</code>. This was a case where the schema's
          intentional nullable foreign key required matching null-safety throughout the read path.
        </p>
      </div>

      <h3>UI/UX Decisions</h3>
      <p>
        The frontend is React with TypeScript. The most consequential UI decision was the gate status
        display: rather than showing a flat list of approvals, the interface renders the four gates
        as a visual pipeline, making the current blocking gate immediately apparent. Gate actions
        (approve/reject) are only rendered for the authenticated user's assigned gate, enforced both
        by the UI (to avoid confusion) and by RLS (to prevent bypass).
      </p>
      <p>
        The submission form includes an inline duplicate-check that fires on name blur, before the
        user submits. Surfacing this early — rather than as a post-submit error — reduces friction
        and prevents wasted review cycles on a connector that is already in flight.
      </p>

      <h3>Testing & Quality</h3>
      <p>
        The Playwright E2E suite covers three flows: the happy path (submission through all four gate
        approvals to final approval), the rejection flow (a gate rejection with comment verification),
        and audit log verification (confirming that the correct events appear in the history after
        each action). These tests run against a seeded test database with known users for each gate
        role, so they are deterministic and do not depend on production data.
      </p>
      <p>
        Writing the E2E suite before the final integration work surfaced two bugs — the null actor
        crash and the archived name resolution — that unit tests had not caught because they tested
        components in isolation. The integration tests exercised the full stack together and exposed
        the gaps in the query layer. This experience reinforced the value of testing at the system
        boundary, not just at the component level.
      </p>
    </div>
  );
}

// ─── Tab 4: My Perspective ───────────────────────────────────────────────────

function MyPerspective() {
  return (
    <div className="capstone-prose">
      <h3>Learning to Build for the System, Not Just the Feature</h3>
      <p>
        Before this project, most of my instinct as a developer was to solve the problem in front of
        me and move on. I would implement the feature, write a test for it, and ship it. What this
        capstone taught me — through the specific experience of designing a four-gate approval workflow
        on top of a PostgreSQL database — is that the hardest part of building software is not the
        feature itself. It is understanding how the feature lives inside a system of other features,
        and what happens at the edges where they meet.
      </p>
      <p>
        The archived connector name bug is a small example of something I now see everywhere. When I
        designed the audit log, I thought about it as a record of events. I did not think about it
        as a query that would need to join data that might no longer exist in its original form. The
        bug only appeared when I tried to display that history months after the initial schema was
        written. That gap — between designing data and querying data — is something I had read about
        but had never felt as directly as I did when my own UI crashed on my own schema.
      </p>
      <p>
        I came away from this project with a new instinct: before I finalize any data model, I write
        the queries I expect to run against it. Not the insert queries. The read queries, the join
        queries, the edge-case queries. That discipline would have caught the null actor issue in
        design rather than in testing.
      </p>

      <h3>What Automated Testing Actually Costs</h3>
      <p>
        I have written unit tests throughout my work. I have believed in them, used them, and argued
        for them. What I had undervalued — until the Playwright suite on this project — was the cost
        of writing tests that only test what is easy to test. Unit tests for components in isolation
        gave me confidence in the components. They gave me no information about whether the components
        worked together.
      </p>
      <p>
        The E2E suite was slower to write and slower to run. It required a seeded test database, role
        management, and careful sequencing of steps. But it was the E2E suite that caught the two most
        consequential bugs in the project, both of which were integration-layer failures invisible to
        any component-level test. I learned that the value of a test is proportional to how close it
        gets to the actual user experience, and that I had been systematically underinvesting in that layer.
      </p>
      <p>
        More than the specific bugs, what I took from this experience is a framework for thinking
        about where tests live and what they can and cannot see. I now think of my test suite as a
        pyramid, and I am much more deliberate about whether a gap I am filling belongs at the unit
        layer, the integration layer, or the end-to-end layer.
      </p>

      <h3>Governance as a Design Problem</h3>
      <p>
        This project was, at its core, about governance — about how organizations make decisions about
        AI tools, and how to give that process structure without making it a bottleneck. That framing
        was new for me. I am accustomed to thinking about software in terms of users and features.
        This project asked me to think about software in terms of processes and accountability.
      </p>
      <p>
        The insight that changed how I approached the design was realizing that the audit log is not
        a feature — it is the product. Everything else in the system exists to generate the audit log
        faithfully. The approvals, the roles, the gate sequence — all of it only matters insofar as
        it produces a trustworthy record that a compliance team can rely on. Once I saw it that way,
        the design decisions got clearer. When I was uncertain whether to handle something in
        application code or in the database, I asked: which approach produces a more trustworthy audit
        record? The answer was almost always the database.
      </p>

      <h3>The Gap Between Working and Production-Ready</h3>
      <p>
        I have shipped code I was proud of that later caused incidents. What I have been slow to fully
        internalize — and what this project forced me to confront — is the gap between code that works
        in my testing environment and code that is production-ready. The null actor crash is a
        representative example. The feature worked for every test case I ran by hand. It failed on a
        system-generated event I had not thought to test for, in a display path I had not thought to
        test at all.
      </p>
      <p>
        Production-readiness is not about code quality in the abstract. It is about coverage: having
        tested the paths that real users will take, including the ones you did not design for. The
        Playwright suite helped me close that gap on this project. What I carry forward is the habit
        of asking, before I consider something done: what happens to this feature when the data it
        expects is missing, archived, null, or in a state I did not design for?
      </p>

      <h3>What This Project Tells Me About the Kind of Engineer I Want to Be</h3>
      <p>
        I entered this capstone thinking of myself primarily as a builder — someone who takes
        requirements and ships features. I am leaving it with a broader sense of what engineering
        means. The features matter. The architecture matters more. The audit trail — the evidence that
        the system did what it was supposed to do — matters most of all in the kind of enterprise
        context this project represents.
      </p>
      <p>
        I want to be the kind of engineer who designs systems that are honest about their own state.
        Systems that know when data is missing and say so, rather than crashing. Systems that keep a
        record of what happened, so that when something goes wrong — and something always goes wrong
        — the evidence exists to understand it. This project gave me a concrete, small-scale experience
        of what that looks like in practice. I am taking that with me.
      </p>
    </div>
  );
}

// ─── Tab 5: Annotated Bibliography ───────────────────────────────────────────

function AnnotatedBibliography() {
  return (
    <div className="capstone-prose">
      <p>
        The following sources informed the design, implementation, and testing decisions in this
        project. Sources are grouped by the technical theme they primarily address.
      </p>

      <h3>Supabase, PostgreSQL & Row-Level Security</h3>
      <p className="bib-cluster">
        These sources grounded the data model and authorization architecture. The row-level security
        approach — enforcing RBAC at the database layer rather than the application layer — emerged
        directly from the Supabase documentation and the PostgreSQL RLS specification.
      </p>

      <div className="bib-entry">
        <p className="bib-ref">Supabase. (2024). <em>Row level security.</em> Supabase Documentation. https://supabase.com/docs/guides/auth/row-level-security</p>
        <p className="bib-annotation">This documentation chapter was the primary reference for implementing RLS policies on the connectors, gate_reviews, and audit_events tables. It introduced the pattern of using the authenticated user's JWT claims to gate row access, which became the foundation of the RBAC implementation. The examples in this guide directly informed the policy syntax used to restrict gate_reviews writes to the user whose role matches the gate.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">PostgreSQL Global Development Group. (2024). <em>Row security policies.</em> PostgreSQL 16 Documentation. https://www.postgresql.org/docs/current/ddl-rowsecurity.html</p>
        <p className="bib-annotation">The authoritative reference for the SQL syntax underlying Supabase's RLS abstraction. This documentation was necessary when the Supabase guide's examples did not cover the specific constraint needed — particularly for the nullable foreign key on audit_events and the conditional policy that allows system-generated rows with a null actor_id.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">Supabase. (2024). <em>Database functions.</em> Supabase Documentation. https://supabase.com/docs/guides/database/functions</p>
        <p className="bib-annotation">Used as a reference for PostgreSQL stored functions invoked during the duplicate-detection check at intake. The duplicate check is implemented as a database function (rather than application-layer query construction) to ensure it runs atomically and cannot be circumvented by concurrent submissions.</p>
      </div>

      <h3>React & TypeScript</h3>
      <p className="bib-cluster">
        These sources supported the frontend implementation, particularly the type-safe patterns for
        component props, event handling, and conditional rendering that the TypeScript codebase required.
      </p>

      <div className="bib-entry">
        <p className="bib-ref">Meta Open Source. (2024). <em>React documentation.</em> https://react.dev</p>
        <p className="bib-annotation">The primary reference for React patterns used throughout the frontend — specifically the hooks documentation (useState, useEffect) and the patterns for lifting state to control gate action visibility based on the authenticated user's role. The updated React docs (react.dev rather than the legacy site) were particularly useful for understanding the recommended approach to derived state and avoiding redundant state management.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>TypeScript handbook.</em> https://www.typescriptlang.org/docs/handbook</p>
        <p className="bib-annotation">Used as a reference for TypeScript's optional chaining and nullish coalescing operators, which were central to the fix(audit-display) patch. The null-safe rendering pattern (actor?.display_name ?? 'System') required understanding how TypeScript models nullable types from a PostgreSQL nullable column, and this handbook clarified the type inference behavior when querying through Supabase's generated types.</p>
      </div>

      <h3>End-to-End Testing with Playwright</h3>
      <p className="bib-cluster">
        The Playwright documentation and best-practice guides were essential for structuring the E2E
        test suite around realistic user flows rather than component interactions.
      </p>

      <div className="bib-entry">
        <p className="bib-ref">Microsoft. (2024). <em>Playwright documentation.</em> https://playwright.dev/docs/intro</p>
        <p className="bib-annotation">The primary reference for Playwright's test runner, the page object model pattern, and the network mocking utilities used to isolate tests from live Supabase calls during CI runs. The documentation's section on authentication state reuse was directly applied to avoid re-authenticating each of the four gate-role test users on every test case.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">Playwright. (2024). <em>Best practices.</em> Playwright Documentation. https://playwright.dev/docs/best-practices</p>
        <p className="bib-annotation">This guide's recommendation to test from the user's perspective — using visible labels and roles rather than CSS selectors or test IDs — shaped how the E2E suite interacts with the UI. The gate action buttons are located by their accessible role and label text, which makes the tests resilient to layout changes and more legible as documentation of expected behavior.</p>
      </div>

      <h3>Security, RBAC & AI Governance</h3>
      <p className="bib-cluster">
        These sources provided conceptual grounding for the governance model and informed the RBAC
        design decisions, particularly around separation of duties in multi-gate approval workflows.
      </p>

      <div className="bib-entry">
        <p className="bib-ref">NIST. (2020). <em>Guide to attribute based access control (ABAC) definition and considerations</em> (NIST Special Publication 800-162). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-162</p>
        <p className="bib-annotation">This publication informed the distinction between role-based and attribute-based access control, which was relevant when deciding whether the gate assignment should be a static role or a per-submission attribute. The final design uses static roles (RBAC) for simplicity and auditability, a choice this document's comparative analysis supported.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">OECD. (2024). <em>OECD AI principles.</em> OECD.AI. https://oecd.ai/en/ai-principles</p>
        <p className="bib-annotation">The OECD AI principles — particularly accountability and transparency — provided the conceptual framework for why a governance tool needs an append-only audit log rather than a mutable status field. The principle of accountability requires not just knowing the current state of a decision, but knowing the full history of how it was reached.</p>
      </div>

      <h3>Software Engineering Methodology</h3>
      <p className="bib-cluster">
        These sources supported broader engineering decisions about architecture, testing strategy,
        and the relationship between schema design and query design.
      </p>

      <div className="bib-entry">
        <p className="bib-ref">Fowler, M. (2018). <em>Refactoring: Improving the design of existing code</em> (2nd ed.). Addison-Wesley Professional.</p>
        <p className="bib-annotation">The refactoring patterns in this text influenced the approach to the fix(audit-display) patch. Rather than adding conditional logic to the existing display component, the fix moved the data resolution responsibility to the query layer — a refactoring that made the component simpler and the query more explicit. Fowler's principle of making implicit things explicit was directly applicable.</p>
      </div>

      <div className="bib-entry">
        <p className="bib-ref">Humble, J., & Farley, D. (2010). <em>Continuous delivery: Reliable software releases through build, test, and deployment automation.</em> Addison-Wesley Professional.</p>
        <p className="bib-annotation">The testing pyramid model from this text — unit tests at the base, integration tests in the middle, E2E tests at the top — provided the framework for evaluating why the two critical bugs were not caught by the unit test suite. The book's argument that E2E tests are expensive but irreplaceable for validating user-facing flows was borne out directly in this project.</p>
      </div>
    </div>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export default function Capstone() {
  const [tab, setTab] = useState(0);

  return (
    <div id="capstone">
      <div className="items-container">
        <h1>Capstone Project</h1>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 1 }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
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

        <TabPanel value={tab} index={0}><CapstoneOverview /></TabPanel>
        <TabPanel value={tab} index={1}><UsersPerspective /></TabPanel>
        <TabPanel value={tab} index={2}><DevelopersPerspective /></TabPanel>
        <TabPanel value={tab} index={3}><MyPerspective /></TabPanel>
        <TabPanel value={tab} index={4}><AnnotatedBibliography /></TabPanel>
      </div>
    </div>
  );
}
