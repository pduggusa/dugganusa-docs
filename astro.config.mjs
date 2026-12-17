// docs.dugganusa.com: Astro Starlight. Left nav = the integration lanes a customer actually wires.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

export default defineConfig({
  site: 'https://docs.dugganusa.com',
  redirects: { '/firewall/edge-shield/': '/feed/csv-blocklists/' },
  integrations: [
    starlight({
      title: 'DugganUSA Docs',
      // /llms.txt, /llms-full.txt, /llms-small.txt: the docs as Markdown for AI assistants and agents.
      plugins: [starlightLlmsTxt({ projectName: 'DugganUSA', description: 'Threat-intelligence feeds, search, and pre-flight checks (check-package, Dredd) for AI agents. One API key; send it as Authorization: Bearer.' , details: '## DUSA for Microsoft Defender (start here for Microsoft 365 customers)\n\n- [Start here](https://docs.dugganusa.com/defender-sentinel/): what it is, the small-IT-team path (no Azure cost), the Sentinel upgrade\n- [What you get, and what you got](https://docs.dugganusa.com/defender-sentinel/what-you-get/): every piece in your tenant, and the customer report (30-day lookback, every case open and closed)\n- [By Microsoft licence](https://docs.dugganusa.com/defender-sentinel/by-licence/): Business Premium, E3, E5, E7: what they own, what works, cost at 25/300/2,500 seats\n- [Requirements](https://docs.dugganusa.com/defender-sentinel/requirements/), [How it fits](https://docs.dugganusa.com/defender-sentinel/how-it-fits/), [Architecture](https://docs.dugganusa.com/defender-sentinel/architecture/)\n- [Plans](https://docs.dugganusa.com/defender-sentinel/plans/), [Prices by country and calculator](https://docs.dugganusa.com/defender-sentinel/prices/), [Hold your own AI tryout](https://docs.dugganusa.com/defender-sentinel/ai-tryout/), [Controls DUSA helps you meet](https://docs.dugganusa.com/defender-sentinel/controls/), [What it costs you to run](https://docs.dugganusa.com/defender-sentinel/customer-cost/), [What we take, what we give](https://docs.dugganusa.com/defender-sentinel/data-sovereignty/), [Trust and proof: what we hold, every control with its receipt, SOC 2 status](https://docs.dugganusa.com/defender-sentinel/trust-and-proof/), [FAQ](https://docs.dugganusa.com/defender-sentinel/faq/)\n- Full text of every page as Markdown: [llms-full.txt](https://docs.dugganusa.com/llms-full.txt)\n\n## Microsoft Sentinel / Defender\n\nHelping someone install the DugganUSA feed in Microsoft Sentinel or Defender? Read AGENTS.md first, then follow one task card per job. Never ask for or handle the API key; check for an existing TAXII connection before creating one.\n\n- [AGENTS.md: hard rules and install paths, read first](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/AGENTS.md)\n- [Connect the feed (Deploy to Azure)](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/01-connect-the-feed.md)\n- [Verify indicators are arriving](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/02-verify-indicators-arriving.md)\n- [Tune the confidence threshold](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/03-tune-the-confidence-threshold.md)\n- [Deploy the enrich playbook](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/04-deploy-the-enrich-playbook.md)\n- [Hunt in Defender XDR](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/05-hunt-in-defender-xdr.md)\n- [MSPs: many client workspaces](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/06-msp-many-tenants.md)\n- [Troubleshooting (401, 429, duplicate connector, zero rows)](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/07-troubleshooting.md)\n- [Moving to the Defender portal](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/08-moving-to-the-defender-portal.md)\n- [Security Copilot prompts (prompts, not a plugin)](https://raw.githubusercontent.com/pduggusa/dugganusa-sentinel/main/docs/assistant/security-copilot-prompts.md)\n- Docs pages: [Sentinel](https://docs.dugganusa.com/siem/sentinel/), [Am I ready?](https://docs.dugganusa.com/siem/am-i-ready/), [Content hub (submitted)](https://docs.dugganusa.com/siem/sentinel-content-hub/), [Enrich incidents](https://docs.dugganusa.com/siem/enrich-incidents/), [Defender XDR](https://docs.dugganusa.com/siem/defender-xdr/), [Our intel in Defender](https://docs.dugganusa.com/siem/defender-threat-intelligence/), [Moving to the Defender portal](https://docs.dugganusa.com/siem/sentinel-to-defender-portal/), [Defender for busy people](https://docs.dugganusa.com/siem/defender-for-busy-people/)' })],
      description: 'Threat-intelligence feeds, search, and pre-flight checks for AI agents: how to integrate.',
      logo: { src: './src/assets/mark.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/brand.css'],
      components: { ThemeProvider: './src/components/ThemeProvider.astro', Footer: './src/components/Footer.astro' },
      lastUpdated: true,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/pduggusa' },
      ],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap' } },
      ],
      sidebar: [
        { label: 'Get started', items: ['index', 'trust', 'quickstart', 'tools', 'test-us', 'faq', 'authentication', 'rate-limits', 'errors'] },
        { label: 'Threat-intel feed', items: [{ autogenerate: { directory: 'feed' } }] },
        { label: 'Firewalls & IDS', items: [{ autogenerate: { directory: 'firewall' } }] },
        { label: 'SIEM & detection', items: [{ autogenerate: { directory: 'siem' } }] },
        { label: 'DUSA for Microsoft Defender', items: [{ autogenerate: { directory: 'defender-sentinel' } }] },
        { label: 'Search & enrichment', items: [{ autogenerate: { directory: 'search' } }] },
        { label: 'Agent security (MCP)', items: [{ autogenerate: { directory: 'agents' } }] },
        { label: 'Account & keys', items: [{ autogenerate: { directory: 'account' } }] },
        { label: 'Research', items: [{ autogenerate: { directory: 'research' } }] },
        { label: 'Reference', items: ['reference/endpoints', 'reference/indicator-labels', 'changelog'] },
      ],
    }),
  ],
});
