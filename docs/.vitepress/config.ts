import { defineConfig } from 'vitepress'

const sections = [
  {
    text: 'Start here',
    items: [
      ['Feature catalog', 'FEATURES'], ['Performance baselines', 'PERFORMANCE'],
      ['User guide', 'README_GUIDE'], ['HTTP client', 'CLIENT'],
      ['Multi-tenant model routing', 'MULTI_TENANT_ROUTING'], ['Build and preview this site', 'BUILDING_DOCS'],
      ['Examples', 'EXAMPLES'], ['Integration checks', 'INTEGRATION_TESTS'],
      ['Example source files', 'SOURCE_EXAMPLES'], ['Starter bundles', 'STARTER_BUNDLES'],
    ],
  },
  {
    text: 'Concepts',
    items: [
      ['Architecture', 'ARCHITECTURE'], ['Host-orchestrated pipelines', 'HOST_ORCHESTRATED_PIPELINES'],
      ['Extension contracts', 'EXTENSION_CONTRACTS'], ['Extension guide', 'EXTENSIONS'],
      ['API stability', 'API_STABILITY'], ['Compatibility proposal', 'COMPATIBILITY'],
      ['Architecture decisions', 'architecture/adr/README'],
    ],
  },
  {
    text: 'Capabilities',
    items: [
      ['Persona builder', 'PERSONA_BUILDER'], ['Approvals', 'APPROVALS'],
      ['Structured output', 'STRUCTURED_OUTPUT'], ['Skills and registry', 'SKILL_REGISTRY'],
      ['SQLite data tool', 'SQLITE_DATA'], ['Sandboxed Python tool', 'PYTHON_TOOL'],
      ['Integrations', 'INTEGRATIONS'],
    ],
  },
  {
    text: 'Operate securely',
    items: [
      ['Threat model', 'THREAT_MODEL'], ['Operations', 'OPERATIONS'],
      ['Scaling', 'SCALING_AND_OPERATIONS'], ['Container deployment', 'DEPLOYMENT_CONTAINER'],
      ['Kubernetes deployment', 'DEPLOYMENT_KUBERNETES'],
    ],
  },
  {
    text: 'Project',
    items: [
      ['Readiness scorecard', 'PROJECT_SCORECARD'], ['OpenSSF audit', 'OPENSSF_AUDIT'],
      ['Repository governance', 'REPOSITORY_GOVERNANCE'], ['AI usage', 'AI_USAGE'],
      ['Releasing', 'RELEASING'], ['Contributing', 'CONTRIBUTING'], ['Roadmap', 'ROADMAP'],
      ['Maintainer handoff', 'HANDOFF'], ['Security policy', 'SECURITY'],
      ['Changelog', 'CHANGELOG'], ['License', 'LICENSE'],
    ],
  },
]

export default defineConfig({
  title: 'Gabby',
  description: 'Documentation for the Gabby agent governance and execution runtime.',
  lang: 'en-US',
  base: '/gabby/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/gabby/assets/logo/svg/SQUARE-LOGO-BG-FILL.svg' }],
    ['meta', { name: 'theme-color', content: '#171035' }],
  ],
  markdown: { theme: { light: 'github-light', dark: 'github-dark' }, lineNumbers: true },
  themeConfig: {
    logo: '/assets/logo/svg/LOGO-NO-FILL.svg',
    siteTitle: 'Gabby',
    outline: { label: 'On this page' },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/undreamt-oss/gabby' }],
    editLink: { pattern: 'https://github.com/undreamt-oss/gabby/edit/main/docs/:path', text: 'Edit this page on GitHub' },
    footer: { message: 'Released under the Apache-2.0 License.', copyright: 'Copyright © 2026-present Gabby Contributors' },
    nav: [
      { text: 'Guide', link: '/README_GUIDE' },
      { text: 'Features', link: '/FEATURES' },
      { text: 'Architecture', link: '/ARCHITECTURE' },
    ],
    sidebar: [{ text: 'Home', link: '/' }, ...sections.map((section) => ({
      text: section.text,
      collapsed: false,
      items: section.items.map(([text, link]) => ({ text, link: `/${link}` })),
    }))],
  },
})
