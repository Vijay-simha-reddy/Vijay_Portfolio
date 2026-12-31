import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { PERSON } from '../content';

// These EmailJS ids are meant to be public.
const EMAILJS = { service: 'service_tl9nda9', template: 'template_hgac9zs', key: 'IlWrnwV--MtSoAABs' };
const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, {
        from_name: form.name,
        from_email: form.email,
        from_subject: form.subject,
        message: form.message,
        to_name: PERSON.name,
      }, EMAILJS.key);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className="wrap section contact" id="contact">
      <div>
        <h2>Have a role or a project in mind?</h2>
        <p className="lead">Tell me what you need and when you need it.</p>
        <ul className="contact-list">
          <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
          <li><a href={`tel:${PERSON.phone.replace(/\s/g, '')}`}>{PERSON.phone}</a></li>
          <li><a href={PERSON.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={PERSON.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
      </div>

      {status === 'sent' ? (
        <div className="sent" role="status">
          <h3>Message sent</h3>
          <p>Thanks. I’ll reply to the email address you gave.</p>
          <button type="button" className="text-link" onClick={() => setStatus('idle')}>Send another message</button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submit}>
          <label>Name
            <input name="name" autoComplete="name" required value={form.name} onChange={update} />
          </label>
          <label>Email
            <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
          </label>
          <label className="full">Subject
            <input name="subject" required value={form.subject} onChange={update} />
          </label>
          <label className="full">Message
            <textarea name="message" rows="6" required value={form.message} onChange={update} />
          </label>
          {status === 'failed' && (
            <p className="form-error full" role="alert">
              Your message wasn’t sent. Try again, or email <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>.
            </p>
          )}
          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </section>
  );
}
