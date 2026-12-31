# Match Operations · Analyst and reviewer handoffs

A match can spend more time waiting for review than it takes to tag the footage. This prototype puts assignment, analysis, review and rework into a shared record so a manager can trace the delay.

## Follow a fictional match

```mermaid
stateDiagram-v2
    [*] --> Assigned
    Assigned --> Analysis
    Analysis --> Review
    Review --> Rework : Reviewer requests changes
    Rework --> Review : Analyst resubmits
    Review --> Completed : Approved
    Completed --> [*]
```

| Role | Where to start | What to check |
| --- | --- | --- |
| Manager | [Admin portal](src/app/components/AdminPortal.tsx) | Client, fixture and analyst assignment |
| Analyst | [Analysis workflow](src/app/components/AnalystWorkflowDialog.tsx) | Progress, elapsed time and handoff |
| Reviewer | [Review workflow](src/app/components/ReviewerWorkflowDialog.tsx) | Errors, rework and disposition |

**Example.** A synthetic match spends 6.5 hours in analysis and 1.5 in review. Eight hours of recorded work can span a longer window if the handoff sits in a queue. Compare timestamps before interpreting turnaround.

## Architecture

The React client uses a Supabase function for match creation, updates and CSV export. The [server](supabase/functions/server/index.tsx) delegates storage to a [key-value adapter](supabase/functions/server/kv_store.tsx). The adapter documents the expected table structure.

## Local preview

```bash
git clone https://github.com/rudra0812/Centralizematchsummary.git
cd Centralizematchsummary
pnpm install
pnpm dev
```

Without configuration, the app displays setup guidance. For a functional preview, use a dedicated sandbox with the table described above and the function mounted at `make-server-968c49f6`. Copy `.env.example` to `.env.local`, set the project ID and public anonymous key, then restart Vite. Keep service credentials exclusively on the server.

## Review checklist

- Use only fictional fixtures. **Create Demo Data writes records** to the configured backend.
- Verify a return to analysis after a reviewer requests changes. Inspect [sample scenarios](E2E_TESTING_SUMMARY.md) and [standalone dialogs](STANDALONE_POPUPS_README.md).
- Run `pnpm build` to check the frontend bundle. This does not exercise the remote database.
- Before using real records, enforce authenticated access and authorization per role on the server. A role-specific screen alone provides no access control.

[Attributions](ATTRIBUTIONS.md) · [Original design](https://www.figma.com/design/F7knMXB0iLqV5BIg3EAlAK/Untitled)
