# ORIVEN — Boutique Biophilic Co-Working Space

A modern, responsive web application for exploring, filtering, and reserving curated biophilic workspaces, private executive suites, and membership tiers. Built with **React (Vite)** using a **Feature-Based Architecture** and styled with a custom **Emerald & Champagne Gold** design system in **Tailwind CSS**.

---

## Visual Identity & Design Concept

- **Theme:** Biophilic Luxury — blending calm architecture with warm metallic accents.
- **Color Palette:**
  - Deep Emerald (`#0F2E24`) & Rich Emerald (`#174234`) for primary surfaces and navigation
  - Champagne Gold (`#C8A24D`) & Soft Gold (`#F7F1E1`) for CTAs, badges, and active highlights
  - Sage Mist (`#F5F7F5`) for clean, high-contrast reading surfaces
- **Typography:** _Cormorant Garamond_ for editorial display headings paired with _Plus Jakarta Sans_ for UI controls and body text.

---

## Tech Stack & Course Requirements

| Requirement                | Implementation                                                          |
| :------------------------- | :---------------------------------------------------------------------- |
| **Framework & Build Tool** | React 18 + Vite (JavaScript)                                            |
| **Architecture**           | Feature-Based Architecture (`spaces`, `bookings`, `membership`)         |
| **State Management**       | Zustand (`src/app/useOrivenStore.js`)                                   |
| **Routing**                | React Router DOM (`BrowserRouter`, dynamic `/spaces/:id`, 404 fallback) |
| **Forms**                  | React Hook Form                                                         |
| **Validation**             | Yup (`@hookform/resolvers/yup`) with dynamic capacity & date rules      |
| **Mock Backend / API**     | JSON Server (`db.json` running on port `3001`)                          |
| **Styling**                | Tailwind CSS (Custom theme tokens, responsive grid, custom scrollbar)   |

---

## Feature-Based Project Structure

```text
oriven-coworking/
├── db.json                          # Local JSON Server database (spaces, bookings, memberships, tourRequests)
├── index.html                       # Google Fonts & root HTML entry
├── tailwind.config.js               # Custom emerald, gold, and sage color tokens
├── vite.config.js                   # Vite configuration
└── src/
    ├── main.jsx                     # React DOM entry point
    ├── App.jsx                      # Root application component
    ├── index.css                    # Tailwind directives & base typography
    ├── app/
    │   ├── AppRouter.jsx            # Centralized React Router DOM route definitions
    │   └── useOrivenStore.js        # Global Zustand store (data, filters, actions, toast notifications)
    ├── components/
    │   ├── layout/
    │   │   ├── MainLayout.jsx       # Shared shell with initial data loader
    │   │   ├── Navbar.jsx           # Sticky navigation with live booking badge counter
    │   │   └── Footer.jsx           # Brand info, quick links & sanctuary details
    │   └── ui/
    │       └── Toast.jsx            # Global feedback notifications
    ├── services/
    │   └── apiClient.js             # Reusable Fetch wrapper for REST calls (GET, POST, DELETE)
    └── features/
        ├── spaces/
        │   ├── api/spacesApi.js
        │   └── components/
        │       ├── HeroSection.jsx
        │       ├── SpaceCard.jsx
        │       ├── SpaceFilters.jsx
        │       ├── SpacesPage.jsx
        │       └── SpaceDetailsPage.jsx
        ├── bookings/
        │   ├── api/bookingsApi.js
        │   └── components/
        │       ├── BookingForm.jsx
        │       └── BookingsPage.jsx
        └── membership/
            ├── api/membershipApi.js
            └── components/
                └── MembershipsPage.jsx
```

https://oriven-co-working.vercel.app
