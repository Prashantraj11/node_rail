// src/nodes/filterNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'input', type: 'target', position: Position.Left },
  { id: 'pass',  type: 'source', position: Position.Right, style: { top: '35%' } },
  { id: 'fail',  type: 'source', position: Position.Right, style: { top: '65%' } },
];

const OPERATORS = ['==', '!=', '>', '<', '>=', '<=', 'contains', 'startsWith', 'endsWith'];

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [field,    setField]    = useState(data?.field    ?? '');
  const [operator, setOperator] = useState(data?.operator ?? '==');
  const [value,    setValue]    = useState(data?.value    ?? '');

  return (
    <BaseNode id={id} title="Filter" tag="FLT" handles={handles}>
      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-field`}>Field</label>
        <input
          id={`${id}-field`}
          className="vs-input"
          type="text"
          value={field}
          placeholder="e.g. status"
          onChange={(e) => { setField(e.target.value); updateNodeField(id, 'field', e.target.value); }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-op`}>Operator</label>
          <select
            id={`${id}-op`}
            className="vs-select"
            value={operator}
            onChange={(e) => { setOperator(e.target.value); updateNodeField(id, 'operator', e.target.value); }}
          >
            {OPERATORS.map((op) => <option key={op} value={op}>{op}</option>)}
          </select>
        </div>

        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-val`}>Value</label>
          <input
            id={`${id}-val`}
            className="vs-input"
            type="text"
            value={value}
            placeholder="value"
            onChange={(e) => { setValue(e.target.value); updateNodeField(id, 'value', e.target.value); }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="vs-label">Pass (top right)</span>
        <span className="vs-label">Fail (bottom right)</span>
      </div>
    </BaseNode>
  );
};
