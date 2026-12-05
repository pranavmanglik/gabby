-->

# Roadmap

Gabby is a **governed execution runtime for AI agents**. It connects model-driven tasks to explicit
capabilities and applies policies, approvals, verification, and bounded execution around each run.
It complements orchestration frameworks by providing a controlled runtime for the agent work they
coordinate. See the [project overview](index.md) and [architecture](ARCHITECTURE.md) for the current
product boundary.

## Available today

- Async-first Python runtime with synchronous wrappers, a versioned FastAPI service, and a stateless
  HTTP client. The host owns conversation history, user identity, and durable application state.
- Optional embedded `create_multi_tenant_app()` routing for fixed tenant/route bindings with
  host-configured model aliases. Selection is limited to registered agents; the host still owns
  identity, tenant-specific resources, quotas, and workflow orchestration. See the
  [multi-tenant routing guide](MULTI_TENANT_ROUTING.md).
- Hosted model integrations for OpenAI-compatible endpoints, Ollama, Hugging Face Inference
  Providers, Anthropic Messages, and Gemini GenerateContent. Gabby does not train models, change
  model weights, or load model adapters.
- Agent definitions and reusable skill packages, with deterministic or optional model-based skill
  selection, optional bounded planning, typed tool contracts, structured output validation, and
  explicit runtime policies.
- Governed tool execution with bounded calls, deadlines, cancellation, optional host approval,
  verification, tracing, and optional per-run container isolation for supported tools.
- Optional MCP client/server integration, OpenTelemetry spans, signed audit records, LF TRACE
  evidence, and lightweight HTTP adapters for LangGraph, CrewAI, and n8n. These integrations remain
  optional and do not replace the host application's orchestration or deployment responsibilities.
- Knowledge retrieval through injected retrievers, SQLite FTS5 lexical search and SQLite vector
  search, replaceable embedding and reranking providers, and built-in UTF-8 plain-text and Markdown
  ingestion. Specialized formats require a host-provided parser.
- Explicit, stateless child-agent delegation through `AgentTool`. The host still owns workflow
  orchestration, shared state, and coordination among agents; the optional router dispatches only
  fixed route/model bindings.

## Current boundaries

- Gabby does not provide model training, fine-tuning, PEFT adapters, or other model-weight
  manipulation.
- Built-in file ingestion accepts `.txt`, `.log`, `.md`, and `.markdown`. It does not include PDF,
  OCR, office-document, email, archive, or structured-data parsers. See
  [ADR 0125](architecture/adr/0125-plain-text-markdown-ingestion.md).
- Instructions, skills, and retrieved references shape model responses. Runtime policies and
  capability checks enforce tool access and execution controls; optional verifiers can reject outputs
  that fail configured checks.
- `gabby serve` and `create_app()` serve one agent per instance. The optional embedded
  `create_multi_tenant_app()` binds several fixed routes to verified tenant claims and model
  aliases; the host still owns identity, tenant-specific tools, retrieval, storage, and quotas.
- Built-in persistence is SQLite and is intended for local or single-service use. Gabby does not
  ship PostgreSQL storage adapters.
- MCP, OpenTelemetry, signed audit, and orchestrator adapters are optional integrations. They do not
  make Gabby a multi-agent workflow orchestrator or replace host ownership of identity, state,
  credentials, deployment, and telemetry retention.
- The starter skill bundles, prewarmed sandbox pool, and TypeScript, Go, and Rust clients are under
  development in the current work branch. Their presence in this checkout is not evidence of a
  published, signed release or production acceptance.

## Work to prioritize

1. Keep public documentation, examples, dependency metadata, and CI aligned with the supported
   runtime and its explicit boundaries.
2. Expand cross-platform and deployment acceptance for the existing sandbox, API, and service
   contracts; distinguish verified behavior from untested deployment assumptions.
3. Improve operational guidance for host-owned identity, tenant isolation, retrieval scoping,
   secrets, persistence, and observability integrations.
4. Strengthen contract tests around policy enforcement, cancellation, bounded execution, and
   host-injected extensions when those contracts change.

New capabilities should state their owner, trust boundary, lifecycle, limits, and failure behavior.
Update the relevant user guide and architecture decision record whenever a change alters a public
contract. Avoid implying that a model instruction, skill, or retrieved document can override
runtime-enforced governance.
