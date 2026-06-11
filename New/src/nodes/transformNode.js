// src/nodes/transformNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'input',  type: 'target', position: Position.Left  },
  { id: 'output', type: 'source', position: Position.Right },
];

const TRANSFORM_TYPES = [
  { label: 'JavaScript Expression', value: 'js'          },
  { label: 'JSON Path',             value: 'jsonpath'     },
  { label: 'Uppercase',             value: 'uppercase'    },
  { label: 'Lowercase',             value: 'lowercase'    },
  { label: 'Trim Whitespace',       value: 'trim'         },
  { label: 'Parse JSON',            value: 'parse_json'   },
  { label: 'Stringify JSON',        value: 'stringify'    },
];

export const TransformNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [transformType, setTransformType] = useState(data?.transformType ?? 'js');
  const [expression,    setExpression]    = useState(data?.expression    ?? 'input.trim()');

  const showExpression = ['js', 'jsonpath'].includes(transformType);

  return (
    <BaseNode id={id} title="Transform" tag="TRN" handles={handles}>
      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-type`}>Transform Type</label>
        <select
          id={`${id}-type`}
          className="vs-select"
          value={transformType}
          onChange={(e) => {
            setTransformType(e.target.value);
            updateNodeField(id, 'transformType', e.target.value);
          }}
        >
          {TRANSFORM_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {showExpression && (
        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-expr`}>Expression</label>
          <input
            id={`${id}-expr`}
            className="vs-input"
            type="text"
            value={expression}
            placeholder="e.g. input.trim().toLowerCase()"
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}
            onChange={(e) => {
              setExpression(e.target.value);
              updateNodeField(id, 'expression', e.target.value);
            }}
          />
        </div>
      )}
    </BaseNode>
  );
};
