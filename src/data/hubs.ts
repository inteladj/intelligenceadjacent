/**
 * Topic and technique hubs, and series pages, for the closing-the-loop direction.
 *
 * An episode belongs to a hub when its front matter lists the hub slug under `topics` or `series`,
 * or when one of its tags is in the hub's `tags` list. Past news-era pages are never edited to add
 * fields or tags; the tag lists below simply recognize tags those pages already carry.
 */

export type HubKind = 'topic' | 'series';

export interface Hub {
  slug: string;
  kind: HubKind;
  title: string;
  summary: string;
  tags: string[]
}

export const hubs: Hub[] = [
  {
    slug: 'web-apps',
    kind: 'topic',
    title: 'Web apps',
    summary: 'Flaws in websites, web frameworks, servers and developer tooling: how they are found and exploited in a lab, the root cause in the code, and the fix and detection.',
    tags: [
      'web-apps',
      'wordpress',
      'drupal',
      'react',
      'nextjs',
      'vite',
      'npm',
      'iis',
      'aspnet',
      'asp-net',
      'dotnet-framework',
      'exchange-server',
      'outlook-web-access',
      'sharepoint',
      'content-security-policy',
      'sql-injection',
    ],
  },
  {
    slug: 'active-directory',
    kind: 'topic',
    title: 'Active Directory',
    summary: 'Windows domains and identity: credential attacks, relay, attack paths, the misconfigurations behind them, and how to detect them.',
    tags: ['active-directory', 'kerberos', 'kerberoasting', 'ntlm', 'ntlm-relay', 'windows-domain', 'ldap'],
  },
  {
    slug: 'cloud',
    kind: 'topic',
    title: 'Cloud',
    summary: 'Cloud services, control planes and hosted platforms: how trust and configuration mistakes get abused, and how to find and fix them.',
    tags: [
      'cloud',
      'cloud-security',
      'azure',
      'azure-api-management',
      'azure-storage',
      'cloud-provider-breach',
      'control-plane',
      'aws-madpot',
      'hypervisor',
    ],
  },
  {
    slug: 'ai-security',
    kind: 'topic',
    title: 'AI security',
    summary: 'Attacks on and with AI systems, such as prompt injection, agents, MCP servers and AI-assisted intrusions, with the root cause and the detection side.',
    tags: [
      'ai-security',
      'ai-assisted-attacks',
      'ai-agents',
      'ai-context',
      'coding-agents',
      'ai-keys',
      'agentic-offensive-frameworks',
      'mcp',
      'ai-assistants',
      'llm-traces',
      'prompt-injection',
    ],
  },
  {
    slug: 'supply-chain',
    kind: 'topic',
    title: 'Supply chain',
    summary: 'Compromised packages, build pipelines, signing keys and dependencies: how the trust chain breaks, and how to check what you really run.',
    tags: ['supply-chain', 'software-supply-chain', 'ci-cd', 'build-pipeline', 'signing-keys', 'malicious-package', 'pypi'],
  },
  {
    slug: 'closing-the-loop',
    kind: 'series',
    title: 'Closing the Loop',
    summary: 'The main series. Each episode follows one well-documented attack from the moment it works to why it worked, the root cause, the fix, detection, the tools used, and how AI sped it up.',
    tags: ['closing-the-loop'],
  },
  {
    slug: 'kali-tools-closed-loop',
    kind: 'series',
    title: 'Kali Tools, Closed Loop',
    summary: 'One Kali tool or tool category at a time: the offensive tool, the root cause it exploits, and how defenders detect its use.',
    tags: ['kali-tools-closed-loop'],
  },
];

export function hubPath(hub: Hub): string {
  return hub.kind === 'series' ? `/series/${hub.slug}/` : `/topics/${hub.slug}/`
}
