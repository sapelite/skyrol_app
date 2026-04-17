# Skyrol — Stripe Integration Requirements

Payment is the one pre-launch piece that can't be finished in the app alone — it needs decisions from you and infrastructure that lives outside the Expo client. This doc lists what's needed before we wire it up.

---

## 1. Decisions for Alex

Pick one option per row before we start coding.

### Payment model
- [ ] **Deposit only** (e.g. 20% on booking, rest on arrival in cash/transfer)
- [ ] **Full payment upfront**
- [ ] **Pay later** (confirm on WhatsApp, send Stripe link manually — closest to what we do today)

Current flow sends a WhatsApp message; easiest first step is option 3 (a hosted Stripe payment link in the WhatsApp reply). Full in-app checkout is option 1 or 2 and requires the backend work below.

### Currency
- [ ] EUR (matches current price tags)
- [ ] USD
- [ ] IDR
- [ ] Multi-currency (needs Stripe account configured per currency + exchange strategy)

### Payment methods
- [ ] Card only
- [ ] Card + Apple Pay + Google Pay (recommended — higher conversion on mobile)
- [ ] Card + SEPA (EU bank transfer — slower, cheaper fees)

### Refund policy
- [ ] Full refund if cancelled 7+ days out, 50% inside 7 days, none inside 48h
- [ ] Case-by-case on WhatsApp
- [ ] Non-refundable deposit + refundable balance

Needs to match what's written in `app/terms.tsx` — whichever you pick, I'll update Terms to match.

---

## 2. Stripe account setup (you do this)

1. Create a Stripe account → https://dashboard.stripe.com/register
2. Complete business verification (takes 1–3 days in most countries)
3. In **Developers → API keys**, grab:
   - Publishable key (`pk_live_...` and `pk_test_...`)
   - Secret key (`sk_live_...` and `sk_test_...`) — **never** paste this in chat or commit it
4. In **Developers → Webhooks**, create an endpoint once we have the backend URL; grab the signing secret (`whsec_...`)
5. Enable the payment methods you picked above in **Settings → Payment methods**

---

## 3. Backend requirement (blocker)

Stripe secret keys cannot live in the mobile app — the app must call *our* backend, which calls Stripe. Options:

### Option A — Supabase Edge Functions (recommended)
We already use Supabase. Add two Edge Functions:
- `create-payment-intent` — called by the app, returns a client secret
- `stripe-webhook` — receives `payment_intent.succeeded` / `.failed` from Stripe, updates `bookings.payment_status`

**What you need to do:** nothing extra — Supabase Edge Functions ship with your existing project. I can write them once keys are in place.

### Option B — Separate Node backend
Only if you want payment infra decoupled from Supabase (e.g. for a future web app that doesn't use Supabase). More work, no clear benefit right now.

**Recommendation:** go with Option A.

---

## 4. Database changes

Add to the `bookings` table in Supabase:

```sql
alter table bookings add column payment_status text
  check (payment_status in ('unpaid', 'deposit_paid', 'paid', 'refunded', 'failed'))
  default 'unpaid';
alter table bookings add column stripe_payment_intent_id text;
alter table bookings add column amount_paid_cents integer;
alter table bookings add column currency text default 'eur';
```

I'll add the migration when we start.

---

## 5. App changes (what I'll build)

Once decisions above are made and keys are in Supabase secrets:

1. Install `@stripe/stripe-react-native`
2. Wrap `_layout.tsx` in `<StripeProvider publishableKey={...} />`
3. New screen `app/checkout/payment.tsx` — card form, Apple/Google Pay button
4. Call Supabase Edge Function `create-payment-intent` with cart total
5. Present Stripe payment sheet
6. On success → booking gets `payment_status = 'paid'` via webhook → realtime subscription already in place updates the UI
7. On failure → retry screen + WhatsApp fallback
8. Receipt email: Stripe sends by default; we can also show a receipt screen in-app

**Rough estimate:** 1–2 days of implementation once decisions + keys are set.

---

## 6. Secrets storage

Never commit any of these to git. They live in Supabase project settings → **Edge Functions → Secrets**:

- `STRIPE_SECRET_KEY` (test + live)
- `STRIPE_WEBHOOK_SECRET`

Publishable key goes in `app.json` → `extra.stripePublishableKey` (safe to commit — it's public by design).

---

## 7. Testing checklist

Before flipping to live keys:
- [ ] Test card `4242 4242 4242 4242` completes booking → status = paid
- [ ] Test card `4000 0000 0000 9995` (insufficient funds) → status = failed, retry works
- [ ] Apple Pay on real iOS device (simulator doesn't support it)
- [ ] Webhook signature verification actually rejects fake requests
- [ ] Refund from Stripe dashboard updates booking in app via realtime

---

## What's blocking me right now

- Decisions in section 1
- Stripe account created + keys shared via secure channel (1Password, not chat)
- Confirmation you want Option A (Supabase Edge Functions)

Once I have those, this takes 1–2 days.
