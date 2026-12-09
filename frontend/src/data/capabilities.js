// Text-only capabilities for the redesigned page. Every item appears on the résumé or in
// experience.js; ordered by relevance to GenAI / AI Engineer roles.

export const capabilities = [
  {
    id: 'llm-retrieval',
    label: 'LLM applications & retrieval',
    items: ['RAG and hybrid RAG', 'LlamaIndex', 'Embedding models', 'FAISS', 'Pinecone', 'Azure OpenAI', 'Vertex AI', 'Prompt and structured-output design'],
  },
  {
    id: 'agents',
    label: 'Agentic systems',
    items: ['LangGraph', 'LangChain', 'Model Context Protocol (MCP)', 'Multi-step workflow orchestration'],
  },
  {
    id: 'production',
    label: 'Production & LLMOps',
    items: ['FastAPI', 'Docker', 'Cloud Run', 'Azure Kubernetes Service', 'MLflow', 'CI/CD', 'LangSmith', 'Prometheus', 'Grafana'],
  },
  {
    id: 'ml-data',
    label: 'ML & data',
    items: ['PyTorch', 'Hugging Face Transformers', 'BioBERT', 'spaCy', 'Scikit-learn', 'XGBoost', 'PySpark', 'BigQuery', 'Databricks', 'Airflow'],
  },
]

export const platforms = {
  clouds: ['Google Cloud', 'Microsoft Azure', 'AWS'],
  languages: ['Python', 'SQL', 'TypeScript', 'Java', 'R'],
}
