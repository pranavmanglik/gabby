# Build and preview the documentation

The documentation site is built from the Markdown files in `docs/` with MkDocs and Material for
MkDocs. Its colors and typography follow the [Undreamt website](https://undreamt.in/). The GitHub
Pages workflow installs the locked documentation dependencies from `docs/requirements.lock.txt`;
it does not install Gabby or its runtime dependencies to build the site.

## Preview locally

From the repository root, create a separate virtual environment for the documentation tools and
start MkDocs:

```sh
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r docs/requirements.txt
mkdocs serve
```

Open the local URL printed by MkDocs, usually `http://127.0.0.1:8000/`. The development server
reloads pages as Markdown or site configuration changes.

On Windows PowerShell, activate the environment with
`.\.venv-docs\Scripts\Activate.ps1` instead of `source .venv-docs/bin/activate`.

Build the static site for a production-style check with:

```sh
mkdocs build
```

The generated site is written to `site/gabby/`, which should remain a build artifact and not be
committed.

## Publish on GitHub Pages

The repository includes a GitHub Actions workflow that builds `mkdocs.yml` into `site/gabby/`, then
deploys the containing `site/` directory. The published docs are available at
`https://docs.undreamt.in/gabby/`; the domain root redirects to Gabby's docs. In the repository's
**Settings → Pages**, set **Build and deployment
→ Source** to **GitHub Actions**. The workflow runs for documentation and MkDocs configuration
changes on `main`, or can be started manually from the Actions tab.

The workflow installs from the hash-locked `docs/requirements.lock.txt`. After changing
`docs/requirements.txt`, regenerate the lock with
`uv pip compile --generate-hashes --universal -o docs/requirements.lock.txt docs/requirements.txt`.

To use `docs.undreamt.in` with GitHub Pages, set `docs.undreamt.in` as the custom domain in
**Settings → Pages** (enter the hostname only; `/gabby` is the site path) and create a DNS `CNAME`
record with name `docs` pointing to `undreamt-oss.github.io`. If Cloudflare hosts the DNS zone, set
the record to **DNS only**. Wait for GitHub's DNS check and HTTPS certificate before enforcing HTTPS.

After publishing, open the site and check navigation, search, code blocks, and internal links. Keep
the generated `site/` directory out of Git.
