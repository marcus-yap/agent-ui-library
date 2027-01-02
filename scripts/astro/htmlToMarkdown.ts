import { ELEMENT_NODE, TEXT_NODE, parse, type ElementNode, type Node } from 'ultrahtml';
import { fence } from '../../src/utils/fence';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(text: string): string {
  return text.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (entity, hex, dec, name) => {
    if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
    if (dec) return String.fromCodePoint(Number(dec));
    const known = ENTITIES[name.toLowerCase()];
    if (known) return known;
    throw new Error(`htmlToMarkdown: unknown entity ${entity}`);
  });
}

const hrefOf = (node: ElementNode) => decode(node.attributes.href ?? '');

/** Text that holds a backtick needs two around it. */
const inlineCode = (text: string) => (text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``);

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
      return inlineCode(content);
    case 'a':
      return `[${content}](${hrefOf(node)})`;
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
  return node.name === 'a' ? `- [${text}](${hrefOf(node)})` : `- ${text}`;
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

/** A list item. Paragraphs inside it, such as the examples of a rule, become a list below it. */
function listItem(node: ElementNode, marker: string): string {
  const isParagraph = (child: Node) => isElement(child) && child.name === 'p';
  const text = node.children.filter((child) => !isParagraph(child)).map(inline).join('').replace(/\s+/g, ' ').trim();
  const indent = ' '.repeat(marker.length + 1);
  return [`${marker} ${text}`, ...elements(node).filter(isParagraph).map((child) => `${indent}- ${line(child)}`)].join('\n');
}

function blocks(node: ElementNode): string[] {
  if ('data-markdown-skip' in node.attributes) return [];
  switch (node.name) {
    case 'h1':
      return [`# ${line(node)}`];
    case 'h2':
      return [`## ${line(node)}`];
    case 'h3':
      return [`### ${line(node)}`];
    case 'p':
    case 'figcaption':
      return [line(node)];
    case 'ul':
      return [elements(node).map((item) => listItem(item, '-')).join('\n')];
    case 'ol':
      return [elements(node).map((item, i) => listItem(item, `${i + 1}.`)).join('\n')];
    case 'script':
      return [];
    case 'dl':
      return [definitions(node)];
    case 'table':
      return [table(node)];
    case 'pre':
      return [fence(rawText(node).trim())];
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

function findAll(node: Node, matches: (el: ElementNode) => boolean): ElementNode[] {
  if (isElement(node) && matches(node)) return [node];
  const children: Node[] = 'children' in node ? node.children : [];
  return children.flatMap((child) => findAll(child, matches));
}

/**
 * Markdown for every element with the class, in order. An element outside them can join with `data-markdown`.
 * An element with `data-markdown-skip` is left out, for controls that only work in a browser.
 */
export function htmlToMarkdown(html: string, className: string): string {
  const roots = findAll(parse(html), (el) => 'data-markdown' in el.attributes || (el.attributes.class ?? '').split(' ').includes(className));
  if (roots.length === 0) throw new Error(`htmlToMarkdown: no element with class "${className}"`);
  return `${roots.flatMap(blocks).join('\n\n')}\n`;
}
