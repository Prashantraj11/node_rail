// src/nodes/BaseNode.js
// Reusable base node wrapper — monochrome design, no emoji.

import { Handle, Position } from 'reactflow';

/**
 * @typedef {Object} HandleConfig
 * @property {string}   id
 * @property {'source'|'target'} type
 * @property {Position} position
 * @property {Object}   [style]
 */

/**
 * BaseNode — single source-of-truth for all pipeline node cards.
 *
 * @param {string}          props.id
 * @param {string}          props.title       — displayed in the header
 * @param {string}          props.tag         — short 2-3 char code in the header badge (no emoji)
 * @param {HandleConfig[]}  props.handles
 * @param {React.ReactNode} props.children
 * @param {Object}          [props.style]
 * @param {string}          [props.className]
 */
const BaseNode = ({
  id,
  title,
  tag,
  handles = [],
  children,
  style,
  className = '',
}) => (
  <div className={`vs-node ${className}`} style={style}>
    {/* Handles */}
    {handles.map(({ id: hId, type, position, style: hStyle }) => (
      <Handle
        key={`${id}-${hId}`}
        type={type}
        position={position}
        id={`${id}-${hId}`}
        style={hStyle}
      />
    ))}

    {/* Header */}
    <header className="vs-node__header">
      {tag && <span className="vs-node__tag">{tag}</span>}
      <span className="vs-node__title">{title}</span>
    </header>

    {/* Body */}
    <main className="vs-node__body">
      {children}
    </main>
  </div>
);

export default BaseNode;
