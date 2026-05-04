# from langchain_community.vectorstores import FAISS
# from langchain_ollama import OllamaEmbeddings, OllamaLLM

# # Load embeddings
# embeddings = OllamaEmbeddings(model="nomic-embed-text")

# # Load saved vectorstore
# vectorstore = FAISS.load_local(
#     "vectorstore",
#     embeddings,
#     allow_dangerous_deserialization=True
# )

# # Create retriever
# retriever = vectorstore.as_retriever()

# # Load LLM
# llm = OllamaLLM(model="llama3.2:3b")


# def ask_question(query):

#     # Retrieve relevant chunks
#     docs = retriever.invoke(query)

#     context = "\n\n".join([doc.page_content for doc in docs])

#     prompt = f"""
# You are a pregnancy healthcare assistant.
# Answer based only on the provided context.
# If unsure, say consult a doctor.

# Context:
# {context}

# Question:
# {query}
# """

#     response = llm.invoke(prompt)

#     return response
