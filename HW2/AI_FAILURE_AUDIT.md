# AI Failure Audit

Project — Full-Stack Esports Fair-Play Appeal Tribunal — Himass & TanVuu

## Failure 1 — The dossier displayed two appeal forms

### Detection
After adding the SLA countdown, the Himass dossier displayed two
identical appeal forms. The screenshot showed both forms below
the countdown.

### Cause
The AI instructions said to insert the countdown above the existing
form, but the snippet also included the form itself. Pasting both
lines left two `AppealForm` instances in `DossierDetail`.

### Fix
Removed the duplicate `AppealForm` instance so the dossier renders
one countdown and one form.

### Verification
The user confirmed that the Himass dossier showed only one form
after the change.

### Lesson
When providing a partial code edit, state exactly which lines to
add or replace. An example that includes existing code can cause
duplication if pasted as an insertion.

## Failure 2 — The form reported success after the SLA expired

### Detection
The user filled in both fields and clicked the validation button
after the dossier displayed “Đã hết hạn kháng cáo.” The form still
displayed “Thông tin kháng cáo hợp lệ.”

### Cause
The AI-generated form checked the field values independently of
the countdown. Its submit handler had no deadline check.

### Fix
Moved `useAppealSlaTimer()` into the dossier detail so the countdown
and form use the same expiry state. Disabled the button after expiry
and added a `Date.now()` check in the submit handler to enforce the
deadline even if the user clicks before the next timer update.

### Verification
The user filled in both fields on an expired dossier and confirmed
that the button remained disabled.

### Lesson
Use the same deadline for the countdown and the action it controls.
Check the current time again when handling the action.

## Failure 3 — Leaving a required field empty showed no error

### Detection
The user focused the sender name field, pressed Tab without typing,
and entered a valid reason. The button remained disabled, but the
name field displayed no message explaining what was missing.

### Cause
The AI-generated validation displayed field errors only after the
field had a value in the draft. Focusing and leaving an empty field
did not trigger `onChange`, so the draft still had no value for it.

### Fix
Added an `onBlur` handler that records the field's current value
when the user first leaves it, including an empty value. The
existing `onChange` handler still validates while the user types.

### Verification
The user pressed Tab after focusing the empty sender name field.
The screenshot showed “Nhập tên người gửi” below the field.

### Lesson
Test required fields by leaving them empty and navigating with Tab.
A disabled button should be accompanied by feedback that tells the
user what to fix.

## Other validation

- The Himass and TanVuu links opened their respective dossiers.
- An unknown dossier ID displayed the 404 message.
- The user confirmed that reloading the page preserved the demo SLA deadline.
- The project passed its production build and lint checks after the SLA fix.

## Evidence limits

The browser behavior recorded above was checked manually on the
user's local Windows setup. The automated browser check did not
return a result. The SLA used a two-minute demo deadline stored
in the browser.