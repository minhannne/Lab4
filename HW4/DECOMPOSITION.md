# Decomposition

## Scope

HW4 implements SwipeDeck and the Fair Play Appeal Portal for Lab 4.
SwipeDeck loads profile cards from MongoDB through an Express API and
accepts swipes from buttons, the keyboard, and pointer gestures.
The appeal portal provides separate dossiers for Himass and TanVuu,
a derived comparison matrix, and a server-synchronized SLA countdown.

## Swipe State and Derived Score

`SwipeDeck` stores the current session's accepted swipes in `history`.
Each entry contains the profile and action type. The deck uses
`history.length` to select the current profile and reduces the same
array to calculate the score. `LIKE` adds 10 points, and `PASS` and
`UP` each subtract 5 points.

Undo removes the latest entry from `history`. The card and score are
then derived again from the shortened array. MongoDB retains the
submitted swipe as a record of the API request.

## File Responsibilities

| File | Responsibility |
| --- | --- |
| `frontend/src/main.jsx` | Mounts the React app. |
| `frontend/src/App.jsx` | Wraps the app in `BrowserRouter` and renders the portal. |
| `frontend/src/SwipeDeck.jsx` | Loads profiles, handles swipe and undo input, submits swipes, and derives the active card and score. |
| `frontend/src/FairPlayAppealPortal.jsx` | Defines the routes, renders both dossiers, derives the comparison matrix, and displays the SLA countdown. |
| `frontend/src/useAppealSlaTimer.js` | Fetches the server deadline and timestamp, updates the countdown, and resynchronizes when the tab becomes visible. |
| `frontend/vite.config.js` | Proxies development requests under `/api` to Express on port 3000. |
| `backend/server.js` | Connects to MongoDB through Mongoose 8 and defines the profile, swipe, and SLA endpoints. |
| `backend/seed.js` | Adds the An, Minh, and Linh sample profiles if they are missing. |
| `frontend/package.json` and `backend/package.json` | Declare each application's dependencies and project settings. |

## Swipe and Undo Flow

1. `SwipeDeck` fetches `GET /api/profiles` and displays the first card
   with a score of 0.
2. The user clicks Like or Pass, presses an arrow key, or swipes the
   card. Right maps to `LIKE`, left maps to `PASS`, and up maps to
   `UP`. The keyboard handler ignores key repeats. The pointer
   handler checks the start coordinates and pointer ID.
3. `swipe()` sends the current profile ID and action type to
   `POST /api/swipe`. After a successful response, the component
   appends the action to `history` and displays the next card and score.
   If the request fails, it shows an error and keeps the current card.
4. The user clicks Undo or presses Backspace. The latest entry is
   removed from the session history, restoring the previous card and
   recalculating the score.

## Dossier and SLA Flow

1. React Router renders the corresponding dossier at `/dossier/himass`
   or `/dossier/tanvuu`. The root route `/` opens SwipeDeck.
2. `DossierView` selects the sample data for that user. It calls
   `computeMatrix(dossierData)` with `useMemo` to calculate the
   difference between the dossier group and the reference group's
   action rates for each category, in percentage points.
3. `useAppealSlaTimer` fetches `GET /api/dossiers/:user/sla` to obtain
   `deadlineAt` and `serverNow`. The backend assigns sample deadlines
   of 15 minutes for Himass and 20 minutes for TanVuu at startup.
4. The hook calculates the remaining time from the server timestamps
   and elapsed time measured with `performance.now()`. When the tab
   becomes visible, it recalculates and fetches fresh time data. The
   countdown stops at zero and displays `Đã hết hạn`.

## Implementation Steps

1. Create the React frontend with Vite and initialize the Express
   backend with Mongoose 8.
2. Build SwipeDeck with derived scoring, LIFO undo, keyboard
   shortcuts, and pointer gestures.
3. Read the MongoDB connection string from `MONGODB_URI`. Implement
   the profile and swipe endpoints, seed sample profiles, and connect
   SwipeDeck to the API through the Vite proxy.
4. Install React Router and add both dossier routes. Render the
   comparison matrix from the selected dossier's sample data.
5. Add the SLA endpoint and countdown hook. Check that the countdown
   catches up when returning to a hidden tab.
6. Verify the swipe and undo behavior, API responses, dossier routes,
   matrix values, and SLA synchronization. Record the three findings
   and their verification in `AI_FALURE_AUDIT.md`.