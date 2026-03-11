# Brand Static Website

A modern, responsive static website built with **HTML**, **Tailwind CSS (CDN)**, and minimal **JavaScript**.  
The site includes three pages:

- **Home** (`index.html`)
- **About Us** (`about.html`)
- **Contact Us** (`contact.html`)

## Features

- Mobile‑first responsive layout
- Fixed navbar with smooth‑scroll navigation
- Hero, features, testimonials, and call‑to‑action sections on the Home page
- Brand story, mission & vision, and team cards on the About page
- Contact form with client‑side validation (ready for integration with Formspree, Netlify Forms, etc.)
- Reusable Tailwind utility classes – no custom CSS required beyond a minimal placeholder file
- Simple JavaScript for menu toggling, smooth scrolling, and form validation

## Project Structure

```
/project-root
│
├─ index.html          # Home page
├─ about.html          # About Us page
├─ contact.html        # Contact Us page
│
├─ css
│   └─ styles.css      # Optional custom styles (currently minimal)
│
├─ js
│   └─ script.js       # Mobile menu, smooth scroll, form validation
│
└─ images
    ├─ favicon.ico
    ├─ team1.jpg
    ├─ team2.jpg
    └─ team3.jpg
```

## Getting Started

1. **Clone / copy the repository** to your local machine.
2. Open `index.html` in a web browser (or serve the folder with any static server).

   ```bash
   # On Windows, you can use the default file explorer:
   start index.html
   ```

   Or with a simple Python HTTP server:

   ```bash
   python -m http.server 8000
   # Then visit http://localhost:8000 in your browser
   ```

3. Navigate between pages using the navbar. The contact form validates input client‑side; integrate it with a service like **Formspree** or **Netlify Forms** by adding the appropriate `action` attribute to the `<form>` element.

## Deployment

The site is static and can be deployed to any static‑hosting platform:

- **Netlify** – drag‑and‑drop the folder or connect a Git repo.
- **Cloudflare Pages** – create a new project and point it to the repository.
- **GitHub Pages** – push to a `gh-pages` branch.

No build step is required because Tailwind is loaded via CDN.

## Customization

- **Tailwind** – modify utility classes directly in the HTML files.
- **Custom CSS** – add styles to `css/styles.css` if needed.
- **JavaScript** – extend `js/script.js` for additional interactivity.

## License

This project is provided as a starter template and is free to use and modify.