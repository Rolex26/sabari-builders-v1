# Sabari Builders (v1 — Archived)

Earlier static single-page version of the **Sabari Builders** website, preserved for reference.

> **Current Version:** Active development moved to the redesigned modular edition in [`sabari-builders`](https://github.com/Sabarish-b26/sabari-builders).

## Folder Structure

```text
.
├── index.html          # Single-page markup, metadata, and contact form
├── css/
│   └── styles.css      # Consolidated stylesheet
├── js/
│   └── main.js         # Navigation, UI interactions, and form handling
└── assets/
    └── images/         # Hero, logo, and project images
```

## Notes Before Running or Deploying

- **Web3Forms Access Key:** `YOUR_WEB3FORMS_ACCESS_KEY` in `index.html` is a placeholder; replace it before submitting the contact form on a live deployment.
- **No Build Step:** Open `index.html` directly or serve locally with `python -m http.server 8000` / `npx serve .`.
