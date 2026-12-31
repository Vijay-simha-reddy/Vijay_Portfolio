import { CERTIFICATES, EDUCATION, EXPERIENCE, SKILLS } from '../content';

const Entry = ({ title, place, dates, points }) => (
  <li className="entry">
    <p className="muted entry-dates">{dates}</p>
    <div>
      <h4>{title}</h4>
      <p>{place}</p>
      {points && (
        <ul className="points">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
    </div>
  </li>
);

export default function Background() {
  return (
    <section className="background" id="background">
      <div className="wrap section">
        <h2>Background</h2>
        <div className="background-grid">
          <div>
            <h3>Experience</h3>
            <ul className="entries">{EXPERIENCE.map((item) => <Entry key={item.title} {...item} />)}</ul>
            <h3>Education</h3>
            <ul className="entries">{EDUCATION.map((item) => <Entry key={item.title} {...item} />)}</ul>
          </div>
          <div>
            <h3>Skills</h3>
            <dl className="skills">
              {SKILLS.map((skill) => (
                <div key={skill.group}>
                  <dt>{skill.group}</dt>
                  <dd>{skill.items}</dd>
                </div>
              ))}
            </dl>
            <h3>Certificates</h3>
            <ul className="certificates">
              {CERTIFICATES.map((item) => (
                <li key={item.file}>
                  <a href={item.file} target="_blank" rel="noreferrer">{item.name}</a>
                  <span className="muted">{item.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
