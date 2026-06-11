// src/nodes/noteNode.js

import { useState } from 'react';
import BaseNode from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text ?? '');

  return (
    <BaseNode id={id} title="Note" tag="N" handles={[]} style={{ minWidth: 200, maxWidth: 320 }}>
      <textarea
        id={`${id}-text`}
        className="vs-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a note about this section of the pipeline..."
        style={{ minHeight: 72, resize: 'vertical', lineHeight: '1.55' }}
      />
    </BaseNode>
  );
};
