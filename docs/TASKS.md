## Completed Tasks

- Review and consolidate repeated inline CSS patterns. Completed.
- Review and consolidate repeated inline JavaScript patterns. Completed.
- Perform responsive QA across major breakpoints. Completed.
- Review accessibility and contrast issues. Completed.
- Review SEO metadata consistency across pages. Completed.
- Review performance and media optimization. Completed.
- Prepare final deployment checklist. Completed.

## Deployment

- Website development and QA: Completed.
- Final commit: `3668c9d`
- Working tree: Clean.
- Live deployment: Pending.

## Technical SEO audit fixes — 2026-10-22

- [x] Preserve source baseline and public page URLs.
- [x] Remove inline portfolio/portrait/logo images; optimize referenced assets and image dimensions.
- [x] Self-host existing fonts with licenses and verify rendering.
- [x] Improve metadata, contextual links, hub content and social previews.
- [x] Synchronize sitemap lastmod and edited article dates.
- [x] Restore the evidenced old logo route; keep unknown legacy routes for evidence-based review.
- [x] Prepare Netlify headers and IndexNow verification/submission tooling.
- [x] Pass local SEO/HTTP checks and desktop/mobile rendering checks.
- [ ] Deploy this revision after owner approval; verify production headers and legacy routing.
- [ ] Submit IndexNow only after its public key file is live; resubmit the changed sitemap and inspect priority URLs in GSC.
- [ ] Measure live mobile PageSpeed on Home and a case study; distinguish lab results from field Core Web Vitals.
- [ ] Verify external profile links and pursue relevant client credits/portfolio placements with owner authorization.

## Notes

Future implementation work should remain limited to the documentation scope unless the Project Coordinator explicitly approves a broader change.


## Current review — 2026-10-17

The earlier final commit is a historical checkpoint. New service pages and search-readiness fixes are currently local and uncommitted. Review the local website before any publication. The owner explicitly requested no deployment at this stage. After approval: verify Netlify clean-URL behavior on a preview, deploy, verify live URLs and metadata, then inspect priority URLs in Google Search Console.


## Services overview — 2026-10-17

- [x] Put four primary packages first and compact secondary offerings.
- [x] Retain service anchors, pricing and case-study links.
- [ ] Deploy only after owner approval and complete hosting/contact verification.


## QA fixes — 2026-10-18

- [x] Correct Services FAQ container and testimonial reachability.
- [x] Improve CTA contrast, contact semantics and reduced-motion script behavior.
- [x] Externalize and optimize case-study gallery images.
- [ ] Verify contact-message delivery and deployed hosting/headers before production sign-off.


## CRM enquiry copy — 2026-12-17

- [x] Server-side Netlify Function forwards contact-form enquiries to the EvokeFlow CRM; Web3Forms email unchanged.
- [x] Privacy policy lists Supabase for stored enquiries.
- [x] Owner added secret `INQUIRY_API_SECRET` (new key, also set on the CRM) — 2026-12-17.
- [x] Merged `crm-inquiry-bridge` into `main` (da96d4f) with owner approval; Netlify auto-deployed.
- [x] Live test through the function reached CRM Inquiries with source Website and the service prefix; test entry deleted.
- [ ] Optional: one real form submission from a browser to confirm both the Gmail copy and the CRM copy together.


## EvokeFlow landing page — 2026-12-17

- [x] `/evokeflow` page built on branch `evokeflow-landing`; demo form sends email and a CRM copy.
- [x] Owner reviewed the page; light animations added on request.
- [x] Merged to `main` (49219da) with owner approval; live at https://evokecreativecreations.com/evokeflow. A TEST demo request via the function reached CRM Inquiries and was deleted.
- [ ] Optional: one real demo request from a browser to confirm the Gmail copy too.
- [ ] Optional: link to `/evokeflow` from the main site (footer or Shop/Services) — owner decision.
