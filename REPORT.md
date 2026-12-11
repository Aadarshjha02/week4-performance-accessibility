---
title: "Week 4: Performance and Accessibility"
author: "Aadarsh Rajesh Jha"
---

# Analysis of the Week 3 page
There was no skip link or page description, the image had no dimensions, form errors were not linked to their fields, and focus styles depended on the browser.

# Performance improvements
- Minified CSS (`style.min.css`); `style.css` is kept for reading.
- Script loaded with `defer`.
- Lightweight SVG image with width, height and high fetch priority.
- System fonts and no external libraries.
- Critical CSS was not separated because the stylesheet is very small.

# Accessibility improvements
- Semantic landmarks and a "Skip to main content" link.
- Descriptive alt text and form labels.
- ARIA states on buttons and a live status message.
- Errors mark the field with `aria-invalid` and move focus to it.
- Visible focus outline and Escape key to close the menu.

# Testing

| Check | Tool | Result |
|---|---|---|
| Performance score | Lighthouse | |
| Accessibility score | Lighthouse | |
| Errors and contrast | WAVE | |
| Keyboard only use | Tab, Enter, Escape | |

# Learning outcomes
Small changes to structure, loading and focus handling make a page easier to use for more people.
