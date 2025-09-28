# DevLab — Static Corporate Website

This is a responsive static website for **DevLab**, a software & web development startup. Built with HTML5, CSS3, JavaScript (ES6), Bootstrap 5, and jQuery.

## Features
- 5 pages: Home, About, Services, Portfolio, Contact
- Fully responsive (desktop/tablet/mobile)
- Portfolio with modal popups
- Contact form with client-side validation
- Smooth scrolling and small animations
- Clean, minimal corporate design with color palette:
  - Primary: #0A2540
  - Secondary: #1E90FF
  - Accent: #FF7A00

## How to run locally (VS Code + Live Server recommended)
1. Clone or copy the `devlab-website` folder to your machine.
2. Open the folder in VS Code.
3. (Optional) Install Live Server extension.
4. Start Live Server (right-click `index.html` → *Open with Live Server*).
5. The site will open in your browser at `http://127.0.0.1:5500/` (or similar).

## Notes
- The contact form is client-side only. To receive form submissions, connect the form to your backend or a service (e.g. Netlify Forms, Formspree, custom API).
- Replace placeholder images in `assets/img/` with your real brand images and team photos.
- If you'd like to bundle assets locally, you can download Bootstrap CSS/JS and jQuery into the `css/` and `js/` folders — the HTML currently points to CDN for convenience.

## Suggestions for improvement
- Hook Contact form to a backend or serverless function.
- Add an admin panel for portfolio items.
- Add animations via AOS or Framer Motion for richer UX.
- Add an actual Google Maps embed in `contact.html`.

---

Enjoy — build, customize, and deploy!
