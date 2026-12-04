# Project Rules

Project: Full-Stack Interactive Card-Swipe Deck — Hẹn Hò Nhưng Không Yêu

## Project Structure

- Keep the Express server and API routes in `server/index.js`.
- Keep the Mongoose model in `server/models/DeckProgress.js`.
- Keep the frontend in `server/public/index.html` and `server/public/app.js`.
- Use HTML and JavaScript for the frontend, and Express and Mongoose 8
  for the backend.
- Start the local MongoDB service, then run `node index.js` from
  `HW1/server`. Open `http://localhost:3000` to use the app.

## Swipe Input and Undo

- Display the first card in the queue as the current card.
- Use the left and right arrow keys for keyboard swipes. Use pointer
  events for mouse and touch swipes.
- Count a pointer gesture as a swipe only if it moves horizontally
  by at least 50 pixels and moves farther horizontally than vertically.
- Route keyboard and pointer swipes through the same swipe function.
- Record each swiped card and its direction in the undo stack.
- Undo the most recent swipe first and restore that card to the front
  of the queue. Disable Undo when the stack is empty.

## Score and Persistence

- Award 2 points for a right swipe and subtract 1 point for a left swipe.
- Derive the score from the current undo stack each time the UI renders.
- Use `GET /api/cards` to load the deck. Use `GET` and `PUT` on
  `/api/progress/:sessionId` to read and save swipe history.
- Keep the session ID in `localStorage` and the swipe history in MongoDB.
- Use `async` and `await` for Mongoose operations. Validate card IDs,
  deck order, and swipe directions before saving.
- Apply swipes and undo actions to the UI after the API confirms the save.
- On reload, restore the queue and undo stack from the saved history,
  then recalculate the score.

## Verification

- Open `/api/cards` and confirm that it returns An, Bình, and Chi in order.
- Starting with an empty history, swipe all three cards with the arrow
  keys and confirm that the end-of-deck message appears.
- Click a card without dragging and confirm that it stays in place.
  Drag it horizontally and confirm that the next card appears.
- Swipe twice, then select Undo twice. Confirm that the cards return
  in reverse order and that Undo becomes disabled.
- Starting at 0 points, swipe right, swipe left, and select Undo.
  Confirm the score sequence is 0, 2, 1, 2.
- Swipe right from An, then reload in the same browser. Confirm that
  Bình and 2 points are restored. Select Undo and reload again.
  Confirm that An and 0 points are restored.
- Record reproduced failures, fixes, and verification results in
  `AI_FAILURE_AUDIT.md`.