# Nutsa Razmadze — Portfolio

A one-page portfolio built with **React 19**, **Tailwind CSS v4**, **Framer Motion** and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the built site
```

The `dist/` folder is a plain static site, and asset paths are relative, so it works on GitHub Pages,
Netlify, Vercel or any subfolder. The workflow in `.github/workflows/deploy.yml` publishes it to GitHub Pages
on every push to `main`.

## Where things live

| What | File |
| --- | --- |
| All text content (skills, languages, experience, hobbies, social links, form email) | `src/data.js` |
| Colours and fonts (design tokens) | `src/index.css` (`@theme` block) |
| Page sections (Hero, About, Skills, Experience, Contact) | `src/sections/` |
| Nav, loader, cursor, footer, marquee, animation helpers | `src/components/` |
| Images and CV | `public/imgs/`, `public/cv/` |

## Contact form

Messages go through [FormSubmit](https://formsubmit.co) to the address in `src/data.js` (`FORM_EMAIL`).
The very first message sends a one-time confirmation email to that address: click the link in it to activate
the form. It only works once the site is hosted.

Visitors who turn on "reduce motion" on their device get a calm version of the site automatically.
