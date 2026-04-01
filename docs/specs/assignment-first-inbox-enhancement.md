# Assignment-first runs + inbox escalation enhancement

Status: draft

## Problem

In live use, two related failures appeared:

1. Assignment-triggered runs could succeed at the runtime layer while leaving the assigned issue untouched.
2. When an agent needed human input, the question could live only inside the run transcript instead of surfacing through the issue/inbox flow.

That creates a confusing operator experience:
- the run says `succeeded`
- the task is still `todo`
- the human never sees a reliable inbox-visible request for action

## Desired behavior

### 1. Assignment-triggered runs should be execution-first

If a run has an assigned issue/task in wake context, the assigned issue should be the first work of the run.

Expected end states for the assigned issue after the run:
- `done`
- `blocked` with a concrete blocker comment
- `in_progress` with a concrete progress comment

It should not be silently left untouched in `todo`.

### 2. Human-needed input should surface through issue comments

If an agent needs human input, it should write that question to the Paperclip issue comments, not only to the run transcript.

That gives us:
- a durable audit trail
- board visibility
- inbox visibility when the user has touched the issue

### 3. Inbox badge should count unread touched issues

Paperclip already supports unread issue state for issues the board user has touched.
The top-level inbox badge should include those unread touched issues so new agent comments are visible in the main badge count.

## Minimal product enhancement in this PR

This PR focuses on the inbox-side product improvement:
- count unread touched issues in the sidebar inbox badge
- add a regression test for the badge calculation

## Validation model used locally

Three layers were useful in local validation:

1. Run layer
- Did the heartbeat/manual run technically succeed or fail?

2. Issue layer
- Did the assigned issue actually change state or receive a meaningful comment?

3. Inbox layer
- Did the resulting comment surface as unread/inbox-visible to the board user?

## Follow-up work after this PR

These are good next enhancements, but are intentionally out of scope for this first upstream change:

- document assignment-first guidance for agent authors
- introduce a first-class `needs_human_input` inbox category
- add runtime guardrails when a run succeeds but leaves its assigned issue untouched

## Suggested PR title

Add unread touched issues to sidebar inbox badge
