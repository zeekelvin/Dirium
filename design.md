Dirium.com – The Future of Africa’s Heavy Equipment & Logistics Network
Version: v1.0
Authors: Dirium Core
Date: 2025-10-31
Status: Draft for review (ready for build)
 
0) Executive Summary
Dirium.com is a full‑stack digital marketplace unifying Equipment Rentals, Spare Parts, and a Mini Load Board for construction logistics across Africa. Phase 1 focuses on Nigeria with a product-market fit pilot and a build that can scale to Ghana, Kenya, and Angola. We combine verified seller onboarding, escrowed payments, and geo‑tracking with a clean, modern UX.
Core Goals (Phase 1): - Launch a web app with three integrated verticals + unified user dashboard + admin panel. - Implement escrow payments, KYC/verification badges, basic tracking, insurance proof capture, and transactional messaging. - Validate with an early cohort (equipment owners, parts dealers, truckers/haulers, shippers).
Two Build Tracks: - Track A (AWS-first): Elastic, enterprise-grade. Best if raising capital quickly. - Track B (Lean stack): Vercel + Supabase + Stripe + Mapbox + Sanity. Faster/cheaper POC with smooth migration path.
Key outcomes: seller liquidity, buyer trust, reliable fulfillment, and measurable velocity in listings → bids → transactions.
 
1) Product Vision & Strategy
Vision: Become the “Rubbl + DAT + Jumia Parts” hybrid for Africa’s construction market by digitizing rentals, spares, and loads into one trustable system.
Problem: 70%+ of construction logistics in Nigeria remains offline (phone/WhatsApp). This leads to opacity, fraud risk, and slow cycles.
Solution: A unified marketplace with vetted participants, clear listings, secure payments, and integrated logistics workflows and documents.
North-Star Metric: Gross Merchandise Value (GMV) with healthy Take Rate and 60‑day cohort retention for Sellers & Carriers.
Guardrails: Safety (KYC), dispute resolution, fair fee structure, and verifiable transaction history.
 
2) Personas & Jobs-To-Be-Done (JTBD)
1.	Contractor / Site Manager (Buyer/Renter/ Shipper)
JTBD: Find available machines, rent at fair price, get spares quick, move goods with predictable costs and timing.
2.	Equipment Owner (Supplier)
JTBD: Monetize idle fleet, reduce churn/friction, get paid on time, reduce fraud risk (escrow + insurance).
3.	Spare Parts Dealer (Seller)
JTBD: Expand reach beyond local networks, manage inventory and pricing, handle returns with dispute protection.
4.	Trucker / Hauler (Carrier)
JTBD: Fill backhauls, find verified loads, reduce payment delays via escrow, provide location updates efficiently.
5.	Dispatcher / Broker
JTBD: Post/coordinate loads, match carriers quickly, manage docs (BOL/PoD), track milestones.
6.	Admin / Ops (Dirium)
JTBD: Approve/KYC users, monitor risk & disputes, manage fees, run promotions, analyze performance.
 
3) Phase 1 Scope (Prototype)
Included: - Equipment Rentals Marketplace: Listing creation, search/filter, booking request, escrow, handover checklist, rating. - Spare Parts Exchange: Catalog/listing, inventory status, cart/checkout, shipping options, escrow, returns window. - Mini Load Board: Shipper posts load; carrier bids/accepts BIN; simple tracking (checkpoints + optional GPS share); insurance proof capture; final Proof of Delivery (PoD) upload. - Unified Dashboard: Orders, rentals, loads, messages, KYC status, payouts. - Admin Panel: KYC review, disputes, payouts release, fee/tax rules, content moderation.
Deferred (Phase 2+): - Native mobile apps, telematics integrations (OBD/IVMS), dynamic pricing, credit underwriting, multi‑warehouse inventory sync, automated insurance quoting API.
 
4) Non-Goals (Phase 1)
•	No instant lending/credit issuance.

•	No automated cross‑border customs clearance.

•	No marketplace self‑insurance underwriting (use third-party proof/attachments).
 
5) Competitive & Differentiation Notes
•	Differentiator 1: Single account for rentals + parts + loads (reputation and KYC carry across verticals).
•	Differentiator 2: Escrow-first workflow with milestone releases and transparent fees.
•	Differentiator 3: Africa-first logistics UX (airtime-based OTP, WhatsApp notifications, offline-friendly flows).
 
6) System Architecture (Overview)
Core Services: - Identity & Access (IAM/KYC)
- Catalog & Listings (Equipment, Parts, Loads) - Transactions & Escrow (Orders, Rentals, Bids, Invoices, Payouts) - Fulfillment & Tracking (Checkpoints, GPS share links, documents: BOL/PoD) - Messaging & Notifications (in‑app + email + WhatsApp/SMS) - Admin & Risk (KYC, fraud checks, disputes)
Event Bus: emits ListingCreated, OrderPaid, LoadBooked, CheckpointHit, DisputeOpened, PayoutReleased.
Search Index: for listings and loads (full‑text + geo‑filters).
Storage: relational DB for core entities; object storage for images/docs.
Observability: logs, metrics (P50/90), tracing, audit trails.
 
7) Recommended Stacks
Track A – AWS First (Scalable)
•	Frontend: Next.js (SSR/ISR) on AWS Amplify or CloudFront + S3.

•	API: AWS API Gateway + Lambda (Node.js/TS) or ECS Fargate (NestJS).

•	Data: Amazon RDS (PostgreSQL), OpenSearch for search, ElastiCache (Redis) for queues/sessions.

•	Auth/KYC: Cognito + Onfido/SmileID (Africa KYC).

•	Payments: Stripe + Paystack/Flutterwave (escrow via Stripe Connect Custom or marketplace-style split).

•	Storage: S3 for media/docs.

•	Maps/Geo: Mapbox or AWS Location Service.

•	Notifications: SNS + SES + WhatsApp via Twilio.
•	Analytics/BI: Athena + QuickSight.

•	Infra as Code: CDK/Terraform.

•	CI/CD: CodePipeline or GitHub Actions.
Track B – Lean POC (Cost-Optimized)
•	Frontend: Next.js (Vercel).

•	API & DB: Supabase (Postgres + Auth + Edge Functions).

•	Search: Typesense/Meilisearch (managed) or Postgres trigram/tsvector.

•	Payments: Stripe (Connect) + Paystack/Flutterwave for local rails (manual settlement bridge in Phase 1).

•	Storage: Supabase Storage or Cloudflare R2.

•	CMS: Sanity (marketing pages, help center), or Notion API for ops playbooks.
•	Maps/Geo: Mapbox.

•	Notifications: Resend (email) + Twilio (SMS/WhatsApp).

•	Analytics: PostHog/Umami.

•	CI/CD: Vercel + GitHub Actions.
Migration Note: Start on Track B; move heavy services to AWS as scale/needs grow. Use a thin service layer and keep Postgres schema AWS‑compatible.
 
8) Domain Model (Core Entities)
ASCII ERD (Phase 1)
User ──< KYCVerification
User ──< Device
User ──< Message
User ──< PayoutMethod

User ──< Listing (type: EQUIPMENT|PART)
Listing ──< ListingImage
Listing ──< PriceHistory
Listing ──< Review (by User)
Listing ──< InventoryItem (for PART)

Order ──< OrderItem >── Listing
Order ──< Payment
Order ──< Dispute
Order ──< Shipment (for PART orders)

Rental ── Listing(EQUIPMENT)
Rental ──< RentalChecklist
Rental ──< Payment
Rental ──< Dispute

Load (posted by Shipper: User)
Load ──< Bid (by Carrier: User)
Load ──< TrackingEvent
Load ──< Document (BOL, PoD, Insurance)
Load ──< Payment
Core Tables (selected)
•	users(id, role[BUYER,SELLER,CARRIER,ADMIN], name, email, phone, country, rating, created_at)
•	kyc_verifications(id, user_id, provider, status[PENDING/APPROVED/REJECTED], documents, reviewed_by, reviewed_at)
•	listings(id, seller_id, type, title, description, category, make, model, year, condition, price_type[FIXED/DAY/WEEK], price, currency, location[lat/lng/city/state], availability_json, status)
•	listing_images(id, listing_id, url, sort)
•	orders(id, buyer_id, total_amount, currency, status, escrow_status, payment_intent_id)
•	order_items(id, order_id, listing_id, qty, unit_price)
•	rentals(id, renter_id, listing_id, start_date, end_date, daily_rate, deposit_amount, status, escrow_id)
•	loads(id, shipper_id, origin_json, destination_json, commodity, weight_kg, volume_cbm, dims, ready_date, due_date, bin_price, status)
•	bids(id, load_id, carrier_id, amount, currency, eta_days, message, status)
•	tracking_events(id, load_id, type[PICKED_UP/IN_TRANSIT/CHECKPOINT/DELIVERED], timestamp, lat, lng, note)
•	payments(id, entity_type[ORDER|RENTAL|LOAD], entity_id, amount, currency, provider, status, raw)
•	disputes(id, entity_type, entity_id, opened_by, reason_code, description, status)
 
9) Key User Flows (Happy Paths)
9.1 Equipment Rental (Escrow)
1.	Buyer searches, opens listing, submits booking request (dates, location).

2.	Seller approves → system creates escrow (Stripe Connect).

3.	Buyer pays deposit + first period → status ESCROWED.

4.	Handover: capture checklist + photos; rental ACTIVE.

5.	Return: complete checklist; fees adjusted; escrow release minus platform fee; review both sides.
9.2 Spare Parts Purchase
1.	Buyer adds to cart; checkout via escrow.

2.	Seller receives order; ships and uploads tracking.

3.	Buyer confirms delivery → escrow release; returns allowed within window.
9.3 Mini Load Board
1.	Shipper posts load with origin/destination, dates, docs.

2.	Carriers bid or accept BIN (Buy‑It‑Now).

3.	Shipper awards; escrow is funded.

4.	Carrier updates checkpoints (link or app-lite).

5.	PoD uploaded; escrow released; rating exchanged.
 
10) Payments & Escrow Design
•	Provider: Stripe Connect (marketplace accounts) + optional local rails (Paystack/Flutterwave) for card/mobile money.

•	Flow: Funds → platform escrow → release on milestone; unified payouts to sellers/carriers.

•	Compliance: KYC for payouts; sanctions screening; VAT handling per country (admin-config).

•	Disputes: Timelined evidence collection; partial refunds; admin arbitration.
 
11) KYC, Trust & Safety
•	KYC via providers (Onfido/SmileID).

•	Verification badge tiers (Email/Phone → Business Docs → Insurance Verified).

•	Fraud heuristics: velocity checks, device fingerprint, geo mismatch flags.

•	Audit logs for every admin decision.
 
12) Geo & Tracking
•	Mapbox for maps + distance pricing helpers.

•	Tracking Events table + optional live GPS via share link (no native app in Phase 1).

•	Geofencing on pickup/dropoff to auto‑complete checkpoints.
 
13) Search & Discovery
•	Filters: category, make/model/year, condition, price, distance radius, availability dates.

•	Relevance: text score + proximity + seller rating + recency.

•	Save searches & alerts (email/WhatsApp).
 
14) Notifications
•	Channels: In‑app inbox, email (Resend/SES), WhatsApp/SMS (Twilio).

•	Events: Booking requests, bid activity, payment status, KYC results, dispute updates.

•	Digest: Daily seller dashboard summary.
 
15) Admin Panel
•	Queues: KYC approvals, disputes, payout releases, flagged behavior.

•	Controls: Fee rules, categories, promo codes, featured listings.

•	Reporting: GMV, take rate, conversion funnels, DAU/WAU/MAU, supply/demand heatmaps.
 
16) API Design (Representative)
Auth: JWT (short) + refresh; role‑based access.
Versioning: /v1 namespace.
Examples (REST): - POST /v1/auth/register
- POST /v1/kyc/start
- GET /v1/listings?type=EQUIPMENT&near=lat,lng&radius_km=50
- POST /v1/rentals (create booking request)
- POST /v1/rentals/{id}/handover
- POST /v1/loads
- POST /v1/loads/{id}/bids
- POST /v1/payments/intent
- POST /v1/disputes
- GET /v1/dashboard
Webhooks: /v1/webhooks/stripe, /v1/webhooks/kyc, /v1/webhooks/twilio.
 
17) Security, Privacy, Compliance
•	OWASP Top 10 mitigations, rate limiting, WAF, CSRF protection.

•	PII: encrypt at rest; limit access by role; audit trails.

•	Payments: PCI‑DSS via provider‑hosted fields.

•	Data Residency: clarify storage region; backups; retention policies.

•	Legal: Terms, Privacy, KYC policy, dispute policy, returns.

•	Insurance: proof capture + admin verification; no underwriting in Phase 1.
 
18) Observability & SRE
•	Metrics: GMV, conversion by funnel step, fulfillment SLAs, disputes rate, payout latency, availability SLOs.

•	Logging/Tracing: Structured logs (JSON), trace IDs propagated, error budgets.

•	Alerts: Payment failures spikes, webhook failures, SLA breaches.
 
19) Cost Model (Rough‑Order‑Magnitude)
•	Track A (AWS): $800–$2.5k/mo at low traffic (RDS + OpenSearch dominate).

•	Track B (Lean): $100–$400/mo (Vercel Pro, Supabase Pro, Mapbox, Resend/Twilio).

•	Payments/WhatsApp variable by volume.
 
20) Go‑To‑Market (Pilot)
•	Supply First: onboard 100+ equipment units and 10k parts SKUs before paid marketing.

•	Clusters: Lagos, Abuja, Port Harcourt.

•	Partnerships: parts aggregators, fleet yards, depots.

•	Trust Wedges: zero listing fees for first 90 days; reduced take rate for verified suppliers.
 
21) Success Metrics (Phase 1)
•	30/60/90 days: 200 active users → 50 monthly transactions → $50k GMV → <2% dispute rate.

•	Supply liquidity: median time‑to‑first‑rental < 30 days; parts order fill‑rate > 92%.
 
22) Figma Wireframe Map (Deliverable Spec)
Create the following pages/frames in a Figma project named “Dirium – P1”: 1. Landing / Marketing (Hero, value props, CTA “List equipment” / “Find parts” / “Post load”)
2. Auth (Register, Login, KYC start)
3. Unified Dashboard (tabs: Overview, Orders, Rentals, Loads, Messages, Payouts, KYC)
4. Equipment Marketplace (Search, Listing Detail, Booking modal, Handover checklist)
5. Spare Parts (PLP with filters; PDP with specs, fitment, reviews; Cart/Checkout)
6. Load Board (Post Load, Load Detail, Bids, Award screen, Tracking timeline)
7. Admin (KYC queue, Disputes, Payouts, Fee rules, Reports)
8. System States (Empty states, Errors, OTP, Toasts)
9. Design System (Typography, Colors, Buttons, Inputs, Cards, Tables, Badges).
Notes: Mobile-first breakpoints; emphasize low bandwidth; include WhatsApp CTA entry points.
 
23) POC Plan (90 Days)
Week 1–2 – Foundations
- Repo, CI/CD, envs (dev/stage/prod).
- Auth (email/phone OTP), role model, KYC stub.
- Listing basics + image upload + search prototype.
Week 3–4 – Transactions
- Stripe Connect sandbox; escrow objects; orders & rentals schemas; carts & bids.
- Minimal admin with KYC review + payouts page (mock).
Week 5–6 – Workflows
- Rental booking + handover checklist; parts checkout; load posting + bids.
- Notifications (email + WhatsApp).
- Tracking events timeline.
Week 7–8 – Hardening
- Disputes flows; refunds; audit logs.
- Rate limits, basic WAF, error handling.
- Observability dashboards (PostHog, logs).
Week 9–10 – Pilot Readiness
- Seed supply (listings import tool).
- Fee rules, promo codes.
- Legal pages; analytics events.
Week 11–12 – Pilot & Iterate
- Onboard first 20 sellers, 10 carriers, 10 shippers.
- Track KPIs; fix friction; prep Phase 2 backlog.
 
24) Sample API Contracts
Create Listing
POST /v1/listings
Content-Type: application/json
{
  "type": "EQUIPMENT",
  "title": "Caterpillar 320D Excavator",
  "price_type": "DAY",
  "price": 85000,
  "currency": "NGN",
  "location": {"lat": 6.5244, "lng": 3.3792, "city": "Lagos"},
  "meta": {"hours": 5200, "year": 2018, "condition": "GOOD"}
}
Post Load
POST /v1/loads
{
  "origin": {"city": "Lagos", "lat": 6.45, "lng": 3.39},
  "destination": {"city": "Abuja", "lat": 9.08, "lng": 7.49},
  "commodity": "Rebar",
  "weight_kg": 18000,
  "ready_date": "2025-11-05",
  "bin_price": 420000
}
Create Bid
POST /v1/loads/{id}/bids
{ "amount": 380000, "eta_days": 3, "message": "Pickup today, delivery in 72h" }
 
25) Example DB Snippets (Postgres/Supabase)
CREATE TYPE listing_type AS ENUM ('EQUIPMENT','PART');
CREATE TABLE listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid NOT NULL REFERENCES users(id),
  type listing_type NOT NULL,
  title text NOT NULL,
  description text,
  category text,
  price_type text,
  price numeric,
  currency text DEFAULT 'NGN',
  location jsonb,
  status text DEFAULT 'ACTIVE',
  created_at timestamptz DEFAULT now()
);
 
26) UX Copy & States (Examples)
•	KYC Pending: “We’re verifying your details (24–48h). You can still browse and create drafts.”

•	Escrow Funded: “Funds secured. We’ll release to the seller after delivery.”

•	Tracking: “Carrier checked in at Benin City hub · 14:02.”
 
27) Risk Register (Top 10)
1.	Payment rails & FX frictions → Mitigation: dual providers + local bank accounts.

2.	Fraudulent listings → Mitigation: staged verification + deposit holds + image forensics.

3.	Low supply density → Mitigation: pre‑contract suppliers; promos.

4.	Dispute spikes → Mitigation: standardized checklists + timestamped media.

5.	Regulatory shifts → Mitigation: local counsel + modular compliance.

6.	Fulfillment delays → Mitigation: SLAs + performance scoring.

7.	Vendor lock‑in → Mitigation: abstractions around payments & KYC.

8.	Data privacy breaches → Mitigation: least privilege + audits.

9.	Map data costs → Mitigation: cache tiles; quotas.

10.	SMS/WhatsApp reliability → Mitigation: fallback channels.
 
28) KPIs & Analytics
•	Acquisition: CAC, activation rate, supply signups.

•	Liquidity: searches per listing, bids per load, time to first transaction.

•	Trust: KYC pass rate, dispute rate, average rating.

•	Revenue: GMV, take rate, LTV by cohort.
 
29) Operations Playbooks (Phase 1)
•	KYC SOP: docs required by role; SLA 24–48h.

•	Dispute SOP: evidence windows; partial refunds template; escalation tiers.

•	Payout SOP: weekly payouts; failed payout retries; bank verification.
 
30) Phase 2+ Roadmap Ideas
•	Native apps; telematics; automated insurance quotes; micro‑loans via partners; dynamic pricing; verified service centers network; warehouse inventory sync; cross‑border lanes & duties calculator.
 
31) Brand & Content Notes
•	Tone: Competent, trustworthy, practical.

•	Visuals: Industrial grit + modern UI; show people and machines in real contexts.

•	Localization: EN (Phase 1); add Pidgin & FR in Phase 2.
 
32) Engineering Task Backlog (Initial)
☐	Auth & KYC flows

☐	Listings CRUD + images

☐	Search (Typesense or Postgres)

☐	Cart/Checkout/Payments (escrow)

☐	Rentals booking + handover checklist

☐	Load board + bids + award

☐	Tracking events + PoD upload

☐	Notifications (email/SMS/WhatsApp)

☐	Admin (KYC, disputes, payouts)

☐	Observability + analytics
 
33) Legal Pages (Skeleton)
•	Terms of Service, Privacy Policy, Escrow & Payouts Policy, Returns & Disputes Policy, Seller Code of Conduct.
 
34) Appendix – Low‑Fidelity Wireframe Outlines
•	Equipment Listing Card: Photo, title, day rate, location, badge, CTA “Request to Rent”.

•	Parts PDP: Gallery, specs table, fitment tags, seller rating, delivery ETA estimator.

•	Load Detail: Origin/destination map, commodity, bids list, BIN button, documents section.

•	Unified Dashboard: KPI tiles (Orders, Rentals, Loads), inbox, tasks (KYC, payouts), recent activity.
 
End of v1.0
