---
title: UI/UX Standards Guide
description: A reusable reference for setting up any new industry project in Figma.
sidebar_position: 1
pagination_prev: development/code-review-checklist
pagination_next: html/design-system-template
---

# UI/UX Standards Guide

This guide provides a reusable foundation for setting up a professional UI/UX design system in Figma for any new industry project.

## 1. Typography Standards

Typography is the backbone of visual hierarchy. Set this up as Text Styles in Figma before designing a single screen.

### 1.1 Type Scale

Use a consistent type scale based on an 8px or 4px grid.

| Level | Desktop | Mobile | Weight | Line Height | Usage |
| --- | --- | --- | --- | --- | --- |
| Display / H0 | 56–64px | 36–40px | Bold | 110–120% | Hero sections |
| H1 | 40–48px | 28–32px | Bold | 120% | Page titles |
| H2 | 32–36px | 24–28px | SemiBold | 125% | Section titles |
| H3 | 24–28px | 20–22px | SemiBold | 130% | Sub-section titles |
| H4 | 20px | 18px | Medium/SemiBold | 135% | Card titles |
| Body Large | 18px | 16px | Regular | 150–160% | Intro paragraphs |
| Body / Base | 16px | 14–16px | Regular | 150% | Default text |
| Body Small | 14px | 13–14px | Regular | 145% | Secondary text |
| Caption | 12px | 12px | Regular/Medium | 140% | Labels, timestamps |
| Overline | 11–12px | 11px | Medium, uppercase | 120% | Tags |
| Button/Link | 14–16px | 14–16px | Medium/SemiBold | 100% | CTAs |

### 1.2 Font Pairing Guidelines

- Use no more than two typefaces per project.
- Choose fonts with a full weight range such as 400, 500, 600, and 700.
- Match x-height and contrast so heading and body fonts feel like a family.

### 1.3 Setting It Up in Figma

- Create text styles named systematically such as Heading/H1 and Body/Base.
- Use Figma Variables for responsive typography if needed.
- Document type styles on a dedicated Foundations — Typography page.

## 2. Color System

- Define primary, secondary, and accent colors with a 50–900 scale.
- Include semantic colors for success, warning, error, and info.
- Use a neutral gray scale with enough steps for text, borders, and backgrounds.
- Maintain contrast ratios of at least 4.5:1 for body text and 3:1 for large text/icons.
- Build colors as Figma Variables for easier light/dark mode support.

## 3. Spacing & Layout Grid

- Use a spacing scale such as 4, 8, 12, 16, 24, 32, 48, 64, and 96px.
- Define grid columns per breakpoint:
  - Desktop: 12-column grid with 24px gutters and 80–120px margins
  - Tablet: 8-column grid with 16–24px gutters
  - Mobile: 4-column grid with 16px gutters and 16–20px margins
- Set corner radius tokens such as 4px, 8px, 16px, and 999px.
- Define elevation/shadow tokens for cards, dropdowns, and modals.

## 4. Component & File Architecture

- Follow an atomic structure: Foundations → Atoms → Molecules → Organisms → Templates/Pages.
- Design every interactive component with states such as Default, Hover, Focus, Active, Disabled, Error, and Loading.
- Use Auto Layout and Variants instead of duplicating layers.
- Name components consistently using a clear variant structure.

## 5. Accessibility Checklist

- Keep text contrast at or above WCAG AA levels.
- Do not rely on color alone to convey meaning.
- Make tap targets at least 44x44px.
- Provide visible focus states for keyboard users.
- Maintain a logical heading hierarchy for screen readers.

## 6. Responsive & Breakpoint Strategy

| Breakpoint | Width | Typical Device |
| --- | --- | --- |
| xs | < 480px | Small mobile |
| sm | 480–767px | Mobile |
| md | 768–1023px | Tablet |
| lg | 1024–1439px | Small desktop |
| xl | 1440px+ | Large desktop |

- Choose a consistent mobile-first or desktop-first approach.
- Use Figma Layout Grids and Auto Layout resizing to keep screens predictable.

## 7. Design Tokens for Dev Handoff

Structure tokens in three tiers:

1. Global tokens for raw values
2. Alias or semantic tokens for purpose-driven usage
3. Component tokens for scoped component styles

Use Figma Variables or Tokens Studio and export tokens as JSON or CSS variables for handoff.

## 8. File & Page Organization

Recommended Figma file structure:

1. Cover / Info
2. Foundations
3. Components
4. Templates / Screens
5. In Progress / Explorations
6. Handoff / Dev Ready

- Rename frames and layers clearly.
- Lock structural layers to prevent accidental edits.
- Keep the main file clean and organized.

## 9. SEO Heading Structure for Blog and Content Pages

- Use exactly one H1 per page.
- Keep H2 and H3 structure sequential and meaningful.
- Design TOC components for longer content where useful.
- Provide clear semantic heading guidance in handoff notes.

## 10. Other Things to Keep in Mind

- Use real content early in the process.
- Design empty, loading, and error states.
- Prototype the most critical user flows before polishing every screen.
- Annotate interactions and edge cases clearly.
- Consider dark mode and performance-aware design choices from the start.

This guide is industry-agnostic and can be adapted for fintech, healthcare, e-commerce, or other verticals by layering on tone, color psychology, and compliance needs.
