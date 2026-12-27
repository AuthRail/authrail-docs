<p align="center">
  <img src="app/icon.png" alt="AuthRail" width="88" />
</p>

# AuthRail Docs

AuthRail helps organisations understand, govern and control what their AI systems do.
Gain visibility into AI operations, define rules using organisational policies,
control which actions AI systems can take, and require human approval for sensitive
decisions.

The [AuthRail documentation](https://docs.authrail.io) shows how to configure a workspace, connect an assistant and protect application functions with an SDK and sidecar.

## Find a guide

| What you want to do | Guide |
| --- | --- |
| Protect your first application function | [Getting started](https://docs.authrail.io/docs/getting-started) |
| Use an SDK in your language | [Go](https://docs.authrail.io/docs/go) · [Node.js](https://docs.authrail.io/docs/node) · [Python](https://docs.authrail.io/docs/python) |
| Run a sidecar beside a container application | [Docker installation](https://docs.authrail.io/docs/docker) · [Docker Hub](https://hub.docker.com/r/authrail/authrail-sidecar) |
| Connect an assistant to your workspace | [MCP setup](https://docs.authrail.io/docs/mcp) |
| Build a client without an SDK | [Sidecar HTTP API and OpenAPI specification](https://docs.authrail.io/docs/api-reference) |

## Edit and preview a guide

Pages live in [content/docs](content/docs). Edit the relevant MDX file, then start the preview from this repository.

```sh
npm ci
npm run dev
```

Open [localhost:3010](http://localhost:3010) and navigate to the guide you changed. Use `npm run typecheck` to check types and `npm run build` to generate the site.

[How the sidecar works](content/docs/sidecar.mdx) follows a protected request and explains what AuthRail receives.

## Local Git checks

Install Lefthook 2.2.4 and run `lefthook install` from this repository.
