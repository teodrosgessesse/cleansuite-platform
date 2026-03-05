# CleanSuite - Dry Cleaning POS & Operations Platform

## Overview
CleanSuite is a cloud-based, multi-tenant SaaS platform for dry cleaning business owners (DCBOs). It includes a marketing website, role-based login, and full admin dashboards with POS, order tracking, customer CRM, and settings.

## Project Structure
```
cleansuite-project/
  public/
    index.html              # HTML entry point
  src/
    data/
      theme.js              # Light (marketing) and dark (admin) color themes
      constants.js          # Services, garments, stages, plans, roles, etc.
      generate.js           # 2-month order data generator + customer data
      roleHelpers.js        # Scope data per role (customer, admin, multi, super)
    components/
      DarkUI.jsx            # Shared dark-theme UI primitives (Badge, Card, Input, Button, Stat, Modal, Pager)
    marketing/
      MarketingPages.jsx    # Nav, Hero, Features, Pricing, Testimonials, Footer
    views/
      (admin views live in the single-file build - see cleansuite-marketing.jsx)
    App.jsx                 # Main app - see single-file version
  package.json
```

## Role Hierarchy
- **Super Admin** (platform owner) - sees all DCBOs, all locations
- **Admin (Multi-Store)** - DCBO owner with multiple locations
- **Admin (Single)** - single location manager
- **Customer** - order tracking only

## Demo Credentials
- Email: `ted@customer.com`
- Password: `Customers7Rule`
- Works for all roles (select role at login)

## Pricing
| Plan        | Locations | Standard | First Year |
|-------------|-----------|----------|------------|
| Starter     | 1         | $99/mo   | $49/mo     |
| Professional| Up to 3   | $199/mo  | $99/mo     |
| Enterprise  | Up to 5   | $299/mo  | $149/mo    |

30-day free trial. No credit card required. No extensions.

## Navigation
- **CS Logo** (gradient square, top-left) → Marketing home page
- **Home button** (next to logo) → Admin dashboard for current role
- **Sidebar** → Dashboard, New Order, Orders, Customers, Settings
- **Sign Out** → Returns to marketing site

## Running the Interactive Preview
The file `cleansuite-marketing.jsx` is a self-contained single-file React app that runs in Claude's preview or any React playground. It contains the complete marketing site + admin platform.

## Running Locally
```bash
npm install
npm start
```
Note: For local development, the component imports need to be wired into App.jsx. The single-file version is the complete working app.
