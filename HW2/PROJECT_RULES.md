# Project Rules

Project — Full-Stack Esports Fair-Play Appeal Tribunal — Himass & TanVuu

## Project Structure

- Use React with Vite and React Router v7.
- Mount the app inside `BrowserRouter` in `src/main.jsx`.
- Keep the route definitions, demo player data, and dossier layout
  in `src/App.jsx`.
- Keep form state and field validation in `src/AppealForm.jsx`,
  clock logic in `src/useAppealSlaTimer.js`, and countdown display
  in `src/AppealSlaCountdown.jsx`.
- Run `npm install` from the `HW2` folder to install dependencies.
  Run `npm run dev` and open the local URL printed by Vite.

## Dossier Navigation

- Use `/dossier/:playerID` for individual dossiers.
- Use `NavLink` to link to the Himass and TanVuu dossiers. Render
  the selected dossier inside the shared layout using `<Outlet />`.
- Read `playerID` with `useParams()` and use it to look up the player.
- Display a 404 message for an unknown player ID.
- Key the appeal form by player ID so switching dossiers clears
  the previous player's draft.

## Appeal Form and Validation

- Use React Context to share draft values, validation messages,
  and field updates with the form fields.
- Require a sender name and an appeal reason of at least 20
  characters after trimming leading and trailing whitespace.
- Validate while the user types and show a message when the user
  leaves a required field empty.
- Enable **Kiểm tra kháng cáo** only when both fields are valid
  and the SLA deadline is still open.
- Check the deadline again in the submit handler before displaying
  the local validation confirmation.

## SLA Countdown

- Use a two-minute demo deadline per player. Store the absolute
  deadline in `localStorage` so reloading preserves it.
- Calculate remaining time as `Math.max(0, deadlineMs - Date.now())`
  on each update. Refresh the clock when tab visibility changes.
- Use the same remaining time to display the countdown and determine
  whether the form button should be disabled.
- Display “Đã hết hạn kháng cáo” when the remaining time reaches zero.

## Verification

- Open both dossiers and confirm that the URL and displayed player
  change together. Open `/dossier/abc` and confirm that it shows 404.
- Confirm that each valid dossier displays exactly one appeal form.
- Focus the sender name field and press Tab while it is empty.
  Confirm that “Nhập tên người gửi” appears.
- Enter a reason shorter than 20 characters and confirm that the
  error appears while typing. Enter valid values before expiry and
  confirm that the button becomes available.
- Reload during the countdown and confirm that it continues from
  the saved deadline. After expiry, confirm that the button stays
  disabled even when both fields contain valid values.
- Run `npm run build` and `npm run lint` to check the project.
- Record reproduced failures, fixes, and verification results in
  `AI_FAILURE_AUDIT.md`.