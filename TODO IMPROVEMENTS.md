# TODO Improvements

### Make the forms act out their own patterns
- **Category:** Feature
- **Flagged by:** PO, UX
- **What:** The catalog says the password rules and the vague login error appear only after submitting. Today both are static notes and submitting just reloads the page. Handle the submit and show the rejection for real.
- **Where:** `app/signup/page.tsx`, `app/login/page.tsx`
- **Why:** Seeing the error happen teaches more than reading about it.
- **Risk:** Changes the demo flow. Nothing typed may leave the browser.
- **Effort:** Low
