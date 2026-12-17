from .retriever import GuidanceRetriever
from .assistant import generate_guidance

_retriever = None


def get_guidance(redacted_text: str, indicators: list[dict]) -> dict | None:
    global _retriever

    try:
        if _retriever is None:
            _retriever = GuidanceRetriever()

        query = (
            "Suspicious links, phishing websites, payment traps "
            "and UPI scams.\n"
            f"Message: {redacted_text}\n"
            f"Indicators: {indicators}"
        )

        documents = _retriever.retrieve(query, top_k=3)

        if not documents:
            return None

        context = {
            "message": redacted_text,
            "indicators": indicators
        }

        result = generate_guidance(context, documents)

        return {
            "explanation": result.get("explanation", ""),
            "actions": result.get("actions", []),
            "sources": result.get("sources", [])
        }

    except Exception as exc:
        print(f"RAG guidance error: {exc}")
        return None
