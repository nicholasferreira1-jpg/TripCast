# TripCast

    TripCast is a travel planning single page application (SPA) built with Reaxt. It puts country facts, a live 7-day weather forecast and you own trip plans in one place, so you can plan a ,muti-country trip without jumping between websites. 
    I built it after planning a trip to Brazil and Peru for Decemebr and January. Finding the best dates, checking the weather and building the itinerary meant using many different sites, notes and spreadsheets. TripsCast bring all of that together.

    Live site: tripcast-sand.vercel.app

## Features
 
- **Explore countries:** browse and search about 250 countries with their flags, regions and capitals
- **Country details:** capital, region, currency and a 7-day forecast for the capital city
- **Featured destinations:** today's high temperature for each featured country on the Home page
- **Search from Home:** search a country on Home and see the results on Explore
- **User accounts:** register, log in and log out, with a token that expires after 1 hour
- **Trip planning:** create your own trips, add countries as stops, view each trip and delete trips
- **Trips saved per user:** each user sees only their own trips, and trips stay saved after a refresh
- **Roles:** travelers plan trips, and admins also get access to the Admin dashboard
- **Protected pages:** My Trips, Trip Details and Admin require logging in
- **Responsive design:** mobile-first layout that works on phones, tablets and desktops
- **Loading and error states:** a spinner while data loads, and clear messages when something fails


## Tech-Stack

| Tool | Purpose |
|---|---|
| React + Vite | User interface and build tool |
| React Router | Page navigation, static and dynamic routes |
| React Context API | Global state for authentication (`AuthContext`) and trips (`TripsContext`) |
| Vitest + React Testing Library | Unit and integration tests |
| Vercel | Hosting, automatic deployment and security headers |
 
---

## Getting Started

### Prerequisites
 
- [Node.js](https://nodejs.org/) version 20 or later
- A free API key from [REST Countries](https://restcountries.com)
 
### Installation
 
1. Clone the repository:
```bash
git clone https://github.com/nicholasferreira1-jpg/TripCast.git
cd TripCast
```
 
2. Install the dependencies:
```bash
npm install
```
 
3. Copy `.env.example` to a new file named `.env` and add your REST Countries key:
```
VITE_RESTCOUNTRIES_KEY=your_api_key_here
```
 
4. Start the development server:
```bash
npm run dev
```
 
5. Open http://localhost:5173 in your browser.
 
### Test Accounts
 
| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Traveler | create one on the **Sign up** page | |
 
New travelers start with two example trips, which they can delete.
 
### Available Scripts
 
| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production |
| `npm run preview` | Previews the production build |
| `npm test` | Runs the tests and re-runs them when files change |
| `npm run coverage` | Runs the tests once and shows the coverage report |
 
---

## APIs
 
### REST Countries
 
- **Base URL:** `https://api.restcountries.com/countries/v5`
- **Authentication:** free API key, sent as a bearer token in the `Authorization` header
- **Free plan:** 1,000 requests per month, up to 100 countries per request
- **Data used:** country name, 2-letter code, flag, region, capital and its coordinates, currency
- **Docs:** https://restcountries.com/apis/countries
 
 
### Open-Meteo
 
- **Base URL:** `https://api.open-meteo.com/v1/forecast`
- **Authentication:** none, free for non-commercial use
- **Data used:** daily high and low temperatures for the next 7 days
- **Docs:** https://open-meteo.com/en/docs
 
---

## Routes
 
| Route | Page | Type | Access |
|---|---|---|---|
| `/` | Home | Static | Everyone |
| `/explore` | Explore | Static | Everyone |
| `/countries/:code` | Country Detail | Dynamic | Everyone (adding to a trip requires login) |
| `/login` | Log In | Static | Everyone |
| `/register` | Sign Up | Static | Everyone |
| `/trips` | My Trips | Static | Logged-in users |
| `/trips/:tripId` | Trip Details | Dynamic | Logged-in users |
| `/admin` | Admin Dashboard | Static | Admins only |
| `*` | Not Found (404) | Static | Everyone |
 
Guests who open a protected page are sent to Log In, then back to that page after logging in. Travelers who open `/admin` are sent to Home.
 
---

## Project Structure
 
```
src/
├── components/    Reusable UI (Header, Navigation, Footer, Layout, CountryCard, TripCard,
│                  SearchBar, NewTripForm, ForecastCard, ProtectedRoute...)
├── pages/         One component per route (Home, Explore, CountryDetail, MyTrips, TripDetails...)
├── contexts/      AuthContext (login state) and TripsContext (each user's trips)
├── utils/         API functions (api.js), security helpers (sanitize.js, csrf.js), sample data
├── __tests__/     Unit and integration tests
├── App.jsx        Routes and providers
└── App.css        Mobile-first styles, color variables and media queries
```
 
## State Management
 
- **Global state (Context):**
  - `AuthContext` stores the logged-in user and provides `login`, `register`, `logout` and `hasRole`.
  - `TripsContext` stores each user's trips (organized by username) and provides `createTrip`, `deleteTrip` and `addStop`. Trips are saved in `localStorage`.
- **Local state (`useState`):** search text, form inputs, the selected trip, and the loading and error states for each API request.
- **No mutations:** state is always updated with new arrays and objects (`map`, `filter`, spread `...`).
 
---
 
## Security
 
- **XSS protection:** React escapes all displayed text, and `dangerouslySetInnerHTML` is never used. User input is also cleaned with `sanitizeInput()`, and usernames may only contain letters, numbers and underscores.
- **CSRF protection:** the Log In, Sign Up and New Trip forms include a hidden CSRF token stored in `sessionStorage`. A form without the matching token is rejected.
- **Token storage:** the JWT-style token is stored in `localStorage` as `authToken`. It contains no password, expires after 1 hour, and is removed on logout.
- **API keys:** the REST Countries key is stored in `.env` locally and in Vercel environment variables, and is never committed to GitHub. `.env.example` documents which variables are needed.
- **Security headers:** `vercel.json` adds `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` to every page.
- **Limitation:** this is a frontend-only app. Accounts are stored in `localStorage` and tokens are simulated. Variables starting with `VITE_` are included in the browser code, so the free API key can be seen in DevTools. A real app would hash passwords, sign tokens and keep secret keys on a server.
 
---
 
## Testing
 
Run the tests with:
 
```bash
npm test
```
 
There are about **85 tests in 17 files**, with about **88% statement coverage** (`npm run coverage`). They cover:
 
- **Component rendering:** CountryCard, TripCard, SearchBar, Navigation and NewTripForm
- **User interactions:** typing in the search box, clicking Delete, creating a trip, logging out
- **Authentication:** login, wrong passwords, registration rules, logout, expired tokens and auto-logout
- **Protected routes:** guests are sent to Log In, and travelers can't open Admin
- **State management:** creating, deleting and adding stops to trips without mutating state, and each user only seeing their own trips
- **API integration:** a mocked `fetch` for success, 403 and 500 errors, no internet, and places without a capital
- **Error handling and edge cases:** the country page still shows when the weather fails, missing trips, unknown URLs, searches with no results
- **Security:** input cleaning and CSRF token checks
 
The tests also found real bugs during development, including a crash on the country page and a username check that let HTML through.
 
---
 
## Deployment
 
The app is deployed on **Vercel** with automatic deployment from GitHub. Every push to `main` runs the tests and then builds a new version. If a test fails, the deploy stops.
 
**Live site:** https://YOUR-PROJECT.vercel.app
 
To deploy your own copy:
1. Import the repository on [Vercel](https://vercel.com/).
2. Add `VITE_RESTCOUNTRIES_KEY` under **Settings → Environment Variables** for Production and Preview.
3. Set the build command to `npm test -- --run && npm run build`.
4. Deploy. `vercel.json` handles the API proxy, page refreshes and security headers.
 
---
 
## Screenshots
 
| Desktop | Mobile |
|---|---|
| ![Home on desktop](src/screenshots/HomePage.png) | ![Home on mobile](src/screenshots/HomePageMobile.png) |
| ![Log In on desktop](src/screenshots/LogInPage.png) | ![Log In on mobile](src/screenshots/LogInPageMobile.png) |
| ![My Trips on desktop](src/screenshots/MyTripsPage.png) | ![Log in on mobile](src/screenshots/MyTripsPageMobile.png) |
 
---
 
## Known Issues
 
- **The Admin dashboard is a placeholder.** Admins can open it, but choosing featured destinations and writing travel tips are not built yet. Featured countries and tips are fixed in the code for now.
- **Request limit.** The free REST Countries plan allows 1,000 requests per month.
- **Places without a capital** (like Bouvet Island) show their details but no forecast.
- **The forecast only covers 7 days**, so it can't help with trips planned months ahead yet.
- **Trip Details shows the stops but not their forecasts yet.**
- **Data is saved in the browser**, so trips and accounts don't move between devices.
 
## Future Enhancements
 
- "Best time to visit" chart with typical weather by month
- Packing hints based on the forecast (for example, "bring a rain jacket")
- A forecast for each stop on the Trip Details page
- Drag and drop to reorder the stops in a trip
- Admin tools to choose featured destinations and write travel tips
- A Node.js and Express backend with a database, for real accounts and trips that sync across devices
 
---
 
## Author
 
**Nicholas Ferreira** · [GitHub](https://github.com/nicholasferreira1-jpg)