# BlipBlopRobot website ✿

A tiny static site (landing page + command wiki) for GitHub Pages. No build step, no dependencies.

```
index.html        landing page
wiki.html         public command reference
assets/config.js  ← the only file to edit (your bot's Client ID)
assets/style.css  styles
assets/site.js    fills in the invite links
assets/mascot.png mascot / favicon
```

## Setup

1. Open `assets/config.js` and replace `YOUR_CLIENT_ID` with your application's **Client ID**
   (Discord Developer Portal → your application → General Information).
   Every "Invite" button then points to
   `https://discord.com/oauth2/authorize?client_id=…&permissions=309237738500&scope=bot`.
2. Check `supportInvite` in the same file.
3. Make sure the bot is **public** (Developer Portal → Installation / Bot → "Public Bot"), otherwise only you can add it.

## Publish on GitHub Pages

1. Create a repository and push these files to the root of the `main` branch.
2. Repository **Settings → Pages → Build and deployment**: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<user>.github.io/<repository>/`.

All links are relative, so it works under a sub-path. To test locally: `python3 -m http.server` and open <http://localhost:8000>.

## Permissions in the invite (`309237738500`)

View Channels, Send Messages, Embed Links, Read Message History, Create Public Threads,
Send Messages in Threads, plus Ban Members and Manage Messages (used only by the optional honeypot).
Change the number in `config.js` if you want a different set (use the Developer Portal's OAuth2 URL generator).

## Sugar-rush extras

Everything decorative lives in the bottom of `assets/style.css` (section "SUGAR RUSH") and the end of `assets/site.js`.
- Floating hearts/butterflies: change the `16` in the loop in `site.js` (or remove that block).
- Star cursor: visitors can switch it off in the footer (remembered in their browser).
- All animations stop for visitors who ask their system for reduced motion.

## Performance notes

- Local scripts use `defer`, so HTML rendering is not blocked while they load; `config.js` still runs before `site.js`.
- The heading and closing-block glitter use compositor-friendly `transform` animations instead of repainting animated background layers; the button shine animates `transform` instead of `left`.
- Floating decorations are not created on narrow screens (where they are hidden anyway), and the existing `prefers-reduced-motion` behavior is preserved.
- The mascot keeps explicit dimensions and uses asynchronous image decoding; it remains eager-loaded because it is the main above-the-fold image.
- The site remains plain HTML, CSS and JavaScript. No build step, framework, runtime or server-side feature was added.
