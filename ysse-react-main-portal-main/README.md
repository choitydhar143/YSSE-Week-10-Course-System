# YSSE Main Portal — Week 9 + Week 10 Course System

A continuation of the Week 8 YSSE Main Portal. The existing React + Vite + Tailwind CSS design, React Router navigation and other pages are retained. The Notice and Event content is now retrieved from a local JSON Server REST API using the browser Fetch API.

> **Important content note:** All notice and event records in `db.json` are fictional demonstration data created for this assignment. They are not verified or official YSSE announcements, programmes or events. Replace them only with approved organisational information before public use.

## Features

- Existing Week 8 Home, About, Notices, Programs, Program Details, Learning Catalog and Contact pages retained.
- New Events page and navigation link.
- JSON Server API endpoints: `GET /notices` and `GET /events`.
- Fetch API requests through `src/services/api.js`.
- `useState` and `useEffect` implemented in reusable `useNotices` and `useEvents` hooks.
- Reusable `NoticeCard` and `EventCard` components.
- Loading skeleton, friendly error state with Retry, and separate empty states.
- Notice search by title and description; category filter; reset and no-results message.
- Event category and Upcoming/Past filters; reset and no-matching-results message.
- Homepage displays the latest three notices and up to three upcoming events.
- Responsive Tailwind CSS layouts for mobile, tablet and desktop.
- No jQuery, Redux, direct DOM manipulation or external UI component framework.

## Technology

- React 18
- Vite 5
- React Router DOM 6
- Tailwind CSS 4
- JavaScript (ES Modules and JSX)
- JSON Server 0.17.4 (development mock REST API)

## Requirements

- Node.js 18 or later
- npm

## Installation

Open a terminal in the project root and run:

```bash
npm install
```

## Run the API and website

Open **Terminal 1** and start JSON Server:

```bash
npm run api
```

The API runs at `http://localhost:3001`.

Open **Terminal 2** and start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`).

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `http://localhost:3001/notices` | Retrieve all sample notices |
| GET | `http://localhost:3001/events` | Retrieve all sample events |

The data is stored in the root `db.json` file. React components do **not** import this file. They retrieve the records over HTTP using Fetch API.

### Optional: run both servers in one command

```bash
npm run dev:all
```

This uses `concurrently` to start the API and Vite together.

## API configuration

By default, the frontend uses `http://localhost:3001`. To use a different API base URL:

1. Copy `.env.example` to `.env`.
2. Change `VITE_API_BASE_URL` to your API URL.
3. Restart the Vite development server.

Example:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Do not put private credentials or secrets in Vite environment variables.

## Project structure

```text
ysse-react-main-portal/
├── db.json
├── .env.example
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── NoticeCard.jsx
    │   ├── EventCard.jsx
    │   ├── LoadingState.jsx
    │   ├── ErrorState.jsx
    │   └── EmptyState.jsx
    ├── hooks/
    │   ├── useNotices.js
    │   └── useEvents.js
    ├── services/
    │   └── api.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Notices.jsx
    │   └── Events.jsx
    ├── layouts/
    ├── data/
    ├── App.jsx
    └── main.jsx
```

## How the data flow works

1. A page mounts and calls its custom data hook.
2. The hook uses `useEffect` to start an asynchronous request.
3. `fetch()` sends an HTTP GET request to JSON Server.
4. The API service checks `response.ok` and parses the JSON response.
5. React state is updated with the returned array.
6. The page conditionally renders loading, error, empty or data content.
7. Search and filters calculate the visible records from the API data.

## Test checklist

- [ ] Start JSON Server and confirm `/notices` returns JSON.
- [ ] Confirm `/events` returns JSON.
- [ ] Open the Home page and check the latest notices and upcoming events.
- [ ] Open Notices; search by a word in a title and in a description.
- [ ] Select a notice category and verify search + category work together.
- [ ] Search for a term that does not exist and verify the no-results state.
- [ ] Reset the notice filters.
- [ ] Open Events; filter by category and Upcoming/Past status.
- [ ] Reset event filters and test a combination with no matching events.
- [ ] Stop JSON Server, reload a page and verify the error message and Retry button.
- [ ] Restart JSON Server and use Retry.
- [ ] Temporarily set either array in `db.json` to `[]` and verify the correct empty state; restore the sample data afterward.
- [ ] Test at desktop, tablet and mobile widths.

## Testing loading, error and empty states

**Loading:** Reload a page while the API is running. The skeleton appears while the request is pending. For a visible demonstration screenshot, use browser DevTools Network throttling and reload.

**Error:** Stop the JSON Server process, then reload Home, Notices or Events. The page displays a friendly error and Retry button. Restart the API and press Retry.

**Empty:** Temporarily change `"notices": [...]` or `"events": [...]` in `db.json` to an empty array (`[]`), reload the corresponding page, and capture the empty state. Restore the original sample data after taking the screenshot.

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages note

The existing Vite base path is configured for the Week 8 repository `ysse-react-main-portal`. The local JSON Server API at `localhost:3001` is intended for development and is not accessible to visitors on GitHub Pages. For a live hosted demo, deploy the API to a public backend/mock API host and set `VITE_API_BASE_URL` to that public API URL before building. Do not claim the hosted site is fully API-connected until this is configured and tested.

## GitHub submission

Do not upload `node_modules/` or `dist/`. Commit the source code, `db.json`, `.env.example` and README. Keep `.env` out of Git.


## Week 10 — Course & Program System

The Week 10 course feature is integrated into the existing Week 9 YSSE Main Portal rather than replacing the previous work.

### Course routes
| Route | Purpose |
|---|---|
| `/courses` | Dynamic course listing, search and category/difficulty filters |
| `/courses/:id` | Dynamic course details using React Router `useParams()` |
| `/courses/:id/enroll` | Course-specific controlled enrollment form |

### Week 10 features
- Eight structured illustrative sample courses in `src/data/courses.js`.
- Reusable `CourseCard` component.
- Course images, descriptions, category, duration, difficulty and enrollment status.
- Full course overview, learning objectives, curriculum, prerequisites and enrollment information.
- Course search by title/description; combined category and difficulty filters; reset and no-results state.
- Enrollment form with selected course prefilled from the route.
- Controlled inputs, inline validation for required fields, email, phone and minimum text length.
- Reset form and successful confirmation with a summary of the demonstration data.
- Responsive layouts using the existing Tailwind CSS 4 setup and the existing YSSE green visual identity.

### Important demonstration notice
Course information is illustrative and does not represent confirmed official YSSE offerings. The enrollment form is frontend-only: it does not send, store or officially submit applicant information. Use sample data when taking screenshots.

### Run and test Week 10
Start the existing portal using the same commands described above. Visit `/courses`, open a course, choose **Enroll now**, test invalid fields, then submit valid sample information to view the confirmation. Try an unknown URL such as `/courses/invalid-id` to verify the not-found state.

Required screenshot checklist:
- Course listing (`/courses`)
- At least two course detail pages (`/courses/c1`, `/courses/c2`)
- Enrollment form (`/courses/c1/enroll`)
- Inline validation errors
- Successful demonstration confirmation
- Desktop and mobile responsive layouts

## Live Deployment

**Live Website:** https://ysse-week10-course-system-vercel.vercel.app

**GitHub Repository:** https://github.com/choitydhar143/YSSE-Week-10-Course-System

### Deployment Platform
- Hosting: Vercel
- Framework: React + Vite
- Build Command: npm run build
- Output Directory: dist
- Branch: main

### Week 10 Assignment
This project includes a responsive Course & Program
System with dynamic course listing, course details,
search and filtering, and a validated enrollment
demonstration form.

Note: Course information is illustrative sample data.
Enrollment is frontend-only and does not submit or
store applications on an official YSSE server.

## Deployment Note

The project is deployed using Vercel.

Live Website:
https://ysse-week10-course-system-vercel.vercel.app

GitHub Repository:
https://github.com/choitydhar143/YSSE-Week-10-Course-System

Hosting: Vercel
Framework: React + Vite
Build Command: npm run build
Output Directory: dist
Branch: main

Note: Course information is illustrative sample data.
Enrollment is frontend-only and does not submit or
store applications on an official YSSE server.

The Notices and Events features use a local JSON
Server API during development. The local API at
localhost:3001 is not automatically available
in production.
