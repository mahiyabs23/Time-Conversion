---
name: timezone-utc-implementation
description: Implements and refines UTC-first timezone conversion features for TypeScript web apps. Use when adding country-to-IANA mappings, UTC conversion utilities, timezone UI selectors, or related unit tests.
---

# Timezone UTC Implementation

## Purpose

Implement timezone conversion features where UTC is the internal source of truth.

## Instructions

1. Define or update a typed country-to-IANA timezone mapping.
2. Normalize user-selected datetime values to UTC before conversion.
3. Implement a reusable function that accepts a UTC datetime and target timezone.
4. Validate timezone values and throw clear errors for unsupported inputs.
5. Keep business logic in utility modules and keep Vue components thin.
6. Write or update unit tests for cross-timezone correctness and DST behavior.

## Output Expectations

- Strongly typed TypeScript interfaces or type aliases.
- Predictable conversion behavior with explicit error handling.
- Tests that cover normal, edge, and invalid scenarios.
