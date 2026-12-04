# Decomposition

## Scope

HW2 implements the Esports Fair-Play Appeal Tribunal for Lab 4.
Users can open the Himass and TanVuu dossiers, fill in an appeal
form with live validation, and view the remaining time for the
selected case. The demo stores each case's SLA deadline in the
browser. The form checks appeal details locally.

## Dossier Routing, Form State, and SLA

React Router matches `/dossier/:playerID`. `DossierLayout` renders
the player links and an `<Outlet />` for the selected dossier.
`DossierDetail` reads `playerID` with `useParams()`, looks up the
player, and displays a 404 message if the ID is unknown.

`AppealForm` shares the draft, validation errors, and field update
function through React Context. Each field validates as the user
types and shows feedback when the user leaves it empty. The form
uses the player ID as its React key, so switching dossiers clears
the previous player's draft.

`useAppealSlaTimer()` calculates the remaining time from the stored
deadline and the current system clock. The countdown and the form
use the same remaining time. The form also checks the current time
when handling a submit event.

## File Responsibilities

| File | Responsibility |
| --- | --- |
| `src/main.jsx` | Mounts the React app and wraps it in `BrowserRouter`. |
| `src/App.jsx` | Defines the routes and demo player data, loads or creates each deadline, and connects the selected dossier to the timer and form. |
| `src/AppealForm.jsx` | Manages the draft through React Context, validates fields, and prevents confirmation after expiry. |
| `src/useAppealSlaTimer.js` | Recalculates the remaining time from the system clock on each update and when tab visibility changes. |
| `src/AppealSlaCountdown.jsx` | Displays the remaining time or an expiry message. |
| `AI_FAILURE_AUDIT.md` | Records three issues found during implementation, their fixes, and how the fixes were checked. |

## Dossier and Appeal Flow

1. The user selects Himass or TanVuu. The URL changes, and the
   matching dossier appears inside the shared layout.
2. The form checks that the sender name is present and the reason
   contains at least 20 characters after trimming.
3. The button is enabled when both fields are valid and the
   deadline has not passed.
4. When the user clicks the button, the form checks the deadline
   again and reports whether the appeal details are valid.

## Reload and Expiry Flow

1. The app reads each player's deadline from `localStorage`.
   If no usable value exists, it creates and saves a two-minute
   demo deadline.
2. The timer subtracts `Date.now()` from the deadline and clamps
   the result to zero. Reloading uses the same stored deadline.
3. At zero, the countdown displays the expiry message and the
   form's validation button is disabled.

## Implementation Steps

1. Set up React with Vite and add React Router v7.
2. Build nested dossier routes and handle unknown player IDs.
3. Add the Context-based appeal form and live field validation.
4. Add the clock-based SLA countdown and verify expiry and reload.
5. Fix the issues found during testing and document them in the audit.