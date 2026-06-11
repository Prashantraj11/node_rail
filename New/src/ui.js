// ui.js — Pipeline canvas with drag-and-drop support

import { useState, useRef, useCallback, useMemo } from 'react';
import ReactFlow, { Controls, Background, MiniMap, BackgroundVariant } from 'reactflow';
import { useStore } from './store';

import { InputNode }     from './nodes/inputNode';
import { LLMNode }       from './nodes/llmNode';
import { OutputNode }    from './nodes/outputNode';
import { TextNode }      from './nodes/textNode';
import { FilterNode }    from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { ApiNode }       from './nodes/apiNode';
import { NoteNode }      from './nodes/noteNode';
import { MergeNode }     from './nodes/mergeNode';

import 'reactflow/dist/style.css';

const gridSize   = 20;
const proOptions = { hideAttribution: true };

/** Defined OUTSIDE the component so the reference is stable across renders */
const nodeTypes = {
  customInput:  InputNode,
  llm:          LLMNode,
  customOutput: OutputNode,
  text:         TextNode,
  filter:       FilterNode,
  transform:    TransformNode,
  api:          ApiNode,
  note:         NoteNode,
  merge:        MergeNode,
};

/** Single neutral color for all nodes in the minimap */
const minimapNodeColor = () => '#2a2a2a';

export const PipelineUI = () => {
  const reactFlowWrapper                = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  // ── Select each piece of state individually to avoid "new object every render" ──
  const nodes         = useStore((s) => s.nodes);
  const edges         = useStore((s) => s.edges);
  const getNodeID     = useStore((s) => s.getNodeID);
  const addNode       = useStore((s) => s.addNode);
  const onNodesChange = useStore((s) => s.onNodesChange);
  const onEdgesChange = useStore((s) => s.onEdgesChange);
  const onConnect     = useStore((s) => s.onConnect);

  const getInitNodeData = useCallback(
    (nodeID, type) => ({ id: nodeID, nodeType: type }),
    []
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      const raw    = event.dataTransfer.getData('application/reactflow');
      if (!raw || !bounds || !reactFlowInstance) return;

      const { nodeType: type } = JSON.parse(raw);
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeID  = getNodeID(type);
      const newNode = {
        id:       nodeID,
        type,
        position,
        data:     getInitNodeData(nodeID, type),
      };

      addNode(newNode);
    },
    [reactFlowInstance, getNodeID, addNode, getInitNodeData]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div
      ref={reactFlowWrapper}
      style={{ flex: 1, overflow: 'hidden' }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        snapToGrid
        connectionLineType="smoothstep"
        fitView
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="rgba(255,255,255,0.07)"
          gap={gridSize}
          size={1}
        />
        <Controls />
        <MiniMap
          nodeColor={minimapNodeColor}
          maskColor="rgba(0,0,0,0.5)"
        />
      </ReactFlow>
    </div>
  );
};
