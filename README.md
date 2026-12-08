# ENDEMIK mg website

Next.js (App Router, static export) + React + Motion. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Live: https://herizo-randrianandrasana.github.io/endemik/
- Contact details (WhatsApp, Facebook, Instagram, email): `lib/contact.js`
- Tees, artwork and photo mockups: `lib/tees.js`
- Page sections: `app/page.jsx`, contact page: `app/contact/page.jsx`
- Animations: `components/motion.jsx`
- Styles: `app/globals.css`; fonts and logos in `public/assets/`

Local dev: `npm install` then `npm run dev` (open http://localhost:3000/endemik/).
Photos are hotlinked from Unsplash and credited in the footer.
