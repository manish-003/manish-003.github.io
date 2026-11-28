import { defineHastPlugin } from 'satteri';

// A paragraph holding only an image becomes <figure> + <figcaption> (the alt text).
export const figurify = defineHastPlugin({
  name: 'figurify',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const kids = node.children.filter((c) => !(c.type === 'text' && c.value.trim() === ''));
      const img = kids[0];
      if (kids.length !== 1 || img.type !== 'element' || img.tagName !== 'img') return;
      const alt = String(img.properties?.alt ?? '').trim();
      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          img,
          ...(alt ? [{ type: 'element' as const, tagName: 'figcaption', properties: {}, children: [{ type: 'text' as const, value: alt }] }] : []),
        ],
      });
    },
  },
});
