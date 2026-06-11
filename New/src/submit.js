import { useState } from 'react';
import { useStore } from './store';

const PIPELINE_API_URL = 'http://localhost:8000/pipelines/parse';

/** Result modal displayed after successful pipeline parse */
const ResultModal = ({ result, onClose }) => (
  <div
    className="vs-modal-overlay"
    role="dialog"
    aria-modal="true"
    aria-labelledby="result-modal-title"
    onClick={(e) => e.target === e.currentTarget && onClose()}
  >
    <div className="vs-modal">
      <h2 className="vs-modal__title" id="result-modal-title">
        Pipeline Analysis
      </h2>

      <div className="vs-modal__grid">
        <div className="vs-modal__stat">
          <span className="vs-modal__stat-label">Nodes</span>
          <span className="vs-modal__stat-value">{result.num_nodes}</span>
        </div>

        <div className="vs-modal__stat">
          <span className="vs-modal__stat-label">Edges</span>
          <span className="vs-modal__stat-value">{result.num_edges}</span>
        </div>

        <div className="vs-modal__stat vs-modal__dag-row">
          <span className="vs-modal__stat-label">Graph Structure</span>
          <span
            className={`vs-badge ${result.is_dag ? 'vs-badge--success' : 'vs-badge--error'}`}
          >
            {result.is_dag ? 'Valid DAG' : 'Contains Cycles'}
          </span>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            {result.is_dag
              ? 'Pipeline is a valid Directed Acyclic Graph — ready to execute.'
              : 'Pipeline contains cycles and cannot be executed.'}
          </p>
        </div>
      </div>

      <button
        id="result-modal-close"
        className="vs-modal__close"
        onClick={onClose}
        autoFocus
      >
        Close
      </button>
    </div>
  </div>
);

/** Error modal for network/server failures */
const ErrorModal = ({ message, onClose }) => (
  <div
    className="vs-modal-overlay"
    role="alertdialog"
    aria-modal="true"
    aria-labelledby="error-modal-title"
    onClick={(e) => e.target === e.currentTarget && onClose()}
  >
    <div className="vs-modal">
      <h2 className="vs-modal__title" id="error-modal-title">
        Submission Failed
      </h2>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
        {message}
      </p>
      <button id="error-modal-close" className="vs-modal__close" onClick={onClose} autoFocus>
        Dismiss
      </button>
    </div>
  </div>
);

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);
  const [error,   setError]   = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(PIPELINE_API_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`Server returned ${response.status}: ${errBody}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err.message.includes('Failed to fetch')
          ? 'Could not reach the backend. Make sure the FastAPI server is running on port 8000.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="vs-submit-bar">
        <button
          id="pipeline-submit-btn"
          className="vs-submit-btn"
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <span className="vs-spinner" aria-hidden="true" />
              Analysing…
            </>
          ) : (
            'Submit Pipeline'
          )}
        </button>
      </div>

      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
      {error  && <ErrorModal  message={error} onClose={() => setError(null)}  />}
    </>
  );
};
