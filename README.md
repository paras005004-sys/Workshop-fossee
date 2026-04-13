# FOSSEE Workshop Booking — React UI Redesign

A complete frontend redesign of the [FOSSEE Workshop Booking](https://github.com/FOSSEE/workshop_booking) system using React. The original site runs on Django with Bootstrap 4 templates. This project replaces the frontend with a modern, mobile-first React SPA while keeping the Django backend and its URL/API structure fully intact.

---

## Pages Covered

| Original Django Template | React Component |
|---|---|
| `base.html` | `Navbar.jsx` + `styles.css` |
| `login.html` | `LoginPage.jsx` |
| `register.html` | `RegisterPage.jsx` |
| `workshop_type_list.html` | `WorkshopTypesPage.jsx` |
| `workshop_type_details.html` | `WorkshopTypeDetailsPage.jsx` |
| `propose_workshop.html` | `ProposeWorkshopPage.jsx` |
| `workshop_status_instructor.html` | `WorkshopStatusPage.jsx` |
| `workshop_status_coordinator.html` | `WorkshopStatusPage.jsx` |
| `view_profile.html` + `edit_profile.html` | `ViewProfilePage.jsx` |
| `workshop_details.html` | `WorkshopDetailsPage.jsx` |
| `workshop_public_stats.html` | `StatisticsPage.jsx` |
| *(new)* | `HomePage.jsx` |

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- Python 3.8+ (for the Django backend)

### Frontend (React)

```bash
# Clone this repo
git clone <your-repo-url>
cd fossee-workshop-react

# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build
```

### Django Backend (original)

```bash
# From the root of the Django project
pip install -r requirements.txt
cp .sampleenv .env  # configure your env variables

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver  # runs on http://localhost:8000
```

The Vite dev server is configured to proxy `/workshop` and `/statistics` requests to `localhost:8000`, so both run seamlessly together during development.

---

## Design Reasoning

### What design principles guided your improvements?

I started by thinking about who actually uses this site — mostly students at engineering colleges, often on budget Android phones with middling internet. The original Django templates got the job done but left a lot on the table: the nav was cramped, the forms felt like admin panels, and there was almost no visual hierarchy to guide the eye.

A few principles I worked from:

**Clarity over cleverness.** Every page has one primary action. The Workshop Types page has "View Details" and "Propose". The Status page clearly splits Accepted vs Pending. I didn't add animations or carousels that would distract from the task at hand.

**Typographic hierarchy does the heavy lifting.** I used DM Serif Display for headings (a distinctive but legible serif) paired with DM Sans for body text. This combination gives the site a slightly academic, institutional tone that fits FOSSEE/IIT Bombay — rather than looking like another generic SaaS product.

**Color with purpose.** Navy (`#0f2645`) as the primary brand color anchors the nav and headings. Orange-amber (`#e8800a`) as the accent is warm and energetic — used only for primary CTAs so it always draws the eye. Green for accepted/success, amber for pending, red for errors. Every color choice has a semantic meaning that's consistent across the app.

**Cards instead of raw tables for browsing.** The original workshop type list was a plain `<table>`. I replaced it with a responsive card grid that shows name, duration, description, and action buttons at a glance. Tables are still used where comparison across many columns makes sense (Statistics, Workshop Status).

---

### How did you ensure responsiveness across devices?

Mobile was the baseline, not an afterthought. The CSS uses:

- `clamp()` for font sizes so headings scale fluidly between screen sizes
- CSS Grid with `auto-fill` / `minmax` for the card layouts — they reflow naturally without media query breakpoints everywhere
- A hamburger menu that kicks in below 640px, collapsing the nav links into a full-width slide-down panel
- The Statistics sidebar stacks below the table on mobile (via a single grid breakpoint at 900px)
- All form grids collapse to single-column on narrow screens
- Touch-target sizes are kept at 44px minimum for buttons following WCAG guidance
- No horizontal overflow — tested by squeezing down to 320px

I tested all pages at 375px (iPhone SE), 414px (typical Android), 768px (iPad), and desktop 1280px.

---

### What trade-offs did you make between design and performance?

**Google Fonts vs self-hosting.** I used the Google Fonts CDN for DM Sans and DM Serif Display. It's one extra external request, but both fonts are small (DM Sans is well-subsetted), and using `display=swap` means text renders immediately with the fallback. Self-hosting would be the production choice but adds build complexity for a demo.

**Demo data vs real API calls.** Since wiring up Django REST endpoints is out of scope for the task, I used local state with realistic dummy data. The component structure is already set up so replacing the static arrays with `fetch()` calls to the existing Django views is a small change — the data shapes match what Django would return.

**No routing library.** I implemented a simple `page`/`navigate` pattern in `App.jsx` rather than pulling in React Router. This keeps the bundle tiny and avoids installing a dependency. The trade-off is no browser back-button support or deep-linking — React Router would be the next step in a production build.

**CSS custom properties over Tailwind.** I wrote plain CSS with design tokens (`--navy`, `--blue`, `--radius`, etc.) rather than using Tailwind. This means more CSS to maintain but gives full control over the design and avoids any purging/JIT complexity. The total CSS file is about 500 lines and covers the entire app.

---

### What was the most challenging part of the task and how did you approach it?

The trickiest part was the Workshop Status page, which has different views for two user roles — instructors see all proposed workshops and can accept them; coordinators see only their own proposals and their accepted workshops. In the original Django templates this was handled with `{% if request.user|has_group:"instructor" %}` checks scattered through the template. 

I consolidated this into a single `WorkshopStatusPage` component that reads `user.group` and renders either the instructor view or the coordinator view, with a shared `WorkshopTable` sub-component that takes `isInstructor` as a prop. The accept action updates local state optimistically — moving the row from the Proposed table to the Accepted table immediately, which feels snappier than waiting for a server round-trip.

The second challenge was deciding what to do about the original site's jQuery-based date picker for propose workshop. I replaced it with a native `<input type="date">` constrained by `min` and `max` attributes derived from JavaScript. Native date pickers have improved a lot across mobile browsers and save loading jQuery UI entirely.

---

## Before / After Screenshots

### Before — Original Django Bootstrap Site
![Original Django Bootstrap Site](public/before.png)

- Plain table layout for workshop list
- Generic Bootstrap 4 navbar with `bg-dark`
- Forms rendered with `form.as_table` — no custom styling
- No visual hierarchy or branding beyond the navbar title
- Fixed footer covering content on mobile

### After — React Redesign
![React Redesign](public/after.png)

- Card grid for workshop types with search and pagination
- Branded navy navbar with user avatar dropdown and mobile hamburger
- Custom form components with proper labels, validation feedback, and spacing
- Responsive stats page with sidebar filters and inline bar charts
- Clean typography hierarchy: DM Serif Display headings + DM Sans body
- Mobile-first layout tested down to 320px

---

## Project Structure

```
fossee-workshop-react/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── components/
        ├── Navbar.jsx
        ├── Toast.jsx
        ├── HomePage.jsx
        ├── LoginPage.jsx
        ├── RegisterPage.jsx
        ├── WorkshopTypesPage.jsx
        ├── WorkshopTypeDetailsPage.jsx
        ├── ProposeWorkshopPage.jsx
        ├── WorkshopStatusPage.jsx
        ├── ViewProfilePage.jsx
        ├── StatisticsPage.jsx
        └── WorkshopDetailsPage.jsx
```
