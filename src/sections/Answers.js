import { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { ANSWERS } from '../content';
import { askAgent } from '../lib/agent';

const highlight = (text) =>
  text.split('==').map((part, i) => (i % 2 ? <mark key={part}>{part}</mark> : part));

export default function Answers({ agentReady }) {
  const [current, setCurrent] = useState(0);
  const [question, setQuestion] = useState('');
  const { answer, sources } = ANSWERS[current];

  const ask = (event) => {
    event.preventDefault();
    const text = question.trim();
    if (text && askAgent(text)) setQuestion('');
  };

  return (
    <div className="answers">
      <h2 className="answers-title">Quick answers</h2>
      <div className="questions">
        {ANSWERS.map((item, i) => (
          <button key={item.question} type="button" className="question"
            aria-pressed={i === current} onClick={() => setCurrent(i)}>
            {item.question}
          </button>
        ))}
      </div>

      <div className="answer" aria-live="polite">
        <p key={current}>{highlight(answer)}</p>
        <p className="sources">
          Source{sources.length > 1 ? 's' : ''}:{' '}
          {sources.map((source, i) => (
            <span key={source.href}>
              {i > 0 && ', '}
              <a href={source.href}>{source.label}</a>
            </span>
          ))}
        </p>
      </div>

      {agentReady ? (
        <form className="ask" onSubmit={ask}>
          <label htmlFor="ask-input">Ask my AI agent something else</label>
          <div className="ask-row">
            <input id="ask-input" value={question} maxLength={500} autoComplete="off"
              onChange={(e) => setQuestion(e.target.value)} placeholder="Which databases do you use?" />
            <button type="submit" className="button button-square" aria-label="Ask" disabled={!question.trim()}>
              <FiArrowRight />
            </button>
          </div>
        </form>
      ) : (
        <p className="ask-fallback">
          Something else? <a href="#contact">Send me a message</a>.
        </p>
      )}
    </div>
  );
}
