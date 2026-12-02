# Design: ID card fallback

- **Scope:** ID card display selection with unit tests and Gherkin scenarios. Rendering and integration with an existing ID card application are not included.
- **Source:** [intent brief](../../../intent/id-card-fallback-brief.md)
- **Code:** [src/id-card-fallback.js](../../../src/id-card-fallback.js)
- **Technical evidence:** [unit tests](../../../tests/id-card-fallback.test.js)
- **Business evidence:** [Gherkin scenarios](../../../features/id-card-fallback.feature)

## Decisions

- Preserve the existing primary ID card experience whenever primary ID card information is available.
- Use fallback ID card information only when the primary ID card is unavailable and fallback information is available.
- Preserve the existing empty state when neither primary nor fallback ID card information is available.
- Do not change the current ID card experience for termed members.
- The caller supplies availability flags and the primary image and fallback information as opaque values. When an available item is selected, its value must be supplied.
- The selection result identifies the existing empty state or defers termed members to the existing experience. The caller is responsible for preserving those experiences and rendering the selected data.
- The source, format, and availability rules for ID card information are not defined by the acceptance criteria and remain the caller's responsibility.
- The tests verify selection and deferral, not actual rendering or the existing termed-member experience; those require integration with the existing application.
- If code, scenarios, and requirements disagree, record the conflict before changing any artifact.
