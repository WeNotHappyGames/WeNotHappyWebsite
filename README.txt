WENOTHAPPY GAMES — EXACT DESIGN BUILD

This build uses the exact approved homepage screenshot as its visual canvas.
It does not redraw, rearrange, recolor, or reinterpret the artwork.

FILES
- index.html
- style.css
- script.js
- assets/wenothappy-homepage.webp (approved homepage composition)
- assets/graveyard-background.webp (new full-screen browser background)

HOW IT WORKS
- The approved homepage composition remains in place and scales proportionally.
- The new 1672 × 941 graveyard artwork fills the browser viewport using CSS background-size: cover, centered and darkened slightly for readability.
- The new graveyard image is used as a full-browser background behind the homepage composition.
- Both requested taglines are live text overlays, not baked into the artwork.
- Invisible, keyboard-accessible link areas sit over the navigation, game PLAY NOW buttons, and social icons.
- The image scales as a single composition, preserving the exact design proportions.

ADD YOUR LINKS
Open script.js and fill in the SITE_LINKS values:
- murk: URL for Murk Duels
- dungeon: URL for Dark Dungeon Idle
- about/news/contact: your pages or destinations
- youtube/discord/x/twitch: social profile URLs

HOSTING
Upload the entire folder contents to your static web host. Keep the assets folder beside index.html.

NOTE
The page is intentionally kept to the supplied composition only. No extra About/News content sections have been invented.


MURK DUELS GAME INCLUDED
- The uploaded Murk Duels.html is installed at /murkduels/index.html.
- After deployment, open: https://YOUR-SITE.netlify.app/murkduels/
- The studio homepage index.html remains unchanged.
- The game is a self-contained HTML file with scripts/styles/data embedded.
- Google Fonts are loaded externally; fallback fonts are included.

DARK DUNGEON IDLE INCLUDED
- The existing Dark Dungeon Idle card and artwork on the homepage link to `darkdungeonidle/`.
- The game is installed at `/darkdungeonidle/index.html` and is self-contained, including its icons and logos. Google Fonts load from Google when a connection is available; system fallback fonts are included.
- Murk Duels remains at `/murkduels/`.

DEPLOYMENT
Upload the complete `wenothappy-exact-site` folder contents to the static host, preserving the `assets`, `murkduels`, and `darkdungeonidle` directories beside `index.html`. Both game links are relative, so they resolve when hosted at the domain root or below a subdirectory. After deployment, open `/darkdungeonidle/` to play Dark Dungeon Idle and `/murkduels/` for Murk Duels.

MOBILE HOMEPAGE
At phone widths (620px and below), the homepage switches to a stacked layout with separate, full-width crops of the existing game-card artwork. The original desktop composition remains in use above that breakpoint.


TRANSPARENT HOMEPAGE LAYER
- The desktop homepage now uses assets/wenothappy-ui.png, a transparent UI-only layer cut from the approved homepage artwork.
- The graveyard-background.webp remains the full-page background and shows through outside the logo, navigation, game cards, and footer UI.
- The original assets/wenothappy-homepage.webp is preserved as the source artwork.
- The mobile layout uses the same transparent UI layer for its logo and game-card crops.
