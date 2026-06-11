// src/nodes/inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'value', type: 'source', position: Position.Right },
];

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [currName,   setCurrName]   = useState(data?.inputName  ?? id.replace('customInput-', 'input_'));
  const [inputType,  setInputType]  = useState(data?.inputType  ?? 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'inputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, 'inputType', e.target.value);
  };

  return (
    <BaseNode id={id} title="Input" tag="IN" handles={handles}>
      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-name`}>Variable Name</label>
        <input
          id={`${id}-name`}
          className="vs-input"
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="input_name"
        />
      </div>

      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-type`}>Type</label>
        <select
          id={`${id}-type`}
          className="vs-select"
          value={inputType}
          onChange={handleTypeChange}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
