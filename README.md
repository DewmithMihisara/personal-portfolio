# Dewmith Mihisara

Full-Stack & Cloud Engineer · Colombo, Sri Lanka

This is the source for my personal portfolio and blog at [dewmithmihisara.vercel.app](https://dewmithmihisara.vercel.app/).

## About Me

**I build the whole thing, and keep it running.**

Browser extensions, APIs, databases, cloud and payments: I take products from the first commit to real users, and I build developer tools with opinions. I'm a generalist on purpose. I pick whatever the problem needs, then learn it properly.

## Why Me

- **I don't hand off halfway.** ResumeLog runs from a Chrome extension, through the API and database, to the cloud and real payments. I built every layer.
- **I learn whatever the problem needs.** NestJS, Spring Boot, React, Flutter, Rust, a Chrome extension. I pick the right stack for the job, then learn it properly.
- **I build tools people remember.** womm puts "works on my machine" bugs on trial, bin2 makes files that never die, and DotSpy went from a spy to an honest tool.
- **I leave teams better than I found them.** I've mentored interns through their first real tasks, and the managers I've worked with [say so in their own words](https://dewmithmihisara.vercel.app/about#testimonials).

## Featured Work

- **ResumeLog**: A job-search tracker. A Chrome extension saves job postings from LinkedIn and Indeed in one click, a dashboard tracks every application with a tailored CV, and an ATS checker scores résumés against job descriptions. Built end to end with NestJS, PostgreSQL, React and Plasmo.
- **[womm](https://github.com/DewmithMihisara/womm)**: A courtroom for "works on my machine" bugs. It compares two machine setups, checks the project's requirements against 94 known-issue rules, and gives each difference a verdict: guilty, suspicious or acquitted.
- **[bin2](https://github.com/DewmithMihisara/bin2)**: Files that never die. It seals any file together with its own viewer as a self-contained HTML page, so the file opens anywhere, offline, even without bin2 installed.
- **[DotSpy](https://github.com/DewmithMihisara/dot-spy)**: An email open tracker built on the classic 1×1 pixel, rewritten from a proof-of-concept "spy" tool into an honest one that only answers "was this email opened?"
- **Marketplace**: A multi-vendor marketplace: vendors onboard themselves, buyers browse and pay securely, and product media lives on S3.
- **ProveIt**: Evidence management: files are ingested, validated and stored, with an audit trail of who touched what, and when.
- **Swarnavahini Election 2025**: Election coverage platform with live results, analytics dashboards and cloud infrastructure on GCP.
- **News First · Parliament Election 2024**: Backend APIs for real-time election data, with load testing and GCP monitoring.
- **PetMedi.lk**: Telehealth for pets: owners book a vet, consult over video and leave with a prescription, all in one place.
- **Pilisaru**: A waste management system for collection, processing and recycling operations, built by Team Zyko. Winner of the **Best Teamwork Trophy at Innovesta 2023** (IJSE).

## Writing

- [Building ResumeLog: a job-search tracker, end to end](https://dewmithmihisara.vercel.app/blog/resumelog)
- [womm: putting "works on my machine" bugs on trial](https://dewmithmihisara.vercel.app/blog/womm)
- [bin2: files that never die](https://dewmithmihisara.vercel.app/blog/bin2)
- [I built an email tracker because I was tired of being ghosted](https://dewmithmihisara.vercel.app/blog/dotspy-email-tracker)

## Education

- **Wrexham University**: BSc, Computer Software Engineering (2025 – 2026)
- **IJSE (Institute of Software Engineering)**: Higher National Diploma, Computer Software Engineering (2022 – 2025)
- **St. Aloysius' College**: GCE Ordinary Level

## Let's Connect

- Email: [mihisaralokuhewage@gmail.com](mailto:mihisaralokuhewage@gmail.com)
- LinkedIn: [linkedin.com/in/dewmith-mihisara](https://www.linkedin.com/in/dewmith-mihisara/)
- GitHub: [github.com/DewmithMihisara](https://github.com/DewmithMihisara)
- Website: [dewmithmihisara.vercel.app](https://dewmithmihisara.vercel.app/)

Open to full-time roles and select freelance projects. Hiring, or building something? [Get in touch](https://dewmithmihisara.vercel.app/contact).

---

## About This Site

A multi-page React site with a white, ink-and-watercolor look: IBM Plex type, hairline borders, one indigo accent, and ink-and-watercolor illustrations in indigo and lavender washes.

| Page | Route |
| --- | --- |
| Home: intro, why me, featured projects, latest posts | `/` |
| Projects, with category filters | `/projects` |
| About, education and testimonials | `/about` |
| Blog list and posts | `/blog`, `/blog/:slug` |
| Contact form | `/contact` |

### Tech stack

- **React 19**, **TypeScript** and **Vite**
- **Tailwind CSS v4**, with design tokens in [`src/index.css`](src/index.css)
- **React Router** for pages, **Framer Motion** for animation
- **react-markdown** and **remark-gfm** for blog posts
- **MediaPipe** hand-gesture navigation (optional, asks for camera access)
- **Vercel** for hosting, plus a serverless function ([`api/contact.ts`](api/contact.ts)) that sends contact-form messages with Nodemailer

### Run it locally

```bash
npm install
npm run dev        # front end at http://localhost:5173
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

To try the contact form locally, copy `.env.example` to `.env`, set `GMAIL_USER` and `GMAIL_APP_PASSWORD` (a Gmail app password), and run `npm run dev:api`. This uses the Vercel CLI.

### Project structure

```text
api/                  Serverless contact-form endpoint
public/
  illustrations/      Page and blog-cover artwork (.png plus lighter .webp)
  profile-ink.jpg     Portrait
  og-image.png        Social preview image
src/
  pages/              One component per route
  sections/           Page sections (hero, projects, about, testimonials…)
  components/         Layout, Navbar, Footer, Illustration, PageHeader…
  content/blog/       Blog posts as Markdown
  data/projects.ts    Project list
  seo/                Page titles and descriptions, head tags, useSeo hook
  lib/                Blog loader and frontmatter parser
```

### Writing a blog post

Add a Markdown file to [`src/content/blog/`](src/content/blog/). The file name becomes the URL (`my-post.md` becomes `/blog/my-post`).

```md
---
title: My post title
date: 2026-11-11
excerpt: One or two sentences shown in the blog list and in search results.
cover: cover-my-post.png
tags: [Tag one, Tag two]
---

Post body in Markdown…
```

Put the cover image in `public/illustrations/`, ideally with a `.webp` copy next to it. If there's no cover, the default one is used.

### Adding a project

Add an entry to [`src/data/projects.ts`](src/data/projects.ts). Optional fields add a date range (`period`), an award badge (`award`), a repository link (`link`), a "Read the story" link to a blog post (`article`), extra filter categories (`also`) and a "Proves" line saying what the project is evidence for (`proves`). The home page shows the projects named in `FEATURED_PROJECTS`.

### SEO

- Every page and post gets its own title, description, canonical URL, Open Graph and Twitter tags, and JSON-LD structured data (Person, WebSite, BlogPosting, BreadcrumbList).
- At build time, a small Vite plugin in [`vite.config.ts`](vite.config.ts) writes a pre-filled HTML file for each route. Link-preview bots that don't run JavaScript still see the right title and image.
- The same plugin generates `sitemap.xml` and `robots.txt`.
- Page titles and descriptions are in [`src/seo/site.ts`](src/seo/site.ts). Blog posts use their frontmatter automatically.
