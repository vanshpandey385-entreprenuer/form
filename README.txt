index.html        website and login page markup
styles/           website styles
scripts/          website scripts (router.js holds the routes)
planner/          the workout app: index.html, styles/, scripts/
api/              register (also login) and verify
api/_lib/         database, email, password and login helpers
vercel.json       serves the routes
schema.sql        database tables (safe to run again)
Routes: /  /workout  /app  /login  /register  /plan/home|workouts|progress|profile|body|wardrobe
Vercel variables: DATABASE_URL, GMAIL_USER, GMAIL_APP_PASSWORD, SITE_URL

Live prices: add SERPAPI_KEY (serpapi.com) in Vercel variables. Without it the app shows store links.
Body scan with AI uses the Gemini key saved in Ask coach.
