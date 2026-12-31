import { PERSON } from '../content';
import Answers from './Answers';

export default function Hero({ agentReady }) {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <h1>
          I build{' '}
          <a className="claim" href="#projects">web apps</a> and the{' '}
          <a className="claim" href="#nexora">AI agents</a> inside them.
        </h1>
        <p className="lead">
          I’m Vijay, a full-stack developer in Hyderabad. I work on chatbots and RAG at InnoWorks,
          and I built Nexora, a platform for making AI agents.
        </p>
        <div className="actions">
          <a className="button" href="#nexora">See Nexora</a>
          <a className="text-link" href={`mailto:${PERSON.email}`}>Email me</a>
        </div>
      </div>
      <Answers agentReady={agentReady} />
    </section>
  );
}
