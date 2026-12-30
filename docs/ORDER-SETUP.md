# HIPNO-SPARK order management setup

The website supports 300 ML checkout, server-calculated mixed-fragrance offers, pro forma orders, and a private admin dashboard. Payment gateway and GST tax invoices are not activated.

## Configure the private database
1. Create a free Supabase project (do not choose a paid plan unless separately authorised).
2. Run `supabase/schema.sql` in SQL Editor to create the private `hipno_orders` table and access restrictions.
3. Create a Supabase Authentication user for the authorised business administrator (email `hipnospark@gmail.com`); the administrator sets their own password privately. Disable public user sign-ups.
4. In the Vercel project settings, set production-only server environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (server-only service role/secret), `SUPABASE_ANON_KEY` (anonymous/publishable API key) and `ADMIN_EMAIL` (authorised administrator email).
5. Redeploy. Never paste keys/passwords into the chat, repository, public frontend or screenshots.

## Verify before relying on this system
- Test a clearly designated order request and check that it appears privately at `/admin`.
- Sign out and confirm that unauthenticated requests to admin endpoints show no customer details.
- Verify forwarding, payment and shipping instructions manually.
- Use Print / Save bill as PDF for a pro forma order summary. This is **not** a GST tax invoice or payment receipt. Do not mark paid until actual receipt is verified.

If database configuration is missing or an insert fails, checkout generates only an email draft and clearly says the request was not saved. The database Free plan can pause after inactivity. Actual commercial hosting plan and quotas should be confirmed by the owner before processing live orders. 
