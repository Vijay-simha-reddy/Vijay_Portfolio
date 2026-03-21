import './index.css';

const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    icon: '⬡',
    title: 'Frontend',
    color: '#6366F1',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    icon: '⚙',
    title: 'Backend',
    color: '#22d3a5',
    skills: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'JWT Auth', 'bcrypt'],
  },
  {
    id: 'database',
    icon: '⬡',
    title: 'Database & Auth',
    color: '#f59e0b',
    skills: ['MongoDB', 'SQLite', 'Firebase', 'Mongoose', 'SQL', 'Local Storage'],
  },
  {
    id: 'ai',
    icon: '◈',
    title: 'AI & Tools',
    color: '#ec4899',
    skills: ['LangChain', 'OpenAI API', 'RAG Systems', 'Pinecone', 'Git', 'Postman'],
  },
];

const SkillsPage = () => (
  <div className="skills-container">
    <div className="skills-header reveal">
      <h1 className="skills-heading">
        My <span className="skill-highlight">Skills</span>
      </h1>
      <p className="skills-subtitle">
        Technologies I use to build intelligent, scalable applications
      </p>
    </div>

    <div className="skill-categories-grid">
      {SKILL_CATEGORIES.map((cat, i) => (
        <div
          key={cat.id}
          className="skill-category-card reveal"
          style={{ '--cat-color': cat.color, animationDelay: `${i * 0.1}s` }}
        >
          <div className="category-header">
            <span className="category-icon" style={{ color: cat.color }}>{cat.icon}</span>
            <h3 className="category-title">{cat.title}</h3>
          </div>
          <div className="skill-pills">
            {cat.skills.map(skill => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
          <div className="card-glow-bar" style={{ background: cat.color }} />
        </div>
      ))}
    </div>
  </div>
);

export default SkillsPage;
