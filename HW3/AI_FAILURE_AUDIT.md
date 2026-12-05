# AI Failure Audit

Project — Homework 3 — React Photo Gallery with a Native HTML Dialog

## Failure 1 — Closing the dialog cleared unrelated query parameters

### Detection

The slide's close handler called `setSearchParams({})`. Closing an image opened at `/?tab=all&photoId=1` would also clear `tab=all`. Any gallery view or filter stored in the query string could be lost.

### Cause

The close handler replaced the entire query string with an empty one.

### Fix

Copied the current query parameters, deleted only `photoId`, and updated the URL with `setSearchParams(nextParams, { replace: true })`.

### Verification

The user opened `/?tab=all&photoId=1`, pressed Escape, and confirmed that `?tab=all` remained in the address bar.

### Lesson

Update only the query parameter that controls the dialog. Test both opening and closing with an unrelated parameter already in the URL.

## Failure 2 — A direct photo link had no gallery focus fallback on close

### Detection

The slide opened the dialog whenever the URL contained a photo ID. When someone opened `/?photoId=1` directly, there was no thumbnail button that had opened the dialog and no gallery element specified as a fallback.

### Cause

The slide relied on the native dialog's focus restoration and supplied no explicit close-time focus target for direct links.

### Fix

Recorded the thumbnail button when it opened the dialog. On close, returned focus to that button when available and to the gallery heading otherwise. Gave the gallery heading `tabIndex={-1}` so it can receive focus programmatically.

### Verification

The user opened the photo from its URL, clicked **Đóng**, and confirmed that `document.activeElement.textContent.trim()` returned `Thư viện ảnh`. The user also confirmed that pressing Enter after closing a photo opened with the keyboard reopened the same photo.

### Lesson

Test focus restoration after opening a dialog from both a button and a direct link. Give the direct-link case a predictable focus target.

## Failure 3 — An unknown photo ID still opened the dialog

### Detection

The slide used `if (selectedPhotoId)` to decide whether to open the dialog. The query value `999` satisfies that condition even though the gallery has no matching photo.

### Cause

The condition checked whether the ID string was nonempty. It never looked up the ID in the photo list.

### Fix

Looked up the selected photo in `photos` and called `showModal()` only when a matching photo existed.

### Verification

The user opened `/?photoId=999` and confirmed that all three thumbnails remained visible and the dialog stayed closed.

### Lesson

Resolve and validate an ID from the URL before using it to open a view.

## Other validation

- Clicking different thumbnails updated `photoId` to the corresponding value.
- The browser's Back button closed the dialog, and Forward reopened the same photo.
- The user confirmed that `npm.cmd run build` completed successfully.

## Evidence limits

The three findings came from reviewing the code shown on the homework slide. The reported browser checks were performed manually by the user on the corrected app.