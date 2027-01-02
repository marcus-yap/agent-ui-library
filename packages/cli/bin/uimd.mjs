#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgPath = path.resolve(__dirname, '..', 'package.json');
let version = '1.0.0';
try {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  if (typeof pkg.version === 'string' && pkg.version) version = pkg.version;
} catch {
  // fallback version
}

const DEFAULT_BASE_URL = 'https://uimd.dev';

const HELP_TEXT = `ui.md CLI (uimd v${version})
Zero-dependency tool for querying UI patterns, Apple HIG foundations, Web Audio sounds,
brand style kits, fonts, prompts, exemplar websites, and starter design tokens.

Usage:
  uimd <command> [args] [options]

Commands:
  health                          Check API status and live collection totals
  search [query]                  Search across all library collections
  pack <id1,id2,...>              Bundle up to 40 IDs into DESIGN.md, CLAUDE.md, AGENTS.md, or a Cursor rule file
  tokens [preset]                 Export apple-hig | dark-ladder | motion | all tokens
  openapi                         Print the OpenAPI 3.1.0 JSON specification
  help                            Show this help text

Options:
  --type <type>                   all | pattern | dictionary | sound | style | font | foundation | prompt | website | industry | ecosystem
  --platform <platform>           web | mobile | desktop (search) or web | ios | desktop (pack)
  --render <mode>                 all | css | canvas
  --limit <1..50>                 Maximum number of search results
  --format <fmt>                  json | md | markdown (search/pack) or css | tailwind | json (tokens)
  --export <file>                 Build a project file: design | claude | agents | cursorrules | tokens (pack)
  --name <project>                Project name (pack)
  --brief <text>                  What you are building, in one or two sentences (pack with --export)
  --mode <mode>                   light | dark | both (pack)
  --accent <hex>                  Accent color that replaces the style kit's (pack)
  --look <look>                   Look of the industry templates (pack):
                                  minimalist | modern-clean | sleek-premium | luxury | editorial | bold |
                                  playful | illustrated | vibrant | retro | vintage | classic | artisanal |
                                  corporate | clinical | dark-moody | futuristic | industrial
  --json                          Prefer JSON output and structured JSON errors on stderr
  --base-url <url>                Override API host (default: ${DEFAULT_BASE_URL})
  -v, --version                   Print CLI version
  -h, --help                      Show this help text

Examples:
  uimd health --json
  uimd search "apple hig" --limit 5 --json
  uimd pack linear-obsidian,inter-jetbrains,command-menu --export design --brief "A log viewer" > DESIGN.md
  uimd pack restaurant-bistro --look vintage --export design > DESIGN.md
  uimd tokens apple-hig --format css
`;

const BOOLEAN_FLAGS = new Set(['json', 'help', 'version']);
const VALUE_FLAGS = new Set(['type', 'platform', 'render', 'limit', 'format', 'export', 'name', 'brief', 'mode', 'accent', 'look', 'base-url']);

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  const asJson = argv.includes('--json');
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--') {
      positionals.push(...argv.slice(i + 1));
      break;
    }
    if (token === '-h') {
      flags.help = true;
    } else if (token === '-v') {
      flags.version = true;
    } else if (token.startsWith('--')) {
      const eqIdx = token.indexOf('=');
      const key = token.slice(2, eqIdx === -1 ? undefined : eqIdx);
      if (BOOLEAN_FLAGS.has(key)) {
        if (eqIdx !== -1) failUsage(`Option "--${key}" does not take a value.`, asJson);
        flags[key] = true;
      } else if (!VALUE_FLAGS.has(key)) {
        failUsage(`Unknown option "--${key}".`, asJson);
      } else if (eqIdx !== -1) {
        flags[key] = token.slice(eqIdx + 1);
      } else {
        // A value can start with one dash, such as `--limit -5`. Two dashes are the next option.
        const next = argv[i + 1];
        if (next === undefined || next.startsWith('--')) failUsage(`Option "--${key}" needs a value.`, asJson);
        flags[key] = next;
        i += 1;
      }
    } else {
      positionals.push(token);
    }
  }
  return { positionals, flags };
}

function failUsage(message, asJson) {
  if (asJson) {
    process.stderr.write(
      JSON.stringify(
        {
          code: 'cli_usage_error',
          error: 'cli_usage_error',
          message,
          resolution: 'Run `uimd --help` for valid commands and flags.',
        },
        null,
        2,
      ) + '\n',
    );
  } else {
    process.stderr.write(`Error: ${message}\nRun \`uimd --help\` for usage.\n`);
  }
  process.exit(2);
}

async function fetchEndpoint(urlStr, accept, asJson) {
  let res;
  try {
    res = await fetch(urlStr, {
      signal: AbortSignal.timeout(15_000),
      headers: {
        Accept: accept,
        'User-Agent': `uimd-cli/${version}`,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (asJson) {
      process.stderr.write(
        JSON.stringify(
          {
            code: 'network_error',
            error: 'network_error',
            message: `Failed to reach ${urlStr}: ${msg}`,
            resolution: 'Check network connectivity or override host with --base-url.',
          },
          null,
          2,
        ) + '\n',
      );
    } else {
      process.stderr.write(`Network error reaching ${urlStr}: ${msg}\n`);
    }
    process.exit(1);
  }

  const body = await res.text();
  if (!res.ok) {
    let parsed = null;
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = null;
    }
    if (asJson) {
      // A proxy or a wrong host can answer with HTML. Scripts still get JSON.
      const problem = parsed ?? {
        code: 'http_error',
        error: 'http_error',
        status: res.status,
        message: `${urlStr} answered ${res.status} ${res.statusText}`.trim(),
        resolution: 'Retry shortly, or check the host in --base-url.',
      };
      process.stderr.write(`${JSON.stringify(problem, null, 2)}\n`);
    } else if (parsed && typeof parsed === 'object') {
      const code = parsed.code || parsed.error || 'api_error';
      const detail = parsed.detail || parsed.message || res.statusText;
      process.stderr.write(`[${res.status} ${code}] ${detail}\n`);
      if (parsed.resolution) {
        process.stderr.write(`Resolution: ${parsed.resolution}\n`);
      }
    } else {
      process.stderr.write(`[${res.status}] ${body || res.statusText}\n`);
    }
    process.exit(1);
  }

  process.stdout.write(body.endsWith('\n') ? body : `${body}\n`);
}

async function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const asJson = Boolean(flags.json);

  if (flags.version) {
    process.stdout.write(`uimd v${version}\n`);
    return;
  }

  const command = positionals[0];
  if (flags.help || !command || command === 'help') {
    process.stdout.write(HELP_TEXT);
    return;
  }

  const rawBase =
    typeof flags['base-url'] === 'string' && flags['base-url'].trim()
      ? flags['base-url'].trim()
      : process.env.UIMD_URL || process.env.AGENT_UI_LIBRARY_URL || DEFAULT_BASE_URL;
  let parsedBase;
  try {
    parsedBase = new URL(rawBase);
  } catch {
    failUsage('Invalid --base-url: must be a valid https:// or http:// URL.', asJson);
  }
  if (parsedBase.protocol !== 'https:' && parsedBase.protocol !== 'http:') {
    failUsage('Invalid --base-url: must use https:// or http://.', asJson);
  }
  // Without a query or a hash, which would end up in front of the API path.
  const baseUrl = `${parsedBase.origin}${parsedBase.pathname.replace(/\/+$/, '')}`;

  if (command === 'health') {
    await fetchEndpoint(`${baseUrl}/api/v1/health`, 'application/json', asJson);
    return;
  }

  if (command === 'openapi') {
    await fetchEndpoint(`${baseUrl}/openapi.json`, 'application/json', asJson);
    return;
  }

  if (command === 'search') {
    const query = positionals.slice(1).join(' ').trim();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (typeof flags.type === 'string') params.set('type', flags.type);
    if (typeof flags.platform === 'string') params.set('platform', flags.platform);
    if (typeof flags.render === 'string') params.set('render', flags.render);
    if (typeof flags.limit === 'string') params.set('limit', flags.limit);
    const fmt = typeof flags.format === 'string' ? flags.format : asJson ? 'json' : 'md';
    params.set('format', fmt);
    const accept = fmt === 'json' ? 'application/json' : 'text/markdown';
    await fetchEndpoint(`${baseUrl}/api/v1/search?${params.toString()}`, accept, asJson || fmt === 'json');
    return;
  }

  if (command === 'pack') {
    const ids = positionals[1];
    if (!ids) {
      failUsage('Command "pack" requires comma-separated IDs, e.g. pack overshoot-toggle,liquid-glass-control-layer', asJson);
    }
    const params = new URLSearchParams({ ids });
    if (typeof flags.export === 'string') params.set('export', flags.export);
    if (typeof flags.name === 'string') params.set('name', flags.name);
    if (typeof flags.brief === 'string') params.set('brief', flags.brief);
    if (typeof flags.platform === 'string') params.set('platform', flags.platform);
    if (typeof flags.mode === 'string') params.set('mode', flags.mode);
    if (typeof flags.accent === 'string') params.set('accent', flags.accent);
    if (typeof flags.look === 'string') params.set('look', flags.look);
    const fmt = typeof flags.format === 'string' ? flags.format : asJson ? 'json' : 'md';
    params.set('format', fmt);
    const accept = fmt === 'json' ? 'application/json' : 'text/markdown';
    await fetchEndpoint(`${baseUrl}/api/v1/pack?${params.toString()}`, accept, asJson || fmt === 'json');
    return;
  }

  if (command === 'tokens') {
    const preset = positionals[1] || 'apple-hig';
    const fmt = typeof flags.format === 'string' ? flags.format : asJson ? 'json' : 'css';
    const params = new URLSearchParams({ preset, format: fmt });
    const accept = fmt === 'json' ? 'application/json' : 'text/css';
    await fetchEndpoint(`${baseUrl}/api/v1/tokens?${params.toString()}`, accept, asJson || fmt === 'json');
    return;
  }

  failUsage(`Unknown command "${command}".`, asJson);
}

main();
