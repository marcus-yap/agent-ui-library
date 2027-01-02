import { ELEMENT_NODE, TEXT_NODE, parse, type ElementNode, type Node } from 'ultrahtml';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(text: string): string {
  return text.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (entity, hex, dec, name) => {
    if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
    if (dec) return String.fromCodePoint(Number(dec));
    if (name in ENTITIES) return ENTITIES[name];
    throw new Error(`htmlToMarkdown: unknown entity ${entity}`);
  });
}

const isElement = (node: Node): node is ElementNode => node.type === ELEMENT_NODE;
const elements = (node: ElementNode): ElementNode[] => node.children.filter(isElement);

function rawText(node: Node): string {
  if (node.type === TEXT_NODE) return decode(node.value);
  return isElement(node) ? node.children.map(rawText).join('') : '';
}

function inline(node: Node): string {
  if (node.type === TEXT_NODE) return decode(node.value);
  if (!isElement(node)) return '';
  const content = node.children.map(inline).join('');
  switch (node.name) {
    case 'strong':
      return `**${content}**`;
    case 'code':
      return `\`${content}\``;
    case 'a':
      return `[${content}](${node.attributes.href})`;
    default:
      return content;
  }
}

const line = (node: ElementNode) => inline(node).replace(/\s+/g, ' ').trim();

/** A label above its value, such as a catalog total or a resource card. */
const isLabelValue = (node: ElementNode) => {
  const parts = elements(node);
  return parts.length === 2 && parts.every((part) => part.name === 'div' && elements(part).length === 0);
};

function labelValue(node: ElementNode): string {
  const text = elements(node).map(line).join(': ');
  return node.name === 'a' ? `- [${text}](${node.attributes.href})` : `- ${text}`;
}

function table(node: ElementNode): string {
  const rows = elements(node).flatMap((group) => elements(group));
  const cells = rows.map((row) => `| ${elements(row).map((cell) => line(cell).replaceAll('|', '\\|')).join(' | ')} |`);
  const divider = `|${' --- |'.repeat(elements(rows[0]).length)}`;
  return [cells[0], divider, ...cells.slice(1)].join('\n');
}

function definitions(node: ElementNode): string {
  return elements(node)
    .map((child) => (child.name === 'dt' ? `- **${line(child)}:** ` : `${line(child)}\n`))
    .join('')
    .trim();
}

function blocks(node: ElementNode): string[] {
  if ('data-markdown-skip' in node.attributes) return [];
  switch (node.name) {
    case 'h1':
      return [`# ${line(node)}`];
    case 'h2':
      return [`## ${line(node)}`];
    case 'p':
      return [line(node)];
    case 'ul':
      return [elements(node).map((item) => `- ${line(item)}`).join('\n')];
    case 'dl':
      return [definitions(node)];
    case 'table':
      return [table(node)];
    case 'pre':
      return [`\`\`\`\n${rawText(node).trim()}\n\`\`\``];
    case 'div':
    case 'section': {
      const children = elements(node);
      if (children.length > 0 && children.every(isLabelValue)) return [children.map(labelValue).join('\n')];
      return children.flatMap(blocks);
    }
    default:
      // Fail the build, so page content never goes missing from the Markdown.
      throw new Error(`htmlToMarkdown: no rule for <${node.name}>`);
  }
}

function find(node: Node, matches: (el: ElementNode) => boolean): ElementNode | undefined {
  if (isElement(node) && matches(node)) return node;
  const children: Node[] = 'children' in node ? node.children : [];
  for (const child of children) {
    const found = find(child, matches);
    if (found) return found;
  }
  return undefined;
}

/**
 * Markdown for the first element with the class.
 * An element with `data-markdown-skip` is left out, for controls that only work in a browser.
 */
export function htmlToMarkdown(html: string, className: string): string {
  const root = find(parse(html), (el) => (el.attributes.class ?? '').split(' ').includes(className));
  if (!root) throw new Error(`htmlToMarkdown: no element with class "${className}"`);
  return `${blocks(root).join('\n\n')}\n`;
}
