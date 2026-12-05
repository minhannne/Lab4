# Decomposition

## Scope

HW3 implements a React photo gallery for Lab 4. The gallery displays
three thumbnails and opens the selected photo in a native HTML
`<dialog>`. The URL stores the selection in `photoId`, so a direct
link can open a photo. The gallery supports keyboard selection and
restores focus when the dialog closes.

## URL State and Derived Photo

`PhotoGalleryLayout` reads `photoId` with `useSearchParams()` and
looks it up in `photos`. The matching object becomes `selectedPhoto`.
That object determines which image appears in the dialog and whether
the dialog should open.

`selectPhoto()` copies the current query parameters, sets `photoId`,
and updates the URL. When the dialog closes, `handleClose()` removes
only `photoId`, preserving parameters such as `tab=all`.

## File Responsibilities

| File | Responsibility |
| --- | --- |
| `src/main.jsx` | Mounts the React app inside `BrowserRouter`. |
| `src/App.jsx` | Renders `PhotoGalleryLayout` as the main view. |
| `src/PhotoGalleryLayout.jsx` | Defines the photo list, renders thumbnails and the dialog, synchronizes the selection with the URL, and manages focus. |
| `package.json` | Declares project dependencies and the scripts for development, linting, and building. |

## Open and Close Flow

1. The user clicks a thumbnail or activates it with the keyboard.
   The click handler records the button in `openerRef` and calls
   `selectPhoto()` with the photo ID.
2. React Router updates the URL. The component reads the new `photoId`
   and finds the matching photo.
3. An effect calls `showModal()` and moves focus to the dialog heading.
   The native modal prevents interaction with the gallery behind it.
4. The user presses Escape or clicks **Đóng**. The native dialog closes
   and fires the `close` event.
5. `handleClose()` returns focus to the thumbnail button and removes
   `photoId` from the current URL while preserving other parameters.

## Direct Link and Browser History Flow

1. Opening or reloading `/?photoId=1` displays the first photo directly.
   Since no thumbnail button opened the dialog, closing it returns
   focus to the **Thư viện ảnh** heading.
2. Opening `/?photoId=999` leaves the gallery visible with the dialog
   closed because the ID does not match any photo.
3. After opening a photo from the gallery, browser Back returns to the
   URL without `photoId` and closes the dialog. Forward restores the
   photo URL and reopens the same photo.

## Implementation Steps

1. Create the React project with Vite, install React Router, and wrap
   the app in `BrowserRouter`.
2. Create `PhotoGalleryLayout.jsx` and render the three thumbnails
   as buttons.
3. Connect thumbnail selection to `photoId` using `useSearchParams()`.
4. Add the native dialog, synchronize opening and closing with the
   URL, and implement focus placement and restoration.
5. Verify keyboard interaction, direct links, unknown IDs, query
   parameter preservation, and browser Back and Forward.
6. Run the lint and build checks. Record the findings, fixes, and
   verification results in `AI_FAILURE_AUDIT.md`.