# Nexus AI — scalable platform roadmap

## Current migration (phase 1)
Next.js 16 App Router, React 19, strict TypeScript, Node 22+, Vercel runtime. The public homepage is composed of feature-level React server components. Existing green CSS, bilingual dataset (21 provinces / 63 example experiences), map and planner behavior are preserved. The original browser controller is isolated in DiscoveryBootstrap and public/app.mjs as a compatibility boundary; this is an incremental migration, not yet a full React-state rewrite. Supabase Auth / RLS from the account branch remains intact. Do not add new features to that controller. Avoid client-side navigation to/from the legacy shell until its controller is replaced with lifecycle-safe React hooks.

```
src/
  app/                    # routes, layout, metadata, route handlers
    api/auth-config/
    api/nomad-plan/
  components/site/        # header, hero, footer
  features/
    discovery/            # catalog and shared landing composition
    planner/              # planner UI
    heritage/             # heritage browsing UI
    account/              # authentication and account UI
  server/                 # server-only API implementation
lib/                      # portable planner domain logic
public/                   # static images, bilingual data, PWA, compatibility JS
supabase/migrations/      # versioned database migrations and RLS
tests/                    # existing unit/regression tests
docs/                     # architectural decisions
```
The offline shell is generated from the same React components during build. The service worker caches only the public allowlist; no API response, auth config, private route, conversation, or user-data response enters the PWA cache. The production build is not a static export. Vercel's native Next.js runtime handles routes; the old standalone HTTP server is removed.

## Target architecture — planned, not yet implemented
Modular monolith, with independently testable feature domains, explicit data access boundaries, migrations and API contracts. Begin with one Next.js deployment and one managed PostgreSQL database. Use server components for public discovery and server-side data access, client components for map/forms, route handlers for HTTP integrations. Use Supabase Auth and RLS for all user data. Realtime channels must authorize participants; media uses private storage and scoped signed URLs. Introduce background jobs and a queue only once usage warrants them. PostGIS spatial queries use indexed approximate public locations; precise locations are revealed only when authorized and necessary.

### Future domain boundaries
- Identity: user profiles, role assignments, consent records, session/recovery, account deletion/export.
- Hosts: verified herder/guide profiles, onboarding, service listings, availability, verification evidence (private).
- Travelers: trip plans, favorites, booking requests, traveler dashboard.
- Marketplace: request → host acceptance → confirmed → completed/cancelled; transactional booking and idempotency to avoid duplicates. Do not imply payment, insurance, licensing or booking capability until implemented and reviewed.
- Heritage: evidence-backed tangible and intangible heritage records, bilingual descriptions, reference and media rights, consent where necessary, moderation and revision history, restricted-location classification.
- Messaging: participant-only conversations, spam/abuse reporting and moderation, notification preferences.
- Administration: reviewer and support tools, role-specific permissions, audit logs. No self-granted administrator or host-verification permissions.
- Operations: structured monitoring without PII/tokens, rate limits, backups/restore drills, load tests, accessibility and security regression tests.

### DB design concepts (not migrations yet)
| entity | scope and ownership |
|---|---|
| auth.users, nexus_profiles, nexus_trips | existing owner-only private records |
| roles, host_profiles, host_verifications | controlled role assignments; reviewed public profile separated from private verification |
| listings, listing_availability, bookings | approved listings public; reservation details to participants only |
| conversations, conversation_members, messages | authorized members only; moderation pathway |
| heritage_records, heritage_translations, heritage_sources, heritage_media, heritage_reviews | published verified records public; drafts/restricted data reviewer-only |
| consent_records, privacy_requests, audit_events | owner/request handlers as appropriate; audit logs inaccessible to normal users |
| reports | only authorized report handlers and appropriate reporter status |

Keep public queries separate from private record views. All new tables use explicit minimal grants and tested RLS policies; test identity A vs B, anonymous, host vs traveler and reviewer authorization. Never expose service-role credentials to clients. Review session strategy before adding private server-rendered pages: server-side Supabase authentication and verified identities, secure cookies as supported, CSRF protections and no private response caching. Current browser SDK session persists locally and is restricted to this existing UI; protect against XSS and avoid third-party scripts. Enforce validation, rate limits, quotas, and least privilege on server operations. Password management is delegated to Supabase. Do not send PII or private locations to AI prompts. The current planner sends only public catalog inputs.

## Heritage and personal data governance — release gates
The official Mongolian laws on [Protection of Cultural Heritage](https://legalinfo.mn/mn/detail/10439) and [Protection of Personal Information](https://legalinfo.mn/mn/detail?lawId=16390288615991&type=11) are baseline sources. Obtain local legal and cultural expert review before launching a real marketplace or claiming compliance; technical controls alone are not legal compliance. Also assess tourism, consumer, payment, protected-area, intellectual property and applicable cross-border transfer obligations as relevant.

- Heritage content: submit as draft, require primary/credible sources, licensing/permission, cultural-holder consultation where relevant, moderator review, published/rejected/corrected status. Show source, author/publisher, reviewed date and permitted uses; distinguish examples from verified records. No automatic AI publication. Allow correction, withdrawal, and reporting. Sensitive cultural practices, sacred sites, archaeological material and vulnerable location data should not be published without appropriate authorization. Show approximate public location instead of private coordinates; booking participants receive exact details only if necessary.
- Privacy: collect only necessary data; record purpose and lawful basis, privacy notice and consent where required; separate optional preferences from required data. No identity document storage by default. Define retention/deletion schedules, contact/support, export/correction/deletion processes and incident response. Evaluate Supabase hosting region and any international transfer requirements before collecting real user data. Keep logs and backups protected and time-limited. Test access isolation and account recovery. Do not publish home addresses, phone numbers or sensitive documents.
- Marketplace: obtain host permission before publication, establish transparent booking/cancellation and dispute handling, verify host/guide requirements, disclose demo listings, prohibit unsafe/off-limits tours; defer payments until separately reviewed. 
- Before real users: legal review, threat model, data processing inventory, privacy notice and terms, role/RLS test suite, accessibility/load test, operational monitoring and backup restoration.

## Sequence
1. Finish React transition of existing catalog/account controllers; verify live Supabase email/Google flows and production preview.
2. Add verified heritage data and moderation, with source/licensing fields and safe map geometry.
3. Add verified host onboarding/listings, traveler requests and access-control tests.
4. Add private messaging, notifications, reporting, moderation and cancellation flow with operational limits.
5. Add review/booking/optional payment features only after legal and operational review. Scale via indexes, pagination, caching public queries, connection pooling, queue and observability based on measured workload.
