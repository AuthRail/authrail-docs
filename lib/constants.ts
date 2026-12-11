export const AUTHRAIL = {
  name: 'AuthRail',
  description: 'AuthRail helps organisations understand, govern and control what their AI systems do. Gain visibility into AI operations, define rules using organisational policies, control which actions AI systems can take, and require human approval for sensitive decisions.',
  docsOrigin: 'https://docs.authrail.io',
  clientOrigin: 'https://app.authrail.io',
  apiOrigin: 'https://api.authrail.io',
  mcpEndpoint: 'https://mcp.authrail.io/mcp',
  assistants: {
    chatgpt: 'https://chatgpt.com/',
    claude: 'https://claude.ai/new',
  },
  socialImage: {
    url: '/images/authrail-social-preview.png',
    width: 2940,
    height: 1506,
    alt: 'AuthRail — The authorization layer for your AI-driven decisions.',
  },
  walkthroughVideo: 'https://res.cloudinary.com/thirtythree/video/upload/v1794339733/export-1794333156372_1_btkllv.mp4',
  references: {
    openappa: 'https://www.openappa.com/how-it-works',
    openshell: 'https://docs.nvidia.com/openshell/v0.1.6/',
    openshellRepository: 'https://github.com/NVIDIA/OpenShell',
  },
  releases: {
    sdkVersion: '0.1.1',
    sidecarVersion: '0.2.0',
    sidecarDownloads: 'https://github.com/AuthRail/authrail-sidecar/releases/download/v0.2.0',
  },
  packages: {
    node: 'https://www.npmjs.com/package/@authrail/sdk-node',
    python: 'https://pypi.org/project/authrail/',
    go: 'https://pkg.go.dev/github.com/AuthRail/authrail-sdk-go',
  },
  repositories: {
    docs: 'https://github.com/AuthRail/authrail-docs',
    mcp: 'https://github.com/AuthRail/authrail-mcp',
    sidecar: 'https://github.com/AuthRail/authrail-sidecar',
    node: 'https://github.com/AuthRail/authrail-sdk-node',
    go: 'https://github.com/AuthRail/authrail-sdk-go',
    python: 'https://github.com/AuthRail/authrail-sdk-python',
  },
} as const;
