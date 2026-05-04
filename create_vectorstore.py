import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_ollama import OllamaEmbeddings

data_folder = "../data"
all_text = ""

# Read all txt files in data folder
for file in os.listdir(data_folder):
    if file.endswith(".txt"):
        file_path = os.path.join(data_folder, file)

        with open(file_path, "r", encoding="utf-8") as f:
            all_text += f.read() + "\n"

# Split text into chunks
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=800,
    chunk_overlap=100
)

chunks = text_splitter.split_text(all_text)
print("Chunks:", len(chunks))

# Create embeddings using Ollama
embeddings = OllamaEmbeddings(model="nomic-embed-text")

# Create FAISS vector store
vectorstore = FAISS.from_texts(chunks, embeddings)

# Save vector store locally
vectorstore.save_local("vectorstore")

print("Vector store created successfully!")