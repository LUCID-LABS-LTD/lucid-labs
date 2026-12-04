# Waitlist → Google Sheet

The home page (`website/index.html`) sends each signup to a small Google Apps Script
that adds a row to a Google Sheet you own. It's free, and there's no server to run.

## One-time setup (about 5 minutes)

1. Go to sheets.google.com and create a blank sheet. Name it **Lucid Labs Waitlist**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete whatever is in `Code.gs`, paste in the contents of `waitlist/Code.gs`
   from this repo, and click **Save**.
4. Click **Deploy → New deployment**. Click the gear icon next to "Select type"
   and choose **Web app**. Set:
   - Description: `waitlist`
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**. Google asks you to authorise it: choose your account. If you see
   "Google hasn't verified this app", click **Advanced → Go to … (unsafe)**. That's
   normal for your own script. Then **Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.
7. In `website/index.html`, set `var WAITLIST_ENDPOINT = "<that URL>";` and publish the site.

Check it's working: open the URL in a browser. It should show
`{"ok":true,"service":"lucid-labs-waitlist"}`.

## What gets stored
One row per email: the time (Lagos), the email, the `utm_source` or `ref` from the link
(for example `lucidlabsltd.com/?ref=tiktok`), and the page they came from. If someone
signs up twice, they're told they're already on the list and no new row is added.
Hidden-field bot signups are dropped.

## Changing the script later
Edit it in Apps Script, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**.
That way the URL stays the same.
