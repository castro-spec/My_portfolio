# Fidel Castro Ochieng' — Portfolio

## Folder Structure

```
fidel-portfolio/
├── index.html              ← Main HTML file (open this in a browser)
├── css/
│   └── styles.css          ← All styles (colours, layout, animations)
├── js/
│   └── main.js             ← All JavaScript (particles, skills, upload, nav)
├── assets/
│   ├── Fidel_Castro_Ochieng_CV.pdf      ← Place your CV here
│   ├── Fidel_Castro_Ochieng_Resume.pdf  ← Place your resume here
│   └── photo.jpg           ← Optional: place your photo here
└── README.md               ← This file
```

## Getting Started

1. **Open locally** — Double-click `index.html` to preview in any browser.
2. **Add your photo** — Upload via the "Upload Photo" button on the hero section,
   OR place your image in `assets/` and update `index.html` line ~60 to use:
   ```html
   <img src="assets/photo.jpg" class="avatar-photo" alt="Fidel Castro Ochieng'">
   ```
3. **Add your CV/Resume** — Drop your PDF files into `assets/` with the exact names:
   - `Fidel_Castro_Ochieng_CV.pdf`
   - `Fidel_Castro_Ochieng_Resume.pdf`

4. **Update social links** — Search for `href="https://github.com/...` etc. in
   `index.html` and replace with your real profile URLs.

5. **Update contact email** — Find `fidel.ochieng@example.com` in `index.html`
   and replace with your real email address.

## Deploy

- **GitHub Pages** — Push the folder to a GitHub repo, enable Pages from Settings.
- **Netlify** — Drag and drop the `fidel-portfolio/` folder onto netlify.com/drop.
- **Vercel** — Run `npx vercel` inside the folder.

No build step needed — it's pure HTML, CSS, and JavaScript.
