# backend/main.py
# Part 4: Pipeline parser — receives nodes & edges, counts them,
# determines if the graph is a Directed Acyclic Graph (DAG), and returns results.

from collections import defaultdict, deque
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any

app = FastAPI(title="VectorShift Pipeline API")

# ── CORS: allow the React dev server (port 3000) to call this API ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Pydantic models ────────────────────────────────────────────────
class PipelinePayload(BaseModel):
    nodes: list[dict[str, Any]]
    edges: list[dict[str, Any]]


# ── DAG check via Kahn's algorithm (BFS topological sort) ──────────
def is_dag(nodes: list[dict], edges: list[dict]) -> bool:
    """
    Returns True if the directed graph formed by `nodes` and `edges`
    is a DAG (no cycles), False otherwise.

    Uses Kahn's algorithm:
      1. Build in-degree map for every node.
      2. Enqueue nodes with in-degree == 0.
      3. Process queue: for each neighbour, decrement in-degree;
         enqueue if it reaches 0.
      4. If processed count == total nodes → no cycle (is a DAG).
    """
    node_ids = {node["id"] for node in nodes}

    # Build adjacency list and in-degree map
    adj: dict[str, list[str]]  = defaultdict(list)
    in_degree: dict[str, int]  = {nid: 0 for nid in node_ids}

    for edge in edges:
        src = edge.get("source")
        tgt = edge.get("target")
        if src in node_ids and tgt in node_ids:
            adj[src].append(tgt)
            in_degree[tgt] += 1

    # Kahn's BFS
    queue: deque[str] = deque(
        nid for nid, deg in in_degree.items() if deg == 0
    )
    processed = 0

    while queue:
        node = queue.popleft()
        processed += 1
        for neighbour in adj[node]:
            in_degree[neighbour] -= 1
            if in_degree[neighbour] == 0:
                queue.append(neighbour)

    return processed == len(node_ids)


# ── Routes ─────────────────────────────────────────────────────────
@app.get("/")
def read_root():
    return {"ping": "pong"}


@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelinePayload):
    """
    Accepts a pipeline payload with nodes and edges,
    returns the count of each and whether the graph is a DAG.
    """
    num_nodes = len(payload.nodes)
    num_edges = len(payload.edges)
    dag       = is_dag(payload.nodes, payload.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag":    dag,
    }
