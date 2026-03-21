/*
 * =============================================
 * EMAILJS SETUP INSTRUCTIONS
 * =============================================
 * 1. Create a free account at https://www.emailjs.com
 * 2. Add an Email Service (Gmail / Outlook / etc.)
 *    → Copy the Service ID into serviceId below
 * 3. Create an Email Template with variables:
 *    {{from_name}}, {{from_email}}, {{from_subject}}, {{message}}, {{to_name}}
 *    → Copy the Template ID into templateId below
 * 4. Go to Account > API Keys → copy Public Key into publicKey below
 *
 * Replace the placeholder strings below with your actual keys:
 *   serviceId  = "service_XXXXXXX"
 *   templateId = "template_XXXXXXX"
 *   publicKey  = "YOUR_PUBLIC_KEY"
 * =============================================
 */

import { MdOutlineEmail, MdLocationOn } from 'react-icons/md';
import { FiPhoneCall, FiLinkedin, FiGithub } from 'react-icons/fi';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import './index.css';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentMsg, setSentMsg] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendAgain = () => setSentMsg(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !subject || !email || !message) {
      setErrorMsg('Please fill in all fields.');
      setErrorStatus(true);
      return;
    }

    // Replace with your EmailJS credentials
    const serviceId = 'service_tl9nda9';
    const templateId = 'template_hgac9zs';
    const publicKey = 'IlWrnwV--MtSoAABs';

    const templateParams = {
      from_name: name,
      from_subject: subject,
      from_email: email,
      message: message,
      to_name: 'Vijay Simha Reddy',
    };

    setLoading(true);
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setName('');
        setSubject('');
        setEmail('');
        setMessage('');
        setSentMsg(true);
        setErrorStatus(false);
        setLoading(false);
      })
      .catch((err) => {
        setErrorMsg('Failed to send message. Please try again.');
        setErrorStatus(true);
        setLoading(false);
      });
  };

  return (
    <div className="contact-container">
      <div className="contact-header reveal">
        <h1 className="contact-heading">
          Contact <span className="highlight-heading">Me</span>
        </h1>
        <p className="contact-subtitle">Got a project in mind? Let's build something great together.</p>
      </div>

      <div className="section-two">
        {/* Left info panel */}
        <div className="work-info reveal-left">
          <h2 className="work-together-heading">Let's Work Together</h2>
          <p className="work">
            I'm passionate about leveraging AI and full stack skills to create digital experiences that make an impact. Whether it's a web app, chatbot, or RAG system — let's bring your idea to life.
          </p>

          <div className="contact-details">
            <a href="mailto:vijaysimha1007@gmail.com" className="contact-detail-item">
              <span className="contact-detail-icon"><MdOutlineEmail /></span>
              vijaysimha1007@gmail.com
            </a>
            <div className="contact-detail-item">
              <span className="contact-detail-icon"><FiPhoneCall /></span>
              +91 8184970731
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-icon"><MdLocationOn /></span>
              India
            </div>
          </div>

          <div className="social-links-row">
            <a
              href="https://www.linkedin.com/in/vijay-simha-reddy007/"
              target="_blank"
              rel="noreferrer"
              className="social-link-btn"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/Vijay-simha-reddy/"
              target="_blank"
              rel="noreferrer"
              className="social-link-btn"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
          </div>
        </div>

        {/* Right form */}
        <div className="contact-info reveal-right">
          {sentMsg ? (
            <div className="success-msg-container">
              <img
                src="https://res.cloudinary.com/dx10xo1p6/image/upload/v1710974868/success-removebg-preview_kdbrkh.png"
                alt="Success"
                className="success-img"
              />
              <p className="success-para">Message Sent Successfully!</p>
              <button type="button" className="btn-send-again" onClick={handleSendAgain}>
                Send Another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="input-section-1"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="input-section-1"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="input-section-1"
                  placeholder="Project inquiry..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="input-section-1 textarea"
                  placeholder="Tell me about your project..."
                  rows="5"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              {errorStatus && <p className="error-msg">{errorMsg}</p>}
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
