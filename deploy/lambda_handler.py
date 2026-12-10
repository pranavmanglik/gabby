# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#      https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
#
# Copyright 2026-present Gabby Contributors.

"""Single-agent AWS Lambda adapter for the hosted research example."""

from __future__ import annotations

import os

from mangum import Mangum

from gabby import Agent, BearerTokenAuthenticator, create_app


def _create_handler() -> Mangum:
    agent = Agent.from_file(os.environ.get("GABBY_AGENT_CONFIG", "/var/task/agent.yaml"))
    app = create_app(
        agent,
        authenticator=BearerTokenAuthenticator.from_env("GABBY_API_TOKEN"),
        max_concurrent_runs=2,
    )
    return Mangum(app, lifespan="off")


handler = _create_handler()
