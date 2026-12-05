# Project Rules

Project — Homework 3 — React Photo Gallery with a Native HTML Dialog

## Project Structure

- Use React, Vite, and React Router.
- Mount the app inside `BrowserRouter` in `src/main.jsx`.
- Render `PhotoGalleryLayout` from `src/App.jsx`. Keep the photo list,
  gallery buttons, and dialog logic in `src/PhotoGalleryLayout.jsx`.
- From the `HW3` folder, run `npm.cmd install` to install dependencies
  and `npm.cmd run dev` to start Vite. Open the local URL printed in
  the terminal.

## Photo Selection and URL

- Use `useSearchParams()` to read and update `photoId`.
- Derive the selected photo from the URL by looking up `photoId` in the
  photo list.
- Use a native button for each thumbnail so it can be activated by
  mouse or keyboard. Include descriptive alternative text for each photo.
- Preserve unrelated query parameters when selecting or closing a photo.
  On close, delete only `photoId` and replace the current history entry.
- Keep the gallery visible with the dialog closed when `photoId` is
  missing or does not match a photo.

## Native Dialog and Focus

- Render a native `<dialog>` with a React ref and label it using
  `aria-labelledby` linked to its visible heading.
- Use an effect to call `showModal()` when the URL selects a valid
  photo and `close()` when the URL no longer selects one.
- Provide a visible **Đóng** button using `<form method="dialog">`.
  Support Escape through the native dialog and synchronize the URL in
  the `onClose` handler.
- Move focus to the dialog heading when it opens. While the dialog is
  open, Tab and Shift+Tab must keep the gallery buttons behind it out
  of the tab order.
- On close, return focus to the thumbnail button that opened the
  dialog. For a direct photo link, return focus to the gallery heading.

## Verification

- Open two different thumbnails and confirm that the displayed photo
  and `photoId` match each selection.
- Open `/?tab=all&photoId=1` directly and confirm that the first photo
  appears. Press Escape and confirm that the URL retains `?tab=all`.
- Open `/?photoId=999` and confirm that all three thumbnails remain
  visible and the dialog stays closed.
- Open a photo with the keyboard. Check that focus moves into the
  dialog and returns to the same thumbnail when the dialog closes.
- Open a photo from a direct URL, click **Đóng**, and confirm that
  focus returns to the **Thư viện ảnh** heading.
- Open a photo from the gallery, then use browser Back and Forward.
  Confirm that Back closes the dialog and Forward reopens the same
  photo.
- Run `npm.cmd run lint` and `npm.cmd run build` from the `HW3` folder.
- Record the findings, fixes, and verification results in
  `AI_FAILURE_AUDIT.md`.