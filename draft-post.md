---
title: "Build Your 2026 Archive: I Built for People Who Cannot Afford Fake Job Alerts"
published: false
tags: newyearchallenge, devchallenge, buildinpublic, nigeria
---

*This is a submission for the [DEV New Year Challenge](https://dev.to/challenges/new-year-2026-12-30), Build Your 2026 Archive Prompt.*

## The archive

**Live demo:** https://2026-archive-delta.vercel.app  
**Public repository:** https://github.com/shamsuddeein/2026-archive

![2026 Archive home](https://2026-archive-delta.vercel.app/screenshots/home.svg)  
![Interactive timeline](https://2026-archive-delta.vercel.app/screenshots/timeline.svg)  
![The year in numbers](https://2026-archive-delta.vercel.app/screenshots/stats-desktop.svg)  
![RecruitmentAlert live homepage](https://2026-archive-delta.vercel.app/screenshots/projects/recruitmentalert.svg)  
![NasFon live homepage](https://2026-archive-delta.vercel.app/screenshots/projects/nasfon.svg)

## Why I built this

I am Shamsuddeen Yusuf, a full-stack developer from Kaduna, Nigeria. I build with Python, Django and PostgreSQL.

In Nigeria, a fake recruitment advert can cost a job seeker transport money, data money, hope and time. Some people are asked to pay for a job that does not exist. So my 2026 archive is not a trophy shelf. It is the record of building **RecruitmentAlert**, a verified job-alert platform with one rule:

> Show the official source and the real closing date. If we cannot prove it, we do not publish it.

## What the archive contains

- An interactive, searchable timeline of verified 2026 moments
- Filters for Build, Learn, Win and Truth
- A checked 30 December snapshot: 25 open verified jobs, 19 closed jobs, 676 active users from 23–29 December, and 35 Telegram channel subscribers
- Project stages labelled honestly: Idea, Built, Live and Earning
- The rules the year taught me

The most important label is this: **RecruitmentAlert is Live, not yet Earning.** Revenue was still ₦0 at the snapshot. Traffic is proof people need it. It is not proof of income, and I will not present hope as proof.

## Moments that changed the work

### Won, then learned proof discipline

On 12 December, I won the Tasko bug bounty with 36 bugs, and the ₦50,000 prize was paid the next day. The lesson was bigger than the prize: reproduce the issue, demonstrate impact, capture proof, and never inflate a lead.

### A deadline is a promise

Recruitment adverts often say “six weeks from publication.” If you calculate from the day you copied the advert, you can publish a wrong deadline. Our rule became strict: establish the original advert date, calculate the actual closing date from that date, or hold the lead.

### Confirm before sending

A deployment report is not proof. A worker saying “done” is not proof. I learned to visit the live page, check the job cover actually loads, watch the video, and read back the result before reporting success.

### Never rush

Rushed work caused real mistakes. The new rule is simple: retrieve memory, precheck every field, execute, read back, audit. Fast wrong work is failure.

### Telegram alerts became personal

On 30 December, keyword alerts went live. A job seeker can tap a topic such as Customs, University or Healthcare and receive a DM when a matching verified job opens. Public buttons simply say “Set alert on Telegram.” Users need the action, not our internal bot name.

## How I built the archive

The archive is a fast static site with semantic HTML, responsive CSS and vanilla JavaScript. No framework, no build step. It opens like a product page: one clear headline, then the live RecruitmentAlert screenshot as proof. The verified numbers count up as you scroll, the product screenshot stays pinned beside five chapters, the timeline rail draws itself as you read, and the honest ₦0 sits where nobody can miss it. Timeline data lives in one structured file, filters and search run instantly, and every animation respects reduced-motion settings.

One lesson from building it: **show proof, beautifully.** A gallery of real screenshots and real numbers, presented like a premium product, earns more trust than any claim. Proof deserves presentation.

## What 2027 must prove

First revenue, with the same truth rule. Grow from live traffic to earning, protect applicants from fake alerts, and keep building in public from Kaduna without inventing numbers.

If you have ever travelled for a job advert that turned out to be fake, you already understand why this archive matters.
