# AI Failure Audit

Project: Full-Stack Interactive Card-Swipe Deck — Hẹn Hò Nhưng Không Yêu

## Failure 1: The cards API returned “Cannot GET”

### Detection
During manual testing, the browser displayed `Cannot GET /api/cards.`
The screenshot showed a trailing period in the address bar.

### Cause
Express registered the route `/api/cards`. The trailing period
changed the requested path to `/api/cards.`, which had no matching route.

### Fix
Opened `http://localhost:3000/api/cards` without the trailing period.

### Verification
The user confirmed that the corrected URL displayed the JSON
response containing the three sample cards: An, Bình, and Chi.

### Lesson
When an endpoint returns “Cannot GET,” compare the exact URL in the
address bar with the route registered in the server.

## Failure 2: The card stayed on “Đang tải thẻ…”

### Detection
The page displayed its title and loading text, but the first card
never appeared. Opening `/app.js` directly showed that Express
could serve the JavaScript file.

### Cause
The script tag was placed before `<body>`. The script ran before
the browser created the element with `id="card"`, so
`document.querySelector('#card')` returned `null`.

### Fix
Moved `<script src="/app.js"></script>` to the end of the body,
after the card element.

### Verification
The user reloaded the main page and confirmed that it displayed An
with the coffee-and-reading description.

### Lesson
A script can load successfully and still run too early. Check the
order of the HTML elements when JavaScript cannot find an element
that appears in the source.

## Failure 3: Reloading the page reset swipe progress

### Detection
During the scoring checks, reloading the earlier version returned
the deck to An with a score of 0. At that stage, the page kept
swipe history only for the current page load.

### Cause
The card queue and undo stack existed only in JavaScript memory.
Reloading the page recreated them and fetched the original deck.

### Fix
Added Express endpoints backed by a Mongoose model to save and load
swipe history. The browser keeps a session ID in `localStorage`.
On startup, the frontend uses that ID to fetch the saved history,
rebuild the card queue and undo stack, and recalculate the score.

### Verification
The user swiped right from An to Bình and reloaded the page.
Bình and the score of 2 were preserved. The user then selected
Undo and reloaded again. An and the score of 0 were preserved.

### Lesson
Test persistence by reloading the page after both a normal action
and its undo. Both actions must update the saved history.

## Other validation

- The user confirmed that keyboard swipes advance through the deck
  in order and display the end-of-deck message.
- Mouse click and drag behavior was checked during the pointer-input step.
- Undo restored two swiped cards in reverse order.
- A right swipe, a left swipe, and Undo produced scores of 0, 2, 1, and 2.
- PowerShell verified that a swipe written through the API could be
  read back from MongoDB.

## Evidence limits

The user tested the app manually on their local Windows setup.
Pointer testing covered a mouse. A physical touchscreen and
automated browser tests were outside the recorded checks.