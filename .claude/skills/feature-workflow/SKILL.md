---
name: feature-workflow
description: Use before refactoring, implementing a new feature, or fixing a bug in this React Native app. Runs a pre-check (context, baseline, impact), presents a plan and waits for the user to accept it, then follows the project's structure to make and verify the change.
---

# Feature workflow

Every code change goes: **pre-check → plan → user accepts → change → verify → report**.

## Rule: plan first, no changes before acceptance

- Always present a plan: the goal, the files to add, edit or delete, the steps, the risks and how it will be verified.
- Then stop and wait. **Change nothing until the user accepts the plan**: no source, test, config or doc edits, no dependency installs, no git commits. Reading files and running the baseline checks is fine.
- This applies to every change, however small.
- A question or a comment is not acceptance. If the user asks for changes, show the revised plan and wait again.
- If the work turns out to need something outside the accepted plan, stop, present the updated plan and wait.

## 1. Pre-check (always)

1. Read `docs/PROJECT_STRUCTURE.md`. If it disagrees with the code, the code wins; fix the doc in the same change.
2. Run `git status`. Note uncommitted work and do not overwrite or revert it.
3. Record the baseline **before editing**, so new failures can be told from old ones:
   ```bash
   npx tsc --noEmit --ignoreDeprecations 6.0
   npx eslint App.tsx src __tests__
   npx jest --ci
   ```
4. Read every file you will touch, and find its users (`grep -rn "<symbol>" src App.tsx`).
5. Check the "Known issues" table for anything that affects this task.
6. Present the plan, including the task type, and wait for the user to accept it. Raise any ambiguity, unknown API shape or new dependency in the plan.

## 2. Pick the track

### A. New feature

Build in this order, creating only the layers the feature needs:

1. **Model**: `src/features/<feature>/model/<Name>Response.ts`, typed from a real API response. Reuse `src/api/model` for Product, Category and Metadata.
2. **API**: `src/features/<feature>/api/<Name>Apis.ts`, async functions using `apiClient`, returning typed data.
3. **State**: local `useState` if one component owns the data. Otherwise `slice/<Name>Slice.ts` with `createAsyncThunk` and `rejectWithValue`, register it in `src/store/AppStore.ts`, and export selectors.
4. **UI**: screens in `screens/<name>/`; components beside their screen, or in `features/common/components` if two features use them.
5. **Navigation**: add the route to `RootStackParams` and the stack in `RootNavigation.tsx`, or a tab in `MainTabsScreen.tsx`.

### B. Bug fix

1. Reproduce it, or trace the exact code path and name the cause. Say which of the two you did.
2. Fix the cause with the smallest change. No unrelated cleanup.
3. Search for the same mistake elsewhere and report it.
4. Add a regression test when the logic can be tested (reducers, selectors, validators, API functions).

### C. Refactor

1. Write down the behavior that must stay the same.
2. If that logic has no test, add one first and see it pass.
3. Change in small steps and type check after each.
4. No new behavior. Bugs found on the way are reported, not silently fixed.
5. Update every import and caller, then search for the old name.

## 3. Code rules

- Imports: `@/src/...` with extension; images with `require('@assets/...')`.
- Colors from `appColors`, text styles from `appTextStyles`, styles in `StyleSheet.create` (no new inline styles).
- Redux through `useAppDispatch` / `useAppSelector`.
- Define components and navigators outside the render body.
- Give every `useEffect` a dependency array.
- Every request has loading and error states; show errors with `Toast`, typed as `CustomApiError`.
- Never log or commit passwords or tokens.

## 4. Verify

1. Re-run the three baseline commands. No new type errors, lint problems or test failures.
2. Jest currently fails to run (see the doc). Do not claim tests passed; for pure logic, write a test that does not import native modules, or say it is untested.
3. For UI or navigation changes, run the app and check the screen, including loading, error and empty states.
4. If native dependencies changed, run `cd ios && bundle exec pod install` and rebuild.

## 5. Report

Say what changed, what was verified and how, what was not verified, and any new issues found. Update `docs/PROJECT_STRUCTURE.md` if structure, routes, endpoints or conventions changed. Commit only when asked.
