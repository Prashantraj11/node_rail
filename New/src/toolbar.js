// toolbar.js — Top toolbar with brand wordmark and draggable node chips

import { DraggableNode } from './draggableNode';

const NODE_CHIPS = [
  { type: 'customInput',  label: 'Input'     },
  { type: 'llm',          label: 'LLM'       },
  { type: 'customOutput', label: 'Output'    },
  { type: 'text',         label: 'Text'      },
  { type: 'filter',       label: 'Filter'    },
  { type: 'transform',    label: 'Transform' },
  { type: 'api',          label: 'API'       },
  { type: 'note',         label: 'Note'      },
  { type: 'merge',        label: 'Merge'     },
];

export const PipelineToolbar = () => (
  <header className="vs-toolbar" role="toolbar" aria-label="Pipeline nodes toolbar">
    <div className="vs-toolbar__brand">
      <span className="vs-toolbar__wordmark">VectorShift</span>
    </div>

    <div className="vs-toolbar__divider" aria-hidden="true" />

    <span className="vs-toolbar__label">Nodes</span>

    {NODE_CHIPS.map(({ type, label }) => (
      <DraggableNode key={type} type={type} label={label} />
    ))}
  </header>
);
