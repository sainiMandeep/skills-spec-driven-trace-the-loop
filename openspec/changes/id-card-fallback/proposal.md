# Proposal: ID card fallback

## Why

A member's primary ID card information may be unavailable. The experience should use available fallback ID card information, or preserve the existing empty state when neither is available. See the [intent brief](../../../intent/id-card-fallback-brief.md).

## What Changes

- Add the ID-card-fallback capability: display the primary ID card when available, otherwise display the fallback ID card when its information is available, and otherwise display the existing empty state.
- Preserve the current ID card experience for termed members.

## Not in this change

- Changing the current ID card experience for termed members.
- Defining ID card data sources, formats, or implementation details not specified in the intent brief.

## Approval

This proposal formalizes the acceptance criteria in the intent brief. It does not record implementation approval.
