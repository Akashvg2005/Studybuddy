"""Topic clustering (KMeans), 3D projection (UMAP / PCA), TF-IDF labels, and k-NN edges."""

from __future__ import annotations

import math
import re
from collections import Counter
from dataclasses import dataclass
from typing import Sequence

import numpy as np

try:
    from sklearn.cluster import KMeans
    from sklearn.decomposition import PCA
    from sklearn.feature_extraction.text import ENGLISH_STOP_WORDS, TfidfVectorizer

    _HAS_SKLEARN = True
except ImportError:
    _HAS_SKLEARN = False
    ENGLISH_STOP_WORDS = frozenset(
        {
            "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
            "any", "are", "as", "at", "be", "because", "been", "before", "being", "below",
            "between", "both", "but", "by", "can", "could", "did", "do", "does", "doing",
            "down", "during", "each", "few", "for", "from", "further", "had", "has", "have",
            "having", "he", "her", "here", "hers", "herself", "him", "himself", "his", "how",
            "i", "if", "in", "into", "is", "it", "its", "itself", "just", "me", "more",
            "most", "my", "myself", "no", "nor", "not", "now", "of", "off", "on", "once",
            "only", "or", "other", "our", "ours", "ourselves", "out", "over", "own", "same",
            "she", "should", "so", "some", "such", "than", "that", "the", "their", "theirs",
            "them", "themselves", "then", "there", "these", "they", "this", "those", "through",
            "to", "too", "under", "until", "up", "very", "was", "we", "were", "what", "when",
            "where", "which", "while", "who", "whom", "why", "will", "with", "you", "your",
            "yours", "yourself", "yourselves",
        }
    )

CLUSTER_COLORS = [
    "#00b4ff",  # electric blue
    "#ff6b35",  # sunset orange
    "#2979ff",  # deep electric blue
    "#ff9f43",  # warm sunset amber
    "#38d9ff",  # bright cyan-blue
    "#ff5277",  # sunset coral
    "#34d399",  # emerald
    "#8b5cf6",  # ultraviolet
]


@dataclass
class ClusterInfo:
    """Metadata and 3D centroid for a single topic cluster."""

    cluster_id: int
    label: str
    keywords: list[str]
    color: str
    center: tuple[float, float, float]
    chunk_count: int


@dataclass
class ClusteringResult:
    """Complete output of clustering, 3D projection, and neighbor graph construction."""

    labels: list[int]
    coords: np.ndarray  # shape (N, 3)
    clusters: list[ClusterInfo]
    neighbors: dict[str, list[str]]  # chunk_id -> up to 3 nearest chunk_ids
    edges: list[tuple[str, str]]  # deduplicated undirected edges (id_a, id_b)


def choose_cluster_count(num_items: int) -> int:
    """Pick a balanced number of clusters for ``num_items`` chunks."""
    if num_items <= 1:
        return num_items
    return min(max(2, int(round(math.sqrt(num_items / 2)))), 8, num_items)


def _numpy_kmeans(emb_array: np.ndarray, k: int, max_iter: int = 30) -> list[int]:
    """Lightweight deterministic KMeans using NumPy when scikit-learn is absent."""
    n = emb_array.shape[0]
    if k <= 1 or n <= 1:
        return [0] * n

    rng = np.random.default_rng(42)
    # Deterministic k-means++ style initialization
    centers = [emb_array[0].copy()]
    for _ in range(1, k):
        dists = np.min(
            np.stack([np.sum((emb_array - c) ** 2, axis=1) for c in centers], axis=1),
            axis=1,
        )
        total = float(dists.sum())
        if total <= 1e-12:
            idx = int(rng.integers(0, n))
        else:
            probs = dists / total
            idx = int(rng.choice(n, p=probs))
        centers.append(emb_array[idx].copy())
    centroids = np.stack(centers, axis=0)

    labels = np.zeros(n, dtype=np.int64)
    for _ in range(max_iter):
        sq_dists = np.sum((emb_array[:, None, :] - centroids[None, :, :]) ** 2, axis=2)
        new_labels = np.argmin(sq_dists, axis=1)
        if np.array_equal(new_labels, labels):
            break
        labels = new_labels
        for cid in range(k):
            mask = labels == cid
            if np.any(mask):
                centroids[cid] = emb_array[mask].mean(axis=0)
    return [int(x) for x in labels]


def _numpy_pca_3d(embeddings: np.ndarray) -> np.ndarray:
    """Project ``(N, D)`` embeddings to 3D via centered SVD."""
    n_samples, n_features = embeddings.shape
    centered = embeddings - embeddings.mean(axis=0, keepdims=True)
    _, _, vt = np.linalg.svd(centered, full_matrices=False)
    n_comp = min(3, n_samples, n_features)
    projected = centered @ vt[:n_comp].T
    if n_comp < 3:
        pad = np.zeros((n_samples, 3 - n_comp), dtype=np.float32)
        return np.hstack([projected, pad]).astype(np.float32)
    return projected.astype(np.float32)


def project_to_3d(embeddings: np.ndarray, prefer_umap: bool = True) -> np.ndarray:
    """Project an ``(N, D)`` embedding matrix to normalized ``(N, 3)`` coordinates.

    Uses UMAP when ``N >= 5`` and available, falling back to PCA for small
    datasets or serverless environments without ``umap-learn``.
    """
    n_samples = embeddings.shape[0]
    if n_samples == 0:
        return np.zeros((0, 3), dtype=np.float32)
    if n_samples == 1:
        return np.zeros((1, 3), dtype=np.float32)

    raw_coords: np.ndarray | None = None
    if prefer_umap and n_samples >= 5:
        try:
            import umap

            n_neighbors = min(15, n_samples - 1)
            reducer = umap.UMAP(
                n_components=3,
                n_neighbors=max(2, n_neighbors),
                min_dist=0.18,
                metric="cosine",
                random_state=42,
            )
            raw_coords = np.asarray(reducer.fit_transform(embeddings), dtype=np.float32)
        except Exception:
            raw_coords = None

    if raw_coords is None:
        if _HAS_SKLEARN:
            n_features = embeddings.shape[1]
            n_comp = min(3, n_samples, n_features)
            pca = PCA(n_components=n_comp, random_state=42)
            projected = np.asarray(pca.fit_transform(embeddings), dtype=np.float32)
            if n_comp < 3:
                pad = np.zeros((n_samples, 3 - n_comp), dtype=np.float32)
                raw_coords = np.hstack([projected, pad])
            else:
                raw_coords = projected
        else:
            raw_coords = _numpy_pca_3d(embeddings)

    # Center at origin and scale into a comfortable [-12, 12] radius for Three.js.
    centered = raw_coords - raw_coords.mean(axis=0, keepdims=True)
    max_norm = float(np.linalg.norm(centered, axis=1).max()) if n_samples > 0 else 1.0
    if max_norm > 1e-6:
        centered = (centered / max_norm) * 12.0
    return centered.astype(np.float32)


def _pure_tfidf_keywords(
    cluster_docs: dict[int, list[str]],
    n_clusters: int,
    top_k: int,
) -> dict[int, list[str]]:
    """Lightweight TF-IDF keyword extractor without scikit-learn."""
    docs_tokens: dict[int, list[str]] = {}
    df: Counter[str] = Counter()
    for cid in range(n_clusters):
        combined = " ".join(cluster_docs.get(cid, []))
        toks = [
            w.lower()
            for w in re.findall(r"\b[a-zA-Z][a-zA-Z0-9_-]{1,}\b", combined)
            if w.lower() not in ENGLISH_STOP_WORDS
        ]
        docs_tokens[cid] = toks
        for term in set(toks):
            df[term] += 1

    out: dict[int, list[str]] = {}
    for cid in range(n_clusters):
        toks = docs_tokens[cid]
        if not toks:
            out[cid] = [f"topic-{cid + 1}"]
            continue
        tf = Counter(toks)
        total_len = len(toks)
        scored = [
            (
                term,
                (count / total_len) * (math.log((1 + n_clusters) / (1 + df[term])) + 1.0),
            )
            for term, count in tf.items()
        ]
        scored.sort(key=lambda item: item[1], reverse=True)
        out[cid] = [term for term, _ in scored[:top_k]]
    return out


def extract_cluster_keywords(
    texts: Sequence[str],
    cluster_labels: Sequence[int],
    n_clusters: int,
    top_k: int = 3,
) -> dict[int, list[str]]:
    """Extract top ``top_k`` TF-IDF keywords for each cluster id."""
    if not texts or n_clusters <= 0:
        return {}

    cluster_docs: dict[int, list[str]] = {cid: [] for cid in range(n_clusters)}
    for text, cid in zip(texts, cluster_labels):
        cluster_docs[int(cid)].append(text)

    if not _HAS_SKLEARN:
        return _pure_tfidf_keywords(cluster_docs, n_clusters, top_k)

    result: dict[int, list[str]] = {}
    token_pattern = r"(?u)\b[a-zA-Z][a-zA-Z0-9_-]{1,}\b"

    try:
        if n_clusters >= 2:
            ordered_cids = sorted(cluster_docs.keys())
            merged_docs = ["\n".join(cluster_docs[cid]) for cid in ordered_cids]
            vectorizer = TfidfVectorizer(
                stop_words="english",
                max_features=2000,
                token_pattern=token_pattern,
            )
            matrix = vectorizer.fit_transform(merged_docs)
            vocab = np.array(vectorizer.get_feature_names_out())
            for row_idx, cid in enumerate(ordered_cids):
                scores = matrix[row_idx].toarray().ravel()
                top_indices = scores.argsort()[::-1]
                keywords = [str(vocab[i]) for i in top_indices if scores[i] > 0][:top_k]
                result[cid] = keywords
        else:
            vectorizer = TfidfVectorizer(
                stop_words="english",
                max_features=2000,
                token_pattern=token_pattern,
            )
            matrix = vectorizer.fit_transform(list(texts))
            vocab = np.array(vectorizer.get_feature_names_out())
            mean_scores = np.asarray(matrix.mean(axis=0)).ravel()
            top_indices = mean_scores.argsort()[::-1]
            result[0] = [str(vocab[i]) for i in top_indices if mean_scores[i] > 0][:top_k]
    except ValueError:
        result = {}

    for cid in range(n_clusters):
        if result.get(cid):
            continue
        combined = " ".join(cluster_docs.get(cid, []))
        words = [
            w.lower()
            for w in re.findall(r"[a-zA-Z][a-zA-Z0-9_-]{1,}", combined)
            if w.lower() not in ENGLISH_STOP_WORDS
        ]
        if not words:
            words = [w.lower() for w in re.findall(r"\w{2,}", combined)]
        counts = Counter(words)
        top_words = [word for word, _ in counts.most_common(top_k)]
        result[cid] = top_words or [f"topic-{cid + 1}"]

    return result


def compute_nearest_neighbors(
    chunk_ids: Sequence[str],
    embeddings: np.ndarray,
    k: int = 3,
) -> tuple[dict[str, list[str]], list[tuple[str, str]]]:
    """Find up to ``k`` nearest neighbors for each point using cosine similarity."""
    n = len(chunk_ids)
    if n <= 1:
        return {cid: [] for cid in chunk_ids}, []

    norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
    norms = np.where(norms < 1e-8, 1.0, norms)
    unit = embeddings / norms
    sim_matrix = unit @ unit.T
    np.fill_diagonal(sim_matrix, -np.inf)

    actual_k = min(k, n - 1)
    neighbors: dict[str, list[str]] = {}
    edge_set: set[tuple[str, str]] = set()

    for idx, cid in enumerate(chunk_ids):
        top_indices = np.argsort(sim_matrix[idx])[::-1][:actual_k]
        nbr_ids = [chunk_ids[int(j)] for j in top_indices]
        neighbors[cid] = nbr_ids
        for nbr in nbr_ids:
            pair = (cid, nbr) if cid < nbr else (nbr, cid)
            edge_set.add(pair)

    return neighbors, sorted(edge_set)


def cluster_and_project(
    chunk_ids: Sequence[str],
    texts: Sequence[str],
    embeddings: Sequence[Sequence[float]] | np.ndarray,
    n_clusters: int | None = None,
    prefer_umap: bool = True,
) -> ClusteringResult:
    """Cluster chunk embeddings with KMeans, project to 3D, label, and link neighbors."""
    n_items = len(chunk_ids)
    if n_items == 0:
        return ClusteringResult(
            labels=[],
            coords=np.zeros((0, 3), dtype=np.float32),
            clusters=[],
            neighbors={},
            edges=[],
        )

    emb_array = np.asarray(embeddings, dtype=np.float32)
    if emb_array.ndim != 2 or emb_array.shape[0] != n_items:
        raise ValueError("embeddings must have shape (len(chunk_ids), dim).")

    k = choose_cluster_count(n_items) if n_clusters is None else max(1, min(n_clusters, n_items))

    if k == 1:
        labels = [0] * n_items
    else:
        if _HAS_SKLEARN:
            kmeans = KMeans(n_clusters=k, random_state=42, n_init="auto")
            raw_labels = kmeans.fit_predict(emb_array)
        else:
            raw_labels = _numpy_kmeans(emb_array, k)
        unique_ids = sorted(set(int(x) for x in raw_labels))
        remap = {old: new for new, old in enumerate(unique_ids)}
        labels = [remap[int(x)] for x in raw_labels]
        k = len(unique_ids)

    coords = project_to_3d(emb_array, prefer_umap=prefer_umap)
    keywords_by_cluster = extract_cluster_keywords(texts, labels, k, top_k=3)
    neighbors, edges = compute_nearest_neighbors(chunk_ids, emb_array, k=3)

    clusters: list[ClusterInfo] = []
    labels_arr = np.asarray(labels)
    for cid in range(k):
        mask = labels_arr == cid
        pts = coords[mask]
        center_vec = pts.mean(axis=0) if len(pts) > 0 else np.zeros(3, dtype=np.float32)
        kws = keywords_by_cluster.get(cid, [f"topic-{cid + 1}"])
        clusters.append(
            ClusterInfo(
                cluster_id=cid,
                label=", ".join(kws),
                keywords=kws,
                color=CLUSTER_COLORS[cid % len(CLUSTER_COLORS)],
                center=(float(center_vec[0]), float(center_vec[1]), float(center_vec[2])),
                chunk_count=int(mask.sum()),
            )
        )

    return ClusteringResult(
        labels=labels,
        coords=coords,
        clusters=clusters,
        neighbors=neighbors,
        edges=edges,
    )
