# Nutsa Razmadze — Portfolio (React + Tailwind)

The Nov 2026 ivory / dusty-rose portfolio, rebuilt with **React 19**, **Tailwind CSS v4**,
**Framer Motion** and **React Router**, with animation throughout.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the built site
```

The `dist/` folder is a plain static site. Upload it anywhere (GitHub Pages, Netlify,
Vercel, a subfolder...). Asset paths are relative and pages use `/#/about`-style URLs,
so no server configuration is needed.

## Where things live

| What | File |
| --- | --- |
| All text content (skills, languages, experience, hobbies, social links, form email) | `src/data.js` |
| Colours and fonts (design tokens) | `src/index.css` (`@theme` block) |
| Pages | `src/pages/` (Home, About, Skills, Experience, Contact) |
| Shared animation helpers (reveal, split-word headings, magnetic, tilt) | `src/components/Motion.jsx` |
| Photo background, custom cursor, header, footer | `src/components/` |
| Images and CV | `public/imgs/`, `public/cv/` |

## What moves

- **Everywhere:** background photo slowly breathes and parallaxes with the mouse under the ivory veil,
  rose light blobs drift, custom rose cursor (mouse only), scroll progress bar, blurred page transitions,
  sliding nav underline, header that tucks away on scroll down, circular-reveal mobile menu.
- **Home:** headings rise word by word, typewriter "Student / Developer", magnetic buttons and social icons,
  3D portrait that tilts toward the mouse with a spinning orbit, floating tag, skills marquee.
- **About:** Snowy zooms on hover and bursts hearts and paws on click; hobby chips can be dragged and spring back.
- **Skills:** level filter with a sliding pill, bars fill in with shimmer, percentages count up on hover, cards tilt.
- **Experience:** timeline line draws itself, node pulses, bullets slide in one by one.
- **Contact:** fields light up on focus, magnetic send button, spinner while sending, animated thank-you tick.

Visitors who turn on "reduce motion" in their OS get a calm version automatically.

## Contact form

Messages go through [FormSubmit](https://formsubmit.co) to the address in `src/data.js` (`FORM_EMAIL`),
now sent in the background so the visitor stays on the page. The very first message triggers a one-time
confirmation email to that address: click the link in it to activate the form. It only works once the site
is hosted (not from a file opened locally).
