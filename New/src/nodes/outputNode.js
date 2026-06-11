// src/nodes/outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import BaseNode from './BaseNode';

const handles = [
  { id: 'value', type: 'target', position: Position.Left },
];

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [currName,   setCurrName]   = useState(data?.outputName ?? id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType ?? 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'outputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, 'outputType', e.target.value);
  };

  return (
    <BaseNode id={id} title="Output" tag="OUT" handles={handles}>
      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-name`}>Variable Name</label>
        <input
          id={`${id}-name`}
          className="vs-input"
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="output_name"
        />
      </div>

      <div className="vs-field">
        <label className="vs-label" htmlFor={`${id}-type`}>Type</label>
        <select
          id={`${id}-type`}
          className="vs-select"
          value={outputType}
          onChange={handleTypeChange}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
