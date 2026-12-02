-->

# ADR 0121: Runtime specialization boundary

- Status: accepted
- Date: 2026-11-10

## Decision

The host defines an agent's role and response style through instructions, skills, and optional
user-scoped context. Gabby carries this configuration into model requests and applies runtime
policies to tool access and execution. Optional output and persona verifiers can reject responses
that fail configured checks. The model generates the response; Gabby does not train models, modify
model weights, or load model adapters.

## Rationale

Agent behavior is configured explicitly, while capabilities and execution controls are enforced by
the runtime. This gives hosts a clear way to shape model behavior and govern what an agent can do
without claiming control over model weights or deterministic response generation.
