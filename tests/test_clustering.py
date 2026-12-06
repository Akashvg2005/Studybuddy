"""Unit tests for KMeans clustering, 3D projection shapes, TF-IDF labels, and edges."""

import numpy as np

from app.cluster import cluster_and_project


def test_clustering_output_shape_umap_and_neighbors():
    rng = np.random.default_rng(7)
    # Two clear topic clusters in 16-dim embedding space (8 chunks total -> UMAP path)
    cluster_a = rng.normal(loc=1.0, scale=0.1, size=(4, 16))
    cluster_b = rng.normal(loc=-1.0, scale=0.1, size=(4, 16))
    embeddings = np.vstack([cluster_a, cluster_b])

    chunk_ids = [f"c{i}" for i in range(8)]
    texts = [
        "neural networks backpropagation gradient descent",
        "neural activation function relu transformer",
        "gradient clipping optimizer adam neural",
        "transformer attention weights backpropagation",
        "mitochondria cellular respiration atp synthase",
        "chloroplast photosynthesis light reactions atp",
        "cellular metabolism glycolysis krebs mitochondria",
        "photosynthesis calvin cycle chloroplast enzymes",
    ]

    result = cluster_and_project(chunk_ids, texts, embeddings, n_clusters=2)

    assert len(result.labels) == 8
    assert set(result.labels) == {0, 1}
    assert result.coords.shape == (8, 3)
    assert np.isfinite(result.coords).all()
    assert len(result.clusters) == 2

    for cluster in result.clusters:
        assert 1 <= len(cluster.keywords) <= 3
        assert cluster.label != ""
        assert cluster.chunk_count > 0

    for cid in chunk_ids:
        assert len(result.neighbors[cid]) == 3
        assert cid not in result.neighbors[cid]
    assert len(result.edges) > 0


def test_clustering_small_sample_pca_fallback_shapes():
    embeddings = np.array([[1.0, 0.0, 0.2, 0.4], [0.0, 1.0, 0.3, 0.1], [0.9, 0.1, 0.2, 0.5]])
    chunk_ids = ["a", "b", "c"]
    texts = ["alpha beta gamma", "delta epsilon zeta", "alpha beta theta"]

    result = cluster_and_project(chunk_ids, texts, embeddings)
    assert result.coords.shape == (3, 3)
    assert len(result.labels) == 3
    for cid in chunk_ids:
        assert len(result.neighbors[cid]) == 2


def test_clustering_single_and_empty_inputs():
    empty = cluster_and_project([], [], np.zeros((0, 8)))
    assert empty.coords.shape == (0, 3)
    assert empty.clusters == []
    assert empty.edges == []

    single = cluster_and_project(["only"], ["single quantum mechanics note"], np.ones((1, 8)))
    assert single.coords.shape == (1, 3)
    assert single.labels == [0]
    assert len(single.clusters) == 1
    assert single.neighbors["only"] == []
    assert single.edges == []
