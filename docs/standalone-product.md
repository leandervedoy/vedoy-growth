# Growth product ownership

Growth is a standalone product of Vedoy Studio. Studio sells development, design, hosting and consulting independently of Growth subscriptions. Growth owns business workspaces, capability selection and industry workflows; Studio owns marketing and service delivery. Canvas owns content authoring; Insights owns publication snapshots; Vedoy ID owns identity. Never share service-role credentials across clients.

## Migration gates

1. Inventory production Studio routes, data, integrations and customer memberships; map each to Growth or Studio ownership. Existing Studio remains live until parity is verified.
2. Establish organization-scoped access with explicit tenant selection; test cross-tenant denial and role escalation. Do not migrate secrets or customer records into Git.
3. Implement versioned shared API contracts, OAuth integration with validated issuer/audience, and explicit organization membership checks. No implicit trust from a shared login.
4. Move business functions incrementally, including Standards/Branding, Insights, Canvas integration and industry workflows. Preserve existing customer URLs and signed document versions.
5. Establish billing entitlements, usage metering, customer portal, and separate service purchasing. No new charges from capability planning.
6. Validate builds, end-to-end authorization, migrations, backup/restore and rollback. Deploy preview first; production domain change only after parity and approval.

## Domain

Existing Growth URL referenced by README: growth.vedoy.store. Proposed branded domain: growth.vedoystudio.no. Verify ownership and existing deployment before adding alias; preserve old URLs. No DNS changes in this PR.

## Industry packs

Packs are combinations of reusable capabilities, not separate applications. The current planner is read-only planning with temporary selection, not persisted entitlements or operational functionality. Use server-side authorization and tenant-scoped persistence before enabling workflows. Prioritize restaurant ordering, then credential expiry and fleet assets. Do not store unnecessary driver license images or identifiers. Mandatory safety messages and restricted investor content require separate authorization.
