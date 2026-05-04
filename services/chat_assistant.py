# import faiss
# import pickle
# import ollama
# import numpy as np
# from typing import List, Dict, Any

# _INDEX = None
# _DOCSTORE = None
# _INDEX_TO_DOCSTORE_ID = None


# def _load_resources():
#     global _INDEX, _DOCSTORE, _INDEX_TO_DOCSTORE_ID

#     if _INDEX is None or _DOCSTORE is None or _INDEX_TO_DOCSTORE_ID is None:
#         _INDEX = faiss.read_index("../vectorstore/index.faiss")

#         with open("../vectorstore/index.pkl", "rb") as f:
#             _DOCSTORE, _INDEX_TO_DOCSTORE_ID = pickle.load(f)

#     return _INDEX, _DOCSTORE, _INDEX_TO_DOCSTORE_ID


# def search_query(query: str, k: int = 5, threshold: float = 460.0) -> str:
#     index, docstore, index_to_docstore_id = _load_resources()

#     # embedding
#     query_embedding = ollama.embeddings(
#         model="nomic-embed-text",
#         prompt=query
#     )["embedding"]

#     distances, indices = index.search(
#         np.array([query_embedding], dtype=np.float32),
#         k=k
#     )

#     # check relevance (best match)
#     best_score = distances[0][0]

#     if best_score > threshold:
#         return "Sorry, I only can response preganancy related questions."  # non-related query

#     # collect top results (ranked)
#     results: List[Dict[str, Any]] = []

#     for rank, idx in enumerate(indices[0]):
#         doc_id = index_to_docstore_id[idx]
#         document = docstore.search(doc_id)

#         results.append({
#             "text": document.page_content,
#             "score": float(distances[0][rank])
#         })

#     # sort best to worst (just in case)
#     results.sort(key=lambda x: x["score"])

#     # return only top 3 best chunks (important for LLM quality)
#     top_results = [r["text"] for r in results[:1]]

#     return top_results[0]
import faiss
import pickle
import ollama
import numpy as np
from typing import List, Dict, Any

_INDEX = None
_DOCSTORE = None
_INDEX_TO_DOCSTORE_ID = None


def _load_resources():
    global _INDEX, _DOCSTORE, _INDEX_TO_DOCSTORE_ID

    if _INDEX is None or _DOCSTORE is None or _INDEX_TO_DOCSTORE_ID is None:
        _INDEX = faiss.read_index("../vectorstore/index.faiss")

        with open("../vectorstore/index.pkl", "rb") as f:
            _DOCSTORE, _INDEX_TO_DOCSTORE_ID = pickle.load(f)

    return _INDEX, _DOCSTORE, _INDEX_TO_DOCSTORE_ID


def search_query(query: str, k: int = 5, threshold: float = 460.0) -> str:
    index, docstore, index_to_docstore_id = _load_resources()

    # Create query embedding
    query_embedding = ollama.embeddings(
        model="nomic-embed-text",
        prompt=query
    )["embedding"]

    distances, indices = index.search(
        np.array([query_embedding], dtype=np.float32),
        k=k
    )

    best_score = distances[0][0]

    if best_score > threshold:
        return "Sorry, I can only respond to pregnancy-related questions."

    results: List[Dict[str, Any]] = []

    for rank, idx in enumerate(indices[0]):
        if idx == -1:
            continue

        doc_id = index_to_docstore_id[idx]
        document = docstore.search(doc_id)

        results.append({
            "text": document.page_content,
            "score": float(distances[0][rank])
        })

    results.sort(key=lambda x: x["score"])

    # Use top 3 chunks as context, not only 1
    context = "\n\n".join([r["text"] for r in results[:3]])

    prompt = f"""
You are a helpful pregnancy healthcare assistant.

Answer the user's question using the provided context.
Do not copy the context word-for-word.
Do not start in the middle of a sentence.
Give a clear, complete, friendly answer.

If the context does not contain enough information, say:
"I don't have enough information from the provided context. Please consult a doctor."

Always remind the user to consult a healthcare professional for personal medical advice.

Context:
{context}

User question:
{query}

Final answer:
"""

    response = ollama.chat(
        model="llama3.2:3b",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response["message"]["content"]