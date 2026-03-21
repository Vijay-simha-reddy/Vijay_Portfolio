import React, { useState } from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import NxtWatch from '../../Images/NxtWatch.png';
import Ecommerce from '../../Images/Ecommerce.png';
import PasswordImg from '../../Images/PasswordImg.png';
import './index.css';

const projectList = [
  {
    id: 1,
    projectImg: Ecommerce,
    projectName: 'Nxt Trendz',
    tagline: 'E-Commerce Platform',
    projectLink: 'https://vijay7nxttrendz.ccbp.tech/',
    githubLink: '#',
    technologies: ['React JS', 'REST API', 'JWT Auth', 'Bootstrap'],
    projectInfo: 'Full-featured e-commerce platform inspired by Amazon and Flipkart. Includes authentication, product filtering, cart management, and order flow.',
    credential: "rahul / rahul@2021",
  },
  {
    id: 2,
    projectImg: NxtWatch,
    projectName: 'Nxt Watch',
    tagline: 'Video Streaming App',
    projectLink: 'https://nxtwatch7vijay.ccbp.tech/login',
    githubLink: '#',
    technologies: ['React JS', 'REST API', 'Context API', 'Routing'],
    projectInfo: 'YouTube alternative with category-based browsing (Trending, Gaming), saved videos list, and customizable dark/light theme.',
    credential: "rahul / rahul@2021",
  },
  {
    id: 3,
    projectImg: PasswordImg,
    projectName: 'Password Manager',
    tagline: 'Secure Vault App',
    projectLink: 'https://password-manager-app-one.vercel.app/',
    githubLink: '#',
    technologies: ['React JS', 'Node.js', 'MongoDB', 'bcrypt', 'JWT'],
    projectInfo: 'Secure full-stack password manager with encrypted storage, user auth, and organized vault management. Built with MERN stack.',
    credential: "Sign Up & Login",
  },
  {
    id: 4,
    projectImg: null,
    projectName: 'AI RAG Chatbot',
    tagline: 'LangChain + OpenAI',
    projectLink: '#',
    githubLink: '#',
    technologies: ['Python', 'LangChain', 'OpenAI API', 'Pinecone', 'FastAPI'],
    projectInfo: 'Intelligent chatbot using Retrieval-Augmented Generation. Ingests custom documents, builds vector embeddings, and answers queries with cited context.',
    credential: null,
  },
];

const ProjectCard = ({ project }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="project-card-top-bar" />

      {project.projectImg ? (
        <div
          className={`project-bg-image ${hovered ? 'dimmed' : ''}`}
          style={{ backgroundImage: `url(${project.projectImg})` }}
        />
      ) : (
        <div className={`project-bg-placeholder ${hovered ? 'dimmed' : ''}`}>
          <span className="placeholder-icon">◈</span>
        </div>
      )}

      <div className={`project-overlay ${hovered ? 'visible' : ''}`}>
        <div className="project-overlay-content">
          <span className="project-tagline">{project.tagline}</span>
          <h3 className="project-name">{project.projectName}</h3>
          <p className="project-desc">{project.projectInfo}</p>
          {project.credential && (
            <p className="project-cred">{project.credential}</p>
          )}
          <div className="project-tech-list">
            {project.technologies.map(t => (
              <span key={t} className="proj-tech-pill">{t}</span>
            ))}
          </div>
          <div className="project-links">
            {project.projectLink !== '#' && (
              <a href={project.projectLink} target="_blank" rel="noreferrer" className="proj-link-btn">
                <FiExternalLink /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-card-footer">
        <h3 className="card-footer-name">{project.projectName}</h3>
        <span className="card-footer-tag">{project.tagline}</span>
      </div>
    </div>
  );
};

const ProjectsPage = () => (
  <div className="projects-container">
    <div className="projects-header reveal">
      <h1 className="project-heading">
        My <span className="project-highlight">Projects</span>
      </h1>
      <p className="projects-subtitle">A selection of things I've built</p>
    </div>
    <div className="project-list-items">
      {projectList.map((project, i) => (
        <div key={project.id} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  </div>
);

export default ProjectsPage;
