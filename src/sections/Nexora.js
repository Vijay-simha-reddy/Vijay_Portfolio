import { useRef, useState } from 'react';
import { FiArrowUpRight, FiPlay } from 'react-icons/fi';
import { NEXORA } from '../content';
import { askAgent } from '../lib/agent';

export default function Nexora({ agentReady }) {
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    video.current.play();
    video.current.focus();
  };

  return (
    <section className="nexora" id="nexora">
      <div className="wrap">
        <div className="nexora-head">
          <h2>Nexora lets a business build its own AI agent</h2>
          <p>
            Upload your documents, pick a model, test the replies, then add the agent to your website.
            I designed and built it as my own project.
          </p>
        </div>

        <div className="film">
          <video ref={video} src={NEXORA.film} poster={NEXORA.poster} preload="none"
            controls={started} playsInline tabIndex={started ? 0 : -1}
            aria-label="Nexora product film, with demo data" />
          {!started && (
            <button type="button" className="film-play" onClick={play}>
              <FiPlay aria-hidden="true" /> Play the film, 1:33
            </button>
          )}
        </div>

        <dl className="facts">
          {NEXORA.facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="nexora-foot">
          <p>Built with {NEXORA.stack}.</p>
          <div className="actions">
            <a className="button" href={NEXORA.url} target="_blank" rel="noreferrer">
              Open Nexora <FiArrowUpRight aria-hidden="true" />
            </a>
            {agentReady && (
              <button type="button" className="text-link" onClick={() => askAgent()}>
                Chat with a Nexora agent
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
