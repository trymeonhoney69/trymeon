/* ============================================================
   STORE CONFIG
   ------------------------------------------------------------
   Cash on Delivery orders get sent to you via WhatsApp (primary)
   or email (fallback) — there's no online payment processor
   wired up yet since Stripe/PayPal aren't usable from Nepal.

   EDIT THESE LINES:
   1. whatsappNumber — your WhatsApp number in full international
      format, digits only, no "+", no spaces, no leading 0.
      Nepal example: for 98XXXXXXXX, use "97798XXXXXXX"
      (977 = Nepal country code).
   2. orderEmail — your real email, used as a fallback if a buyer
      doesn't have WhatsApp.
   3. instagramHandle — without the @ (e.g. "trymeon.np"). Leave
      blank to hide the Instagram link on the Contact page.
   4. location — shown on the Contact page, doesn't need to be a
      full address.
   5. contactSheetWebAppUrl — the Apps Script Web App URL that
      saves Contact page submissions into a Google Sheet. See
      README.md → "Contact form" for the full setup steps. Leave
      blank and the form will tell visitors it isn't connected yet
      instead of silently failing.

   When you register for an eSewa business account later, this is
   the file (plus the order buttons in product.html) you'd update
   again to add real online checkout alongside COD — ask me when
   you're ready and I'll wire it in.
   ============================================================ */

const STORE_CONFIG = {
  whatsappNumber: "9779800000000",
  orderEmail: "hello@example.com",
  codNote: "Cash on Delivery only, for now — pay when your order arrives. No advance or online payment needed. We'll call or message to confirm before shipping.",
  instagramHandle: "",
  location: "Kathmandu, Nepal",
  contactSheetWebAppUrl: "https://script.google.com/macros/s/AKfycbyD4v6bHiSm_72wIswfHQGoaKRl4S2ASXR6L3n9piwdV0D9WWp0SB94zXkK9s0y4yeyuw/exec",
};
