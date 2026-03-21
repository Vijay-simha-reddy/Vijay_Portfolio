import './index.css';

const AI_CARDS = [
  {
    id: 'rag',
    icon: '◈',
    title: 'RAG Architecture',
    color: '#6366F1',
    desc: 'Design and implement Retrieval-Augmented Generation pipelines. Ingest custom documents, build vector stores with Pinecone or FAISS, and serve context-aware answers via LangChain.',
    tags: ['LangChain', 'Pinecone', 'FAISS', 'OpenAI'],
  },
  {
    id: 'api',
    icon: '⬡',
    title: 'AI API Integration',
    color: '#22d3a5',
    desc: 'Integrate OpenAI, Anthropic, and Hugging Face APIs into full stack applications. Build prompt templates, streaming responses, and structured output parsers for production use.',
    tags: ['OpenAI API', 'Anthropic', 'Hugging Face', 'FastAPI'],
  },
  {
    id: 'chatbot',
    icon: '◉',
    title: 'Chatbot Workflows',
    color: '#f59e0b',
    desc: 'Architect multi-turn conversational agents with memory, tool use, and fallback logic. Deploy chatbots with React frontends backed by Node.js or Python microservices.',
    tags: ['React', 'Node.js', 'Python', 'WebSockets'],
  },
];

const AIExpertise = () => (
  <div className="ai-container">
    <div className="ai-header reveal">
      <span className="ai-label-badge">AI Expertise</span>
      <h1 className="ai-heading">
        Building with <span className="ai-highlight">Artificial Intelligence</span>
      </h1>
      <p className="ai-subtitle">
        Specializing in AI-native application development — from RAG systems to production chatbots
      </p>
    </div>

    <div className="ai-cards-grid">
      {AI_CARDS.map((card, i) => (
        <div
          key={card.id}
          className="ai-card reveal"
          style={{ '--ai-color': card.color, transitionDelay: `${i * 0.12}s` }}
        >
          <div className="ai-card-top-bar" />
          <div className="ai-card-icon" style={{ color: card.color }}>{card.icon}</div>
          <h3 className="ai-card-title">{card.title}</h3>
          <p className="ai-card-desc">{card.desc}</p>
          <div className="ai-card-tags">
            {card.tags.map(tag => (
              <span key={tag} className="ai-tag">{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AIExpertise;
