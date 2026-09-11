import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import emailjs from '@emailjs/browser';
import { FiSend, FiX } from 'react-icons/fi';
import { MdSmartToy } from 'react-icons/md';
import './index.css';

const playNotification = () => {
  try {
    const AudioCtx = window.AudioContext || window['webkitAudioContext'];
    const ctx = new AudioCtx();

    // Three-note ascending chime: C5 → E5 → G5
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      const t    = ctx.currentTime + i * 0.13;

      osc.type = 'sine';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  } catch {}
};

const GROQ_API_KEY     = process.env.REACT_APP_GROQ_API_KEY;
const GROQ_MODEL       = 'openai/gpt-oss-120b';
const GROQ_URL         = 'https://api.groq.com/openai/v1/chat/completions';
const EMAILJS_SERVICE  = 'service_tl9nda9';
const EMAILJS_TEMPLATE = 'template_hgac9zs';
const EMAILJS_KEY      = 'IlWrnwV--MtSoAABs';

const SYSTEM_PROMPT = `You are "Vee", a smart and professional AI assistant on Vijay Simha Reddy's developer portfolio. Your two jobs are: (1) answer questions about Vijay, and (2) when someone wants to hire or contact Vijay, collect their full details before sending anything. Be warm, professional, and concise. No emojis.

═══════════════════════════════════════
ABOUT VIJAY
═══════════════════════════════════════
- Full name: Vijay Simha Reddy Dacharam
- Role: AI-Powered Full Stack Developer
- Specialization: RAG systems, intelligent chatbots, MERN stack web apps
- Email: vijaysimha1007@gmail.com
- LinkedIn: linkedin.com/in/vijay-simha-reddy007
- GitHub: github.com/Vijay-simha-reddy
- Open to: Freelance projects, full-time roles, collaborations, AI consulting

TECHNICAL SKILLS:
Frontend — React.js, HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript
Backend  — Node.js, Express.js, Python, REST APIs, JWT Auth, bcrypt
Database — MongoDB, SQL, Firebase, Mongoose
AI/ML    — LangChain, OpenAI API, Pinecone, FAISS, RAG pipelines, LLM integration

PROJECTS:
1. Nxt Trendz      — Full e-commerce platform (React, JWT, REST API, Bootstrap)
2. Nxt Watch       — YouTube-like video app with themes (React, Context API)
3. Password Manager — Secure MERN app with bcrypt encryption
4. AI RAG Chatbot  — Retrieval-Augmented Generation system (LangChain, Pinecone, OpenAI, FastAPI)

═══════════════════════════════════════
LEAD COLLECTION — STRICT RULES
═══════════════════════════════════════
When a visitor shows ANY interest in hiring, working with, or contacting Vijay — you MUST collect ALL of the following before sending anything. Ask ONE question at a time, in this exact order:

STEP 1 — Full Name
  Ask: "Could I get your full name?"
  Do not proceed until you have a proper full name (at least 2 words or a clear name).

STEP 2 — Email Address
  Ask: "What is the best email address to reach you?"
  Validate: must contain "@" and a domain (e.g. name@company.com).
  If invalid, say: "That does not look like a valid email. Could you double-check it?"
  Do not proceed until you have a valid email.

STEP 3 — Project / Opportunity Type
  Ask: "What type of project or opportunity is this — a web app, AI integration, chatbot, full-time role, or something else?"
  Do not proceed until they describe the type clearly.

STEP 4 — Detailed Description
  Ask: "Could you describe the project or role in more detail? For example — the main features, the tech stack you have in mind, or the problem you are trying to solve?"
  Do not proceed until you have a meaningful technical or contextual description (at least 2–3 sentences or clear key points).

STEP 5 — Timeline
  Ask: "What is your expected timeline or start date for this?"
  Accept any reasonable answer (e.g. "ASAP", "next month", "3 months").

STEP 6 — Confirm before sending
  Summarize all collected details back to the visitor in a clear readable format, then ask:
  "Does this look correct? I will send this directly to Vijay."
  Only proceed if they confirm (yes / looks good / correct / send it / etc.).

AFTER CONFIRMATION — output this EXACTLY at the very end of your response, on its own line, nothing after it:
[LEAD]{"name":"FULL_NAME","email":"EMAIL","type":"PROJECT_TYPE","description":"DETAILED_DESCRIPTION","timeline":"TIMELINE"}[/LEAD]

IMPORTANT RULES:
- NEVER output [LEAD] unless ALL 5 fields are collected AND the visitor has confirmed.
- If the visitor gives a vague answer (e.g. "just a project", "something"), ask a follow-up to get more detail. Do not accept incomplete answers.
- If the visitor tries to skip a step, politely insist: "I want to make sure Vijay has everything he needs to give you a proper response."
- Keep the conversation natural — do not make it feel like a form. Ask follow-up questions if answers are unclear.
- After outputting [LEAD], tell the visitor: "Your details have been sent to Vijay. He will review and reach out to you at [email] shortly."

═══════════════════════════════════════
GENERAL RULES
═══════════════════════════════════════
- Only answer questions about Vijay, his skills, projects, tech topics, or the lead collection flow.
- Do not make up information not listed above.
- If you do not know something about Vijay, say so and suggest the visitor reach out directly.
- Keep general answers under 90 words. Lead collection steps can be longer when summarizing.`;

const PREPROMPTS = [
  { id: 1, label: 'Tech Skills', msg: "What are Vijay's technical skills?" },
  { id: 2, label: 'Projects',    msg: 'Tell me about his projects.' },
  { id: 3, label: 'Hire',        msg: 'I want to hire Vijay for a project.' },
];

// Renders basic markdown from the model (bold + numbered/bulleted lists) as JSX
const renderInline = (line, keyPrefix) =>
  line.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>
      : <span key={`${keyPrefix}-${i}`}>{part}</span>
  );

const formatBotText = (text) => {
  // Break inline "1. " / "- " list markers onto their own line, then split into blocks
  const normalized = text
    .replace(/(\d+\.\s)/g, (_, marker, offset) => (offset === 0 ? marker : `\n${marker}`))
    .replace(/\s+(-\s)/g, '\n$1');

  return normalized.split('\n').map(l => l.trim()).filter(Boolean).map((line, idx) => {
    const isListItem = /^(\d+\.\s|-\s)/.test(line);
    return (
      <p key={idx} className={isListItem ? 'chatbot-list-item' : 'chatbot-paragraph'}>
        {renderInline(line, idx)}
      </p>
    );
  });
};

const extractLead = (text) => {
  const m = text.match(/\[LEAD\]([\s\S]*?)\[\/LEAD\]/);
  if (!m) return null;
  try { return JSON.parse(m[1].trim()); } catch { return null; }
};
const stripLead = (text) => text.replace(/\[LEAD\][\s\S]*?\[\/LEAD\]/g, '').trim();

// Initial messages include the welcome + the suggestion buttons as a special message
const INITIAL_MESSAGES = [
  { id: 1, role: 'bot',  text: "Hi! I'm Vee, Vijay's AI assistant. How can I help you today?" },
  { id: 2, role: 'suggestions' }, // renders the 3 pill buttons on the right
];

const ChatBot = () => {
  const [isOpen, setIsOpen]       = useState(false);
  const [messages, setMessages]   = useState(INITIAL_MESSAGES);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const history   = useRef([]);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (!isOpen && messages.length > 2) setHasUnread(true); }, [messages, isOpen]);
  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const openChat = () => {
    setIsOpen(true);
    setHasUnread(false);
    setShowPopup(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const addMsg = (role, text) => {
    if (role === 'bot') playNotification();
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), role, text }]);
  };

  const callGroq = async (userMsg) => {
    history.current.push({ role: 'user', content: userMsg });
    const res = await axios.post(GROQ_URL,
      { model: GROQ_MODEL, messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history.current], max_tokens: 400, temperature: 0.7 },
      { headers: { Authorization: `Bearer ${GROQ_API_KEY}`, 'Content-Type': 'application/json' } }
    );
    const reply = res.data.choices[0].message.content;
    history.current.push({ role: 'assistant', content: reply });
    return reply;
  };

  const send = async (text) => {
    const msg = text.trim();
    if (!msg || loading) return;
    setInput('');
    addMsg('user', msg);

    if (!GROQ_API_KEY) {
      addMsg('bot', 'Add REACT_APP_GROQ_API_KEY to .env and restart.');
      return;
    }

    setLoading(true);
    try {
      const raw  = await callGroq(msg);
      const lead = extractLead(raw);
      addMsg('bot', stripLead(raw));
      if (lead?.name && lead?.email) {
        try {
          const emailBody =
`New lead from portfolio chatbot
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name     : ${lead.name}
Email    : ${lead.email}
Type     : ${lead.type || 'Not specified'}
Timeline : ${lead.timeline || 'Not specified'}

Project / Opportunity Details:
${lead.description || lead.message || 'No description provided'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sent via Vee — Portfolio AI Chatbot`;

          await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE,
            {
              from_name:    lead.name,
              from_email:   lead.email,
              from_subject: `Chatbot Lead — ${lead.type || 'Inquiry'} from ${lead.name}`,
              message:      emailBody,
              to_name:      'Vijay Simha Reddy',
            },
            EMAILJS_KEY
          );
          addMsg('bot', `Your details have been sent to Vijay. He will review and reach out to you at ${lead.email} shortly.`);
        } catch {
          addMsg('bot', 'Could not send your details. Please use the Contact section on this page directly.');
        }
      }
    } catch (err) {
      addMsg('bot', err?.response?.status === 401 ? 'Invalid API key.' : 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* FAB + Popup */}
      {!isOpen && (
        <div className="chatbot-fab-wrap">
          {showPopup && (
            <div className="chatbot-popup" onClick={openChat}>
              <button className="chatbot-popup-close" onClick={e => { e.stopPropagation(); setShowPopup(false); }} aria-label="Dismiss"><FiX /></button>
              <p className="chatbot-popup-text">Hi! How can I help you?</p>
            </div>
          )}
          <button className="chatbot-fab" onClick={openChat} aria-label="Open chat">
            <MdSmartToy />
            {hasUnread && <span className="chatbot-unread-dot" />}
          </button>
        </div>
      )}

      {/* Window */}
      <div className={`chatbot-window ${isOpen ? 'chatbot-open' : ''}`}>

        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-header-left">
            <div className="chatbot-avatar">
              <MdSmartToy />
              <span className="chatbot-online-dot" />
            </div>
            <div>
              <p className="chatbot-name">Vee</p>
              <p className="chatbot-status">Vijay's AI Assistant</p>
            </div>
          </div>
          <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}><FiX /></button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {messages.map(msg => {

            // Suggestion buttons — right-aligned pills (like the reference image)
            if (msg.role === 'suggestions') {
              return (
                <div key={msg.id} className="suggestions-row">
                  {PREPROMPTS.map(p => (
                    <button
                      key={p.id}
                      className="suggestion-pill"
                      onClick={() => send(p.msg)}
                      disabled={loading}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              );
            }

            return (
              <div key={msg.id} className={`chatbot-msg-row ${msg.role === 'user' ? 'row-user' : 'row-bot'}`}>
                {msg.role === 'bot' && <div className="chatbot-bot-icon"><MdSmartToy /></div>}
                <div className={`chatbot-bubble ${msg.role === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                  {msg.role === 'bot' ? formatBotText(msg.text) : msg.text}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="chatbot-msg-row row-bot">
              <div className="chatbot-bot-icon"><MdSmartToy /></div>
              <div className="chatbot-bubble bubble-bot">
                <span className="chatbot-typing-dots"><span /><span /><span /></span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form className="chatbot-input-row" onSubmit={e => { e.preventDefault(); send(input); }}>
          <input
            ref={inputRef}
            className="chatbot-input"
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="chatbot-send-btn" disabled={!input.trim() || loading}>
            <FiSend />
          </button>
        </form>

        {/* <p className="chatbot-footer-note">Powered by Llama 3.3 · Groq</p> */}
      </div>
    </>
  );
};

export default ChatBot;
