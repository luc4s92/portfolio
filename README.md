# Lucas Gonzalez Portfolio

Personal portfolio for Lucas Gonzalez, focused on frontend engineering, accessible UI, performance-minded interfaces and a growing game development branch.

Live site: [lucasg-dev.vercel.app](https://lucasg-dev.vercel.app/)

## Overview

This project contains two connected portfolio experiences:

- Main Portfolio: frontend engineering profile, experience, services and skills.
- Arcade Mode: a 16/32-bit inspired game development space for game UI, gameplay prototypes, training, game design notes and future playable projects.

The goal is to keep the main portfolio clean and professional while giving game development its own visual identity and content structure.

## Tech Stack

- [Astro](https://astro.build/) for static pages and component structure.
- [Tailwind CSS](https://tailwindcss.com/) for utility-first layout and styling.
- TypeScript for typed project data.
- GSAP for the Arcade Mode parallax and motion layer.
- Vercel for production hosting.

## Project Structure

```text
src/
  components/
    arcade/             Arcade Mode components and reusable card shells
  data/
    arcade.ts           Arcade Mode content, stats, skills, training and games
    services.ts         Main portfolio services data
    skills.ts           Main portfolio skills data
  layouts/
    Layout.astro        Shared metadata, SEO and page shell
  pages/
    index.astro         Main portfolio route
    arcade.astro        Game development route
  styles/
    arcade.css          Global Arcade Mode styling

public/
  fonts/                Local pixel fonts used by Arcade Mode
  pixel/                Arcade backgrounds, cursors and sprites
```

## Local Development

Install dependencies:

```sh
npm install
```

Run the development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

## Content Updates

Most Arcade Mode content is data-driven. To add or edit game development content, start with:

```text
src/data/arcade.ts
```

Reusable Arcade Mode card structure lives in:

```text
src/components/arcade/
```

This keeps future certificates, skills, focus areas and project cards easy to update without repeating markup.

## Deployment

Production is configured with:

```js
site: "https://lucasg-dev.vercel.app"
```

The site is deployed through Vercel from the `main` branch.
