# Time zone conversion project
_Exported on 4/13/2026 at 20:13:18 GMT+6 from Cursor (2.5.20)_

---

**User**

I will provide a prompt that you will use to create a project. 
Before generaing the components and codes, generate some rules and relevant skills first, under .cursor folder. I am providing you a reference.


https://cursor.com/docs/rules 
https://cursor.com/docs/skills 


Here is my prompt for project generation.

Create a project that enables time conversion between different time zones.

The application should:

Be built using TypeScript, Vite, and Vue 3.
Include proper project setup with ESLint, Prettier, and Playwright installed.
Include a unit testing framework (e.g., Vitest or Jest).
Ensure unit tests are written specifically for the time conversion function.


Functional requirements:

Allow the user to select a source country/time zone (e.g., Norway).
Allow the user to pick a date and time using a date picker.
Allow the user to select a target country/time zone (e.g., Bangladesh).
Display the converted time in the selected target time zone.


Core technical requirements:

After selecting date and time from the date picker, store the value internally in UTC format.
Maintain a timezone mapping configuration (country → IANA timezone string).


Implement a single reusable function that:
Accepts a UTC datetime value.
Accepts a target timezone.
Returns the correctly converted time based on the mapped IANA timezone.
The conversion logic must always use UTC as the single source of truth.


Testing requirements:

Write unit tests specifically for the time conversion function.


Tests must validate:
Correct conversion between multiple timezones.
Edge cases such as DST transitions.
Proper handling of invalid or unsupported timezones.
Ensure the function properly handles both timezone input and UTC datetime input.


Main purpose: 

Build a reliable, testable timezone conversion application using UTC as the internal standard, with strong type safety and verified conversion logic through unit testing.


---

**Cursor**

I’ll set this up in the order you requested: first create project-specific rules and skills under `.cursor`, then scaffold and implement the Vue/Vite timezone app with tests and tooling. I’m starting by loading the rule/skill authoring instructions so the generated files follow Cursor’s expected format.

I’ve loaded the rule/skill authoring standards and next I’ll create focused `.cursor/rules` and `.cursor/skills` files tailored to this timezone project before scaffolding the app itself.

I’m now creating two project rules and two reusable project skills inside `.cursor` to enforce UTC-first timezone logic, testing expectations, and Vue/Vite conventions before any app code is generated.

Rules and skills are now in place under `.cursor`. Next I’ll scaffold the Vue 3 + TypeScript app, then add timezone conversion modules and tests.

Scaffold is done; I’m now installing the required toolchain (ESLint, Prettier, Vitest, Playwright) and then I’ll implement the UTC-based conversion logic plus Vue UI and unit tests.

I’ve installed the remaining lint config dependencies and am now writing the project code/config: timezone mapping + conversion utility, Vue UI, Vitest tests, ESLint/Prettier config, and Playwright baseline setup.

Implemented end-to-end in the order you requested: `.cursor` rules/skills first, then project generation and app code.

## What I created first (`.cursor`)

- Rules:
  - `.cursor/rules/project-foundation.mdc`
  - `.cursor/rules/timezone-conversion-quality.mdc`
- Skills:
  - `.cursor/skills/timezone-utc-implementation/SKILL.md`
  - `.cursor/skills/vue-vite-quality-gates/SKILL.md`

These encode UTC-as-source-of-truth, typed timezone mapping, test expectations (including DST/invalid timezone), and Vue/Vite quality gates.

## Project and implementation delivered

- Scaffolded Vue 3 + TypeScript + Vite project in workspace root.
- Added required tooling and configs:
  - ESLint: `eslint.config.mjs`
  - Prettier: `.prettierrc.json`, `.prettierignore`
  - Vitest: configured in `vite.config.ts`
  - Playwright: `playwright.config.ts` + `e2e/app.spec.ts`
- Added timezone domain logic:
  - Mapping config: `src/config/timezoneMapping.ts` (country -> IANA timezone)
  - Reusable conversion utility: `src/utils/timezoneConversion.ts`
    - `convertUtcToTimeZone(utcDateTime, targetTimeZone)` (UTC input -> target timezone output)
    - `toUtcFromSourceDateTime(localDateTime, sourceTimeZone)` (source picker value -> internal UTC)
- Built UI for required flow in `src/App.vue`:
  - source country/timezone selection
  - datetime picker
  - target country/timezone selection
  - converted target-time display
  - internal UTC display
- Replaced default template styling in `src/style.css`.

## Unit tests added (focused on conversion function)

- `tests/timezoneConversion.spec.ts` covers:
  - multi-timezone conversion correctness
  - DST transition case
  - invalid/unsupported timezone handling
  - both UTC string and UTC `Date` input handling
  - source local datetime -> UTC normalization

## Scripts available

In `package.json`:
- `dev`, `build`, `preview`
- `lint`
- `format`, `format:write`
- `test`, `test:run`
- `test:e2e`

## Verification run

- `npm run lint` ✅
- `npm run test:run` ✅ (7 tests passed)
- `npm run build` ✅

If you want, I can next add a richer country/timezone dataset (instead of a small starter map) and a UI toggle to show converted time in both 24h and 12h formats.

References used: [Cursor Rules docs](https://cursor.com/docs/rules), [Cursor Skills docs](https://cursor.com/docs/skills).

