# Waitlist → Google Sheet

The home page (`website/index.html`) sends each signup to a small Google Apps Script.
The script makes a Google Sheet called **Lucid Labs Waitlist** in your Drive the first
time it runs, and adds one row per signup. It's free, and there's no server to run.

## One-time setup (works from a phone browser too)

1. Open **script.google.com** in Chrome. On a phone, open the ⋮ menu and tick **Desktop site** first.
2. Tap **New project**.
3. Select all the sample code, delete it, paste in `waitlist/Code.gs`, and tap **Save** (💾).
4. **Deploy → New deployment**. Tap the ⚙️ next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Tap **Deploy**, then **Authorize access**. Pick your Google account.
   If Google says "Google hasn't verified this app", tap **Advanced → Go to Untitled project (unsafe)** → **Allow**.
   That's normal for your own script.
6. Copy the **Web app URL** (it ends in `/exec`).
7. Open that URL in a new tab. You should see `{"ok":true,"sheet":"Lucid Labs Waitlist"}`,
   and the sheet now shows up in your Google Drive.
8. Put the URL in `website/index.html` as `var WAITLIST_ENDPOINT = "<url>";` and publish the site.

## What gets stored
One row per email: the time (Lagos), the email, the `utm_source` or `ref` from the link
(for example `lucidlabsltd.com/?ref=tiktok`), and the page they came from. If someone
signs up twice, they're told they're already on the list and no new row is added.
Hidden-field bot signups are dropped.

## Changing the script later
Edit it, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**,
so the URL stays the same.
