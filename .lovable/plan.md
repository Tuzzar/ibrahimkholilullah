# Proper User Management for Admin Console

Right now the Users page only shows raw UUIDs with no idea who they belong to. The goal is a real user management screen: see every account, who they are, when they joined, and control their access from one place.

## What the new Users page will show

A table of all accounts with:
- Email address
- Role badge (Admin / Editor / No role)
- Signed up date and last sign-in date
- Email confirmed status
- "You" marker on your own account

## Actions available to an admin

- Change a user's role from a dropdown (Admin, Editor, or remove role) — no more copy-pasting UUIDs
- Invite / create a new user by email with a starting role
- Delete a user account entirely (with confirmation)
- Search box to filter by email
- Safety rule: you cannot remove your own admin role or delete your own account, and the last remaining admin cannot be demoted

## Technical section

Account emails live in the protected auth store and cannot be read from the browser. So:

1. New secure backend function `admin-users` (verify_jwt on) with actions: `list`, `set_role`, `create_user`, `delete_user`.
   - Every request first validates the caller's token, then checks `has_role(uid, 'admin')`. Non-admins get 403.
   - Uses the elevated service key only inside the function, never in the frontend.
   - `list` joins auth users with `public.user_roles`.
   - `set_role` deletes existing rows for that user and inserts the new role; refuses to demote the last admin or self.
   - `delete_user` refuses self-deletion and removes the role rows too.
2. Rewrite `src/pages/admin/AdminUsers.tsx` to call this function instead of querying `user_roles` directly — table layout, search, role dropdown, add-user dialog, delete confirmation, toast feedback, loading and empty states.
3. Keep existing styling language (gold accents, uppercase tracking labels, bordered rows).

No database schema change is required — `user_roles` and `has_role` already exist and stay the source of truth.
