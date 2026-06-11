// src/nodes/llmNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'system',   type: 'target', position: Position.Left, style: { top: '33%' } },
  { id: 'prompt',   type: 'target', position: Position.Left, style: { top: '67%' } },
  { id: 'response', type: 'source', position: Position.Right },
];

const MODEL_OPTIONS = [
  { label: 'GPT-4o',          value: 'gpt-4o'          },
  { label: 'GPT-4 Turbo',     value: 'gpt-4-turbo'     },
  { label: 'GPT-3.5 Turbo',   value: 'gpt-3.5-turbo'   },
  { label: 'Claude 3 Opus',   value: 'claude-3-opus'   },
  { label: 'Claude 3 Sonnet', value: 'claude-3-sonnet'  },
  { label: 'Gemini 1.5 Pro',  value: 'gemini-1.5-pro'  },
];

export const LLMNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [model, setModel] = useState(data?.model ?? 'gpt-4o');

  const handleModelChange = (e) => {
    setModel(e.target.value);
    updateNodeField(id, 'model', e.target.value);
  };

  return (
    <BaseNode id={id} title="LLM" tag="AI" handles={handles}>
      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-model`}>Model</label>
        <select
          id={`${id}-model`}
          className="vs-select"
          value={model}
          onChange={handleModelChange}
        >
          {MODEL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="vs-label">System / Prompt</span>
        <span className="vs-label">Response</span>
      </div>
    </BaseNode>
  );
};
