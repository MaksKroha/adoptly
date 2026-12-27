# Adoptly

Adoptly is an interactive prototype of an animal adoption and fundraising site, built for university usability testing. Everything runs in demo mode: there is no backend, and payments, applications, shelter decisions, walk bookings and notifications are all simulated in the browser.

**Design in Figma:** https://www.figma.com/design/jCNggHM0AssDCPPb5KjD6H

**Stack:** Vite + React + React Router.

Shared demo state is saved to `localStorage`, so it survives a page refresh. The "Reset dla kolejnego testu" button in the footer clears it between test participants.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build at http://localhost:4173
```

## Project structure

```
colors.css          # color variables
src/
├── main.jsx        # entry point
├── App.jsx         # routes, header badge, reset popup
├── store.jsx       # shared demo state (useStore), saved to localStorage
├── data.js         # demo animals and fundraisers, formatting helpers
├── index.css       # global styles and layout helpers (.stack, .row, .grid-3, .narrow…)
├── components/     # shared components, one folder each (Button/Button.jsx + Button.css)
│   ├── complex/    # bigger components built from the shared ones (PetCard, FundraiserCard…)
│   └── index.js    # import { Button, PetCard } from '../../components'
└── pages/          # one folder per route, e.g. Account/
    └── Account/
        ├── Account.jsx   # the page component
        └── index.js      # re-export, so App.jsx imports './pages/Account'
```

Every screen from Figma is built from the shared components. Confirmations (payment, survey, walk) are shown in place on the same route.

| Route | Section |
|-------|---------|
| `/` | Strona główna |
| `/zwierzeta`, `/zwierzeta/:id`, `/porownanie` | Katalog, profil, porównanie |
| `/dopasowanie`, `/dopasowanie/wyniki` | Dopasowanie i wyniki |
| `/zbiorki`, `/zbiorki/:id`, `/zbiorki/:id/wplata` | Zbiórki, szczegóły i wpłata |
| `/ankieta/:id` | Ankieta przedadopcyjna |
| `/moje-konto`, `/powiadomienia` | Moje konto, powiadomienia |
| `/spacery` | Spacery zapoznawcze |
| any other | Nie znaleziono |

## Team

| # | Name | Area |
|---|------|------|
| 1 | Maksym Krokhmaliuk | Foundation, adoption application flow |
| 2 | Sergiusz Żarski | Animals: catalog, comparison, profiles, matching |
| 3 | Hubert Bzdyra | Fundraisers and payments, meet-and-greet walks |

## Components

The shared components come from patterns that repeat across the Figma screens. Basic ones live in `src/components/`, and complex ones, built from the basic ones, live in `src/components/complex/`. All of them are shown at `/playground`.

Each person owns the components their section uses most. There are 29, so the split is 10 / 10 / 9.

### Maksym Krokhmaliuk (10)

| Component | Type | Used for |
|-----------|------|----------|
| `Header` | basic | navigation on every screen, unread badge on "Moje konto" |
| `Footer` | basic | "Dane wyłącznie demonstracyjne" and "Reset dla kolejnego testu" on every screen |
| `Logo` | basic | paw icon and "adoptly." in the header and footer |
| `PageHeader` | basic | breadcrumbs, title and description at the top of a page |
| `FormField` | basic | label, input / select / textarea, hint and error |
| `Checkbox` | basic | compare toggle, walk rules, notification settings |
| `Steps` | basic | `tabs` (survey, matching), `timeline` (application), `cards` (walks) |
| `FormCard` | complex | payment, survey, matching and walk forms with a footer of actions |
| `TestPanel` | complex | "Tylko do testów" moderator panel |
| `NotificationItem` | complex | one notification, read or unread |

### Sergiusz Żarski (10)

| Component | Type | Used for |
|-----------|------|----------|
| `Card` | basic | white box; `flush` for cards that start with an image |
| `Tag` | basic | statuses and labels: mint, peach, gray, alert |
| `InfoBox` | basic | mint or peach box with a title ("Po co te informacje?", "Co dalej?") |
| `Notice` | basic | info, warning or error message with a left border |
| `RadioChip` | basic | payment method, matching answers |
| `MessageCard` | basic | empty states and confirmations |
| `PetCard` | complex | animal card in the catalog and matching results |
| `MatchDetails` | complex | matching score and the "Pasuje / Zwróć uwagę" lists |
| `CompareTray` | complex | "pick two to compare" bar in the catalog and matching results |
| `SummaryCard` | complex | animal profile info, fundraiser progress, walk summary |

### Hubert Bzdyra (9)

| Component | Type | Used for |
|-----------|------|----------|
| `Button` | basic | primary, secondary, peach; `small`, `full`, `to` for links |
| `ChoiceButton` | basic | selectable buttons: amounts (`soft`), days, time slots, sorting |
| `DetailRow` | basic | label and value row in summaries |
| `ProgressBar` | basic | fundraiser progress bar |
| `Modal` | basic | confirmation popup, e.g. cancelling a walk |
| `FundraiserCard` | complex | fundraiser card in the list |
| `FundraiserProgress` | complex | progress bar with "Zebrano / Cel · %" in the list, details and confirmation |
| `ChoiceGroup` | complex | labelled grid of choice buttons: amounts, days, time slots |
| `AnimalBox` | complex | the animal a walk is booked for |

## Work plan

The Figma file has 40 screens in 9 sections. Each section is owned by one person, who builds its routes, components and demo data. Screen numbers below match the frame names in Figma.

### 1. Maksym Krokhmaliuk: foundation and the adoption application

Maksym goes first, because the other two build on the foundation.

**Foundation**
- Set up the project: Vite + React + React Router, folder structure, and `colors.css` imported as the global token file.
- App layout: header with navigation, footer with "Dane wyłącznie demonstracyjne" and "Reset dla kolejnego testu", breadcrumbs.
- Shared UI components, split between all three of us (see "Components" above).
- Demo state store with `localStorage` persistence and a reset action. Each section owns its own part of the state (see "Shared rules").

**Screens (14)**
| Section | Frames |
|---------|--------|
| Ogólne | 01 Strona główna, 27 Nie znaleziono |
| Ankieta przedadopcyjna | 17 Krok 1, 18 Krok 1 – błędy, 19 Krok 2, 20 Krok 3, 21 Krok 4 (podsumowanie), 22 Wysłano |
| Moje konto | 23 Brak wniosku, 24 Aktywny wniosek, 43 Zaakceptowany + spacer, 44 Odrzucony |
| Powiadomienia | 41 Powiadomienia, 42 Brak powiadomień |

Also: the application status model (sent → under review → accepted / rejected), the "Symulacja decyzji schroniska" moderator panel, and notifications created when the status changes.

### 2. Sergiusz Żarski: animals

**Screens (13)**
| Section | Frames |
|---------|--------|
| Katalog i porównanie | 08 Zwierzęta, 09 Wybrane dwa, 11 Brak wyników, 12 Porównanie, 13 Porównanie – brak wyboru |
| Profil zwierzęcia | 14 Dostępne, 15 W trakcie badań, 16 Aktywny wniosek |
| Dopasowanie | 28 Krok 1, 29 Krok 1 – błąd, 30 Krok 4, 31 Wyniki, 32 Wyniki + porównanie |

Also: demo data for the animals (Reks, Maks, Luna, Nela) and their pictures, the `PetCard` component, catalog filters, the "pick two to compare" tray, and the matching score calculation. The profile's "Złóż wniosek" button links into Maksym's survey.

### 3. Hubert Bzdyra: fundraisers and walks

**Screens (14)**
| Section | Frames |
|---------|--------|
| Zbiórki i wpłata | 02 Zbiórki, 03 Szczegóły zbiórki, 04 Wpłata – BLIK, 05 Wpłata – karta, 06 Inna kwota – błąd, 07 Potwierdzenie |
| Spacery zapoznawcze | 33 Brak wniosku, 34 Oczekiwanie na decyzję, 35 Wniosek odrzucony, 36 Formularz, 37 Formularz wypełniony, 38 Potwierdzenie, 39 Rezerwacja, 40 Popup – odwołanie spaceru |

Also: demo data for fundraisers, the simulated payment flow (amount buttons, BLIK and card forms with validation), the progress bar, and the walk calendar (day grid, time slots, booking and cancelling). The walks section reads the application status from Maksym's part of the store.

## Order of work

1. **Week 1:** Maksym sets up the foundation (project, layout, store). Everyone builds their shared components (see "Components"), and Sergiusz and Hubert prepare demo data.
2. **Week 2:** everyone builds their screens on their own branch.
3. **Week 3:** connect the cross-section flows: profile → survey → Moje konto → walks → notifications. Then test the whole flow, including reset.

## Shared rules

- **Branches:** one branch per feature, named `<name>/<feature>`, e.g. `sergiusz/catalog` or `hubert/payment`. Merge into `main` through a pull request reviewed by one of the other two.
- **Commits:** short messages in the imperative, e.g. `Add BLIK payment form`.
- **State ownership:** each person writes only to their own part of the store: `application` and `notifications` (Maksym), `comparison` and `matching` (Sergiusz), `donations` and `walks` (Hubert). Read other parts freely. Every part must be cleared by the reset action.
- **Styling:** use the variables from `colors.css`, never raw hex values. Use the shared UI components before writing new ones.
- **Language:** all user-facing copy is in Polish. Mark simulated actions as demo mode ("tryb demonstracyjny"), as the Figma screens do.
- **Layout:** desktop first (Figma frames are 1440 px wide), but every screen must still work at phone width.

## Recent updates

The application has been refined from a usability-testing demo into a realistic, production-style adoption flow:

- **No demo/prototype copy:** removed simulation and "tryb demonstracyjny" notices from the home page, footer, payment, survey, account, notifications, fundraiser details, and walk booking screens, and removed the manual `TestPanel` moderator box.
- **Persistent state & drafts (`store.jsx`):**
  - `recentlyViewed`: stores up to 4 recently opened animal profiles shown on the home page.
  - `matching`: auto-saves answers as the user progresses through the matching wizard (with a clear/reset option).
  - `surveyDrafts`: auto-saves pre-adoption survey progress per animal, allowing users to exit and resume from the animal profile or **Moje konto**, or discard the draft.
  - `lastSurvey`: remembers the last submitted survey so returning applicants can restore their data in one click.
  - `applications`: stores full application history, always sorted with active applications on top and closed ones (`Odrzucony`, `Wycofany`, `Adoptowany`) in **Archiwum wniosków**.
- **Dynamic adoption workflow:**
  - Pre-adoption survey includes a confirmation modal before submission and a sample-photo shortcut.
  - Submitting a survey assigns a randomized status (`Zaakceptowany`, `Odrzucony` with a reason, or `W trakcie rozpatrywania`), and completing a booked walk triggers a randomized final adoption decision.
  - Adopted animals (both static like Burek and dynamically adopted ones like Reks) are marked as `Adoptowany` on their profile and blocked from new applications.
  - Active applications can be withdrawn via a confirmation modal (which also cancels any booked walk).
- **Notifications:** added category filters (`Wszystkie`, `Tylko wnioski`, `Spacery`, `Wpłaty`), distinct color-coded cards/borders/icons per outcome (green for accepted/adopted, red for rejected/withdrawn/cancelled, peach for pending/walks, gray for donations), and removed link underlines.
- **Fundraisers:** `FundraiserCard` and `FundraiserProgress` highlight campaigns that reach or exceed 100% of their goal (green border, badge, surplus amount) while still allowing donations, and fix progress bar width and label spacing.
- **UI & RWD:** stretched-link hover lift on `PetCard` (keeping the *Porównaj* checkbox independent) and improved responsive layout rules in `index.css`.


## Colors

`colors.css`  holds every color used in the prototype, defined as CSS variables on `:root`. It is imported once in `main.jsx`, so every component can use the variables, e.g. `color: var(--pine);`.
