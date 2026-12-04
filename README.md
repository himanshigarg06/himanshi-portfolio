# Himanshi – Personal Portfolio

- **Live site:** [portfoliofhimanshi.netlify.app](https://portfoliofhimanshi.netlify.app/)
- **GitHub:** [himanshigarg06/himanshi-portfolio](https://github.com/himanshigarg06/himanshi-portfolio)

A responsive personal portfolio presenting Himanshi’s background, skills, projects, education, certifications, and contact information.

## Technologies

- HTML
- CSS
- JavaScript (no framework or build step)
- Inter font from Google Fonts, with a system-font fallback

## Sections and features

The site includes a hero, About, Skills, Featured Projects, Education, Certifications, Achievements, Currently Learning and Building, and Contact sections. It presents five projects with client-side case-study views.

Features include a responsive project grid (three columns on desktop, two on tablet, and one on mobile), mobile navigation, a light/dark theme toggle, animated hero visuals and role text, a copy-email button, and a downloadable resume.

## Run locally

From the project directory, start a local static server:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). No dependencies or build command are required.

## Deploy with Netlify

Connect this GitHub repository to Netlify and deploy the `main` branch. Leave the build command blank and set the publish directory to `.` (the repository root). The site uses hash-based client-side navigation and does not require a redirect rule.

## Resume

The downloadable resume is [resume.pdf](resume.pdf), linked from the Contact section. Replace this file to publish an updated resume.
