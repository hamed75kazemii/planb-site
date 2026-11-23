# PlanB — introduction site

A one-page site (Persian, right to left) that introduces PlanB to café and restaurant owners: ordering from the
table by QR code, the digital menu, inventory linked to the menu, sales reports and the customer club.

Plain HTML and CSS, no build step. Served by GitHub Pages from the `main` branch.

- `index.html` — the page
- `assets/style.css` — styles (the app's palette, light and dark; design tokens at the top)
- `assets/main.js` — scroll entrances, header state, mobile menu, FAQ, mobile action bar; the page works without it
- `assets/img/` — screenshots from a demo with sample data

## Contact details

The three `.contact-way` links in the contact section of `index.html`: phone, Telegram and Instagram.
The phone number also appears in the mobile menu (`.menu-tel`) and the mobile action bar (`.dock`).
