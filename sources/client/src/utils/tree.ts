import { keyBy } from 'lodash';

import { TextUnitEs } from '../types';

export type Tree<T> = { content?: T; children?: Tree<T>[] };

export function arrayToTree(textUnits: TextUnitEs[]): Tree<TextUnitEs> {
  console.log(textUnits);
  const rootChildren: Tree<TextUnitEs>[] = [];
  const nodes: Record<string, Tree<TextUnitEs>> = keyBy(
    textUnits.map((textUnit) => ({
      content: textUnit,
    })),
    (tree) => tree.content.id,
  );

  textUnits.forEach(({ id, parent }) => {
    const node = nodes[id];
    if (parent && nodes[parent.id]) {
      const children = nodes[parent.id].children || [];
      children.push(node);
      nodes[parent.id].children = children;
    } else {
      rootChildren.push(node);
    }
  });

  return {
    children: rootChildren,
  };
}
