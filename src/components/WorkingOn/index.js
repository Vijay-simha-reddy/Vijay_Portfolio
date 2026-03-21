import './index.css';

const TIMELINE_ITEMS = [
  {
    id: 1,
    status: 'active',
    phase: 'Phase 01',
    title: 'Scalable Backend Systems',
    desc: 'Deepening expertise in microservices architecture, message queues (Redis/BullMQ), and API gateway patterns for high-traffic production environments.',
    tags: ['Node.js', 'Redis', 'Docker', 'REST'],
  },
  {
    id: 2,
    status: 'active',
    phase: 'Phase 02',
    title: 'System Design Mastery',
    desc: 'Studying distributed systems concepts: CAP theorem, database sharding, caching strategies, and designing for horizontal scalability and fault tolerance.',
    tags: ['Distributed Systems', 'PostgreSQL', 'Caching'],
  },
  {
    id: 3,
    status: 'upcoming',
    phase: 'Phase 03',
    title: 'Advanced AI Integrations',
    desc: 'Exploring multi-agent orchestration with LangGraph, fine-tuning open-source LLMs, and building production-grade AI pipelines with observability and evaluation.',
    tags: ['LangGraph', 'Fine-tuning', 'LLMOps', 'Python'],
  },
];

const WorkingOn = () => (
  <div className="working-container">
    <div className="working-header reveal">
      <span className="working-badge">Currently Working On</span>
      <h1 className="working-heading">
        What I'm <span className="working-highlight">Building Next</span>
      </h1>
      <p className="working-subtitle">
        The skills and systems I'm actively investing time in
      </p>
    </div>

    <div className="timeline">
      {TIMELINE_ITEMS.map((item, i) => (
        <div
          key={item.id}
          className={`timeline-item reveal ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
          style={{ transitionDelay: `${i * 0.15}s` }}
        >
          <div className="timeline-dot-wrapper">
            <div className={`timeline-dot ${item.status === 'active' ? 'dot-active' : 'dot-upcoming'}`} />
          </div>
          <div className={`timeline-card ${item.status === 'active' ? 'card-active' : ''}`}>
            <div className="timeline-card-header">
              <span className="timeline-phase">{item.phase}</span>
              <span className={`timeline-status-badge ${item.status}`}>
                {item.status === 'active' ? 'In Progress' : 'Upcoming'}
              </span>
            </div>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-desc">{item.desc}</p>
            <div className="timeline-tags">
              {item.tags.map(tag => (
                <span key={tag} className="timeline-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default WorkingOn;
