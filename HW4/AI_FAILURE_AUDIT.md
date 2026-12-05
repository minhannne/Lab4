# AI Failure Audit

Project — Homework 4 — SwipeDeck and Fair Play Appeal Portal

## Failure 1 — Holding an arrow key could swipe multiple profiles

### Detection

The keyboard example on slide 31 called `swipe` for each matching `keydown` event. Holding down the right arrow could move through several profiles and add 10 points for each accepted swipe.

### Cause

Browsers can emit repeated `keydown` events while a key is held. The example handled repeat events the same way as the initial key press.

### Fix

Added an `event.repeat` check to the keyboard handler so one key press triggers one swipe or one undo.

### Verification

The user confirmed the keyboard checks on the corrected app, including holding the right arrow for about two seconds. The deck advanced from An to Minh and stayed at 10 points.

### Lesson

Test both a quick press and a held press for keyboard actions that change application state.

## Failure 2 — Releasing a pointer without a recorded start could throw an error

### Detection

The pointer example on slide 31 initialized `startPos` to `null` and read `startPos.x` directly in `handlePointerUp`. A release that reached the handler without a recorded start could throw a type error.

### Cause

The handler assumed every release belonged to a gesture that began on the card.

### Fix

Stored the start coordinates and pointer ID in a ref. The release handler returns early when the start is missing or the pointer ID differs. Pointer capture keeps the release associated with the card when the user drags outside it. Cancellation and loss of capture clear the recorded gesture.

### Verification

The user confirmed that a right drag released outside the card advanced the deck after the fix. The missing-start case was identified by reviewing the slide code. That specific event sequence was not reproduced in the browser.

### Lesson

Check that a gesture has a valid start and a matching pointer before reading its coordinates. Test releases outside the card and cancellation as separate cases.

## Failure 3 — Calling `useRef` outside the component violated the Rules of Hooks

### Detection

The user's pasted `SwipeDeck.jsx` placed `const dragStart = useRef(null)` above the component declaration. This placement can trigger React's `Invalid hook call` error when the module loads.

### Cause

The AI walkthrough grouped the replacement import and the new hook declaration in the same snippet, even though the two lines belonged in different places. The hook declaration ended up next to the module-level constants.

### Fix

Moved `const dragStart = useRef(null)` into `SwipeDeck`, immediately below its `useState` call. The import remained at the top of the module.

### Verification

The user confirmed that dragging worked after moving the hook. A later copy of `SwipeDeck.jsx` showed `useRef` inside the component. The user did not report an `Invalid hook call` message from the earlier version.

### Lesson

Give separate paste locations for imports and hook declarations. Include the surrounding component lines when showing where to add a hook.

## Other validation

- The user confirmed that Like increased the score from 0 to 10 and Undo restored the original profile and score.
- The user confirmed that `GET /api/profiles` returned three seeded profiles, and that both the PowerShell test and the frontend request to `POST /api/swipe` returned HTTP 201.
- The user confirmed that the Himass and TanVuu routes opened the correct dossiers and that their derived tables showed the expected differences.
- The user confirmed that the SLA endpoint returned a stable deadline and an advancing server timestamp. The user also confirmed the countdown worked when switching tabs and dossiers.

## Evidence limits

The first two findings came from reviewing slide 31. The third came from reviewing the user's pasted code after following the AI walkthrough. Browser and API checks were reported by the user on the corrected app. A production build was not reported.