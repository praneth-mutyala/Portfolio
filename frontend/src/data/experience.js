// Roles in reverse-chronological order. endDate null renders as "Present".
//
// summary     one line on the role's scope
// highlights  featured work as problem → contribution → approach.
//             Content comes from the résumé or owner-provided descriptions; nothing is invented.
//             null means the evidence is missing; the UI hides null fields in production.
// tools       short list for a single quiet "tools" line
//
// Confidentiality: keep descriptions at the level already on the résumé — no client data,
// internal system names or figures that haven't been cleared for public use.

export const experience = [
  {
    title: 'Generative AI Engineer',
    company: 'Northern Trust',
    location: 'Remote',
    startDate: 'Sep 2025',
    endDate: null,
    summary: 'Production generative AI for fraud detection, credit risk and compliance in banking.',
    highlights: [
      {
        title: 'AI agents for fraud and compliance document workflows',
        // TODO(content): confirm the problem in your words (draft restates the résumé context).
        problem: 'Fraud and compliance operations depend on analysing documents within regulated workflows.',
        contribution:
          'Developed semi-autonomous AI agents for intelligent document analysis and workflow automation within fraud and compliance operations.',
        approach:
          'Python and FastAPI services on Cloud Run and Vertex AI, with real-time inference through Pub/Sub, Dataflow and Vertex AI Endpoints supporting agentic task orchestration.',
        stack: ['Vertex AI', 'FastAPI', 'Cloud Run', 'Pub/Sub', 'Dataflow'],
      },
      {
        title: 'Retrieval over underwriting, compliance and policy documents',
        // TODO(content): confirm the problem in your words.
        problem: 'Teams needed to search across underwriting, compliance and policy documents.',
        contribution:
          'Built Retrieval-Augmented Generation (RAG) solutions to enable intelligent search across underwriting, compliance and policy documents.',
        approach:
          'Vertex AI embeddings for retrieval, with prompt libraries for summarization, question answering and knowledge retrieval.',
        stack: ['Vertex AI', 'RAG', 'Embeddings'],
      },
    ],
    tools: ['Vertex AI', 'FastAPI', 'Docker', 'Cloud Run', 'PySpark', 'BigQuery', 'Neo4j'],
  },
  {
    title: 'AI/ML Engineer',
    company: 'Humana',
    location: 'Remote',
    startDate: 'May 2024',
    endDate: 'Aug 2025',
    summary: 'Retrieval and agentic AI for clinical decision support, deployed under HIPAA.',
    highlights: [
      {
        title: 'Clinical knowledge retrieval with hybrid RAG',
        // TODO(content): confirm the problem in your words.
        problem: 'Clinicians needed contextual access to medical guidelines and historical patient information.',
        contribution:
          'Developed hybrid RAG applications giving clinicians contextual access to medical guidelines and historical patient information.',
        approach:
          'Azure OpenAI with LlamaIndex and FAISS retrieval, served through FastAPI on Azure Kubernetes Service, tracked in MLflow and monitored with LangSmith, Prometheus and Grafana under HIPAA-compliant practices.',
        stack: ['Azure OpenAI', 'LlamaIndex', 'FAISS', 'AKS', 'LangSmith'],
      },
      {
        title: 'Agentic workflows for clinical decision support',
        // TODO(content): confirm the problem in your words.
        problem: 'Clinical decision support and data extraction required multi-step reasoning across enterprise systems.',
        contribution:
          'Designed agentic AI workflows for document analysis, clinical decision support and data extraction, and integrated Model Context Protocol (MCP) to connect agents with enterprise services and retrieval systems.',
        approach:
          'LangGraph and LangChain for multi-step orchestration; BioBERT, Hugging Face Transformers and spaCy pipelines to extract clinical entities from physician notes.',
        stack: ['LangGraph', 'LangChain', 'MCP', 'BioBERT', 'spaCy'],
      },
    ],
    tools: ['Azure OpenAI', 'LlamaIndex', 'LangGraph', 'MCP', 'FastAPI', 'AKS', 'MLflow'],
  },
  {
    title: 'Python Developer / Junior ML Engineer',
    company: 'Birlasoft',
    location: 'Hyderabad',
    startDate: 'Apr 2021',
    endDate: 'Jul 2023',
    summary: 'Python development, data processing, and machine learning for banking customer analytics.',
    highlights: [
      {
        title: 'Banking Customer Analytics and Churn Prediction',
        problem:
          'Banking teams needed to identify customers at risk of leaving the bank by analyzing historical transactions, account activity, and product usage patterns.',
        contribution:
          'Developed reusable Python and SQL data processing modules, prepared customer-level datasets, engineered behavioral features, and contributed to the development and evaluation of customer churn prediction models.',
        approach:
          'Used Python, Pandas, and SQL for data preparation and feature engineering, PySpark for processing large transactional datasets, and scikit-learn with Logistic Regression and Random Forest for churn prediction and model evaluation.',
        stack: ['Python', 'SQL', 'Pandas', 'NumPy', 'PySpark', 'scikit-learn'],
      },
    ],
    tools: ['Python', 'SQL', 'Pandas', 'NumPy', 'PySpark', 'scikit-learn'],
  },
]
