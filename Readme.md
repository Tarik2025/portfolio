# Mahammad Tarik — Life of an Engineer

A responsive, multi-page TypeScript portfolio built around the changing atmosphere of an engineer's day. Visitors can switch between Morning, Afternoon, and Night themes while exploring dedicated pages for the owner, skills, experience, projects, certifications, achievements, and contact.

## Experience

- React, Vite, TypeScript, React Router, and Tailwind CSS.
- A shared React Three Fiber particle scene, theme-aware transitions, an interactive skill galaxy, career planets, and project/experience case studies.
- Dedicated pages for `/`, `/about`, `/skills`, `/experience`, `/experience/:slug`, `/projects`, `/projects/:slug`, `/certifications`, `/achievements`, and `/contact`.
- Keyboard-accessible controls, reduced-motion support, responsive layouts, and a real not-found view.
- Page links appear directly in the header from 768px upward, wrapping onto a second row when needed. Mobile uses the Menu button; the animated right-hand sidebar remains available at every screen size. Select a page, press Escape, click outside, or use the close button to dismiss it.
- Motion effects can be switched off in the theme controls; system reduced-motion settings are respected. The Emmes illustration credits a public-domain NIH photograph and labels the workflow as conceptual.
- A single current-theme icon beside the Menu cycles Morning → Afternoon → Night → Morning; switching themes brings a glowing sun to the center, blurs the page, then reveals the new atmosphere. Motion control is a separate icon.
- Contact messages continue using the existing `POST /api/contact` endpoint and MongoDB storage. Admin/session routes remain on Express.

## Requirements

- Node.js compatible with the installed Vite and Vitest versions.
- MongoDB for contact submissions and the admin message dashboard.

## Local development

Install the existing Express dependencies from the repository root and the client dependencies:

```bash
npm install
npm install --prefix client
```

Run Express and Vite in separate terminals:

```bash
npm run dev
npm run dev:client
```

The client uses Vite and proxies `/api` requests to Express at `http://localhost:3000`. Configure MongoDB and session settings in a local `.env` file; never commit secrets.

## Production build

```bash
npm run build
npm start
```

The client build is written to `client/dist`; Express serves the SPA and its deep links there while the existing API, admin pages, and non-overlapping legacy EJS pages remain available.

## Validation

```bash
npm test
npm run typecheck
npm run build
```

Performance and accessibility scores are not claimed here; they should be measured on the production build and target hosting environment.

## Hero imagery

The shared page hero uses photographs instead of the former "Life in motion" placeholder. About shows the owner's portrait. Clinical, optical-flow, and antenna case studies use clearly labeled illustrative imagery, not photographs of employer facilities or claims of project output.

- Clinical research: [NIH, public domain](https://commons.wikimedia.org/wiki/File:Medical_Laboratory_Scientist_US_NIH.jpg).
- Computing: [NASA / Pat Izzo, Discover supercomputer](https://images.nasa.gov/details/GSFC_20171208_Archive_e002032).
- River visualization: [NASA, global river storage and flow](https://images.nasa.gov/details/PIA26119).
- Antenna: [NASA / JPL-Caltech, DSS-53](https://images.nasa.gov/details/PIA25136).
- Animated Sun texture: [NASA / Goddard / SDO, full-disk solar filament](https://images.nasa.gov/details/GSFC_20171208_Archive_e002069).
- Animated Moon texture: [NASA / Goddard / Arizona State University, LROC lunar mosaic](https://images.nasa.gov/details/GSFC_20171208_Archive_e001939).

NASA images are used for informational context under its [media usage guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/); no endorsement is implied. Page imagery has adjacent source links; the decorative celestial textures are credited above.
