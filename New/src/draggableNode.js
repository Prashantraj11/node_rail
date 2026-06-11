// draggableNode.js — Draggable chip for the toolbar

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      id={`toolbar-node-${type}`}
      className="vs-drag-chip"
      draggable
      onDragStart={onDragStart}
      role="button"
      aria-label={`Drag ${label} node onto canvas`}
      tabIndex={0}
    >
      {label}
    </div>
  );
};