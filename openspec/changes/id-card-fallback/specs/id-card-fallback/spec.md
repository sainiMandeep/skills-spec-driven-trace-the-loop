# ID card fallback

## Purpose

Define the ID card display behavior when primary ID card information is unavailable.

## ADDED Requirements

### Requirement: ID card display selection

The system MUST display the primary ID card using the existing experience when primary ID card information is available. When primary ID card information is unavailable, the system MUST display the fallback ID card if fallback ID card information is available. When neither is available, the system MUST display the existing empty state. The system MUST NOT change the current ID card experience for termed members.

#### Scenario: Primary ID card is available

- GIVEN primary ID card information is available
- WHEN the member views their ID card
- THEN the primary ID card is displayed using the existing experience

#### Scenario: Fallback ID card information is available

- GIVEN the primary ID card is unavailable and fallback ID card information is available
- WHEN the member views their ID card
- THEN the fallback ID card is displayed

#### Scenario: Neither ID card is available

- GIVEN neither primary nor fallback ID card information is available
- WHEN the member views their ID card
- THEN the existing empty state is displayed

#### Scenario: Termed member experience is unchanged

- GIVEN a termed member
- WHEN they view their ID card
- THEN their current ID card experience remains unchanged
