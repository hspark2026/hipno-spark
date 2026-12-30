# HIPNO-SPARK order management setup

The website supports 300 ML checkout, server-calculated mixed-fragrance offers, pro forma orders, and a private admin dashboard. Payment gateway and GST tax invoices are not activated.

## Production architecture
The HIPNO-SPARK Supabase project hosts `public.hipno_orders` and the deployed `hipno-orders` Edge Function. The database table has RLS, no direct client access, and explicit service-role grants. The Next.js site uses the project's **publishable** key; the privileged secret remains injected inside Supabase Edge Functions and is never committed. The function recalculates every order from catalogue and validated customer data, applies a basic repeated-email request limit, and verifies the actual Supabase access token and confirmed admin email for every private admin action.

Deployment source is under `supabase/functions/hipno-orders/`. When changing catalogue prices/promotions or order validation, regenerate its `candle-products.ts` and `orders.ts` from the shared app sources and redeploy the Edge Function before deploying the web changes. Do not enable automatic branching or paid plans without owner approval.
 
## Secure admin account
In Supabase Authentication > Users, create an account for `hipnospark@gmail.com` with a strong password that the owner chooses privately and confirms their email. Disable public sign-ups in Authentication settings. Only the confirmed business email may access admin data. Do not share the password, secret key or service role key in chat, GitHub or public frontend.

## Test and launch
- Verify checkout storage with a clearly designated test order; remove only that test order afterward. Do not send test emails or mark payment paid.
- Confirm signed-out admin requests reveal no customer data; test the authorized login once the owner creates the password.
- Delivery fees and payment instructions remain manually confirmed; no actual gateway connected.
- Print / Save PDF creates a pro forma order summary; not a GST tax invoice or payment receipt.
- Supabase Free has quotas and may pause after inactivity. Verify commercial hosting plan and quotas before accepting live orders.
