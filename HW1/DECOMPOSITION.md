# Decomposition

## Scope

HW1 implements the Full-Stack Interactive Card-Swipe Deck for Lab 4.
The app shows one card at a time, accepts keyboard and pointer swipes,
supports undo in last-in, first-out order, and calculates a score from
swipe history. Express and Mongoose 8 save progress so the user can
resume after reloading the page.

## Queue, Undo Stack, and Derived Score

The frontend keeps the remaining cards in `cardQueue`. Its first item
is the current card. Both keyboard and pointer handlers call
`swipeCard(direction)` to process a swipe.

After a swipe is saved, `shift()` removes the first card from the queue,
and `push()` adds the card and direction to `undoStack`. Undo uses `pop()`
to take the latest entry and `unshift()` to restore that card to the
front of the queue.

`renderCard()` calculates the score from `undoStack`. A right swipe
adds 2 points, and a left swipe subtracts 1 point. Removing a swipe
from the stack automatically removes its contribution to the score.

## File Responsibilities

| File | Responsibility |
| --- | --- |
| `server/index.js` | Serves the frontend, exposes the card and progress APIs, validates submitted history, and connects to MongoDB before starting Express. |
| `server/models/DeckProgress.js` | Defines the Mongoose schema for a session's ordered swipe history. |
| `server/public/index.html` | Defines the card display, Undo button, score, and save status. |
| `server/public/app.js` | Handles keyboard and pointer input, manages the queue and undo stack, derives the score, and loads or saves progress through the API. |

## Swipe and Undo Flow

1. The user presses an arrow key or drags a card horizontally.
   Both input handlers pass the swipe direction to `swipeCard()`.
2. The frontend sends the proposed swipe history to the progress API.
3. Express validates the card order and swipe directions, then saves
   the history to MongoDB.
4. After the save succeeds, the frontend updates the queue and undo
   stack, then redraws the current card and score.
5. When the user selects Undo, the frontend first saves the history
   without the latest swipe. Once the save succeeds, it restores the
   latest card to the front of the queue and recalculates the score.

## Reload Flow

1. The browser reads its session ID from `localStorage`, or creates one
   on the first visit.
2. The frontend fetches the original deck and the saved swipe history.
3. It reconstructs the undo stack and takes the remaining cards from
   the original deck to rebuild the queue.
4. The page displays the next card and derives the score from the
   restored history.

## Implementation Steps

1. Set up Express and display the first card fetched from `/api/cards`.
2. Add keyboard and pointer swipes, LIFO undo, and derived scoring.
3. Connect MongoDB and add the progress API.
4. Connect the frontend to the progress API and verify that swipes and
   undo remain saved after a reload.