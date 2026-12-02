-->

# ADR 0120: Model adapter loading boundary

- Status: superseded
- Date: 2026-10-03

The previously accepted model adapter loading capability has been removed. Gabby does not train
models, modify model weights, or load model adapters. A host configures an agent's role and response
style through instructions and optional context. Gabby carries that context into model requests and
enforces runtime policies on tool access and execution. Optional verifiers can reject outputs that
fail configured checks. See [ADR 0121](0121-runtime-specialization-boundary.md).
