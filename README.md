# José Sánchez — Portfolio (`Current_Portfolio`)

Modular static portfolio built with **HTML5, Tailwind CSS, Custom CSS, Vanilla JS, GSAP, and Three.js** — zero build step required, ready to deploy directly to **GitHub Pages**.

## Folder Structure

```text
Current_Portfolio/
├── index.html                        # Core 7-section page structure
├── css/
│   └── styles.css                    # Design tokens, dark theme, cards, timeline, mobile menu
├── js/
│   ├── data.js                       # All content (profile, skills, project slots, timelines, certs)
│   └── main.js                       # Rendering, filters, modals, particles, Three.js globe, GSAP
├── assets/
│   ├── images/
│   │   └── logo-placeholder.svg      # Swap with your final logo file
│   └── cv/
│       └── README.txt                # Drop your downloadable PDF CV here
└── robots.txt
```

## Quick Customization

1. **Swap your logo:** Place your logo image/SVG in `assets/images/` and update `profile.logoPath` in `js/data.js` (plus the favicon in `index.html`).
2. **Add your social links & CV:** Update `githubUrl`, `linkedinUrl`, and `cvPath` in `js/data.js`.
3. **Add projects later:** Edit the `projects` array in `js/data.js` and change `isPlaceholder: false` once a project is ready.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
