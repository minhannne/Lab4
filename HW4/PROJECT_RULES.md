# Project Rules

Project — Homework 4 — SwipeDeck and Fair Play Appeal Portal

## Project Structure

- Use React, Vite, and React Router in `frontend`. Use Express 5 and
  Mongoose 8 in `backend`.
- Wrap the routes in `BrowserRouter` in `frontend/src/App.jsx`.
  Define the home and dossier routes in `FairPlayAppealPortal.jsx`.
- Keep swipe interactions in `SwipeDeck.jsx`, countdown logic in
  `useAppealSlaTimer.js`, and API routes in `backend/server.js`.
- Run `npm.cmd install` in both project folders. Start Vite with
  `npm.cmd run dev` from `frontend` and open the local URL it prints.
  Start Express with `node --env-file=.env .\server.js` from `backend`.
- Proxy frontend requests under `/api` to Express at
  `http://127.0.0.1:3000` during development.

## SwipeDeck Input and State

- Make the deck focusable with `tabIndex={0}`. Map Left to `PASS`,
  Right to `LIKE`, Up to `UP`, and Backspace to Undo. Ignore repeated
  keydown events from held keys.
- Track the start coordinates and pointer ID for each drag. Use pointer
  capture, check that the release matches the recorded start, and
  clear the gesture on cancellation or loss of capture. Require a drag
  of more than 50 pixels in the dominant direction for a swipe.
- Calculate the active card and score from `history`. Add 10 points
  for `LIKE` and subtract 5 points for `PASS` or `UP`. Undo removes the
  latest entry from the session history.
- Send the profile ID and action type to `POST /api/swipe`. Append the
  swipe to `history` after a successful response. On failure, show an
  error and keep the current card available for retry.

## Backend and MongoDB

- Set `MONGODB_URI` in `backend/.env` and keep the file out of Git.
  Stop startup with a clear error if the variable is missing.
  Connect with `await mongoose.connect(MONGODB_URI)`.
- Implement `GET /api/profiles` with `await Profile.find().lean()`.
  Implement `POST /api/swipe` with an async handler that returns
  HTTP 201 for a saved swipe and HTTP 400 for invalid input.
- Use `backend/seed.js` to add the sample profiles for local testing.

## Dossier Routes and SLA

- Map `/dossier/himass` and `/dossier/tanvuu` to their respective
  dossiers. Keep SwipeDeck accessible at `/`.
- Derive the comparison matrix from the selected dossier's data with
  `useMemo`. Display differences between action rates in percentage
  points for the sample data.
- Fetch the absolute deadline and current server timestamp from
  `GET /api/dossiers/:user/sla`. Calculate the remaining time from
  those timestamps and actual elapsed time. Stop the countdown at zero.
- Resynchronize when `visibilitychange` reports that the tab is
  visible. Clean up the interval, event listener, and pending request
  when the hook is removed.

## Verification

- Check that a Like raises the score from 0 to 10, a Pass brings it
  down to 5, and two Undo actions restore the previous cards and scores
  in reverse order.
- Hold the right arrow and confirm the deck advances once. Try a
  short drag and confirm the card stays put. Drag outside the card
  and release to check pointer capture.
- Confirm that `GET /api/profiles` returns the three sample profiles
  and that a swipe sent from the UI returns HTTP 201.
- Open each dossier URL and verify the title and matrix values.
  Check that each SLA endpoint keeps its deadline fixed across
  requests while the server timestamp advances.
- Switch away from a dossier tab for about ten seconds. Return and
  confirm that the countdown reflects the elapsed time.
- Run `npm.cmd run lint` and `npm.cmd run build` from `frontend`.
  Record the findings, fixes, and verification results in
  `AI_FALURE_AUDIT.md`.