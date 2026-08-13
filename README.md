# Portfolio

Next.js 14 (App Router) · JavaScript · CSS Modules · Markdown content.
No database, no CMS account, no build-time API calls. Deploys free on Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| You want to change… | Edit this |
| --- | --- |
| Your name, contact details, hero copy, prices strip, about text, process, testimonial | `site.config.js` |
| A case study | `content/projects/*.md` |
| A service or package | `content/services/*.md` |
| Colours, fonts, spacing | the `:root` block in `app/globals.css` |
| Page structure | `app/page.js`, `app/work/`, `app/about/`, `app/contact/` |

Everything wrapped in `[square brackets]` is a placeholder. Search the repo
for `[` before you launch — if any brackets survive to production, they read
as unfinished, which is the opposite of the point.

## Adding a project

Drop a new `.md` file in `content/projects/`. The front matter drives the
listing rows; the body drives the case-study page.

```md
---
order: 1              # controls position in the list
title: "Kemi's Kitchen"
sector: "Restaurant"
year: "2026"
url: "https://kemiskitchen.com"
summary: "One line on what was broken before."
result: "3x"          # shown big, in mint
resultLabel: "enquiries in month one"
stack: ["Next.js", "Vercel"]
draft: false          # true hides it without deleting it
---

## The problem
...
```

Only `## h2`, paragraphs, and lists are styled in the case-study body — that
constraint is deliberate, it keeps every case study reading the same way.

## Choosing your primary call to action

`site.config.js` has `primaryCta: "whatsapp" | "email" | "phone"`. It drives
every button on the site at once. There is no contact form, on purpose:
forms need a backend and they silently fail. If you do want one, Formspree or
Resend takes about twenty minutes to wire into `app/contact/page.js`.

## Fonts

Loaded via `@import` in `globals.css` so the project builds without network
access. For slightly better performance, swap to `next/font/google` in
`app/layout.js` once you're deploying — it self-hosts the files and removes
the render-blocking request.

## Before you show this to a client

- [ ] Replace every `[placeholder]`
- [ ] Point at least one project row at a real, live URL
- [ ] Delete `site.testimonial` (set it to `null`) until you have a real quote
- [ ] Set up a domain email so the address isn't a Gmail one
- [ ] Run Lighthouse — you're selling speed, so the number needs to be high
