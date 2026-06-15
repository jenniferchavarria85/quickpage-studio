# QuickPage Studio Templates

This directory contains reusable landing page templates designed for quick client delivery. All templates are built with Vite and Tailwind CSS v4.

## Templates

1.  **Restaurant/Cafe** (`restaurant.html`): Warm, appetizing design with sections for menu, about, gallery, and booking.
2.  **Contractor/Home Services** (`contractor.html`): Trustworthy, rugged design with sections for services, projects, and quote requests.
3.  **Professional Services** (`professional.html`): Clean, expertise-focused design with sections for expertise, approach, resources, and consultation booking.

## Technical Setup

- **Styling**: Tailwind CSS v4 (configured in `src/style.css` using `@import "tailwindcss"`).
- **Icons/Images**: Uses high-quality placeholder images from Unsplash.
- **Interactivity**: Shared `src/main.js` for smooth scrolling and form handling.
- **Multi-page**: Configured in `vite.config.js` to build separate HTML entry points.

## How to Use

1.  Copy the desired `.html` file.
2.  Update the content (text and images) based on client needs.
3.  Customize brand colors in the `<style>` block or Tailwind theme.
4.  Run `npm run build` to generate the production-ready site.
