# Security model

## Authentication

Authorize a stable account identifier, not display names. Keep all account mappings and credentials in local ignored state.

## Approval gate

High-impact requests create a draft that contains the resolved action, exact target, impact, recovery method, expiry, and one-time confirmation code. The system must not execute when the target is vague, the approval has expired, the code is reused, or the outcome is uncertain.

## Redaction

Do not expose identifiers, secrets, absolute paths, raw stack traces, shell output, chat history, or private project records in mobile replies. Return a concise outcome plus stable status code instead.

## Safe defaults

Use fixed argument arrays, allowlisted intent names, immutable adapter settings, and separate profile state. Never interpolate message text into shell commands, script fragments, SQL, or file paths.
