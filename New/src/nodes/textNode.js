// src/nodes/textNode.js
// Part 3: auto-resize + dynamic {{ variable }} handles

import { useState, useEffect, useRef, useCallback } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;

const extractVariables = (text) => {
  const vars = [];
  const seen = new Set();
  VARIABLE_REGEX.lastIndex = 0;
  let match;
  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      vars.push(name);
    }
  }
  return vars;
};

const MIN_WIDTH  = 220;
const MIN_HEIGHT = 72;

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [currText,   setCurrText]   = useState(data?.text ?? '{{input}}');
  const [variables,  setVariables]  = useState(() => extractVariables(data?.text ?? '{{input}}'));
  const [nodeWidth,  setNodeWidth]  = useState(MIN_WIDTH);
  const [nodeHeight, setNodeHeight] = useState(MIN_HEIGHT);

  const measureRef = useRef(null);

  const recalcSize = useCallback((text) => {
    const el = measureRef.current;
    if (!el) return;
    el.textContent = text || ' ';
    setNodeWidth(Math.max(el.scrollWidth + 32, MIN_WIDTH));
    setNodeHeight(Math.max(el.scrollHeight + 64, MIN_HEIGHT));
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { recalcSize(currText); }, []);

  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val);
    recalcSize(val);
    setVariables(extractVariables(val));
  };

  const variableHandles = variables.map((varName, idx) => ({
    id:       `var-${varName}`,
    type:     'target',
    position: Position.Left,
    style: {
      top: variables.length === 1
        ? '50%'
        : `${((idx + 1) / (variables.length + 1)) * 100}%`,
    },
  }));

  const handles = [
    ...variableHandles,
    { id: 'output', type: 'source', position: Position.Right },
  ];

  return (
    <>
      {/* Hidden mirror div for size measurement */}
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{
          position:   'fixed',
          top:        '-9999px',
          left:       '-9999px',
          visibility: 'hidden',
          whiteSpace: 'pre-wrap',
          wordBreak:  'break-word',
          font:       '12px Inter, sans-serif',
          minWidth:   `${MIN_WIDTH - 32}px`,
          maxWidth:   '400px',
          lineHeight: '1.5',
        }}
      />

      <BaseNode
        id={id}
        title="Text"
        tag="TXT"
        handles={handles}
        style={{ width: nodeWidth }}
      >
        <div className="vs-field">
          <label className="vs-label" htmlFor={`${id}-text`}>
            Content
            {variables.length > 0 && (
              <span style={{ marginLeft: 6, color: 'var(--text-secondary)' }}>
                — {variables.length} variable{variables.length !== 1 ? 's' : ''}
              </span>
            )}
          </label>
          <textarea
            id={`${id}-text`}
            ref={null}
            className="vs-textarea"
            value={currText}
            onChange={handleTextChange}
            placeholder="Type text... use {{ variable }} to add inputs"
            style={{
              height:     Math.max(nodeHeight - 72, 52),
              lineHeight: '1.5',
            }}
          />
        </div>

        {/* Variable pill list */}
        {variables.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {variables.map((v) => (
              <span
                key={v}
                style={{
                  background:   'transparent',
                  border:       '1px solid var(--border-default)',
                  borderRadius: '4px',
                  padding:      '2px 6px',
                  fontSize:     '10px',
                  fontWeight:   600,
                  color:        'var(--text-muted)',
                  fontFamily:   'var(--font-mono)',
                  letterSpacing: '0.02em',
                }}
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </BaseNode>
    </>
  );
};
