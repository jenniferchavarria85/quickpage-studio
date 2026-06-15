# Payment Collection & Deployment Guide

> **ACTION REQUIRED**: The owner needs to create a Stripe account at [stripe.com](https://stripe.com), then create the 3 products (Landing Page $500, 3-Page Site $800, 5-Page Site $1,500) and generate Payment Links. Once done, update the link URLs in this doc.

To maintain our 48-hour delivery promise and keep overhead low, we use **Stripe Payment Links** for billing and **Cloudflare Pages** for hosting.

## Payment Setup

### 1. Create Products in Stripe
In the Stripe Dashboard, go to **More** > **Product catalogue** and create:

| Product Name | Price (USD) | Type |
|--------------|-------------|------|
| **Landing Page** | $500.00 | One-time |
| **3-Page Site** | $800.00 | One-time |
| **5-Page Site** | $1,500.00 | One-time |

### 2. Generate Payment Links
For each product:
1. Click on the product name.
2. Click **Create payment link**.
3. Under "Advanced options", enable "Allow promotion codes".
4. Click **Create link**.

### 3. Our Links (Update these!)
- **Landing Page ($500)**: `https://buy.stripe.com/placeholder_landing_page`
- **3-Page Site ($800)**: `https://buy.stripe.com/placeholder_3_page`
- **5-Page Site ($1,500)**: `https://buy.stripe.com/placeholder_5_page`

---

## Deployment Strategy

We use **Cloudflare Pages** to host both our studio website and all client sites. It is faster, more reliable, and has a more generous free tier than Netlify.

### Why Cloudflare Pages?
- **Unlimited Bandwidth**: No surprise bills if a client site gets heavy traffic.
- **Unlimited Projects**: We can host our studio and 100+ client sites on a single free account.
- **Fast Global Network**: Sites load instantly anywhere in the world.
- **Free SSL & Custom Domains**: Every site gets `https://` automatically.

### How to Deploy a New Site
1. **Push to GitHub**: Create a new repository for the client (e.g., `client-name-website`).
2. **Connect to Cloudflare**:
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com).
   - Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
   - Select the GitHub repository.
3. **Build Settings**:
   - **Framework preset**: `Vite` (or `None` for plain HTML).
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. **Custom Domain**: Once deployed, go to the **Custom domains** tab in the project settings to connect the client's actual domain (e.g., `www.clientbusiness.com`).

### Internal Previews
Before a client pays or provides a domain, they can view their site at the automatic Cloudflare URL: `project-name.pages.dev`.

---

## Workflow Integration

### Direct Sales
When a lead is ready to pay, send the Stripe Payment Link via email/DM. Once they pay, we start the 48-hour clock.

### Post-Payment
After payment, redirect the client to a "Project Kickoff" form to collect their business details, logo, and photos.
