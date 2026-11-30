# Vacarya booking widget (iClosed copy)

Front end of the iClosed-style booking box. Static files only; the back end is n8n.

| File | What |
|---|---|
| `index.html` | The widget. Phone + name first, form grows open in place (email + 4 questions), then times. |
| `embed.js` | Drop-in embed for GHL pages (iframe that auto-sizes and handles redirects). |
| `dashboard/` | Small dashboard: gave phone -> answered -> good -> booked. |

## Embed on a GHL page

```html
<div id="vacarya-booking"></div>
<script src="https://vacarya-booking-widget.vercel.app/embed.js" async></script>
```

URL params on the page are passed to the widget: `?test=1` (test mode), `?v=name` (split-test label), `utm_*`.

## How it works

1. Visitor types phone, first name, last name. When they click/tab away, the form grows open and n8n saves them in GHL Main (tag `bk2-started`). After 5 min, if they never answered, n8n posts "LEFT AFTER PHONE" to Slack (now: Rehan DM, test mode).
2. Email + questions -> n8n updates the contact (same custom fields as the old /book form) and tags `bk2-answered` + `bk2-good` or `bk2-dq`.
   - Bad lead = "Less than $40K" or "Still exploring my options" -> redirect to `vacaryastr.com/training?email=`.
   - Good lead -> calls the existing `new-call-booked` n8n flow (setter round robin + 5-min #new-leads ping if they don't book).
3. Times come from the GHL calendar "Vacarya Strategy Call" (`dy63MyznThlbmXoRyn1E`), shown in the visitor's time zone.
4. Confirm -> n8n picks a free closer on that calendar (round robin among free ones) and creates the appointment, tag `bk2-booked` -> redirect to `vacaryastr.com/call-confirmation?source=calendar&email=...`.

n8n workflow: **Sales | Booking widget API (iClosed copy)** `LN8d1dH5O4t2RGLK` (cred GHL NEW). Webhooks under `/webhook/booking-widget/` (`slots`, `lead`, `answers`, `book`, `stats`). Events log: n8n data table "Booking widget events" `73w06Talk7eN1spI`.
