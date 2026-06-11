// src/nodes/mergeNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const MERGE_STRATEGIES = [
  { label: 'Concatenate',   value: 'concat'       },
  { label: 'Zip / Pair',    value: 'zip'          },
  { label: 'First Wins',    value: 'first'        },
  { label: 'Last Wins',     value: 'last'         },
  { label: 'Merge Objects', value: 'object_merge' },
];

const INPUT_COUNT_OPTIONS = [2, 3, 4, 5];

export const MergeNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [strategy,   setStrategy]   = useState(data?.strategy   ?? 'concat');
  const [inputCount, setInputCount] = useState(data?.inputCount ?? 2);

  const inputHandles = Array.from({ length: inputCount }, (_, i) => ({
    id:       `input-${i}`,
    type:     'target',
    position: Position.Left,
    style:    { top: `${((i + 1) / (inputCount + 1)) * 100}%` },
  }));

  const handles = [
    ...inputHandles,
    { id: 'output', type: 'source', position: Position.Right },
  ];

  const handleInputCountChange = (e) => {
    const count = Number(e.target.value);
    setInputCount(count);
    updateNodeField(id, 'inputCount', count);
  };

  const handleStrategyChange = (e) => {
    setStrategy(e.target.value);
    updateNodeField(id, 'strategy', e.target.value);
  };

  return (
    <BaseNode id={id} title="Merge" tag="MRG" handles={handles}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-inputs`}>Inputs</label>
          <select
            id={`${id}-inputs`}
            className="vs-select"
            value={inputCount}
            onChange={handleInputCountChange}
          >
            {INPUT_COUNT_OPTIONS.map((n) => (
              <option key={n} value={n}>{n} streams</option>
            ))}
          </select>
        </div>

        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-strategy`}>Strategy</label>
          <select
            id={`${id}-strategy`}
            className="vs-select"
            value={strategy}
            onChange={handleStrategyChange}
          >
            {MERGE_STRATEGIES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <span className="vs-label">
        {inputCount} inputs on left, 1 output on right
      </span>
    </BaseNode>
  );
};
