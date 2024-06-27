import { FC, PropsWithChildren, ReactNode } from 'react';

import { TextUnitEs } from '../../types';
import { Tree } from '../../utils/tree';

const TreeComponent: FC<{
  tree: Tree<TextUnitEs>;
  renderTextUnit: (textUnit: TextUnitEs) => ReactNode;
  renderList: (props: PropsWithChildren) => ReactNode;
}> = ({ tree, renderTextUnit, renderList }) => {
  return (
    <>
      {tree.content && renderTextUnit(tree.content)}
      {tree.children?.length &&
        renderList({
          children: tree.children.map((childTree, i) => (
            <TreeComponent
              key={i}
              tree={childTree}
              renderTextUnit={renderTextUnit}
              renderList={renderList}
            />
          )),
        })}
    </>
  );
};

export default TreeComponent;
