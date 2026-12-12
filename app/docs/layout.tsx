import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { Brand } from '@/components/brand';
import { source } from '@/lib/source';

function navigationTree() {
  const tree = source.getPageTree();
  type Node = (typeof tree.children)[number];
  type Folder = Extract<Node, { type: 'folder' }>;
  const children: Node[] = [];
  let section: Folder | undefined;
  let rails: Folder | undefined;

  for (const item of tree.children) {
    if (item.type === 'separator') {
      section = {
        type: 'folder', $id: item.$id, name: item.name,
        collapsible: true, defaultOpen: item.name === 'Start', children: [],
      };
      children.push(section);
      rails = undefined;
      continue;
    }

    const entries = section?.children ?? children;
    if (item.type === 'page' && item.url === '/docs/rails') {
      rails = {
        type: 'folder', $id: 'rail-guides', name: item.name, icon: item.icon,
        index: item, collapsible: true, children: [],
      };
      entries.push(rails);
    } else if (rails && item.type === 'page' &&
      (item.url === '/docs/facts' || item.url.startsWith('/docs/data-'))) {
      rails.children.push(item);
    } else {
      rails = undefined;
      entries.push(item);
    }
  }

  return { ...tree, children };
}

export default function DocumentationLayout({ children }: { children: ReactNode }) {
  return <DocsLayout tree={navigationTree()} nav={{ title: <Brand />, url: '/docs' }}
    githubUrl="https://github.com/AuthRail">{children}</DocsLayout>;
}
