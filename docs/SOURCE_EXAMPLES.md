# Example source files

These pages show the source for the examples referenced by the guides. The files remain maintained
in the repository; VitePress includes them here at build time so readers can inspect them without
leaving the documentation site.

## Domain agents

```python
@include-source examples/domain_agents.py
```

## Agent composition

```python
@include-source examples/agent_composition.py
```

## Planning revisions

```python
@include-source examples/planning_revisions.py
```

## Approval audit

```python
@include-source examples/approval_audit.py
```

## SQLite data agent

```python
@include-source examples/sqlite_data_agent.py
```

## Sandboxed Python agent

```python
@include-source examples/python_sandboxed_agent.py
```

## Hosted service

```python
@include-source examples/hosted_service.py
```

## Hosted agent configuration

```yaml
@include-source examples/hosted-agent.yaml
```

## Stateless SSE client

```python
@include-source examples/stateless_sse_client.py
```

## Redis skill revocation

```python
@include-source examples/redis_skill_revocation.py
```

## n8n HTTP node template

```json
@include-source examples/n8n/gabby-http-node.json
```

## Host-orchestrated pipeline

```python
@include-source examples/host_orchestrated_pipeline/orchestrator.py
```

### Nginx configuration

```nginx
@include-source deploy/nginx.conf
```

## Starter bundles

The [starter bundle guide](STARTER_BUNDLES.md) covers editable source packs and the optional
signed release packages separately. Their manifests and skill instructions remain beside the
[source packs](https://github.com/undreamt-oss/gabby/tree/main/bundles) for review.
