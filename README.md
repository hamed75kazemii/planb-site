# PlanB — introduction site

A one-page site (Persian, right to left) that introduces PlanB to café and restaurant owners: ordering from the
table by QR code, the digital menu, inventory linked to the menu, sales reports and the customer club.

Plain HTML and CSS, no build step. Served by GitHub Pages from the `main` branch.

- `index.html` — the page
- `assets/style.css` — styles (the app's palette, light and dark)
- `assets/img/` — screenshots from a demo with sample data

## Contact details

The contact section still shows placeholders. Replace the three `.contact-way` items in `index.html` (search for
`PLACEHOLDER`) with real links, for example:

```html
<a class="contact-way" href="tel:+989121234567">📞 ۰۹۱۲ ۱۲۳ ۴۵۶۷</a>
<a class="contact-way" href="https://t.me/your_id">✈️ تلگرام</a>
<a class="contact-way" href="https://instagram.com/your_page">📷 اینستاگرام</a>
```
