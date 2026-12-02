# ID card fallback test results

**Run date:** 2026-12-01

## Results

| Command | Result |
| --- | --- |
| `npm test` | Passed: 10 unit tests and 10 Gherkin scenarios (41 steps), including the existing document-triage tests. |
| `npx openspec validate id-card-fallback --strict --no-interactive` | Passed. |

## ID card coverage

The [unit tests](tests/id-card-fallback.test.js) and [Gherkin scenarios](features/id-card-fallback.feature) exercise:

- Primary image selection, including priority when fallback information is also available.
- Fallback information selection when the primary is unavailable.
- Selection of the existing empty state when neither is available.
- Deferral of termed members to the existing experience.

The unit tests also cover invalid availability flags and missing selected data.

## Limits

These tests verify the selection function, not an integrated ID card application. They do not prove that the image, fallback information, or existing empty state is rendered correctly, or that the actual termed-member experience remains unchanged. Those checks require integration with the existing application.
