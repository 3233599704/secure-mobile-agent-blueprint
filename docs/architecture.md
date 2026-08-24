# Architecture contract

## Trust boundaries

The messaging platform only carries untrusted input. It must not choose a workspace, command, account, process, or destination. The local registry owns all executable targets.

## Project registry

Every project has a stable `projectId`, owner identity, approved adapter, allowed intents, redaction policy, and an exclusion flag. Fuzzy names are only a presentation aid; ambiguity fails closed.

## Request lifecycle

```text
received -> authenticated -> resolved -> dispatched | approval_required -> terminal_result
```

Request data is recorded with a stable request ID and a hash of the original text. A response may include a short summary and stable status code, never raw logs, environment values, local paths, tokens, or complete task context.

## Adapter contract

- `status`: read-only and returns a redacted status object.
- `dispatch`: sends ordinary task text only to a fixed, pre-registered target.
- `scan`: read-only; returns exact targets, estimated benefit, risk, and recovery route.
- `execute`: unavailable by default. A high-impact action requires a separately verified one-time approval.
