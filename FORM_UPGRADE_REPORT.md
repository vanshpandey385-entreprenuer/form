# FORM v7 upgrade report

## Done
- New headline and supporting line on the landing page.
- Loading: boot screen, request bar, 30 s timeout, login double-submit guard.
- Server sessions in an HttpOnly, Secure, SameSite cookie (14 days), logout, account deletion.
- Origin check, size limit and rate limit on register and prices. The rate limit is per server instance, so it is best effort only.
- One password account per email, indexes, safer error handling, security headers.
- Consent prompt before anything is sent to Gemini.

## Not done
- No full visual redesign of each screen, no new skeleton or retry components, no performance work.
- No full Content-Security-Policy for scripts. The Gemini key is still the user's own, kept in their browser's localStorage, where any script on the site could read it.
- The plan profile and workout data are still in localStorage and are not synced. Account deletion does not clear them.
- The wardrobe and body-scan features were not reviewed for privacy or accuracy. Review them before public use, especially for under-18s.
- The Progress tab is kept.
- No privacy policy page.

## Tested
- JavaScript syntax; login, wrong password, cross-origin, no session and wrong method against a stand-in database.
- Previews, site and planner at 390 px and 1280 px: no page errors or sideways scroll.
- Not tested: real Neon database, Gmail, Gemini, videos, live Vercel headers, HTML/CSS validators.

## Deploy
1. In Neon's SQL Editor run all of `schema.sql`. Do this **before** deploying, or login fails. It keeps only the newest password per email.
2. `cd ~/FORM && unzip -o ~/Downloads/FORM_v7_UPGRADED.zip -d ~/FORM`
3. `git add . && git commit -m "v7" && git push && npx vercel --prod`

Vercel variables are unchanged: DATABASE_URL, GMAIL_USER, GMAIL_APP_PASSWORD, SITE_URL (SERPAPI_KEY is optional).
Everyone has to log in again once. The original v6 zip is your backup.
