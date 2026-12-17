MURKBALL WEBSITE INTEGRATION

This package overlays the supplied WeNotHappy homepage files and adds Murkball as the third game.

FILES TO UPLOAD / MERGE INTO YOUR EXISTING WEBSITE ROOT:
- index.html       Updated homepage (replaces the existing homepage index.html)
- style.css        Updated homepage stylesheet
- script.js        Updated homepage routing script
- assets/          Existing homepage artwork plus the new murkball-card.png
- murkball/        New game page; upload this folder as-is

IMPORTANT:
1. Merge the assets folder with your existing assets folder; do not delete unrelated assets.
2. Keep your existing account.css, account.js, wnh-auth.js, Supabase configuration, favicon, and other site files. They are not replaced by this package.
3. The new homepage link points to the relative route murkball/.
4. The game source was copied as supplied; its gameplay code was not rewritten.
5. If your live homepage uses a different deployed index.html version than the supplied index(1).html, use this updated index.html only after checking/merging any newer changes.
