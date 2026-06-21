# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Baseline — Established 2026-06-19

| Property              | Correct class                                                                 |
| --------------------- | ----------------------------------------------------------------------------- |
| Page container        | `page-container`                                                              |
| Nav container         | `nav-container` (24px horizontal padding)                                     |
| Card / image frame    | `rounded-xl border border-border bg-surface shadow-card`                      |
| Primary CTA (landing) | `rounded-md bg-overlay-dark px-4 py-2 text-sm font-medium text-accent-foreground` |
| Secondary CTA         | `rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary` |
| Text — primary body   | `text-sm font-medium leading-5 text-text-primary`                            |
| Text — secondary body | `text-sm font-medium leading-5 text-text-secondary`                         |
| Text — muted          | `text-xs font-normal leading-4 text-text-muted`                               |
| Nav link              | `text-sm font-medium leading-5 text-text-dark hover:text-accent`             |
| Logo text             | `font-bold text-text-darkest text-logo` (md) / `text-base font-bold text-text-darkest` (sm) |
| Logo image radius     | `rounded-logo` (md) / `rounded-md` (sm)                                       |

**Pattern notes:** Landing page CTAs use `bg-overlay-dark` to match the design asset. App interior primary buttons use `bg-accent` per ui-tokens.

---

## Components

### Logo

File: `components/layout/Logo.tsx`
Last updated: 2026-06-19

| Property      | Class                                              |
| ------------- | -------------------------------------------------- |
| Text — logo   | `font-bold text-text-darkest text-logo` (md size)  |
| Border radius | `rounded-logo` (md) / `rounded-md` (sm)            |

### Navbar

File: `components/layout/Navbar.tsx`
Last updated: 2026-06-19

| Property      | Class                                                          |
| ------------- | -------------------------------------------------------------- |
| Background    | `bg-surface`                                                   |
| Border        | `border-b border-border`                                       |
| Container     | `nav-container grid h-16 grid-cols-[1fr_auto_1fr] items-center` |
| Nav link      | `text-sm font-medium leading-5 text-text-dark hover:text-accent` |
| CTA button    | `rounded-md bg-overlay-dark px-4 py-2 text-sm font-medium text-accent-foreground` |

### Footer

File: `components/layout/Footer.tsx`
Last updated: 2026-06-19

| Property      | Class                                                          |
| ------------- | -------------------------------------------------------------- |
| Background    | `bg-surface`                                                   |
| Border        | `border-t border-border`                                       |
| Container     | `page-container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row` |
| Footer link   | `text-sm font-medium text-text-secondary hover:text-text-primary` |

### Hero

File: `components/homepage/Hero.tsx`
Last updated: 2026-06-19

| Property         | Class                                                          |
| ---------------- | -------------------------------------------------------------- |
| Background       | `bg-mesh-gradient`                                           |
| Container        | `page-container pb-16 pt-16`                                 |
| Headline         | `text-4xl font-semibold text-text-primary sm:text-5xl`         |
| Subheadline      | `text-sm font-medium leading-5 text-text-secondary`            |
| Image frame      | `ScreenshotFrame` component                                    |

### HomepageCtas

File: `components/homepage/HomepageCtas.tsx`
Last updated: 2026-06-19

| Property         | Class                                                          |
| ---------------- | -------------------------------------------------------------- |
| Primary CTA      | `rounded-md bg-overlay-dark px-4 py-2 text-sm font-medium text-accent-foreground` |
| Secondary CTA    | `rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary` |

### ScreenshotFrame

File: `components/homepage/ScreenshotFrame.tsx`
Last updated: 2026-06-19

| Property      | Class                                                          |
| ------------- | -------------------------------------------------------------- |
| Background    | `bg-surface`                                                   |
| Border        | `border border-border`                                         |
| Border radius | `rounded-xl`                                                   |
| Shadow        | `shadow-card`                                                  |

### Features / HowItWorks

Files: `components/homepage/Features.tsx`, `components/homepage/HowItWorks.tsx`
Last updated: 2026-06-19

| Property           | Class                                                          |
| ------------------ | -------------------------------------------------------------- |
| Section background | `bg-surface` / `bg-surface-secondary`                          |
| Section padding    | `py-24`                                                        |
| Section heading    | `text-2xl font-semibold leading-8 text-text-primary sm:text-3xl` |
| Feature title      | `text-base font-semibold leading-6 text-text-primary`          |
| Feature body       | `text-sm font-medium leading-5 text-text-secondary`            |

### Testimonial

File: `components/homepage/Testimonial.tsx`
Last updated: 2026-06-19

| Property      | Class                                                          |
| ------------- | -------------------------------------------------------------- |
| Background    | `bg-grid-pattern`                                            |
| Label         | `text-xs font-medium uppercase tracking-widest text-accent`     |
| Quote         | `text-2xl font-medium text-text-primary sm:text-3xl`           |
| Name          | `text-sm font-medium leading-5 text-text-primary`              |
| Role          | `text-xs font-normal leading-4 text-text-muted`                |

### Global Utilities — `app/globals.css`

| Utility          | Purpose                                    |
| ---------------- | ------------------------------------------ |
| `bg-mesh-gradient` | Hero/bottom CTA soft gradient background |
| `bg-grid-pattern`  | Testimonial diagonal grid background      |
| `shadow-card`      | Card box shadow from `--shadow-card` token |
| `page-container`   | Max-width 1440px, 32px horizontal padding |
| `nav-container`    | Max-width 1440px, 24px horizontal padding |
| `text-logo`        | Logo typography from `--text-logo` token   |
| `rounded-logo`     | Logo border radius from `--radius-logo`    |

### PagePlaceholder

File: `components/shared/PagePlaceholder.tsx`
Last updated: 2026-06-19

| Property      | Class                                                          |
| ------------- | -------------------------------------------------------------- |
| Wrapper       | `page-container flex flex-1 items-center justify-center py-16` |
| Card          | `rounded-xl border border-border bg-surface p-6 shadow-card`  |
| Heading       | `text-2xl font-semibold leading-8 text-text-primary`          |
| Body text     | `mt-2 text-sm font-medium leading-5 text-text-secondary`      |

### Login Page Card

File: `app/(auth)/login/page.tsx`
Last updated: 2026-06-19

| Property            | Class                                                                 |
| ------------------- | --------------------------------------------------------------------- |
| Page wrapper        | `flex-1 bg-mesh-gradient`                                             |
| Content container   | `page-container py-16`                                                |
| Outer auth panel    | `mx-auto grid w-full max-w-5xl gap-8 rounded-xl border border-border bg-surface p-6 shadow-card lg:grid-cols-[1.2fr_1fr] lg:p-8` |
| Login card          | `rounded-xl border border-border bg-surface p-6 shadow-card`          |
| Accent usage        | `inline-flex rounded-full bg-accent-muted px-3 py-1 text-xs font-medium leading-4 text-accent` |
| Highlight rows      | `rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm font-medium leading-5 text-text-dark` |
| Primary OAuth CTA   | `w-full rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground` |
| Secondary OAuth CTA | `w-full rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary` |

### OAuthSignInForm

File: `components/auth/OAuthSignInForm.tsx`
Last updated: 2026-06-21

| Property         | Class                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Background       | `none` (inherits parent card)                                         |
| Border           | `none` (container), `border border-border` (error banner)             |
| Border radius    | `rounded-md` (error banner and buttons)                               |
| Text — primary   | `text-sm font-medium text-text-primary`                               |
| Text — secondary | `text-sm font-medium leading-5 text-text-dark`                        |
| Spacing          | `space-y-3`, `px-3 py-2` (error), `px-4 py-2` (buttons)               |
| Hover state      | `hover:opacity-90` (primary), `hover:bg-surface-secondary` (secondary) |
| Shadow           | `none`                                                                |
| Accent usage     | `bg-accent text-accent-foreground` (primary OAuth button)             |

**Pattern notes:**
OAuth CTAs follow the same primary/secondary button pattern as existing app interior actions. Pending state uses `disabled:cursor-not-allowed disabled:opacity-60` for both buttons to keep interaction feedback consistent.

### JobSearchEventCard

File: `components/find-jobs/JobSearchEventCard.tsx`
Last updated: 2026-06-21

| Property         | Class                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Card shell       | `w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card` |
| Heading          | `text-2xl font-semibold leading-8 text-text-primary`                  |
| Body text        | `mt-2 text-sm font-medium leading-5 text-text-secondary`              |
| Input            | `w-full rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent` |
| Primary action   | `rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90` |
| Status text      | `mt-3 text-xs font-normal leading-4 text-text-muted`                  |

### ProfileCompletedEventCard

File: `components/profile/ProfileCompletedEventCard.tsx`
Last updated: 2026-06-21

| Property         | Class                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Card shell       | `w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card` |
| Heading          | `text-2xl font-semibold leading-8 text-text-primary`                  |
| Body text        | `mt-2 text-sm font-medium leading-5 text-text-secondary`              |
| Primary action   | `mt-5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90` |
| Status text      | `mt-3 text-xs font-normal leading-4 text-text-muted`                  |

### CompanyResearchedEventCard

File: `components/job-details/CompanyResearchedEventCard.tsx`
Last updated: 2026-06-21

| Property         | Class                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Card shell       | `w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card` |
| Heading          | `text-2xl font-semibold leading-8 text-text-primary`                  |
| Body text        | `mt-2 text-sm font-medium leading-5 text-text-secondary`              |
| Input            | `w-full rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent` |
| Primary action   | `rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90` |
| Status text      | `mt-3 text-xs font-normal leading-4 text-text-muted`                  |
