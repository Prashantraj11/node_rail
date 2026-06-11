// src/nodes/apiNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'body',     type: 'target', position: Position.Left, style: { top: '35%' } },
  { id: 'headers',  type: 'target', position: Position.Left, style: { top: '65%' } },
  { id: 'response', type: 'source', position: Position.Right },
];

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export const ApiNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [method, setMethod] = useState(data?.method ?? 'POST');
  const [url,    setUrl]    = useState(data?.url    ?? '');

  return (
    <BaseNode id={id} title="API Request" tag="API" handles={handles} style={{ minWidth: 240 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: 6 }}>
        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-method`}>Method</label>
          <select
            id={`${id}-method`}
            className="vs-select"
            value={method}
            onChange={(e) => { setMethod(e.target.value); updateNodeField(id, 'method', e.target.value); }}
          >
            {HTTP_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-url`}>URL</label>
          <input
            id={`${id}-url`}
            className="vs-input"
            type="text"
            value={url}
            placeholder="https://api.example.com/endpoint"
            onChange={(e) => { setUrl(e.target.value); updateNodeField(id, 'url', e.target.value); }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="vs-label">Body / Headers</span>
        <span className="vs-label">Response</span>
      </div>
    </BaseNode>
  );
};
