# Intent brief: ID card fallback

## 1. Problem and outcome

- **Problem**: A member may not have primary ID card information available.
- **Outcome**: Display the primary ID card when available; otherwise display the fallback ID card when its information is available, and show the existing empty state when neither is available.
- **Out of scope**: Changing the current ID card experience for termed members.

## 2. Spec and acceptance

### Acceptance criteria

1. When the primary ID card is available, display it using the existing experience.
2. When the primary ID card is unavailable and fallback ID card information is available, display the fallback ID card.
3. When neither primary nor fallback ID card information is available, display the existing empty state.
4. Do not change the current ID card experience for termed members.

### Observable scenarios

- **Primary available**: **Given** primary ID card information is available, **when** the member views their ID card, **then** the primary ID card is displayed using the existing experience.
- **Fallback available**: **Given** the primary ID card is unavailable and fallback ID card information is available, **when** the member views their ID card, **then** the fallback ID card is displayed.
- **Neither available**: **Given** neither primary nor fallback ID card information is available, **when** the member views their ID card, **then** the existing empty state is displayed.
- **Termed member**: **Given** a termed member, **when** they view their ID card, **then** their current ID card experience remains unchanged.
