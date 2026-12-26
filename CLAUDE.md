# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-page static site, "Teen Side Hustles in NYC", for high schoolers aged 14–17. Everything (CSS, markup, data, JS) lives in `index.html`. There are no dependencies, build step, linter or tests.

To run it, open `index.html` in a browser, or serve it with `python3 -m http.server`.

## Deployment

The site is hosted on GitHub Pages at https://jamilnyc.github.io/student-side-hustles/, published from the root of `main`. Pushing to `main` updates the public site.

## Architecture

The gig cards are rendered by JS; all other sections (rules, safety, resources, footer) are static HTML.

- `GIGS` is the source of truth for the cards. `card(g)` builds each card once into `cards`, which is index-aligned with `GIGS`. `render()` filters and sorts, then reattaches those same nodes, so open/closed state survives filtering.
- `card()` inserts `GIGS` fields through `innerHTML` unescaped, so they must stay trusted, HTML-safe strings.
- A gig's `id` is also its DOM id and its deep-link hash (`#snow`). It must not collide with ids already used in the page (`q`, `grid`, `rate`, `hours`, `share`, etc.), and renaming one breaks shared links.
- `season` containing `"all"` matches every season filter and displays as "Year-round", even if other seasons are listed.
- The budget filter compares `costMin`; the cost sort uses `costMax`. `costTxt` is the displayed string and must be kept in sync with both by hand.
- Search covers only `name`, `why` and `start`, not `watch` or `pay`.

Colors are CSS variables on `:root`, with dark mode overriding them via `prefers-color-scheme`. The header gradient and share button are hardcoded.

## Keeping content in sync

Some facts are repeated by hand:

- The number of gigs appears in the `og:description` meta tag ("11 low-cost gigs").
- The top budget of $70 appears in the `#budget` slider's `max` and `value`, the `#budgetVal` text and the "$0 – $70" label. Update these if a gig's `costMin` exceeds 70.
- Several external links appear both in a gig's `links` and in the "Helpful resources" list.
- Legal and safety claims (working papers, no power equipment, no ladders, street vending, 18+ apps) appear in "Rules to know first" and again in individual gigs' `why`, `start` and `watch` text.
- The footer has a "Last updated" date, and its disclaimer says only the babysitting averages come from published sources. Other pay figures are prefixed "est.".
